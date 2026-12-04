const fs = require('fs');
const path = require('path');
const electron = require('electron');
const { app, BrowserWindow, ipcMain } = electron;
const { generateFixtures } = require('./lib/fixtures');
const {
  assertPdf,
  assertPngDimensions,
  assertJpg,
  assertZipEntries,
  assertDocxContent,
  assertXlsxContent,
  assertPptxContent,
  assertMediaMagic,
  assertSanitizedError
} = require('./lib/validators');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const TMP_ROOT = process.env.UNICONVERSOR_E2E_TMP || require('os').tmpdir();
const REPORT_PATH = process.env.UNICONVERSOR_E2E_REPORT;
const LEGACY_NAME = ['PDF ', 'Con', 'verter'].join('');

process.env.ELECTRON_RUN_TESTS = '1';
app.setPath('userData', path.join(TMP_ROOT, 'desk-userData'));

const openDialogQueue = [];
const saveDialogQueue = [];
const externalCalls = [];
const openPathCalls = [];
const showFolderCalls = [];

electron.dialog.showOpenDialog = async (_win, _opts) => {
  if (openDialogQueue.length > 0) return openDialogQueue.shift();
  return { canceled: true, filePaths: [] };
};

electron.dialog.showSaveDialog = async (_win, _opts) => {
  if (saveDialogQueue.length > 0) return saveDialogQueue.shift();
  return { canceled: true, filePath: undefined };
};

electron.shell.openExternal = async (url) => {
  externalCalls.push(url);
};

electron.shell.openPath = async (p) => {
  openPathCalls.push(p);
  return '';
};

electron.shell.showItemInFolder = (p) => {
  showFolderCalls.push(p);
};

require(path.join(ROOT_DIR, 'main.js'));

const results = [];

function record(id, tier, name, status, durationMs, extra = {}) {
  results.push({ id, tier, name, status, durationMs, ...extra });
}

async function runTest(id, tier, name, fn) {
  const started = Date.now();
  try {
    const details = await fn();
    record(id, tier, name, 'PASS', Date.now() - started, { details: details || '' });
  } catch (err) {
    record(id, tier, name, 'FAIL', Date.now() - started, { error: err && err.message ? err.message : String(err) });
  }
}

async function resetUi(win) {
  openDialogQueue.length = 0;
  saveDialogQueue.length = 0;
  await win.webContents.executeJavaScript(`
    (() => {
      const clearBtn = document.getElementById('clearAllFilesBtn');
      const newBtn = document.getElementById('newConversionBtn');
      const retryBtn = document.getElementById('retryBtn');
      const succ = document.getElementById('successMessage');
      const err = document.getElementById('errorMessage');
      if (succ && !succ.classList.contains('hidden') && newBtn) newBtn.click();
      else if (err && !err.classList.contains('hidden') && retryBtn) {
        retryBtn.click();
        if (clearBtn) clearBtn.click();
      }
      else if (clearBtn) clearBtn.click();
      const tabDocs = document.getElementById('tabDocuments');
      if (tabDocs) tabDocs.click();
      const mergeCard = document.getElementById('targetCardMerge');
      if (mergeCard) mergeCard.click();
      const modeMerge = document.getElementById('modeMergeRadio');
      if (modeMerge && !modeMerge.checked) modeMerge.click();
      const ps = document.getElementById('pageSizeSelect');
      if (ps) ps.value = 'auto';
      const ori = document.getElementById('orientationSelect');
      if (ori) ori.value = 'auto';
      const mar = document.getElementById('marginSelect');
      if (mar) mar.value = 'default';
    })()
  `);
  await win.webContents.executeJavaScript(`
    new Promise((resolve) => {
      let t = 0;
      const tick = () => {
        t++;
        const ua = document.getElementById('uploadArea');
        if ((ua && !ua.classList.contains('hidden')) || t > 25) resolve();
        else setTimeout(tick, 30);
      };
      tick();
    })
  `);
}

async function selectFilesViaUi(win, filePaths) {
  openDialogQueue.push({ canceled: false, filePaths });
  await win.webContents.executeJavaScript(`document.getElementById('selectFileBtn').click()`);
  const ok = await win.webContents.executeJavaScript(`
    new Promise((resolve) => {
      const start = Date.now();
      const tick = () => {
        const fm = document.getElementById('fileManager');
        const err = document.getElementById('errorMessage');
        if (fm && !fm.classList.contains('hidden')) return resolve({ ok: true });
        if (err && !err.classList.contains('hidden')) {
          return resolve({ ok: false, err: (document.getElementById('errorDetails') || {}).textContent || 'UI error' });
        }
        if (Date.now() - start > 10000) return resolve({ ok: false, err: 'Timed out waiting for #fileManager' });
        setTimeout(tick, 40);
      };
      tick();
    })
  `);
  if (!ok.ok) throw new Error(ok.err);
}

async function waitConversionDone(win, timeoutMs = 45000) {
  const res = await win.webContents.executeJavaScript(`
    new Promise((resolve) => {
      const start = Date.now();
      const tick = () => {
        const succ = document.getElementById('successMessage');
        const err = document.getElementById('errorMessage');
        if (succ && !succ.classList.contains('hidden')) {
          return resolve({
            ok: true,
            title: (document.getElementById('successTitle') || {}).textContent || '',
            details: (document.getElementById('successDetails') || {}).textContent || ''
          });
        }
        if (err && !err.classList.contains('hidden')) {
          return resolve({
            ok: false,
            error: (document.getElementById('errorDetails') || {}).textContent || 'Conversion failed'
          });
        }
        if (Date.now() - start > ${timeoutMs}) {
          return resolve({ ok: false, error: 'Timed out waiting for conversion result' });
        }
        setTimeout(tick, 60);
      };
      tick();
    })
  `);
  if (!res.ok) throw new Error(res.error);
  return res;
}

async function main() {
  const fx = await generateFixtures(path.join(TMP_ROOT, 'desk-fx'));
  const outDir = path.join(TMP_ROOT, 'desk-out');
  fs.mkdirSync(outDir, { recursive: true });

  const consoleErrors = [];
  const secondaryWinPrefs = [];
  const win = new BrowserWindow({
    width: 1024,
    height: 800,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      preload: path.join(ROOT_DIR, 'preload.js')
    }
  });

  app.on('browser-window-created', (_ev, childWin) => {
    if (childWin && childWin.id !== win.id) {
      try {
        if (typeof childWin.webContents.getLastWebPreferences === 'function') {
          secondaryWinPrefs.push(childWin.webContents.getLastWebPreferences());
        }
      } catch (_) {}
    }
  });

  win.webContents.on('console-message', (_e, level, msg) => {
    if (level >= 3) consoleErrors.push(msg);
  });

  await win.loadFile(path.join(ROOT_DIR, 'index.html'));
  await win.webContents.executeJavaScript(`
    (() => {
      window.__e2ePageErrors = [];
      window.addEventListener('error', (e) => window.__e2ePageErrors.push(e.message || 'error'));
      window.addEventListener('unhandledrejection', (e) => window.__e2ePageErrors.push(String(e.reason || 'rejection')));
    })()
  `);

  try {
    await runTest('D-T1-01', 'T1', 'Desktop Docs, Markup, Code & Images -> PDF via UI', async () => {
      const cases = [
        { file: fx.docxPath, out: 'out_docx.pdf', a4: true },
        { file: fx.rtfPath, out: 'out_rtf.pdf' },
        { file: fx.xlsxPath, out: 'out_xlsx.pdf' },
        { file: fx.csvPath, out: 'out_csv.pdf' },
        { file: fx.pptxPath, out: 'out_pptx.pdf' },
        { file: fx.mdPath, out: 'out_md.pdf' },
        { file: fx.txtPath, out: 'out_txt.pdf' },
        { file: fx.jsonPath, out: 'out_json.pdf' },
        { file: fx.pngPath, out: 'out_png.pdf' },
        { file: fx.jpgPath, out: 'out_jpg.pdf' },
        { file: fx.bmpPath, out: 'out_bmp.pdf' }
      ];
      for (const c of cases) {
        await resetUi(win);
        await selectFilesViaUi(win, [c.file]);
        const savePath = path.join(outDir, c.out);
        saveDialogQueue.push({ canceled: false, filePath: savePath });
        if (c.a4) {
          await win.webContents.executeJavaScript(`
            (() => {
              document.getElementById('pageSizeSelect').value = 'A4';
              document.getElementById('orientationSelect').value = 'portrait';
              document.getElementById('marginSelect').value = 'compact';
            })()
          `);
        }
        await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
        const ui = await waitConversionDone(win);
        if (!ui.details.includes(c.out)) {
          throw new Error(`#successDetails missing saved filename ${c.out}: "${ui.details}"`);
        }
        const buf = fs.readFileSync(savePath);
        await assertPdf(buf, {
          minPages: 1,
          ...(c.a4 ? { expectedPageSize: { width: 595.28, height: 841.89, tolerance: 8 } } : {})
        });
      }
      return `Converted ${cases.length} format categories to valid PDFs via UI`;
    });

    await runTest('D-T1-02', 'T1', 'Desktop PDF Merge & UI Reorder (.btn-move-down)', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.txtPath, fx.mdPath, fx.pdf1PagePath]);
      const orderCheck = await win.webContents.executeJavaScript(`
        (() => {
          const modeSelVisible = !document.getElementById('outputModeSelector').classList.contains('hidden');
          const mergeChecked = document.getElementById('modeMergeRadio').checked;
          const downBtn = document.querySelector('.btn-move-down[data-index="0"]');
          if (!downBtn) return { ok: false, err: 'Missing .btn-move-down[data-index="0"]' };
          downBtn.click();
          const badges = Array.from(document.querySelectorAll('.badge-order')).map(b => b.textContent.trim());
          const names = Array.from(document.querySelectorAll('.file-item-name')).map(n => n.textContent.trim());
          return { ok: true, modeSelVisible, mergeChecked, badges, names };
        })()
      `);
      if (!orderCheck.ok) throw new Error(orderCheck.err);
      if (!orderCheck.modeSelVisible || !orderCheck.mergeChecked) {
        throw new Error('Output mode selector not visible or merge not defaulted');
      }
      if (orderCheck.names[0] !== 'sample.md' || orderCheck.names[1] !== 'sample.txt') {
        throw new Error(`Reorder failed: ${JSON.stringify(orderCheck.names)}`);
      }
      const savePath = path.join(outDir, 'merged_reordered.pdf');
      saveDialogQueue.push({ canceled: false, filePath: savePath });
      await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(savePath), { minPages: 3 });
      return `Merged reordered queue (${orderCheck.names.join(' -> ')}) into multi-page PDF`;
    });

    await runTest('D-T1-03', 'T1', 'Desktop PDF Optimize & Page Reconfiguration (Letter Landscape)', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdf1PagePath]);
      const optVisible = await win.webContents.executeJavaScript(`!document.getElementById('optimizeBtn').classList.contains('hidden')`);
      if (!optVisible) throw new Error('#optimizeBtn not visible for single PDF');

      const optPath = path.join(outDir, 'optimized.pdf');
      saveDialogQueue.push({ canceled: false, filePath: optPath });
      await win.webContents.executeJavaScript(`document.getElementById('optimizeBtn').click()`);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(optPath), { exactPages: 1 });

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdf1PagePath]);
      const letterPath = path.join(outDir, 'letter_landscape.pdf');
      saveDialogQueue.push({ canceled: false, filePath: letterPath });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardMerge').click();
          document.getElementById('pageSizeSelect').value = 'Letter';
          document.getElementById('orientationSelect').value = 'landscape';
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(letterPath), {
        exactPages: 1,
        expectedPageSize: { width: 792, height: 612, tolerance: 8 }
      });
      return 'Optimize PDF and Letter landscape reconfig verified';
    });

    await runTest('D-T1-04', 'T1', 'Desktop PDF -> DOCX/XLSX/PPTX/TXT, ligature repair & DOCX->PDF round-trip', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfNeutralPath]);

      const docxPath = path.join(outDir, 'neutral_out.docx');
      saveDialogQueue.push({ canceled: false, filePath: docxPath });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardWord').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      await assertDocxContent(fs.readFileSync(docxPath), { mustContain: ['Quarterly Budget 2026'] });

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfNeutralPath]);
      const xlsxPath = path.join(outDir, 'neutral_out.xlsx');
      saveDialogQueue.push({ canceled: false, filePath: xlsxPath });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardExcel').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      await assertXlsxContent(fs.readFileSync(xlsxPath), { mustContain: ['Quarterly Budget 2026'] });

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfNeutralPath]);
      const pptxPath = path.join(outDir, 'neutral_out.pptx');
      saveDialogQueue.push({ canceled: false, filePath: pptxPath });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardPptx').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      await assertPptxContent(fs.readFileSync(pptxPath), { mustContain: ['Quarterly Budget 2026'] });

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfNeutralPath]);
      const txtOutPath = path.join(outDir, 'neutral_out.txt');
      saveDialogQueue.push({ canceled: false, filePath: txtOutPath });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardText').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      const txtBody = fs.readFileSync(txtOutPath, 'utf8');
      if (!txtBody.includes('Quarterly Budget 2026')) {
        throw new Error('TXT output missing expected text');
      }

      const ligTxtBuf = await win.webContents.executeJavaScript(`window.electronAPI.pdfToTxt(${JSON.stringify(fx.pdfLigaturePath)})`);
      const ligTxt = Buffer.from(ligTxtBuf).toString('utf8');
      if (ligTxt.includes('\u0000') || ligTxt.trim().length < 5) {
        throw new Error(`Ligature TXT leaked NUL or returned empty: ${JSON.stringify(ligTxt)}`);
      }
      const ligDocxBuf = await win.webContents.executeJavaScript(`window.electronAPI.pdfToDocx(${JSON.stringify(fx.pdfLigaturePath)})`);
      await assertDocxContent(Buffer.from(ligDocxBuf), { mustContain: ['Report'] });

      await resetUi(win);
      await selectFilesViaUi(win, [docxPath]);
      const roundTripPdf = path.join(outDir, 'roundtrip.pdf');
      saveDialogQueue.push({ canceled: false, filePath: roundTripPdf });
      await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(roundTripPdf), { minPages: 1, textContains: 'Quarterly Budget 2026' });

      return 'DOCX/XLSX/PPTX/TXT + ligature repair + PDF->DOCX->PDF round-trip passed';
    });

    await runTest('D-T1-05', 'T1', 'Desktop PDF -> Page Images (1p PNG/JPG & 2p ZIP)', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdf1PagePath]);
      const p1Png = path.join(outDir, 'page1.png');
      saveDialogQueue.push({ canceled: false, filePath: p1Png });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardPageImages').click();
          document.getElementById('imageFormatSelect').value = 'png';
          document.getElementById('imageDpiSelect').value = '72';
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      await assertPngDimensions(fs.readFileSync(p1Png), 595, 842, 5);

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdf1PagePath]);
      const p1Jpg = path.join(outDir, 'page1.jpg');
      saveDialogQueue.push({ canceled: false, filePath: p1Jpg });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardPageImages').click();
          document.getElementById('imageFormatSelect').value = 'jpg';
          document.getElementById('imageDpiSelect').value = '72';
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      await assertJpg(fs.readFileSync(p1Jpg));

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdf2PagePath]);
      const p2Zip = path.join(outDir, 'pages2.zip');
      saveDialogQueue.push({ canceled: false, filePath: p2Zip });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardPageImages').click();
          document.getElementById('imageFormatSelect').value = 'png';
          document.getElementById('imageDpiSelect').value = '72';
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      const { zip } = await assertZipEntries(fs.readFileSync(p2Zip), ['Pagina_1.png', 'Pagina_2.png']);
      await assertPngDimensions(await zip.files['Pagina_1.png'].async('nodebuffer'), 595, 842, 5);
      await assertPngDimensions(await zip.files['Pagina_2.png'].async('nodebuffer'), 595, 842, 5);
      return '1-page PNG/JPG & 2-page ZIP verified';
    });

    await runTest('D-T1-06', 'T1', 'Desktop PDF -> Embedded Images (1 JPG & 2 mixed ZIP)', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfJpgEmbeddedPath]);
      const singleJpg = path.join(outDir, 'emb_single.jpg');
      saveDialogQueue.push({ canceled: false, filePath: singleJpg });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardExtractImages').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      await assertJpg(fs.readFileSync(singleJpg));

      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfMixedImagesPath]);
      const embZip = path.join(outDir, 'emb_multi.zip');
      saveDialogQueue.push({ canceled: false, filePath: embZip });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardExtractImages').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      const { names } = await assertZipEntries(fs.readFileSync(embZip), [/imagem_1\./, /imagem_2\./]);
      if (names.length !== 2) throw new Error(`Expected 2 images in ZIP, got ${names.length}`);
      return 'Single embedded JPG and 2-image ZIP verified';
    });

    await runTest('D-T1-07', 'T1', 'Desktop Media Transcode (MP4 -> MP3/WAV/MP4 or graceful absent FFmpeg)', async () => {
      if (!fx.mp4Path) {
        const res = await win.webContents.executeJavaScript(`
          (async () => {
            try {
              await window.electronAPI.convertMedia(${JSON.stringify(fx.txtPath)}, { preset: 'extract_audio', format: 'mp3' });
              return { ok: true };
            } catch (e) {
              return { ok: false, msg: e.message || String(e) };
            }
          })()
        `);
        if (res.ok) throw new Error('Expected convertMedia error when FFmpeg unavailable');
        assertSanitizedError(res.msg);
        return 'FFmpeg absent: convertMedia failed cleanly with sanitized message';
      }

      const mediaChecks = [
        { card: 'presetAudioCard', fmt: 'mp3', out: 'media.mp3' },
        { card: 'presetAudioCard', fmt: 'wav', out: 'media.wav' },
        { card: 'presetVideoCard', fmt: 'mp4', out: 'media_out.mp4' }
      ];
      for (const mc of mediaChecks) {
        await resetUi(win);
        await win.webContents.executeJavaScript(`document.getElementById('tabMedia').click()`);
        await selectFilesViaUi(win, [fx.mp4Path]);
        const outPath = path.join(outDir, mc.out);
        saveDialogQueue.push({ canceled: false, filePath: outPath });
        await win.webContents.executeJavaScript(`
          (() => {
            document.getElementById(${JSON.stringify(mc.card)}).click();
            document.getElementById('mediaFormatSelect').value = ${JSON.stringify(mc.fmt)};
            document.getElementById('convertBtn').click();
          })()
        `);
        await waitConversionDone(win);
        assertMediaMagic(fs.readFileSync(outPath), mc.fmt);
      }
      return 'Transcoded MP4 -> MP3, WAV, MP4 with valid magic headers';
    });

    await runTest('D-T1-08', 'T1', 'Desktop Afdian button & external URLs (clean mailto)', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.txtPath]);
      const p = path.join(outDir, 'afdian_step.pdf');
      saveDialogQueue.push({ canceled: false, filePath: p });
      await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitConversionDone(win);

      const hasAfdian = await win.webContents.executeJavaScript(`
        (() => {
          const btn = document.getElementById('openAfdianBtn');
          return !!(btn && btn.offsetParent !== null);
        })()
      `);
      if (!hasAfdian) throw new Error('#openAfdianBtn missing or hidden on Desktop success screen');

      externalCalls.length = 0;
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('openAfdianBtn').click();
          document.getElementById('openBmcBtn').click();
          document.getElementById('openKofiBtn').click();
          document.getElementById('gitStarBtn').click();
          document.getElementById('contactPartnershipBtn').click();
        })()
      `);
      await new Promise(r => setTimeout(r, 150));

      if (!externalCalls.includes('https://afdian.com/a/cscarlinhos')) {
        throw new Error(`shell.openExternal did not receive Afdian URL. Got: ${JSON.stringify(externalCalls)}`);
      }
      if (!externalCalls.some(u => u.includes('buymeacoffee.com/cscarlinhos'))) throw new Error('Missing BMC URL');
      if (!externalCalls.some(u => u.includes('ko-fi.com/cscarlinhos'))) throw new Error('Missing Ko-fi URL');
      if (!externalCalls.includes('https://github.com/Caduzen/uniconversor')) throw new Error('Missing GitHub URL');
      const mailto = externalCalls.find(u => u.startsWith('mailto:cscarlinhos@hotmail.com'));
      if (!mailto) throw new Error('Missing mailto URL');
      if (decodeURIComponent(mailto).includes(LEGACY_NAME)) {
        throw new Error(`mailto subject contains legacy product name: ${mailto}`);
      }
      return 'Desktop Afdian + wallet/GitHub/clean mailto verified';
    });

    await runTest('D-T2-01', 'T2', 'Desktop empty, corrupt & null-byte IPC inputs return sanitized errors', async () => {
      const checks = [
        { label: 'convertToPdf(empty)', expr: `window.electronAPI.convertToPdf(${JSON.stringify(fx.emptyPdfPath)})` },
        { label: 'convertToPdf(corruptDocx)', expr: `window.electronAPI.convertToPdf(${JSON.stringify(fx.corruptDocxPath)})` },
        { label: 'convertToPdf(corruptPng)', expr: `window.electronAPI.convertToPdf(${JSON.stringify(fx.corruptPngPath)})` },
        { label: 'pdfToDocx(empty)', expr: `window.electronAPI.pdfToDocx(${JSON.stringify(fx.emptyPdfPath)})` },
        { label: 'pdfToDocx(corrupt)', expr: `window.electronAPI.pdfToDocx(${JSON.stringify(fx.corruptPdfPath)})` },
        { label: 'pdfExtractImages(corrupt)', expr: `window.electronAPI.pdfExtractImages(${JSON.stringify(fx.corruptPdfPath)})` },
        { label: 'optimizePdf(corrupt)', expr: `window.electronAPI.optimizePdf(new Uint8Array(${JSON.stringify(Array.from(fs.readFileSync(fx.corruptPdfPath)))}))` },
        { label: 'readFileBuffer(nullByte)', expr: `window.electronAPI.readFileBuffer("bad\\u0000.pdf")` },
        { label: 'savePdfFile(nullByte)', expr: `window.electronAPI.savePdfFile("bad\\u0000.pdf", new Uint8Array([1, 2, 3]))` },
        { label: 'openPath(nullByte)', expr: `window.electronAPI.openPath("bad\\u0000.pdf")` },
        { label: 'showItemInFolder(nullByte)', expr: `window.electronAPI.showItemInFolder("bad\\u0000.pdf")` },
        { label: 'joinPath(nullByte)', expr: `window.electronAPI.joinPath("bad\\u0000dir", "a.pdf")` },
        { label: 'joinPath(traversal)', expr: `window.electronAPI.joinPath(${JSON.stringify(fx.dir)}, "..", "escape.pdf")` }
      ];
      for (const c of checks) {
        const res = await win.webContents.executeJavaScript(`
          (async () => {
            try {
              await ${c.expr};
              return { rejected: false };
            } catch (e) {
              return { rejected: true, msg: e && e.message ? e.message : String(e) };
            }
          })()
        `);
        if (!res.rejected) {
          throw new Error(`${c.label} unexpectedly succeeded on invalid input`);
        }
        assertSanitizedError(res.msg);
      }
      return `All ${checks.length} empty/corrupt/null-byte/traversal IPC calls rejected cleanly without raw stack/path leaks`;
    });

    await runTest('D-T2-02', 'T2', 'Desktop encrypted PDF handling (ignoreEncryption: true)', async () => {
      const insp = await win.webContents.executeJavaScript(`window.electronAPI.inspectPdfForImages(${JSON.stringify(fx.pdfEncryptedPath)})`);
      if (!insp || !insp.ok || insp.imageCount < 1) {
        throw new Error(`inspectPdfForImages failed on encrypted PDF: ${JSON.stringify(insp)}`);
      }
      const extRes = await win.webContents.executeJavaScript(`window.electronAPI.pdfExtractImages(${JSON.stringify(fx.pdfEncryptedPath)})`);
      if (!extRes || !extRes.buffer) throw new Error('pdfExtractImages returned empty result on encrypted PDF');
      await assertJpg(Buffer.from(extRes.buffer));

      const encBytes = Array.from(fs.readFileSync(fx.pdfEncryptedPath));
      const optBuf = await win.webContents.executeJavaScript(`window.electronAPI.optimizePdf(new Uint8Array(${JSON.stringify(encBytes)}))`);
      await assertPdf(Buffer.from(optBuf), { exactPages: 1 });
      return 'Encrypted PDF inspected, extracted, and optimized cleanly';
    });

    await runTest('D-T2-03', 'T2', 'Desktop directory rejection & mixed doc+media queue rejection', async () => {
      const dirRes = await win.webContents.executeJavaScript(`
        (async () => {
          try {
            await window.electronAPI.getFileInfo(${JSON.stringify(fx.dir)});
            return { rejected: false };
          } catch (e) {
            return { rejected: true, msg: e && e.message ? e.message : String(e) };
          }
        })()
      `);
      if (!dirRes.rejected) {
        throw new Error('getFileInfo accepted a directory instead of rejecting (!stats.isFile())');
      }

      await resetUi(win);
      const mediaPath = fx.mp4Path || path.join(fx.dir, 'fake_clip.mp4');
      if (!fx.mp4Path) fs.writeFileSync(mediaPath, Buffer.alloc(64));

      openDialogQueue.push({ canceled: false, filePaths: [fx.docxPath, mediaPath] });
      await win.webContents.executeJavaScript(`document.getElementById('selectFileBtn').click()`);
      await new Promise(r => setTimeout(r, 350));
      const queueState = await win.webContents.executeJavaScript(`
        (() => {
          const names = Array.from(document.querySelectorAll('.file-item-name')).map(el => el.textContent.trim());
          const errVisible = !document.getElementById('errorMessage').classList.contains('hidden');
          return { names, errVisible };
        })()
      `);
      const hasDoc = queueState.names.some(n => n.endsWith('.docx'));
      const hasMedia = queueState.names.some(n => n.endsWith('.mp4'));
      if (hasDoc && hasMedia) {
        throw new Error(`Mixed doc+media queue was NOT blocked: ${JSON.stringify(queueState.names)}`);
      }
      if (!queueState.errVisible) {
        throw new Error('Mixed doc+media batch did not show user-visible #errorMessage');
      }

      await resetUi(win);
      await selectFilesViaUi(win, [fx.docxPath]);
      openDialogQueue.push({ canceled: false, filePaths: [mediaPath] });
      await win.webContents.executeJavaScript(`document.getElementById('addMoreFilesBtn').click()`);
      await new Promise(r => setTimeout(r, 350));
      const seqState = await win.webContents.executeJavaScript(`
        (() => {
          const names = Array.from(document.querySelectorAll('.file-item-name')).map(el => el.textContent.trim());
          const errVisible = !document.getElementById('errorMessage').classList.contains('hidden');
          return { names, errVisible };
        })()
      `);
      if (!seqState.errVisible) {
        throw new Error('Sequential .mp4 append after .docx did not show #errorMessage');
      }
      if (!seqState.names.some(n => n.endsWith('.docx')) || seqState.names.some(n => n.endsWith('.mp4'))) {
        throw new Error(`Sequential mixed append corrupted queue state: ${JSON.stringify(seqState.names)}`);
      }

      return 'Directory getFileInfo rejected and both batch & sequential mixed doc+media queues blocked visibly';
    });

    await runTest('D-T2-04', 'T2', 'Desktop openExternal rejects unsafe/lookalike URLs', async () => {
      const badUrls = [
        'javascript:alert(1)',
        'file:///C:/Windows/win.ini',
        'http://localhost:8080',
        'https://evil.example/phish',
        'https://afdian.com.evil.com/a/cscarlinhos',
        'http://afdian.com/a/cscarlinhos',
        'mailto:other@evil.com',
        'https://github.com@evil.com/'
      ];
      externalCalls.length = 0;
      for (const u of badUrls) {
        const res = await win.webContents.executeJavaScript(`
          (async () => {
            try { return await window.electronAPI.openExternal(${JSON.stringify(u)}); }
            catch (_) { return false; }
          })()
        `);
        if (res !== false) {
          throw new Error(`openExternal permitted non-allowlisted URL: ${u}`);
        }
      }
      if (externalCalls.length > 0) {
        throw new Error(`shell.openExternal was called for rejected URLs: ${JSON.stringify(externalCalls)}`);
      }
      return `All ${badUrls.length} unsafe/lookalike openExternal URLs rejected without invoking shell.openExternal`;
    });

    await runTest('D-T2-05', 'T2', 'Desktop DPI pixel accuracy (300/150/72 DPI on A4)', async () => {
      const expected = [
        { dpi: '300', w: 2480, h: 3508, tol: 5 },
        { dpi: '150', w: 1240, h: 1754, tol: 4 },
        { dpi: '72', w: 595, h: 842, tol: 3 }
      ];
      for (const spec of expected) {
        await resetUi(win);
        await selectFilesViaUi(win, [fx.pdf1PagePath]);
        const outImg = path.join(outDir, `dpi_${spec.dpi}.png`);
        saveDialogQueue.push({ canceled: false, filePath: outImg });
        await win.webContents.executeJavaScript(`
          (() => {
            document.getElementById('targetCardPageImages').click();
            document.getElementById('imageFormatSelect').value = 'png';
            document.getElementById('imageDpiSelect').value = ${JSON.stringify(spec.dpi)};
            document.getElementById('convertBtn').click();
          })()
        `);
        await waitConversionDone(win);
        await assertPngDimensions(fs.readFileSync(outImg), spec.w, spec.h, spec.tol);
      }
      return '300 DPI (~2480x3508), 150 DPI (~1240x1754), 72 DPI (~595x842) verified';
    });

    await runTest('D-SEC-02', 'T2', 'Desktop secondary BrowserWindow hardening (renderPdfPagesToImages nodeIntegration=false)', async () => {
      if (secondaryWinPrefs.length === 0) {
        throw new Error('No secondary BrowserWindow was captured during PDF->PageImages rendering');
      }
      for (const prefs of secondaryWinPrefs) {
        if (prefs.nodeIntegration !== false) {
          throw new Error(`Secondary BrowserWindow leaked nodeIntegration=${prefs.nodeIntegration}`);
        }
        if (prefs.contextIsolation !== true) {
          throw new Error(`Secondary BrowserWindow missing contextIsolation=true (got ${prefs.contextIsolation})`);
        }
        if (prefs.sandbox !== true) {
          throw new Error(`Secondary BrowserWindow missing sandbox=true (got ${prefs.sandbox})`);
        }
        if (prefs.webSecurity === false) {
          throw new Error('Secondary BrowserWindow disabled webSecurity');
        }
      }
      return `Verified ${secondaryWinPrefs.length} secondary BrowserWindow(s) with nodeIntegration=false, contextIsolation=true, sandbox=true`;
    });

    await runTest('D-T2-06', 'T2', 'Desktop non-JPEG /FlateDecode embedded image extracts as valid PNG', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.pdfFlateOnlyPath]);
      const outPng = path.join(outDir, 'flate_extracted.png');
      saveDialogQueue.push({ canceled: false, filePath: outPng });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardExtractImages').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      await assertPngDimensions(fs.readFileSync(outPng), 64, 48, 0);
      return 'Extracted /FlateDecode image verified as valid 64x48 PNG';
    });

    await runTest('D-T2-07', 'T2', 'Desktop ODT HTML tag & angle-bracket preservation', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.odtPath]);
      const outPdf = path.join(outDir, 'odt_out.pdf');
      saveDialogQueue.push({ canceled: false, filePath: outPdf });
      await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(outPdf), {
        minPages: 1,
        textContains: ['ODT Heading Verification', 'Hello <world> & 100%', 'MetricAlpha', 'MetricBeta']
      });
      return 'ODT heading, escaped angle brackets, and table cells preserved in PDF';
    });

    await runTest('D-T2-08', 'T2', 'Desktop HTML & SVG script/onload sanitization', async () => {
      for (const [label, filePath, expectedText] of [
        ['HTML', fx.htmlXssPath, 'Safe HTML Heading'],
        ['SVG', fx.svgXssPath, 'Safe Vector Text']
      ]) {
        await resetUi(win);
        await selectFilesViaUi(win, [filePath]);
        const outPdf = path.join(outDir, `sanitized_${label}.pdf`);
        saveDialogQueue.push({ canceled: false, filePath: outPdf });
        await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
        await waitConversionDone(win);
        await assertPdf(fs.readFileSync(outPdf), {
          minPages: 1,
          textContains: expectedText,
          textNotContains: 'PWNED'
        });
      }
      return 'HTML and SVG scripts blocked/stripped without executing payload';
    });

    await runTest('D-T2-09', 'T2', 'Desktop generic PDF->Office without CV boilerplate', async () => {
      const docxXml = await assertDocxContent(
        await win.webContents.executeJavaScript(`window.electronAPI.pdfToDocx(${JSON.stringify(fx.pdfNeutralPath)})`),
        {
          mustContain: ['Quarterly Budget 2026'],
          mustNotContain: ['Foto de Perfil', 'RESUMO PROFISSIONAL', 'lang="pt-BR"']
        }
      );
      if (!docxXml) throw new Error('Empty DOCX XML');
      await assertXlsxContent(
        await win.webContents.executeJavaScript(`window.electronAPI.pdfToXlsx(${JSON.stringify(fx.pdfNeutralPath)})`),
        {
          mustContain: ['Quarterly Budget 2026'],
          mustNotContain: ['Foto de Perfil', 'RESUMO PROFISSIONAL']
        }
      );
      await assertPptxContent(
        await win.webContents.executeJavaScript(`window.electronAPI.pdfToPptx(${JSON.stringify(fx.pdfNeutralPath)})`),
        {
          mustContain: ['Quarterly Budget 2026'],
          mustNotContain: ['Foto de Perfil', 'RESUMO PROFISSIONAL']
        }
      );
      return 'PDF->DOCX/XLSX/PPTX generic output contains zero hardcoded CV boilerplate';
    });

    await runTest('D-T3-01', 'T3', 'Desktop 6-format Merge + 3-file Batch Separate via UI', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.docxPath, fx.xlsxPath, fx.mdPath, fx.pngPath, fx.svgXssPath, fx.pdf1PagePath]);
      const mergeOut = path.join(outDir, 'six_merged.pdf');
      saveDialogQueue.push({ canceled: false, filePath: mergeOut });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('modeMergeRadio').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(mergeOut), { minPages: 6 });

      await resetUi(win);
      await selectFilesViaUi(win, [fx.jsonPath, fx.sqlPath, fx.txtPath]);
      const sepDir = path.join(outDir, 'sep_batch');
      fs.mkdirSync(sepDir, { recursive: true });
      openDialogQueue.push({ canceled: false, filePaths: [sepDir] });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('modeSeparateRadio').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      for (const expectedName of ['sample.pdf', 'sample (2).pdf']) {
        const p = path.join(sepDir, expectedName);
        if (!fs.existsSync(p)) throw new Error(`Missing batch output ${expectedName} in ${sepDir}`);
        await assertPdf(fs.readFileSync(p), { minPages: 1 });
      }
      const filesInSep = fs.readdirSync(sepDir).filter(f => f.endsWith('.pdf'));
      if (filesInSep.length !== 3) throw new Error(`Expected 3 PDFs in batch dir, got ${filesInSep.length}`);
      return '6-format merge & 3-file separate batch verified';
    });

    await runTest('D-T3-02', 'T3', 'Desktop removing last PDF hides #pdfTargetSelector and resets #convertBtnText', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.txtPath, fx.pdf1PagePath]);
      const before = await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardWord').click();
          return {
            pdfShown: !document.getElementById('pdfTargetSelector').classList.contains('hidden'),
            btnText: document.getElementById('convertBtnText').textContent
          };
        })()
      `);
      if (!before.pdfShown) throw new Error('#pdfTargetSelector not visible when PDF in queue');

      await win.webContents.executeJavaScript(`
        (() => {
          const btns = document.querySelectorAll('.btn-micro-remove');
          btns[1].click();
        })()
      `);
      const after = await win.webContents.executeJavaScript(`
        (() => ({
          pdfHidden: document.getElementById('pdfTargetSelector').classList.contains('hidden'),
          btnText: document.getElementById('convertBtnText').textContent
        }))()
      `);
      if (!after.pdfHidden) throw new Error('#pdfTargetSelector stayed visible after last PDF removed');
      if (after.btnText === before.btnText) throw new Error('#convertBtnText did not revert after last PDF removed');
      return 'Removing last PDF hid #pdfTargetSelector and reverted #convertBtnText';
    });

    await runTest('D-T3-03', 'T3', 'Desktop 9-language i18n, aria-label updates, no duplicate bulb, theme cycle', async () => {
      await resetUi(win);
      const langs = ['en', 'pt-BR', 'pt-PT', 'es', 'fr', 'de', 'ru', 'zh-CN', 'ja'];
      const issues = [];
      const ariaEn = await win.webContents.executeJavaScript(`
        (() => {
          const sel = document.getElementById('languageSelect');
          sel.value = 'en';
          sel.dispatchEvent(new Event('change'));
          return {
            gitAria: document.getElementById('gitStarBtn').getAttribute('aria-label') || '',
            themeAria: document.getElementById('themeToggleBtn').getAttribute('aria-label') || '',
            uploadAria: document.getElementById('uploadArea').getAttribute('aria-label') || '',
            afdianAria: (document.getElementById('openAfdianBtn') || {}).getAttribute ? (document.getElementById('openAfdianBtn').getAttribute('aria-label') || '') : ''
          };
        })()
      `);
      if (/Apoiar|Alternar|Selecionar/.test(ariaEn.gitAria + ' ' + ariaEn.themeAria + ' ' + ariaEn.uploadAria)) {
        issues.push(`English aria-labels remained in Portuguese: ${JSON.stringify(ariaEn)}`);
      }

      for (const lang of langs) {
        const snap = await win.webContents.executeJavaScript(`
          (() => {
            const sel = document.getElementById('languageSelect');
            sel.value = ${JSON.stringify(lang)};
            sel.dispatchEvent(new Event('change'));
            return {
              subtitle: (document.getElementById('appSubtitle') || {}).textContent || '',
              hintTitle: (document.getElementById('pdfHintTitle') || {}).textContent || '',
              convertTxt: (document.getElementById('convertBtnText') || {}).textContent || '',
              intlDesc: (document.getElementById('intlDesc') || {}).textContent || ''
            };
          })()
        `);
        if (!snap.subtitle.trim() || !snap.hintTitle.trim() || !snap.intlDesc.trim()) {
          issues.push(`${lang}: empty translated UI field`);
        }
        if (snap.hintTitle.includes('\u{1F4A1}')) {
          issues.push(`${lang}: #pdfHintTitle duplicates bulb emoji (${snap.hintTitle})`);
        }
      }

      const themes = await win.webContents.executeJavaScript(`
        (() => {
          const out = [];
          for (let i = 0; i < 3; i++) {
            document.getElementById('themeToggleBtn').click();
            out.push(document.documentElement.getAttribute('data-theme'));
          }
          return out;
        })()
      `);
      if (!themes.includes('dark') || !themes.includes('light')) {
        issues.push(`Theme toggle failed to cycle dark/light: ${JSON.stringify(themes)}`);
      }

      const legacyLangKey = ['pdf_', 'con', 'verter_lang'].join('');
      const legacyThemeKey = ['pdf_', 'con', 'verter_theme'].join('');
      await win.webContents.executeJavaScript(`
        (() => {
          localStorage.removeItem('uniconversor_lang');
          localStorage.removeItem('uniconversor_theme');
          localStorage.setItem(${JSON.stringify(legacyLangKey)}, 'fr');
          localStorage.setItem(${JSON.stringify(legacyThemeKey)}, 'light');
        })()
      `);
      await win.webContents.reload();
      await win.webContents.executeJavaScript(`
        new Promise((resolve) => {
          const t = () => (document.getElementById('languageSelect') ? resolve() : setTimeout(t, 40));
          t();
        })
      `);
      await new Promise(r => setTimeout(r, 120));
      const mig = await win.webContents.executeJavaScript(`
        ({
          uniLang: localStorage.getItem('uniconversor_lang'),
          uniTheme: localStorage.getItem('uniconversor_theme'),
          domTheme: document.documentElement.getAttribute('data-theme'),
          selLang: (document.getElementById('languageSelect') || {}).value || ''
        })
      `);
      if (mig.uniLang !== 'fr' || mig.selLang !== 'fr' || mig.uniTheme !== 'light' || mig.domTheme !== 'light') {
        issues.push(`Desktop legacy localStorage migration failed: ${JSON.stringify(mig)}`);
      }
      await win.webContents.executeJavaScript(`
        (() => {
          window.__e2ePageErrors = [];
          window.addEventListener('error', (e) => window.__e2ePageErrors.push(e.message || 'error'));
          window.addEventListener('unhandledrejection', (e) => window.__e2ePageErrors.push(String(e.reason || 'rejection')));
          const sel = document.getElementById('languageSelect');
          if (sel) { sel.value = 'pt-BR'; sel.dispatchEvent(new Event('change')); }
        })()
      `);

      const pageErrors = await win.webContents.executeJavaScript(`window.__e2ePageErrors || []`);
      if (consoleErrors.length > 0 || pageErrors.length > 0) {
        issues.push(`Runtime errors: ${[...consoleErrors, ...pageErrors].join(' | ')}`);
      }

      if (issues.length > 0) throw new Error(issues.join('; '));
      return '9 languages, localized aria-labels, zero duplicate bulb, legacy localStorage migration, theme cycle, zero runtime errors';
    });

    await runTest('D-T4-01', 'T4', 'Desktop full multi-step workflow (Merge -> Optimize -> 300 DPI Pages -> Embedded Image)', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.docxPath, fx.mdPath, fx.pngPath]);
      const mergedPath = path.join(outDir, 'wf_merged.pdf');
      saveDialogQueue.push({ canceled: false, filePath: mergedPath });
      await win.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(mergedPath), { minPages: 3 });

      await resetUi(win);
      await selectFilesViaUi(win, [mergedPath]);
      const optPath = path.join(outDir, 'wf_opt.pdf');
      saveDialogQueue.push({ canceled: false, filePath: optPath });
      await win.webContents.executeJavaScript(`document.getElementById('optimizeBtn').click()`);
      await waitConversionDone(win);
      await assertPdf(fs.readFileSync(optPath), { minPages: 3 });

      await resetUi(win);
      await selectFilesViaUi(win, [optPath]);
      const pagesZip = path.join(outDir, 'wf_pages.zip');
      saveDialogQueue.push({ canceled: false, filePath: pagesZip });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardPageImages').click();
          document.getElementById('imageFormatSelect').value = 'png';
          document.getElementById('imageDpiSelect').value = '300';
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      const { zip } = await assertZipEntries(fs.readFileSync(pagesZip), ['Pagina_1.png']);
      const p1 = await assertPngDimensions(await zip.files['Pagina_1.png'].async('nodebuffer'));
      if (p1.width < 2475) {
        throw new Error(`300 DPI page width too low: ${p1.width}px (expected >= 2475px)`);
      }

      await resetUi(win);
      await selectFilesViaUi(win, [optPath]);
      const embOut = path.join(outDir, 'wf_emb.png');
      saveDialogQueue.push({ canceled: false, filePath: embOut });
      await win.webContents.executeJavaScript(`document.getElementById('targetCardExtractImages').click(); document.getElementById('convertBtn').click();`);
      await waitConversionDone(win);
      const embBytes = fs.readFileSync(embOut);
      if (embBytes[0] === 0x50 && embBytes[1] === 0x4B) {
        const { zip: embZip, names: embNames } = await assertZipEntries(embBytes, [/\.(png|jpg)$/i]);
        for (const n of embNames) {
          const eb = await embZip.files[n].async('nodebuffer');
          if (n.endsWith('.png')) await assertPngDimensions(eb);
          else await assertJpg(eb);
        }
      } else if (embBytes[0] === 0xFF && embBytes[1] === 0xD8) {
        await assertJpg(embBytes);
      } else {
        await assertPngDimensions(embBytes);
      }

      return `Full 4-step workflow verified (300 DPI width=${p1.width}px)`;
    });

    await runTest('D-T4-02', 'T4', 'Desktop multi-format separate batch (MD + HTML + CSV + SVG) -> reset', async () => {
      await resetUi(win);
      await selectFilesViaUi(win, [fx.mdPath, fx.htmlXssPath, fx.csvPath, fx.svgXssPath]);
      const t4SepDir = path.join(outDir, 't4_sep_batch');
      fs.mkdirSync(t4SepDir, { recursive: true });
      openDialogQueue.push({ canceled: false, filePaths: [t4SepDir] });
      await win.webContents.executeJavaScript(`
        (() => {
          document.getElementById('modeSeparateRadio').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitConversionDone(win);
      const pdfs = fs.readdirSync(t4SepDir).filter(f => f.endsWith('.pdf'));
      if (pdfs.length !== 4) {
        throw new Error(`Expected 4 PDFs in MD+HTML+CSV+SVG separate batch, got ${pdfs.length}: ${JSON.stringify(pdfs)}`);
      }
      for (const pdfFile of pdfs) {
        await assertPdf(fs.readFileSync(path.join(t4SepDir, pdfFile)), { minPages: 1, textNotContains: 'PWNED' });
      }
      await win.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      await new Promise(r => setTimeout(r, 80));
      const resetState = await win.webContents.executeJavaScript(`
        ({
          uploadVisible: !document.getElementById('uploadArea').classList.contains('hidden'),
          fileManagerHidden: document.getElementById('fileManager').classList.contains('hidden')
        })
      `);
      if (!resetState.uploadVisible || !resetState.fileManagerHidden) {
        throw new Error(`UI did not reset cleanly after batch: ${JSON.stringify(resetState)}`);
      }
      return 'MD + HTML + CSV + SVG separate batch produced 4 sanitized PDFs and reset cleanly';
    });
  } finally {
    if (!win.isDestroyed()) {
      try { win.destroy(); } catch (_) {}
    }
    if (REPORT_PATH) {
      fs.writeFileSync(REPORT_PATH, JSON.stringify({ results }, null, 2), 'utf8');
    }
    app.exit(0);
  }
}

app.whenReady().then(main).catch((err) => {
  record('DESK-FATAL', 'T1', 'Desktop E2E driver startup', 'FAIL', 0, { error: err && err.message ? err.message : String(err) });
  if (REPORT_PATH) fs.writeFileSync(REPORT_PATH, JSON.stringify({ results }, null, 2), 'utf8');
  app.exit(1);
});
