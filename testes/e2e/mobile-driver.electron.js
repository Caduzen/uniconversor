const fs = require('fs');
const path = require('path');
const { app, BrowserWindow, ipcMain, session } = require('electron');
const { PDFDocument } = require('pdf-lib');
const sharp = require('sharp');
const { generateFixtures } = require('./lib/fixtures');
const {
  assertPdf,
  assertPngDimensions,
  assertJpg,
  assertZipEntries
} = require('./lib/validators');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const TMP_ROOT = process.env.UNICONVERSOR_E2E_TMP || require('os').tmpdir();
const REPORT_PATH = process.env.UNICONVERSOR_E2E_REPORT;
const LEGACY_NAME = ['PDF ', 'Con', 'verter'].join('');

app.setPath('userData', path.join(TMP_ROOT, 'mob-userData'));

const results = [];
let bridgeLogs = [];
let iosLogs = [];
let externalFallbacks = [];
let mobRenderErrors = [];
let samplePagePngB64 = '';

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

ipcMain.on('e2e-mob-bridge', (event, payload) => {
  bridgeLogs.push(payload);
  const name = payload.rawFileName || payload.assetFileName || 'out.pdf';
  event.returnValue = `Downloads/${name}`;
});

ipcMain.on('e2e-mob-ios', (event, payload) => {
  iosLogs.push(payload);
  event.returnValue = true;
});

ipcMain.on('e2e-mob-render', async (event, payload) => {
  try {
    const buf = Buffer.from((payload && payload.base64Pdf) || '', 'base64');
    if (buf.length < 32) {
      throw new Error(`Invalid PDF buffer length (${buf.length})`);
    }
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const count = Math.max(1, doc.getPageCount());
    if (payload.mode === 'single') {
      event.returnValue = samplePagePngB64;
    } else {
      const pages = [];
      for (let i = 1; i <= count; i++) {
        pages.push({ page: i, b64: samplePagePngB64 });
      }
      event.returnValue = JSON.stringify(pages);
    }
  } catch (err) {
    mobRenderErrors.push(err && err.message ? err.message : String(err));
    event.returnValue = payload && payload.mode === 'single' ? '' : '[]';
  }
});

async function createMobileWindow(bridgeMode = 'android', width = 390, height = 844, partitionName) {
  const part = partitionName || `persist:e2e-mob-${bridgeMode}-${Date.now()}-${Math.random()}`;
  const ses = session.fromPartition(part.replace(/^persist:/, ''), { cache: false });
  const win = new BrowserWindow({
    width,
    height,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      session: ses,
      preload: path.join(__dirname, 'mobile-preload.js')
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    externalFallbacks.push(url);
    return { action: 'deny' };
  });

  const consoleErrors = [];
  win.webContents.on('console-message', (_e, level, message) => {
    if (level >= 3) consoleErrors.push(message);
  });

  await win.loadFile(path.join(ROOT_DIR, 'mobile', 'www', 'index.html'), {
    query: { bridge: bridgeMode }
  });
  await win.webContents.executeJavaScript('new Promise(r => setTimeout(r, 80))');
  return { win, consoleErrors };
}

async function injectMobileFiles(win, filePaths) {
  const dbg = win.webContents.debugger;
  if (!dbg.isAttached()) {
    dbg.attach('1.3');
  }
  const { root } = await dbg.sendCommand('DOM.getDocument', { depth: -1 });
  const { nodeId } = await dbg.sendCommand('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: '#mobileFileInput'
  });
  if (!nodeId) {
    throw new Error('#mobileFileInput not found in DOM');
  }
  await dbg.sendCommand('DOM.setFileInputFiles', {
    nodeId,
    files: filePaths
  });
  await win.webContents.executeJavaScript(`
    new Promise((resolve) => {
      let tries = 0;
      const tick = () => {
        tries++;
        const fm = document.getElementById('fileManager');
        if ((fm && !fm.classList.contains('hidden')) || tries > 30) resolve();
        else setTimeout(tick, 40);
      };
      tick();
    })
  `);
}

async function waitForSelector(win, selector, timeoutMs = 15000) {
  const ok = await win.webContents.executeJavaScript(`
    new Promise((resolve) => {
      const start = Date.now();
      const check = () => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (el) return resolve(true);
        if (Date.now() - start > ${timeoutMs}) return resolve(false);
        setTimeout(check, 50);
      };
      check();
    })
  `);
  if (!ok) {
    throw new Error(`Timed out waiting for selector: ${selector}`);
  }
}

async function waitForBridgeCall(predicate, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const hit = bridgeLogs.find(predicate);
    if (hit) return hit;
    await new Promise(r => setTimeout(r, 40));
  }
  throw new Error('Timed out waiting for AndroidBridge invocation');
}

async function waitForIosCall(predicate, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const hit = iosLogs.find(predicate);
    if (hit) return hit;
    await new Promise(r => setTimeout(r, 40));
  }
  throw new Error('Timed out waiting for iOSBridge invocation');
}

async function main() {
  samplePagePngB64 = (await sharp({
    create: { width: 120, height: 168, channels: 3, background: { r: 245, g: 247, b: 250 } }
  }).png().toBuffer()).toString('base64');

  const fx = await generateFixtures(path.join(TMP_ROOT, 'mob-fx'));
  let androidWin = null;
  let androidErrors = [];

  try {
    const created = await createMobileWindow('android', 390, 844);
    androidWin = created.win;
    androidErrors = created.consoleErrors;

    await runTest('T2-MOB-01', 'T2', 'Mobile Option B scope honesty (no fake Media or PDF->Office)', async () => {
      const preCheck = await androidWin.webContents.executeJavaScript(`
        (() => {
          const hiddenOrGone = (sel) => {
            const el = document.querySelector(sel);
            if (!el) return true;
            const st = window.getComputedStyle(el);
            return el.classList.contains('hidden') || st.display === 'none' || st.visibility === 'hidden' || el.offsetParent === null;
          };
          const input = document.getElementById('mobileFileInput');
          const accept = input ? (input.getAttribute('accept') || '') : '';
          const sub = (document.getElementById('uploadSubtext') || {}).textContent || '';
          const badges = ['badgeWord', 'badgeSlides', 'badgeImages'].map(id => (document.getElementById(id) || {}).textContent || '').join(' ');
          return {
            tabMediaHidden: hiddenOrGone('#tabMedia'),
            mediaPanelHidden: hiddenOrGone('#mediaOptionsPanel'),
            badgeMediaHidden: hiddenOrGone('#badgeMedia'),
            accept,
            sub,
            badges
          };
        })()
      `);

      const issues = [];
      if (!preCheck.tabMediaHidden) issues.push('#tabMedia is still visible');
      if (!preCheck.mediaPanelHidden) issues.push('#mediaOptionsPanel is visible');
      if (!preCheck.badgeMediaHidden) issues.push('#badgeMedia is still visible');

      const advertised = `${preCheck.accept} ${preCheck.sub} ${preCheck.badges}`;
      for (const bad of ['HEIC', 'HEIF', 'AVIF', 'TIFF', 'MP4', 'MP3']) {
        if (new RegExp(`\\b${bad}\\b`, 'i').test(advertised)) {
          issues.push(`Unsupported format advertised in Mobile UI: ${bad}`);
        }
      }
      if (/\.doc(?![x\w])|\bDOC\b(?!X)/i.test(preCheck.accept + ' ' + preCheck.badges)) {
        issues.push('Unsupported .doc advertised in Mobile UI');
      }
      if (/\.ppt(?![x\w])|\bPPT\b(?!X)/i.test(preCheck.accept + ' ' + preCheck.badges)) {
        issues.push('Unsupported .ppt advertised in Mobile UI');
      }

      await injectMobileFiles(androidWin, [fx.pdf1PagePath]);
      const pdfCheck = await androidWin.webContents.executeJavaScript(`
        (() => {
          const hiddenOrGone = (sel) => {
            const el = document.querySelector(sel);
            if (!el) return true;
            const st = window.getComputedStyle(el);
            return el.classList.contains('hidden') || st.display === 'none' || el.offsetParent === null;
          };
          const sel = document.getElementById('pdfTargetSelector');
          return {
            pdfTargetVisible: !!(sel && !sel.classList.contains('hidden')),
            wordGone: hiddenOrGone('#targetCardWord'),
            excelGone: hiddenOrGone('#targetCardExcel'),
            pptxGone: hiddenOrGone('#targetCardPptx'),
            textGone: hiddenOrGone('#targetCardText')
          };
        })()
      `);
      await androidWin.webContents.executeJavaScript(`document.getElementById('clearAllFilesBtn').click()`);

      if (!pdfCheck.pdfTargetVisible) issues.push('#pdfTargetSelector did not appear for PDF');
      if (!pdfCheck.wordGone || !pdfCheck.excelGone || !pdfCheck.pptxGone || !pdfCheck.textGone) {
        issues.push('Unsupported PDF->Office/TXT target cards still exposed on Mobile');
      }
      if (issues.length > 0) throw new Error(issues.join('; '));
      return 'Option B scope verified: Media and PDF->Office/TXT hidden, accept/badges honest';
    });

    await runTest('T2-MOB-02', 'T2', 'Mobile Docs & Images -> PDF conversion (TXT, MD, HTML, DOCX, XLSX, PPTX, PNG, SVG)', async () => {
      const inputs = [
        fx.txtPath,
        fx.mdPath,
        fx.htmlXssPath,
        fx.docxPath,
        fx.xlsxPath,
        fx.pptxPath,
        fx.pngPath,
        fx.svgXssPath
      ];

      for (const filePath of inputs) {
        bridgeLogs = [];
        await injectMobileFiles(androidWin, [filePath]);
        await androidWin.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
        const call = await waitForBridgeCall(c => c.fn === 'savePdfToDownloads');
        await waitForSelector(androidWin, '#successMessage:not(.hidden)');
        const buf = Buffer.from(call.base64Data, 'base64');
        await assertPdf(buf, { minPages: 1 });
        await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      }
      return `Converted ${inputs.length} Mobile document/image fixtures to valid PDFs`;
    });

    await runTest('T2-MOB-03', 'T2', 'Mobile isOptimizeOnly priority over selectedPdfAction', async () => {
      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.pdf1PagePath]);
      await androidWin.webContents.executeJavaScript(`
        (() => {
          const card = document.getElementById('targetCardPageImages');
          if (card) card.click();
          document.getElementById('optimizeBtn').click();
        })()
      `);
      const call = await waitForBridgeCall(c => c.fn === 'savePdfToDownloads' || c.fn === 'saveFileToDownloads');
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);

      if (call.fn !== 'savePdfToDownloads') {
        throw new Error(`Expected savePdfToDownloads for #optimizeBtn, got ${call.fn} (${call.rawFileName})`);
      }
      if (!/-otimizado\.pdf$/i.test(call.rawFileName || '')) {
        throw new Error(`Expected *-otimizado.pdf filename, got ${call.rawFileName}`);
      }
      await assertPdf(Buffer.from(call.base64Data, 'base64'), { exactPages: 1 });
      return `Optimized PDF saved as ${call.rawFileName} even when to_page_images was selected`;
    });

    await runTest('T2-MOB-04', 'T2', 'Mobile PDF -> Page Images (#imageFormatSelect PNG & JPG, 1p & 2p ZIP, DPI badge)', async () => {
      const badgeText = await androidWin.webContents.executeJavaScript(`(document.getElementById('badgePageImages') || {}).textContent || ''`);
      if (/300\s*DPI/i.test(badgeText)) {
        throw new Error(`#badgePageImages falsely claims 300 DPI: "${badgeText}"`);
      }

      for (const fmt of ['png', 'jpg']) {
        bridgeLogs = [];
        mobRenderErrors = [];
        await injectMobileFiles(androidWin, [fx.pdf1PagePath]);
        await androidWin.webContents.executeJavaScript(`
          (() => {
            document.getElementById('targetCardPageImages').click();
            const sel = document.getElementById('imageFormatSelect');
            sel.value = ${JSON.stringify(fmt)};
            sel.dispatchEvent(new Event('change'));
            document.getElementById('convertBtn').click();
          })()
        `);
        const call1 = await waitForBridgeCall(c => c.fn === 'saveFileToDownloads' || c.fn === 'savePdfToDownloads');
        await waitForSelector(androidWin, '#successMessage:not(.hidden)');
        await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
        if (mobRenderErrors.length > 0) {
          throw new Error(`e2e-mob-render reported error(s): ${mobRenderErrors.join('; ')}`);
        }

        const b1 = Buffer.from(call1.base64Data, 'base64');
        if (fmt === 'png') {
          await assertPngDimensions(b1);
          if (call1.mimeType !== 'image/png') throw new Error(`Expected image/png, got ${call1.mimeType}`);
        } else {
          await assertJpg(b1);
          if (call1.mimeType !== 'image/jpeg') throw new Error(`Expected image/jpeg, got ${call1.mimeType}`);
        }

        bridgeLogs = [];
        mobRenderErrors = [];
        await injectMobileFiles(androidWin, [fx.pdf2PagePath]);
        await androidWin.webContents.executeJavaScript(`
          (() => {
            document.getElementById('targetCardPageImages').click();
            const sel = document.getElementById('imageFormatSelect');
            sel.value = ${JSON.stringify(fmt)};
            sel.dispatchEvent(new Event('change'));
            document.getElementById('convertBtn').click();
          })()
        `);
        const call2 = await waitForBridgeCall(c => c.fn === 'saveFileToDownloads' || c.fn === 'savePdfToDownloads');
        await waitForSelector(androidWin, '#successMessage:not(.hidden)');
        await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
        if (mobRenderErrors.length > 0) {
          throw new Error(`e2e-mob-render reported error(s): ${mobRenderErrors.join('; ')}`);
        }

        if (call2.mimeType !== 'application/zip') {
          throw new Error(`Expected application/zip for 2-page ${fmt}, got ${call2.mimeType}`);
        }
        const { zip } = await assertZipEntries(Buffer.from(call2.base64Data, 'base64'), [`Pagina_1.${fmt}`, `Pagina_2.${fmt}`]);
        const entry1 = await zip.files[`Pagina_1.${fmt}`].async('nodebuffer');
        if (fmt === 'png') await assertPngDimensions(entry1);
        else await assertJpg(entry1);
      }

      return 'Mobile PNG & JPG 1-page and 2-page ZIP outputs verified with honest DPI badge';
    });

    await runTest('T2-MOB-05', 'T2', 'Mobile PDF -> Embedded Images (/FlateDecode PNG & Encrypted PDF)', async () => {
      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.pdfFlateOnlyPath]);
      await androidWin.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardExtractImages').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      const flateCall = await waitForBridgeCall(c => c.fn === 'saveFileToDownloads' || c.fn === 'savePdfToDownloads');
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      await assertPngDimensions(Buffer.from(flateCall.base64Data, 'base64'), 64, 48, 0);

      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.pdfMixedImagesPath]);
      await androidWin.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardExtractImages').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      const mixCall = await waitForBridgeCall(c => c.fn === 'saveFileToDownloads' || c.fn === 'savePdfToDownloads');
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      const { zip } = await assertZipEntries(Buffer.from(mixCall.base64Data, 'base64'), [/\.(png|jpg)$/i]);
      const entryNames = Object.keys(zip.files).filter(k => !zip.files[k].dir);
      if (entryNames.length !== 2) throw new Error(`Expected 2 extracted images in ZIP, got ${entryNames.length}`);
      for (const n of entryNames) {
        const eb = await zip.files[n].async('nodebuffer');
        if (n.endsWith('.png')) await assertPngDimensions(eb);
        else await assertJpg(eb);
      }

      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.pdfEncryptedPath]);
      await androidWin.webContents.executeJavaScript(`
        (() => {
          document.getElementById('targetCardExtractImages').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      const encCall = await waitForBridgeCall(c => c.fn === 'saveFileToDownloads' || c.fn === 'savePdfToDownloads');
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      await assertJpg(Buffer.from(encCall.base64Data, 'base64'));

      return 'Mobile /FlateDecode PNG reconstruction, mixed ZIP, and encrypted PDF extraction verified';
    });

    await runTest('T2-MOB-06', 'T2', 'Mobile Afdian button & external link contracts', async () => {
      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.txtPath]);
      await androidWin.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitForBridgeCall(c => c.fn === 'savePdfToDownloads');
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');

      const hasAfdian = await androidWin.webContents.executeJavaScript(`
        (() => {
          const btn = document.getElementById('openAfdianBtn');
          return !!(btn && btn.offsetParent !== null);
        })()
      `);
      if (!hasAfdian) {
        throw new Error('#openAfdianBtn missing or not visible on Mobile success screen');
      }

      bridgeLogs = [];
      await androidWin.webContents.executeJavaScript(`
        (() => {
          document.getElementById('openAfdianBtn').click();
          document.getElementById('openBmcBtn').click();
          document.getElementById('openKofiBtn').click();
          document.getElementById('contactPartnershipBtn').click();
          document.getElementById('gitStarBtn').click();
        })()
      `);

      const urls = bridgeLogs.filter(c => c.fn === 'openExternalUrl').map(c => c.url);
      if (!urls.includes('https://afdian.com/a/cscarlinhos')) {
        throw new Error(`openExternalUrl missing Afdian URL. Got: ${JSON.stringify(urls)}`);
      }
      if (!urls.some(u => u.includes('buymeacoffee.com/cscarlinhos'))) {
        throw new Error('openExternalUrl missing Buy Me a Coffee URL');
      }
      if (!urls.some(u => u.includes('ko-fi.com/cscarlinhos'))) {
        throw new Error('openExternalUrl missing Ko-fi URL');
      }
      if (!urls.includes('https://github.com/Caduzen/uniconversor')) {
        throw new Error('openExternalUrl missing GitHub URL');
      }
      const mailto = urls.find(u => u.startsWith('mailto:cscarlinhos@hotmail.com'));
      if (!mailto) {
        throw new Error('openExternalUrl missing mailto URL');
      }
      if (decodeURIComponent(mailto).includes(LEGACY_NAME)) {
        throw new Error(`mailto subject still contains legacy name: ${mailto}`);
      }

      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      return 'Mobile Afdian, BMC, Ko-fi, GitHub and clean mailto URLs verified';
    });

    await runTest('T3-I18N-01', 'T3', 'Mobile 9-language i18n completeness & localized multi-file summary', async () => {
      const langs = ['pt-BR', 'pt-PT', 'en', 'es', 'fr', 'de', 'ru', 'zh-CN', 'ja'];
      const requiredIds = [
        'appSubtitle', 'selectFileBtnText', 'convertBtnText', 'pixCardTitle', 'intlDesc',
        'labelImageFormat', 'optImgPng', 'optImgJpg', 'badgePageImages', 'badgeExtractImages'
      ];
      const byLang = {};
      const issues = [];

      for (const lang of langs) {
        const snap = await androidWin.webContents.executeJavaScript(`
          (() => {
            const sel = document.getElementById('languageSelect');
            sel.value = ${JSON.stringify(lang)};
            sel.dispatchEvent(new Event('change'));
            const values = {};
            for (const id of ${JSON.stringify(requiredIds)}) {
              const el = document.getElementById(id);
              values[id] = el ? (el.textContent || '').trim() : '';
            }
            return { htmlLang: document.documentElement.lang, values };
          })()
        `);
        if (snap.htmlLang !== lang) issues.push(`${lang}: html.lang=${snap.htmlLang}`);
        for (const id of requiredIds) {
          const val = snap.values[id];
          if (!val || val.includes('undefined') || val.includes('NaN') || val.includes('\uFFFD')) {
            issues.push(`${lang}: invalid text for #${id}: ${JSON.stringify(val)}`);
          }
        }
        byLang[lang] = snap.values;
      }

      if (byLang['en'].appSubtitle === byLang['pt-BR'].appSubtitle || byLang['ja'].appSubtitle === byLang['en'].appSubtitle) {
        issues.push('Translations did not change across pt-BR / en / ja');
      }
      if (byLang['en'].labelImageFormat === byLang['pt-BR'].labelImageFormat) {
        issues.push('#labelImageFormat not translated to English');
      }

      for (const checkLang of ['en', 'ja']) {
        bridgeLogs = [];
        await androidWin.webContents.executeJavaScript(`
          (() => {
            const sel = document.getElementById('languageSelect');
            sel.value = ${JSON.stringify(checkLang)};
            sel.dispatchEvent(new Event('change'));
          })()
        `);
        await injectMobileFiles(androidWin, [fx.txtPath, fx.mdPath]);
        await androidWin.webContents.executeJavaScript(`
          (() => {
            document.getElementById('modeSeparateRadio').click();
            document.getElementById('convertBtn').click();
          })()
        `);
        await waitForSelector(androidWin, '#successMessage:not(.hidden)');
        const details = await androidWin.webContents.executeJavaScript(`(document.getElementById('successDetails') || {}).textContent || ''`);
        if (details.includes('PDFs gerados')) {
          issues.push(`${checkLang}: #successDetails hardcoded Portuguese: "${details}"`);
        }
        await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      }

      await androidWin.webContents.executeJavaScript(`
        (() => {
          const sel = document.getElementById('languageSelect');
          sel.value = 'pt-BR';
          sel.dispatchEvent(new Event('change'));
        })()
      `);
      if (issues.length > 0) throw new Error(issues.join('; '));
      return 'All 9 languages translated completely including image format labels and multi-file summary';
    });

    await runTest('T3-I18N-02', 'T3', 'Mobile language/theme localStorage persistence & legacy fallback', async () => {
      const legacyLangKey = ['pdf', 'con', 'verter_mobile_lang'].join('');
      const legacyThemeKey = ['pdf', 'con', 'verter_mobile_theme'].join('');
      const { win: migWin } = await createMobileWindow('android', 390, 844);
      let legacyState;
      try {
        await migWin.webContents.executeJavaScript(`
          (() => {
            localStorage.clear();
            localStorage.setItem(${JSON.stringify(legacyLangKey)}, 'fr');
            localStorage.setItem(${JSON.stringify(legacyThemeKey)}, 'light');
          })()
        `);
        await migWin.webContents.reload();
        await migWin.webContents.executeJavaScript('new Promise(r => setTimeout(r, 120))');
        legacyState = await migWin.webContents.executeJavaScript(`
          ({
            lang: document.documentElement.lang,
            theme: document.documentElement.getAttribute('data-theme')
          })
        `);
      } finally {
        if (!migWin.isDestroyed()) migWin.destroy();
      }
      if (legacyState.lang !== 'fr' || legacyState.theme !== 'light') {
        throw new Error(`Mobile legacy localStorage fallback failed: ${JSON.stringify(legacyState)}`);
      }

      const state = await androidWin.webContents.executeJavaScript(`
        (() => {
          const sel = document.getElementById('languageSelect');
          sel.value = 'es';
          sel.dispatchEvent(new Event('change'));
          document.getElementById('themeToggleBtn').click();
          return {
            uniLang: localStorage.getItem('uniconversor_mobile_lang'),
            uniTheme: localStorage.getItem('uniconversor_mobile_theme'),
            keys: Object.keys(localStorage)
          };
        })()
      `);
      if (!state.uniLang || !state.uniTheme) {
        throw new Error(`Expected uniconversor_mobile_lang & uniconversor_mobile_theme in localStorage. Keys: ${JSON.stringify(state.keys)}`);
      }
      return `Legacy fallback (fr/light) + persisted ${state.uniLang} / ${state.uniTheme}`;
    });

    await runTest('T3-UI-01', 'T3', 'Mobile zero horizontal overflow at 360x800 across screens', async () => {
      androidWin.setSize(360, 800);
      await androidWin.webContents.executeJavaScript('new Promise(r => setTimeout(r, 80))');
      const checkOverflow = async (label) => {
        const m = await androidWin.webContents.executeJavaScript(`({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })`);
        if (m.sw > m.cw) {
          throw new Error(`Horizontal overflow on ${label}: scrollWidth=${m.sw} > clientWidth=${m.cw}`);
        }
      };

      await checkOverflow('initial screen');
      await injectMobileFiles(androidWin, [fx.txtPath, fx.docxPath]);
      await checkOverflow('queue screen');
      await androidWin.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      await checkOverflow('success screen');
      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      androidWin.setSize(390, 844);
      return 'scrollWidth <= clientWidth at 360px on initial, queue, and success screens';
    });

    await runTest('T4-MOB-01', 'T4', 'Mobile multi-file merge, reorder, page config, open/share & reset', async () => {
      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.txtPath, fx.mdPath, fx.pngPath]);

      const setup = await androidWin.webContents.executeJavaScript(`
        (() => {
          const modeHidden = document.getElementById('outputModeSelector').classList.contains('hidden');
          const countTxt = document.getElementById('fileCountBadge').textContent;
          const cards = document.querySelectorAll('#fileListScrollable .file-card');
          const thirdUp = cards[2].querySelector('button[aria-label="Mover para cima"]');
          if (thirdUp) thirdUp.click();
          const after1 = document.querySelectorAll('#fileListScrollable .file-card');
          const secondUp = after1[1].querySelector('button[aria-label="Mover para cima"]');
          if (secondUp) secondUp.click();
          const firstName = document.querySelector('#fileListScrollable .file-card .file-item-name').textContent;
          document.getElementById('modeMergeRadio').click();
          document.getElementById('pageSizeSelect').value = 'A4';
          document.getElementById('orientationSelect').value = 'portrait';
          document.getElementById('marginSelect').value = 'compact';
          document.getElementById('convertBtn').click();
          return { modeHidden, countTxt, firstName };
        })()
      `);
      if (setup.modeHidden) throw new Error('#outputModeSelector hidden for 3 files');
      if (setup.firstName !== 'sample.png') throw new Error(`Expected sample.png reordered to #1, got ${setup.firstName}`);

      const saveCall = await waitForBridgeCall(c => c.fn === 'savePdfToDownloads');
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      if (!/-unificado-3-arquivos\.pdf$/.test(saveCall.rawFileName || '')) {
        throw new Error(`Unexpected merged filename: ${saveCall.rawFileName}`);
      }
      await assertPdf(Buffer.from(saveCall.base64Data, 'base64'), {
        minPages: 3,
        expectedPageSize: { width: 595.28, height: 841.89, tolerance: 8 },
        pageIndex: 0
      });

      bridgeLogs = [];
      await androidWin.webContents.executeJavaScript(`
        (() => {
          document.getElementById('openPdfBtn').click();
          document.getElementById('sharePdfBtn').click();
        })()
      `);
      const opened = bridgeLogs.find(c => c.fn === 'openPdfFile');
      const shared = bridgeLogs.find(c => c.fn === 'sharePdfFile');
      if (!opened || !shared || opened.rawFileName !== saveCall.rawFileName || shared.rawFileName !== saveCall.rawFileName) {
        throw new Error('openPdfFile / sharePdfFile not invoked with merged filename');
      }

      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      const resetOk = await androidWin.webContents.executeJavaScript(`!document.getElementById('uploadArea').classList.contains('hidden')`);
      if (!resetOk) throw new Error('#uploadArea did not reappear after #newConversionBtn');
      return 'Merge + reorder + A4 portrait + open/share + reset passed';
    });

    await runTest('T4-MOB-02', 'T4', 'Mobile separate batch + removing last PDF hides #pdfTargetSelector', async () => {
      bridgeLogs = [];
      await injectMobileFiles(androidWin, [fx.pdf1PagePath, fx.txtPath]);
      const pdfWasShown = await androidWin.webContents.executeJavaScript(`!document.getElementById('pdfTargetSelector').classList.contains('hidden')`);
      if (!pdfWasShown) throw new Error('#pdfTargetSelector did not appear with PDF in queue');

      await androidWin.webContents.executeJavaScript(`
        (() => {
          const cards = document.querySelectorAll('#fileListScrollable .file-card');
          cards[0].querySelector('.btn-icon-remove').click();
        })()
      `);
      const pdfHiddenAfter = await androidWin.webContents.executeJavaScript(`document.getElementById('pdfTargetSelector').classList.contains('hidden')`);
      if (!pdfHiddenAfter) throw new Error('#pdfTargetSelector remained visible after removing last PDF');

      await injectMobileFiles(androidWin, [fx.mdPath]);
      await androidWin.webContents.executeJavaScript(`
        (() => {
          document.getElementById('modeSeparateRadio').click();
          document.getElementById('convertBtn').click();
        })()
      `);
      await waitForSelector(androidWin, '#successMessage:not(.hidden)');
      const saveCalls = bridgeLogs.filter(c => c.fn === 'savePdfToDownloads');
      if (saveCalls.length !== 2) {
        throw new Error(`Expected 2 savePdfToDownloads calls in separate mode, got ${saveCalls.length}`);
      }
      for (const sc of saveCalls) {
        await assertPdf(Buffer.from(sc.base64Data, 'base64'), { minPages: 1 });
      }
      const rows = await androidWin.webContents.executeJavaScript(`document.querySelectorAll('#generatedFilesList .generated-file-row').length`);
      if (rows !== 2) throw new Error(`Expected 2 rows in #generatedFilesList, got ${rows}`);
      await androidWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
      return 'Removing last PDF hid #pdfTargetSelector; separate batch generated 2 valid PDFs and rows';
    });

    await runTest('T2-MOB-07', 'T2', 'iOS iOSBridge mode (savePdf, saveFile with mimeType, openUrl)', async () => {
      const { win: iosWin } = await createMobileWindow('ios', 390, 844);
      try {
        iosLogs = [];
        await injectMobileFiles(iosWin, [fx.txtPath]);
        await iosWin.webContents.executeJavaScript(`document.getElementById('convertBtn').click()`);
        const savePdfMsg = await waitForIosCall(m => m && m.action === 'savePdf');
        await waitForSelector(iosWin, '#successMessage:not(.hidden)');
        await assertPdf(Buffer.from(savePdfMsg.base64, 'base64'), { minPages: 1 });

        await iosWin.webContents.executeJavaScript(`
          (() => {
            const btn = document.getElementById('openAfdianBtn');
            if (btn) btn.click();
          })()
        `);
        const afdianMsg = iosLogs.find(m => m && m.action === 'openUrl' && m.url === 'https://afdian.com/a/cscarlinhos');
        if (!afdianMsg) {
          throw new Error(`iOSBridge did not receive openUrl for Afdian. Received: ${JSON.stringify(iosLogs.map(x => x && x.action))}`);
        }

        await iosWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
        iosLogs = [];
        await injectMobileFiles(iosWin, [fx.pdfJpgEmbeddedPath]);
        await iosWin.webContents.executeJavaScript(`
          (() => {
            document.getElementById('targetCardExtractImages').click();
            document.getElementById('convertBtn').click();
          })()
        `);
        const saveFileMsg = await waitForIosCall(m => m && m.action === 'saveFile');
        if (!saveFileMsg.mimeType || saveFileMsg.mimeType !== 'image/jpeg') {
          throw new Error(`Expected iOS saveFile mimeType=image/jpeg, got ${saveFileMsg.mimeType}`);
        }
        await assertJpg(Buffer.from(saveFileMsg.base64, 'base64'));

        await iosWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
        iosLogs = [];
        await injectMobileFiles(iosWin, [fx.pdfFlateOnlyPath]);
        await iosWin.webContents.executeJavaScript(`
          (() => {
            document.getElementById('targetCardExtractImages').click();
            document.getElementById('convertBtn').click();
          })()
        `);
        const savePngMsg = await waitForIosCall(m => m && m.action === 'saveFile');
        if (savePngMsg.mimeType !== 'image/png') {
          throw new Error(`Expected iOS saveFile mimeType=image/png, got ${savePngMsg.mimeType}`);
        }
        await assertPngDimensions(Buffer.from(savePngMsg.base64, 'base64'), 64, 48, 0);

        await iosWin.webContents.executeJavaScript(`document.getElementById('newConversionBtn').click()`);
        iosLogs = [];
        await injectMobileFiles(iosWin, [fx.pdf1PagePath]);
        await iosWin.webContents.executeJavaScript(`
          (() => {
            document.getElementById('targetCardPageImages').click();
            document.getElementById('convertBtn').click();
          })()
        `);
        await new Promise(r => setTimeout(r, 350));
        const iosPageCheck = await iosWin.webContents.executeJavaScript(`
          ({
            successHidden: document.getElementById('successMessage').classList.contains('hidden'),
            toastText: (document.getElementById('toast') || {}).textContent || ''
          })
        `);
        if (!iosPageCheck.successHidden || iosLogs.some(m => m && (m.action === 'savePdf' || m.action === 'saveFile'))) {
          throw new Error('iOS PDF->PageImages fabricated output instead of failing honestly');
        }

        return 'iOSBridge savePdf, saveFile (JPEG & PNG mimeType), honest PageImages refusal, and openUrl (Afdian) verified';
      } finally {
        if (!iosWin.isDestroyed()) iosWin.destroy();
      }
    });

    if (androidErrors.length > 0) {
      record('T3-UI-02', 'T3', 'Mobile runtime console errors check', 'FAIL', 0, {
        error: `Console errors observed: ${androidErrors.join(' | ')}`
      });
    }
  } finally {
    if (androidWin && !androidWin.isDestroyed()) {
      try { androidWin.destroy(); } catch (_) {}
    }
    if (REPORT_PATH) {
      fs.writeFileSync(REPORT_PATH, JSON.stringify({ results }, null, 2), 'utf8');
    }
    app.exit(0);
  }
}

app.whenReady().then(main).catch((err) => {
  record('MOB-FATAL', 'T1', 'Mobile E2E driver startup', 'FAIL', 0, { error: err && err.message ? err.message : String(err) });
  if (REPORT_PATH) fs.writeFileSync(REPORT_PATH, JSON.stringify({ results }, null, 2), 'utf8');
  app.exit(1);
});
