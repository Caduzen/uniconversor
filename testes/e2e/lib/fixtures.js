const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const JSZip = require('jszip');
const xlsx = require('xlsx');
const sharp = require('sharp');
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

function findFfmpeg() {
  const exeName = process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg';
  const localAppData = process.env.LOCALAPPDATA || '';
  const wingetPkgs = path.join(localAppData, 'Microsoft', 'WinGet', 'Packages');
  try {
    if (fs.existsSync(wingetPkgs)) {
      for (const dir of fs.readdirSync(wingetPkgs)) {
        if (!dir.toLowerCase().includes('ffmpeg')) continue;
        const pkgDir = path.join(wingetPkgs, dir);
        for (const sub of fs.readdirSync(pkgDir)) {
          const candidate = path.join(pkgDir, sub, 'bin', exeName);
          if (fs.existsSync(candidate)) return candidate;
        }
      }
    }
  } catch (_) {}
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore', timeout: 3000 });
    return 'ffmpeg';
  } catch (_) {
    return null;
  }
}

async function createDocx(filePath) {
  const zip = new JSZip();
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);
  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);
  zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p><w:r><w:t>UniConversor E2E DOCX Sample</w:t></w:r></w:p>
    <w:p><w:r><w:t>Structured paragraph for fidelity conversion verification.</w:t></w:r></w:p>
  </w:body>
</w:document>`);
  fs.writeFileSync(filePath, await zip.generateAsync({ type: 'nodebuffer' }));
}

async function createOdt(filePath) {
  const zip = new JSZip();
  zip.file('mimetype', 'application/vnd.oasis.opendocument.text', { compression: 'STORE' });
  zip.file('META-INF/manifest.xml', `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0">
  <manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.text"/>
  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
</manifest:manifest>`);
  zip.file('content.xml', `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
  xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"
  xmlns:table="urn:oasis:names:tc:opendocument:xmlns:table:1.0">
  <office:body>
    <office:text>
      <text:h text:outline-level="1">ODT Heading Verification</text:h>
      <text:p>Hello &lt;world&gt; &amp; 100%</text:p>
      <table:table table:name="Metrics">
        <table:table-row>
          <table:table-cell><text:p>MetricAlpha</text:p></table:table-cell>
          <table:table-cell><text:p>MetricBeta</text:p></table:table-cell>
        </table:table-row>
      </table:table>
    </office:text>
  </office:body>
</office:document-content>`);
  fs.writeFileSync(filePath, await zip.generateAsync({ type: 'nodebuffer' }));
}

async function createPptx(filePath) {
  const zip = new JSZip();
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
</Types>`);
  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`);
  zip.file('ppt/presentation.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldIdLst><p:sldId id="256" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></p:sldIdLst>
</p:presentation>`);
  zip.file('ppt/_rels/presentation.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
</Relationships>`);
  zip.file('ppt/slides/slide1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:sp><p:txBody>
    <a:p><a:r><a:t>UniConversor E2E Slide One</a:t></a:r></a:p>
    <a:p><a:r><a:t>Quarterly Operations Summary</a:t></a:r></a:p>
  </p:txBody></p:sp></p:spTree></p:cSld>
</p:sld>`);
  fs.writeFileSync(filePath, await zip.generateAsync({ type: 'nodebuffer' }));
}

function createBmp(filePath, width = 32, height = 32) {
  const rowStride = Math.ceil((width * 3) / 4) * 4;
  const pixelBytes = rowStride * height;
  const buf = Buffer.alloc(54 + pixelBytes);
  buf.write('BM', 0, 'ascii');
  buf.writeUInt32LE(54 + pixelBytes, 2);
  buf.writeUInt32LE(54, 10);
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(width, 18);
  buf.writeInt32LE(height, 22);
  buf.writeUInt16LE(1, 26);
  buf.writeUInt16LE(24, 28);
  buf.writeUInt32LE(pixelBytes, 34);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const off = 54 + y * rowStride + x * 3;
      buf[off] = 136;
      buf[off + 1] = 148;
      buf[off + 2] = 13;
    }
  }
  fs.writeFileSync(filePath, buf);
}

async function createRasterImages(dir) {
  const pngPath = path.join(dir, 'sample.png');
  const jpgPath = path.join(dir, 'sample.jpg');
  const bmpPath = path.join(dir, 'sample.bmp');

  const pngBuf = await sharp({
    create: { width: 64, height: 48, channels: 3, background: { r: 13, g: 148, b: 136 } }
  }).png().toBuffer();
  fs.writeFileSync(pngPath, pngBuf);

  const jpgBuf = await sharp({
    create: { width: 80, height: 60, channels: 3, background: { r: 225, g: 29, b: 72 } }
  }).jpeg({ quality: 90 }).toBuffer();
  fs.writeFileSync(jpgPath, jpgBuf);

  createBmp(bmpPath, 32, 32);
  return { pngPath, jpgPath, bmpPath, pngBuf, jpgBuf };
}

async function createSinglePagePdf(filePath, lines = ['UniConversor Neutral Document', 'Page One Verification']) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const page = doc.addPage([595.28, 841.89]);
  lines.forEach((line, idx) => {
    page.drawText(line, { x: 60, y: 760 - idx * 24, size: 14, font, color: rgb(0.1, 0.1, 0.1) });
  });
  fs.writeFileSync(filePath, Buffer.from(await doc.save()));
}

async function createTwoPagePdf(filePath) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const p1 = doc.addPage([595.28, 841.89]);
  p1.drawText('Page One Content - MarkerAlpha', { x: 60, y: 760, size: 16, font });
  const p2 = doc.addPage([595.28, 841.89]);
  p2.drawText('Page Two Content - MarkerBeta', { x: 60, y: 760, size: 16, font });
  fs.writeFileSync(filePath, Buffer.from(await doc.save()));
}

async function createNeutralPdfWithImage(filePath, jpgBuf) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const page = doc.addPage([595.28, 841.89]);
  page.drawText('Quarterly Budget 2026', { x: 60, y: 780, size: 18, font });
  page.drawText('Revenue Analysis and Forecast Summary', { x: 60, y: 748, size: 12, font });
  page.drawText('Department Operating Margin 24.5%', { x: 60, y: 724, size: 12, font });
  const jpgImg = await doc.embedJpg(jpgBuf);
  page.drawImage(jpgImg, { x: 60, y: 560, width: 120, height: 90 });
  fs.writeFileSync(filePath, Buffer.from(await doc.save()));
}

function createLigaturePdf(filePath) {
  const streamBody = 'BT /F1 14 Tf 60 760 Td (So\\000ware Op\\000mization Report) Tj ET';
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    `5 0 obj\n<< /Length ${Buffer.byteLength(streamBody, 'latin1')} >>\nstream\n${streamBody}\nendstream\nendobj\n`
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  fs.writeFileSync(filePath, Buffer.from(pdf, 'latin1'));
}

async function createEmbeddedJpgPdf(filePath, jpgBuf) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]);
  const jpg = await doc.embedJpg(jpgBuf);
  page.drawImage(jpg, { x: 60, y: 600, width: 160, height: 120 });
  fs.writeFileSync(filePath, Buffer.from(await doc.save()));
}

async function createEmbeddedFlateAndJpgPdf(filePath, pngBuf, jpgBuf) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]);
  const png = await doc.embedPng(pngBuf);
  const jpg = await doc.embedJpg(jpgBuf);
  page.drawImage(png, { x: 60, y: 620, width: 128, height: 96 });
  page.drawImage(jpg, { x: 220, y: 620, width: 128, height: 96 });
  fs.writeFileSync(filePath, Buffer.from(await doc.save()));
}

async function createEmbeddedFlateOnlyPdf(filePath, pngBuf) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]);
  const png = await doc.embedPng(pngBuf);
  page.drawImage(png, { x: 60, y: 620, width: 128, height: 96 });
  fs.writeFileSync(filePath, Buffer.from(await doc.save()));
}

async function createEncryptedMarkerPdf(filePath, jpgBuf) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]);
  const jpg = await doc.embedJpg(jpgBuf);
  page.drawImage(jpg, { x: 60, y: 600, width: 120, height: 90 });
  const rawBytes = Buffer.from(await doc.save({ useObjectStreams: false }));
  const rawStr = rawBytes.toString('latin1');

  const xrefMatch = rawStr.match(/(?:\r?\n)xref\r?\n/);
  const trailerIdx = rawStr.lastIndexOf('trailer');
  if (!xrefMatch || trailerIdx === -1) {
    throw new Error('createEncryptedMarkerPdf: expected classic xref/trailer in pdf-lib output');
  }

  const xrefStart = xrefMatch.index + (xrefMatch[0].startsWith('\r\n') ? 2 : 1);
  const startxrefIdx = rawStr.indexOf('startxref', trailerIdx);
  if (startxrefIdx === -1) {
    throw new Error('createEncryptedMarkerPdf: missing startxref');
  }

  const trailerRaw = rawStr.slice(trailerIdx, startxrefIdx);
  const sizeMatch = trailerRaw.match(/\/Size\s+(\d+)/);
  if (!sizeMatch) {
    throw new Error('createEncryptedMarkerPdf: missing /Size in trailer');
  }

  const oldSize = parseInt(sizeMatch[1], 10);
  const newObjNum = oldSize;
  const newSize = oldSize + 1;

  const beforeXref = rawStr.slice(0, xrefStart);
  const encObjOffset = Buffer.byteLength(beforeXref, 'latin1');
  const encObj =
    `${newObjNum} 0 obj\n` +
    '<< /Filter /Standard /V 1 /R 2 /Length 40 ' +
    '/O <0000000000000000000000000000000000000000000000000000000000000000> ' +
    '/U <0000000000000000000000000000000000000000000000000000000000000000> ' +
    '/P -4 >>\n' +
    'endobj\n';

  const newXrefOffset = encObjOffset + Buffer.byteLength(encObj, 'latin1');
  const origXrefSection = rawStr.slice(xrefStart, trailerIdx);
  const updatedXrefHeader = origXrefSection.replace(
    new RegExp(`xref(\\r?\\n)0\\s+${oldSize}(\\r?\\n)`),
    `xref$10 ${newSize}$2`
  );
  if (updatedXrefHeader === origXrefSection) {
    throw new Error(`createEncryptedMarkerPdf: failed to update xref header 0 ${oldSize}`);
  }
  const newXrefEntry = `${String(encObjOffset).padStart(10, '0')} 00000 n \n`;
  const updatedXref = updatedXrefHeader + newXrefEntry;

  const updatedTrailer = trailerRaw
    .replace(`/Size ${oldSize}`, `/Size ${newSize}`)
    .replace('>>', `  /Encrypt ${newObjNum} 0 R\n>>`);

  const outBuf = Buffer.from(
    beforeXref + encObj + updatedXref + updatedTrailer + `startxref\n${newXrefOffset}\n%%EOF\n`,
    'latin1'
  );
  fs.writeFileSync(filePath, outBuf);

  let strictFailed = false;
  try {
    await PDFDocument.load(outBuf, { ignoreEncryption: false });
  } catch (_) {
    strictFailed = true;
  }
  if (!strictFailed) {
    throw new Error('createEncryptedMarkerPdf self-check failed: PDFDocument.load(ignoreEncryption:false) did not throw');
  }
  const laxDoc = await PDFDocument.load(outBuf, { ignoreEncryption: true });
  if (!laxDoc.isEncrypted || laxDoc.getPageCount() !== 1) {
    throw new Error(`createEncryptedMarkerPdf self-check failed: isEncrypted=${laxDoc.isEncrypted}, pages=${laxDoc.getPageCount()}`);
  }
}

async function generateFixtures(baseDir) {
  const dir = path.join(baseDir, 'fixtures');
  fs.mkdirSync(dir, { recursive: true });

  const { pngPath, jpgPath, bmpPath, pngBuf, jpgBuf } = await createRasterImages(dir);

  const docxPath = path.join(dir, 'sample.docx');
  await createDocx(docxPath);

  const odtPath = path.join(dir, 'sample.odt');
  await createOdt(odtPath);

  const rtfPath = path.join(dir, 'sample.rtf');
  fs.writeFileSync(rtfPath, '{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Arial;}}\\pard\\fs24 UniConversor RTF Fixture\\par}', 'utf8');

  const xlsxPath = path.join(dir, 'sample.xlsx');
  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.aoa_to_sheet([
    ['Item', 'Quantity', 'Total'],
    ['License', 3, 300],
    ['Support', 1, 120]
  ]);
  xlsx.utils.book_append_sheet(wb, ws, 'Sheet1');
  xlsx.writeFile(wb, xlsxPath);

  const csvPath = path.join(dir, 'sample.csv');
  fs.writeFileSync(csvPath, 'Code;Name;Value\nA1;Item One;100\nB2;Item Two;200\n', 'utf8');

  const pptxPath = path.join(dir, 'sample.pptx');
  await createPptx(pptxPath);

  const mdPath = path.join(dir, 'sample.md');
  fs.writeFileSync(mdPath, '# Markdown Fixture\n\n- [x] Verified item\n\n| Key | Val |\n|---|---|\n| K1 | V1 |\n', 'utf8');

  const txtPath = path.join(dir, 'sample.txt');
  fs.writeFileSync(txtPath, 'UniConversor UTF-8 Text Fixture — Olá Mundo 🚀\nLine 2 preserved.\n', 'utf8');

  const jsonPath = path.join(dir, 'sample.json');
  fs.writeFileSync(jsonPath, JSON.stringify({ app: 'UniConversor', version: '1.0.2', ok: true }, null, 2), 'utf8');

  const sqlPath = path.join(dir, 'sample.sql');
  fs.writeFileSync(sqlPath, 'SELECT id, title FROM conversions WHERE status = \'ok\';\n', 'utf8');

  const htmlXssPath = path.join(dir, 'sample_xss.html');
  fs.writeFileSync(
    htmlXssPath,
    '<!DOCTYPE html><html><body><h1>Safe HTML Heading</h1><p>Visible content</p><script>document.body.innerHTML="PWNED";</script></body></html>',
    'utf8'
  );

  const svgXssPath = path.join(dir, 'sample_xss.svg');
  fs.writeFileSync(
    svgXssPath,
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="120" onload="document.body.innerHTML=\'PWNED\'"><script>document.body.innerHTML="PWNED";</script><rect width="300" height="120" fill="#0d9488"/><text x="20" y="65" fill="#ffffff" font-size="18">Safe Vector Text</text></svg>',
    'utf8'
  );

  const pdf1PagePath = path.join(dir, 'pdf_1page.pdf');
  await createSinglePagePdf(pdf1PagePath, ['UniConversor Single Page PDF', 'Line Beta']);

  const pdf2PagePath = path.join(dir, 'pdf_2page.pdf');
  await createTwoPagePdf(pdf2PagePath);

  const pdfNeutralPath = path.join(dir, 'pdf_neutral.pdf');
  await createNeutralPdfWithImage(pdfNeutralPath, jpgBuf);

  const pdfLigaturePath = path.join(dir, 'pdf_ligature.pdf');
  createLigaturePdf(pdfLigaturePath);

  const pdfJpgEmbeddedPath = path.join(dir, 'pdf_jpg_embedded.pdf');
  await createEmbeddedJpgPdf(pdfJpgEmbeddedPath, jpgBuf);

  const pdfFlateOnlyPath = path.join(dir, 'pdf_flate_only.pdf');
  await createEmbeddedFlateOnlyPdf(pdfFlateOnlyPath, pngBuf);

  const pdfMixedImagesPath = path.join(dir, 'pdf_mixed_images.pdf');
  await createEmbeddedFlateAndJpgPdf(pdfMixedImagesPath, pngBuf, jpgBuf);

  const pdfEncryptedPath = path.join(dir, 'pdf_encrypted.pdf');
  await createEncryptedMarkerPdf(pdfEncryptedPath, jpgBuf);

  const emptyPdfPath = path.join(dir, 'empty.pdf');
  fs.writeFileSync(emptyPdfPath, Buffer.alloc(0));

  const corruptPdfPath = path.join(dir, 'corrupt.pdf');
  fs.writeFileSync(corruptPdfPath, Buffer.from('NOT_A_VALID_PDF_STREAM_1234567890', 'utf8'));

  const corruptDocxPath = path.join(dir, 'corrupt.docx');
  fs.writeFileSync(corruptDocxPath, Buffer.from('CORRUPT_DOCX_BYTES_XYZ', 'utf8'));

  const corruptPngPath = path.join(dir, 'corrupt.png');
  fs.writeFileSync(corruptPngPath, Buffer.from('CORRUPT_PNG_BYTES_XYZ', 'utf8'));

  let mp4Path = null;
  const ffmpegBin = findFfmpeg();
  if (ffmpegBin) {
    const candidateMp4 = path.join(dir, 'sample.mp4');
    try {
      execFileSync(
        ffmpegBin,
        [
          '-y',
          '-f', 'lavfi', '-i', 'testsrc=duration=1:size=160x120:rate=10',
          '-f', 'lavfi', '-i', 'sine=frequency=440:duration=1',
          '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest',
          candidateMp4
        ],
        { stdio: 'ignore', timeout: 15000 }
      );
      if (fs.existsSync(candidateMp4) && fs.statSync(candidateMp4).size > 500) {
        mp4Path = candidateMp4;
      }
    } catch (_) {}
  }

  return {
    dir,
    docxPath,
    odtPath,
    rtfPath,
    xlsxPath,
    csvPath,
    pptxPath,
    mdPath,
    txtPath,
    jsonPath,
    sqlPath,
    htmlXssPath,
    svgXssPath,
    pngPath,
    jpgPath,
    bmpPath,
    pdf1PagePath,
    pdf2PagePath,
    pdfNeutralPath,
    pdfLigaturePath,
    pdfJpgEmbeddedPath,
    pdfFlateOnlyPath,
    pdfMixedImagesPath,
    pdfEncryptedPath,
    emptyPdfPath,
    corruptPdfPath,
    corruptDocxPath,
    corruptPngPath,
    mp4Path,
    hasFfmpeg: !!ffmpegBin
  };
}

module.exports = { generateFixtures };
