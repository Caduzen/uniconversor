const JSZip = require('jszip');
const xlsx = require('xlsx');
const { PDFDocument } = require('pdf-lib');

let PDFParse = null;
try {
  const mod = require('pdf-parse');
  PDFParse = mod.PDFParse || (typeof mod === 'function' ? mod : null);
} catch (_) {}

let sharp = null;
try {
  sharp = require('sharp');
} catch (_) {}

function toBuffer(data) {
  if (Buffer.isBuffer(data)) return data;
  if (data instanceof Uint8Array) return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  if (data instanceof ArrayBuffer) return Buffer.from(data);
  if (typeof data === 'string') return Buffer.from(data, 'base64');
  throw new Error('Expected binary Buffer, Uint8Array, ArrayBuffer, or base64 string');
}

async function extractPdfText(buf) {
  const b = toBuffer(buf);
  if (process.versions && process.versions.electron && process.env.UNICONVERSOR_NODE_BIN) {
    try {
      const { execFileSync } = require('child_process');
      const script = [
        "const fs = require('fs');",
        "const { PDFParse } = require('pdf-parse');",
        "const chunks = [];",
        "process.stdin.on('data', c => chunks.push(c));",
        "process.stdin.on('end', async () => {",
        "  try {",
        "    const p = new PDFParse({ data: Buffer.concat(chunks) });",
        "    const r = await p.getText();",
        "    process.stdout.write(String((r && r.text) || ''));",
        "  } catch (_) {}",
        "});"
      ].join('\n');
      const out = execFileSync(process.env.UNICONVERSOR_NODE_BIN, ['-e', script], {
        input: b,
        encoding: 'utf8',
        timeout: 15000,
        maxBuffer: 16 * 1024 * 1024
      });
      if (out && out.trim()) return out;
    } catch (_) {}
  }

  if (PDFParse) {
    try {
      if (PDFParse.prototype && typeof PDFParse.prototype.getText === 'function') {
        const parser = new PDFParse({ data: b });
        const res = await parser.getText();
        if (res && typeof res.text === 'string' && res.text.trim()) {
          return res.text;
        }
      } else if (typeof PDFParse === 'function') {
        const res = await PDFParse(b);
        if (res && typeof res.text === 'string' && res.text.trim()) {
          return res.text;
        }
      }
    } catch (_) {}
  }

  const zlib = require('zlib');
  const rawStr = b.toString('latin1');
  const chunks = [];
  const collect = (s) => {
    const tj = s.match(/\(([^()]{1,600})\)\s*Tj/g) || [];
    for (const m of tj) {
      chunks.push(m.replace(/^\(/, '').replace(/\)\s*Tj$/, '').replace(/\\([()\\])/g, '$1'));
    }
    const tjArr = s.match(/\[(.*?)\]\s*TJ/g) || [];
    for (const m of tjArr) {
      const parts = m.match(/\(([^()]+)\)/g);
      if (parts) chunks.push(parts.map(x => x.slice(1, -1)).join(''));
    }
  };
  collect(rawStr);
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match;
  while ((match = streamRegex.exec(rawStr)) !== null) {
    try {
      const inflated = zlib.inflateSync(Buffer.from(match[1], 'latin1')).toString('latin1');
      collect(inflated);
    } catch (_) {}
  }
  return chunks.join('\n');
}

async function assertPdf(data, opts = {}) {
  const buf = toBuffer(data);
  if (buf.length < 32) {
    throw new Error(`PDF buffer too small (${buf.length} bytes)`);
  }
  const head = buf.subarray(0, 5).toString('latin1');
  if (head !== '%PDF-') {
    throw new Error(`Invalid PDF magic header: ${JSON.stringify(head)}`);
  }

  const pdfDoc = await PDFDocument.load(buf, {
    ignoreEncryption: opts.ignoreEncryption !== false
  });
  const pageCount = pdfDoc.getPageCount();

  if (typeof opts.exactPages === 'number' && pageCount !== opts.exactPages) {
    throw new Error(`Expected exact ${opts.exactPages} PDF page(s), got ${pageCount}`);
  }
  if (typeof opts.minPages === 'number' && pageCount < opts.minPages) {
    throw new Error(`Expected >= ${opts.minPages} PDF page(s), got ${pageCount}`);
  }
  if (typeof opts.maxPages === 'number' && pageCount > opts.maxPages) {
    throw new Error(`Expected <= ${opts.maxPages} PDF page(s), got ${pageCount}`);
  }

  if (opts.expectedPageSize) {
    const idx = opts.pageIndex || 0;
    const page = pdfDoc.getPage(idx);
    const { width, height } = page.getSize();
    const tol = opts.expectedPageSize.tolerance ?? 6;
    if (
      Math.abs(width - opts.expectedPageSize.width) > tol ||
      Math.abs(height - opts.expectedPageSize.height) > tol
    ) {
      throw new Error(
        `Unexpected page[${idx}] size: ${width.toFixed(2)}x${height.toFixed(2)}pt, expected ~${opts.expectedPageSize.width}x${opts.expectedPageSize.height}pt (±${tol})`
      );
    }
  }

  let extractedText = null;
  if (opts.textContains || opts.textNotContains) {
    extractedText = await extractPdfText(buf);
    const normalized = extractedText.replace(/\s+/g, ' ');
    if (opts.textContains) {
      const list = Array.isArray(opts.textContains) ? opts.textContains : [opts.textContains];
      for (const needle of list) {
        if (!normalized.includes(needle) && !extractedText.includes(needle)) {
          throw new Error(`PDF text missing expected fragment ${JSON.stringify(needle)}. Extracted: ${JSON.stringify(normalized.slice(0, 240))}`);
        }
      }
    }
    if (opts.textNotContains) {
      const list = Array.isArray(opts.textNotContains) ? opts.textNotContains : [opts.textNotContains];
      for (const bad of list) {
        if (normalized.includes(bad) || extractedText.includes(bad)) {
          throw new Error(`PDF text unexpectedly contains forbidden fragment ${JSON.stringify(bad)}`);
        }
      }
    }
  }

  return { pageCount, byteLength: buf.length, pdfDoc, extractedText };
}

function parsePngIhdr(data) {
  const buf = toBuffer(data);
  const sig = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(sig)) {
    throw new Error(`Invalid PNG signature (${buf.subarray(0, 8).toString('hex')})`);
  }
  const chunkType = buf.subarray(12, 16).toString('ascii');
  if (chunkType !== 'IHDR') {
    throw new Error(`Expected IHDR chunk, found ${JSON.stringify(chunkType)}`);
  }
  if (!buf.includes(Buffer.from('IEND', 'ascii'))) {
    throw new Error('PNG missing IEND chunk');
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width === 0 || height === 0) {
    throw new Error(`Invalid PNG dimensions: ${width}x${height}`);
  }
  return { width, height, bitDepth: buf[24], colorType: buf[25], byteLength: buf.length };
}

async function assertPngDimensions(data, expectedW, expectedH, tolerance = 2) {
  const buf = toBuffer(data);
  const info = parsePngIhdr(buf);
  if (typeof expectedW === 'number' && Math.abs(info.width - expectedW) > tolerance) {
    throw new Error(`PNG width ${info.width}px outside expected ${expectedW}±${tolerance}px`);
  }
  if (typeof expectedH === 'number' && Math.abs(info.height - expectedH) > tolerance) {
    throw new Error(`PNG height ${info.height}px outside expected ${expectedH}±${tolerance}px`);
  }
  if (!sharp) {
    throw new Error('sharp dependency unavailable for full PNG pixel decode verification');
  }
  const meta = await sharp(buf).metadata();
  if (meta.format !== 'png' || meta.width !== info.width || meta.height !== info.height) {
    throw new Error(`PNG metadata verification failed: ${JSON.stringify(meta)}`);
  }
  const decoded = await sharp(buf).raw().toBuffer();
  if (!decoded || decoded.length === 0) {
    throw new Error('PNG raw pixel decode returned empty buffer');
  }
  return info;
}

async function assertJpg(data) {
  const buf = toBuffer(data);
  if (buf.length < 16 || buf[0] !== 0xFF || buf[1] !== 0xD8 || buf[2] !== 0xFF) {
    throw new Error(`Invalid JPEG magic header (${buf.subarray(0, 4).toString('hex')})`);
  }
  if (!sharp) {
    throw new Error('sharp dependency unavailable for full JPEG pixel decode verification');
  }
  const meta = await sharp(buf).metadata();
  if (meta.format !== 'jpeg' || !meta.width || !meta.height) {
    throw new Error(`JPEG metadata verification failed: ${JSON.stringify(meta)}`);
  }
  const decoded = await sharp(buf).raw().toBuffer();
  if (!decoded || decoded.length === 0) {
    throw new Error('JPEG raw pixel decode returned empty buffer');
  }
  return { width: meta.width, height: meta.height, byteLength: buf.length };
}

async function assertZipEntries(data, expectedEntries = []) {
  const buf = toBuffer(data);
  if (buf.length < 22 || buf[0] !== 0x50 || buf[1] !== 0x4B) {
    throw new Error(`Invalid ZIP magic header (${buf.subarray(0, 4).toString('hex')})`);
  }
  const zip = await JSZip.loadAsync(buf);
  const names = Object.keys(zip.files).filter(k => !zip.files[k].dir);
  for (const exp of expectedEntries) {
    if (typeof exp === 'string') {
      if (!zip.files[exp]) {
        throw new Error(`ZIP missing expected entry "${exp}". Found: ${names.join(', ')}`);
      }
    } else if (exp instanceof RegExp) {
      if (!names.some(n => exp.test(n))) {
        throw new Error(`ZIP missing entry matching ${exp}. Found: ${names.join(', ')}`);
      }
    }
  }
  return { zip, names };
}

function assertXmlWellFormed(xmlStr, label = 'XML') {
  if (typeof xmlStr !== 'string' || !xmlStr.trim()) {
    throw new Error(`${label} is empty`);
  }
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/.test(xmlStr)) {
    throw new Error(`${label} contains illegal XML 1.0 control characters or NUL bytes`);
  }
  const strippedCdata = xmlStr.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  if (strippedCdata.includes('<![CDATA[')) {
    throw new Error(`${label} contains unclosed CDATA section`);
  }
  const badAmp = strippedCdata.match(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g);
  if (badAmp) {
    throw new Error(`${label} contains unescaped '&' (${badAmp.length} occurrence(s))`);
  }

  const cleaned = strippedCdata
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!DOCTYPE\b[^>]*>/gi, '');

  const stack = [];
  let tagCount = 0;
  let rootCount = 0;
  let i = 0;

  while (i < cleaned.length) {
    const lt = cleaned.indexOf('<', i);
    if (lt === -1) break;

    let j = lt + 1;
    let quote = null;
    while (j < cleaned.length) {
      const ch = cleaned[j];
      if (quote) {
        if (ch === quote) quote = null;
      } else {
        if (ch === '"' || ch === "'") {
          quote = ch;
        } else if (ch === '<') {
          throw new Error(`${label} contains unescaped '<' outside or inside tag`);
        } else if (ch === '>') {
          break;
        }
      }
      j++;
    }

    if (j >= cleaned.length || quote !== null) {
      throw new Error(`${label} contains unclosed '<' or attribute quote`);
    }

    const inner = cleaned.slice(lt + 1, j);
    const closeMatch = inner.match(/^\/([A-Za-z_][\w:.-]*)\s*$/);
    if (closeMatch) {
      tagCount++;
      const tagName = closeMatch[1];
      const top = stack.pop();
      if (top !== tagName) {
        throw new Error(`${label} mismatched closing tag </${tagName}> (expected </${top || 'none'}>)`);
      }
    } else {
      const openMatch = inner.match(/^([A-Za-z_][\w:.-]*)(?:\s[\s\S]*?)?(\/?)$/);
      if (!openMatch) {
        throw new Error(`${label} malformed tag or unescaped '<': <${inner.slice(0, 40)}>`);
      }
      tagCount++;
      const tagName = openMatch[1];
      const isSelf = openMatch[2] === '/';
      if (stack.length === 0) {
        rootCount++;
      }
      if (!isSelf) {
        stack.push(tagName);
      }
    }

    i = j + 1;
  }

  if (stack.length > 0) {
    throw new Error(`${label} unclosed XML tag(s): ${stack.join(', ')}`);
  }
  if (tagCount < 1 || rootCount < 1) {
    throw new Error(`${label} contains no XML elements`);
  }
  if (rootCount > 1) {
    throw new Error(`${label} contains multiple root XML elements (${rootCount})`);
  }
}

async function assertDocxContent(data, opts = {}) {
  const { zip } = await assertZipEntries(data, ['[Content_Types].xml', '_rels/.rels', 'word/document.xml']);
  const contentTypesXml = await zip.files['[Content_Types].xml'].async('string');
  const relsXml = await zip.files['_rels/.rels'].async('string');
  const docXml = await zip.files['word/document.xml'].async('string');
  assertXmlWellFormed(contentTypesXml, '[Content_Types].xml');
  assertXmlWellFormed(relsXml, '_rels/.rels');
  assertXmlWellFormed(docXml, 'word/document.xml');
  if (opts.mustContain) {
    for (const s of opts.mustContain) {
      if (!docXml.includes(s)) {
        throw new Error(`DOCX word/document.xml missing expected text ${JSON.stringify(s)}`);
      }
    }
  }
  if (opts.mustNotContain) {
    for (const s of opts.mustNotContain) {
      if (docXml.includes(s)) {
        throw new Error(`DOCX word/document.xml contains unexpected boilerplate ${JSON.stringify(s)}`);
      }
    }
  }
  return docXml;
}

async function assertXlsxContent(data, opts = {}) {
  const { zip } = await assertZipEntries(data, ['[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/worksheets/sheet1.xml']);
  const contentTypesXml = await zip.files['[Content_Types].xml'].async('string');
  const relsXml = await zip.files['_rels/.rels'].async('string');
  const wbXml = await zip.files['xl/workbook.xml'].async('string');
  const s1Xml = await zip.files['xl/worksheets/sheet1.xml'].async('string');
  assertXmlWellFormed(contentTypesXml, '[Content_Types].xml');
  assertXmlWellFormed(relsXml, '_rels/.rels');
  assertXmlWellFormed(wbXml, 'xl/workbook.xml');
  assertXmlWellFormed(s1Xml, 'xl/worksheets/sheet1.xml');

  let sharedStringsXml = '';
  if (zip.files['xl/sharedStrings.xml']) {
    sharedStringsXml = await zip.files['xl/sharedStrings.xml'].async('string');
    assertXmlWellFormed(sharedStringsXml, 'xl/sharedStrings.xml');
  }

  const wb = xlsx.read(toBuffer(data), { type: 'buffer' });
  if (!wb.SheetNames || wb.SheetNames.length === 0) {
    throw new Error('XLSX has zero worksheets');
  }
  const sheetTexts = wb.SheetNames
    .map((name) => xlsx.utils.sheet_to_csv(wb.Sheets[name]))
    .join('\n');
  const searchable = [wbXml, s1Xml, sharedStringsXml, sheetTexts].join('\n');

  if (opts.mustContain) {
    for (const s of opts.mustContain) {
      if (!searchable.includes(s)) {
        throw new Error(`XLSX workbook/sheets missing expected text ${JSON.stringify(s)}`);
      }
    }
  }
  if (opts.mustNotContain) {
    for (const s of opts.mustNotContain) {
      if (searchable.includes(s)) {
        throw new Error(`XLSX workbook/sheets contain unexpected boilerplate ${JSON.stringify(s)}`);
      }
    }
  }
  return { wb, s1Xml, sheetTexts };
}

async function assertPptxContent(data, opts = {}) {
  const { zip } = await assertZipEntries(data, ['[Content_Types].xml', '_rels/.rels', 'ppt/presentation.xml', 'ppt/slides/slide1.xml']);
  const contentTypesXml = await zip.files['[Content_Types].xml'].async('string');
  const relsXml = await zip.files['_rels/.rels'].async('string');
  const presXml = await zip.files['ppt/presentation.xml'].async('string');
  const slide1Xml = await zip.files['ppt/slides/slide1.xml'].async('string');
  assertXmlWellFormed(contentTypesXml, '[Content_Types].xml');
  assertXmlWellFormed(relsXml, '_rels/.rels');
  assertXmlWellFormed(presXml, 'ppt/presentation.xml');
  assertXmlWellFormed(slide1Xml, 'ppt/slides/slide1.xml');
  if (opts.mustContain) {
    for (const s of opts.mustContain) {
      if (!slide1Xml.includes(s)) {
        throw new Error(`PPTX slide1.xml missing expected text ${JSON.stringify(s)}`);
      }
    }
  }
  if (opts.mustNotContain) {
    for (const s of opts.mustNotContain) {
      if (slide1Xml.includes(s)) {
        throw new Error(`PPTX slide1.xml contains unexpected boilerplate ${JSON.stringify(s)}`);
      }
    }
  }
  return slide1Xml;
}

function assertMediaMagic(data, ext) {
  const buf = toBuffer(data);
  if (buf.length <= 500) {
    throw new Error(`Media output for .${ext} too small (${buf.length} bytes)`);
  }
  const lower = String(ext).toLowerCase();
  if (lower === 'mp3') {
    const isId3 = buf.subarray(0, 3).toString('ascii') === 'ID3';
    const isMpegFrame = buf[0] === 0xFF && (buf[1] & 0xE0) === 0xE0;
    if (!isId3 && !isMpegFrame) {
      throw new Error(`Invalid MP3 header: ${buf.subarray(0, 8).toString('hex')}`);
    }
  } else if (lower === 'wav') {
    const riff = buf.subarray(0, 4).toString('ascii');
    const wave = buf.subarray(8, 12).toString('ascii');
    if (riff !== 'RIFF' || wave !== 'WAVE') {
      throw new Error(`Invalid WAV header: ${riff} / ${wave}`);
    }
  } else if (lower === 'mp4' || lower === 'm4a') {
    const ftyp = buf.subarray(4, 8).toString('ascii');
    if (ftyp !== 'ftyp') {
      throw new Error(`Invalid ${lower.toUpperCase()} ftyp box: ${JSON.stringify(ftyp)}`);
    }
  }
  return { byteLength: buf.length };
}

function assertSanitizedError(errOrMessage) {
  const msg = typeof errOrMessage === 'string'
    ? errOrMessage
    : (errOrMessage && errOrMessage.message ? errOrMessage.message : String(errOrMessage || ''));
  if (!msg || msg.trim().length < 3) {
    throw new Error('Error message is empty');
  }
  if (/\n\s*at\s+/.test(msg)) {
    throw new Error(`Error leaked stack trace: ${msg.slice(0, 200)}`);
  }
  const userToken = ['cs', 'car'].join('');
  const userPrefixWin = ['C:', 'Users', userToken].join('\\');
  const userPrefixSlash = ['C:', 'Users', userToken].join('/');
  if (
    msg.toLowerCase().includes(userPrefixWin.toLowerCase()) ||
    msg.toLowerCase().includes(userPrefixSlash.toLowerCase()) ||
    /\b[A-Za-z]:[\\/]/.test(msg) ||
    /\\\\[A-Za-z0-9_.-]+\\/.test(msg) ||
    /(?:^|[\s"'(=])\/(?:Users|home)\/[^\s]+/.test(msg)
  ) {
    throw new Error(`Error leaked local filesystem path: ${msg}`);
  }
  return msg;
}

module.exports = {
  toBuffer,
  extractPdfText,
  assertPdf,
  parsePngIhdr,
  assertPngDimensions,
  assertJpg,
  assertZipEntries,
  assertXmlWellFormed,
  assertDocxContent,
  assertXlsxContent,
  assertPptxContent,
  assertMediaMagic,
  assertSanitizedError
};
