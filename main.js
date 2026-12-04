const { app, BrowserWindow, dialog, ipcMain, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn, execFileSync } = require('child_process');
const { pathToFileURL, fileURLToPath } = require('url');
const zlib = require('zlib');

// Compatibilidade Node 18 (Electron 28) para pacotes modernos (ex: pdf-parse / pdfjs-dist)
if (typeof process.getBuiltinModule !== 'function') {
  process.getBuiltinModule = (id) => {
    try {
      return require(id);
    } catch (_) {
      return undefined;
    }
  };
}

// Prevenção de conflito de Cache / GPUCache no Windows (0x5 Acesso Negado)
if (app && typeof app.setPath === 'function') {
  try {
    const runtimeCacheDir = path.join(os.tmpdir(), `uniconversor-cache-${process.pid}`);
    fs.mkdirSync(runtimeCacheDir, { recursive: true });
    app.setPath('sessionData', runtimeCacheDir);
    app.commandLine.appendSwitch('disk-cache-dir', path.join(runtimeCacheDir, 'disk'));
    app.commandLine.appendSwitch('disable-http-cache');
    app.commandLine.appendSwitch('disable-gpu-program-cache');
    app.commandLine.appendSwitch('disable-gpu-shader-disk-cache');
  } catch (_) {}
}

const {
  PDFDocument,
  PDFName,
  PDFArray,
  PDFDict,
  PDFNumber,
  PDFRawStream,
  PDFHexString,
  PDFString
} = require('pdf-lib');
const mammoth = require('mammoth');
const xlsx = require('xlsx');
const JSZip = require('jszip');

let sharp = null;
try {
  sharp = require('sharp');
} catch (sharpErr) {
  console.warn('Sharp nativo com ABI diferente do Electron, usando motor de imagem Chromium/Electron:', sharpErr.message);
}

let PDFParse = null;
try {
  if (typeof global.DOMMatrix === 'undefined') {
    global.DOMMatrix = class DOMMatrix {
      constructor() { this.a = 1; this.b = 0; this.c = 0; this.d = 1; this.e = 0; this.f = 0; }
    };
  }
  if (typeof global.ImageData === 'undefined') global.ImageData = class ImageData {};
  if (typeof global.Path2D === 'undefined') global.Path2D = class Path2D {};

  const pdfParsePkg = require('pdf-parse');
  PDFParse = pdfParsePkg.PDFParse || pdfParsePkg;
} catch (e) {
  console.warn('pdf-parse não disponível:', e.message);
}

let mainWindow;

// Categorias de extensões suportadas
const FORMAT_CATEGORIES = {
  word: ['.docx', '.doc', '.docm', '.dotx', '.dotm', '.rtf', '.odt'],
  excel: ['.xlsx', '.xls', '.xlsm', '.xlsb', '.ods', '.csv', '.tsv'],
  powerpoint: ['.pptx', '.ppt', '.ppsx', '.pps', '.pptm', '.odp'],
  markdown: ['.md', '.markdown', '.mdown', '.mkd'],
  text: ['.txt', '.note', '.notes', '.log', '.ini', '.cfg', '.conf', '.env', '.sub', '.srt', '.vtt', '.tex'],
  html: ['.html', '.htm', '.xhtml', '.mhtml'],
  code: [
    '.json', '.xml', '.yaml', '.yml', '.toml',
    '.js', '.mjs', '.cjs', '.ts', '.jsx', '.tsx',
    '.py', '.java', '.c', '.cpp', '.h', '.hpp', '.cs',
    '.go', '.rs', '.php', '.rb', '.sql', '.sh', '.ps1', '.bat', '.cmd',
    '.css', '.scss', '.less', '.vue', '.svelte'
  ],
  image: [
    '.jpg', '.jpeg', '.jpe', '.jfif', '.pjpeg', '.pjp',
    '.png', '.webp', '.gif',
    '.heic', '.heif', '.heics', '.heifs',
    '.avif', '.avis',
    '.bmp', '.dib',
    '.tiff', '.tif',
    '.ico', '.cur'
  ],
  vector: ['.svg'],
  pdf: ['.pdf'],
  media: [
    '.mp4', '.mkv', '.avi', '.mov', '.webm', '.flv', '.wmv', '.m4v',
    '.mp3', '.wav', '.m4a', '.aac', '.opus', '.ogg', '.flac', '.wma'
  ]
};

function getFormatCategory(ext) {
  const cleanExt = (ext || '').toLowerCase();
  for (const [category, extensions] of Object.entries(FORMAT_CATEGORIES)) {
    if (extensions.includes(cleanExt)) {
      return category;
    }
  }
  return 'unknown';
}

function getFormatMetadata(ext) {
  const category = getFormatCategory(ext);
  const upperExt = (ext || '').replace('.', '').toUpperCase() || 'ARQUIVO';

  switch (category) {
    case 'word':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Documento de Texto Rico / Word',
        engineLabel: 'Fidelidade 100% Original (Fontes, Tabelas, Cabeçalhos e Paginação)',
        recommendedOrientation: 'auto'
      };
    case 'excel':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Planilha / Dados Tabulares',
        engineLabel: 'Preservação de Tabelas, Células Mescladas, Cores e Formatação',
        recommendedOrientation: 'landscape'
      };
    case 'powerpoint':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Apresentação de Slides',
        engineLabel: 'Fidelidade de Slides 16:9 / 4:3 (Layout, Vetores e Imagens)',
        recommendedOrientation: 'landscape'
      };
    case 'markdown':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Notas Estruturadas / Markdown',
        engineLabel: 'Renderização Rica (Títulos, Listas, Tabelas, Checklists e Código)',
        recommendedOrientation: 'portrait'
      };
    case 'text':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Bloco de Notas / Texto',
        engineLabel: 'Preservação Exata de Quebras, Recuos, Acentos, Tabulações e Emojis',
        recommendedOrientation: 'portrait'
      };
    case 'html':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Página Web / Documento HTML',
        engineLabel: 'Motor Chromium Nativo (CSS, Imagens e Layout Original)',
        recommendedOrientation: 'auto'
      };
    case 'code':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Código-Fonte / Dados Estruturados',
        engineLabel: 'Tipografia Monoespaçada com Numeração de Linhas e Indentação',
        recommendedOrientation: 'portrait'
      };
    case 'image':
    case 'vector':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Imagem / Gráfico Vetorial',
        engineLabel: 'Proporção e Nitidez Originais Preservadas (Auto-Orientação EXIF)',
        recommendedOrientation: 'auto'
      };
    case 'pdf':
      return {
        category,
        badge: 'PDF',
        typeLabel: 'Documento PDF',
        engineLabel: 'Otimização Estrutural sem Perda de Qualidade Visual',
        recommendedOrientation: 'auto'
      };
    case 'media':
      return {
        category,
        badge: upperExt,
        typeLabel: 'Arquivo de Áudio / Vídeo',
        engineLabel: 'Extração e Transcodificação Direta de Mídia (MP3 / MP4)',
        recommendedOrientation: 'auto'
      };
    default:
      return {
        category: 'text',
        badge: upperExt,
        typeLabel: 'Arquivo de Notas / Documento',
        engineLabel: 'Detecção Inteligente de Conteúdo e Codificação de Caracteres',
        recommendedOrientation: 'portrait'
      };
  }
}

const APP_ROOT_DIR = path.resolve(__dirname);
const ALLOWED_EXTERNAL_HOSTS = new Set([
  'github.com',
  'buymeacoffee.com',
  'www.buymeacoffee.com',
  'ko-fi.com',
  'afdian.com'
]);

function assertTrustedIpcSender(event) {
  if (!event || !event.senderFrame || typeof event.senderFrame.url !== 'string') {
    throw new Error('UNTRUSTED_SENDER');
  }
  const frameUrl = event.senderFrame.url;
  if (!frameUrl.startsWith('file://')) {
    throw new Error('UNTRUSTED_SENDER');
  }
  let framePath;
  try {
    framePath = path.resolve(fileURLToPath(frameUrl));
  } catch {
    throw new Error('UNTRUSTED_SENDER');
  }
  const rootPrefix = APP_ROOT_DIR.endsWith(path.sep) ? APP_ROOT_DIR : APP_ROOT_DIR + path.sep;
  const isWin = process.platform === 'win32';
  const normFrame = isWin ? framePath.toLowerCase() : framePath;
  const normPrefix = isWin ? rootPrefix.toLowerCase() : rootPrefix;
  if (!normFrame.startsWith(normPrefix)) {
    throw new Error('UNTRUSTED_SENDER');
  }
}

function normalizeNonEmptyPath(p) {
  if (typeof p !== 'string' || p.length === 0 || p.length >= 32768 || p.includes('\0')) {
    throw new Error('INVALID_PATH');
  }
  return path.resolve(p);
}

function validateExistingFilePath(p) {
  const resolved = normalizeNonEmptyPath(p);
  if (!fs.existsSync(resolved)) {
    throw new Error('Arquivo não encontrado.');
  }
  const stats = fs.statSync(resolved);
  if (!stats.isFile()) {
    throw new Error('INVALID_FILE_TYPE');
  }
  return resolved;
}

function validateExistingPath(p) {
  const resolved = normalizeNonEmptyPath(p);
  if (!fs.existsSync(resolved)) {
    throw new Error('Arquivo não encontrado.');
  }
  const stats = fs.statSync(resolved);
  if (!stats.isFile() && !stats.isDirectory()) {
    throw new Error('INVALID_PATH');
  }
  return resolved;
}

function validateExistingDirectoryPath(p) {
  const resolved = normalizeNonEmptyPath(p);
  if (!fs.existsSync(resolved)) {
    throw new Error('Pasta de destino inválida ou não encontrada.');
  }
  const stats = fs.statSync(resolved);
  if (!stats.isDirectory()) {
    throw new Error('INVALID_PATH');
  }
  return resolved;
}

function validateWritableOutputPath(p) {
  const resolved = normalizeNonEmptyPath(p);
  const parentDir = path.dirname(resolved);
  if (!fs.existsSync(parentDir) || !fs.statSync(parentDir).isDirectory()) {
    throw new Error('INVALID_PATH');
  }
  if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
    throw new Error('INVALID_PATH');
  }
  return resolved;
}

function isValidBinaryPayload(buf) {
  return Buffer.isBuffer(buf) || ArrayBuffer.isView(buf) || buf instanceof ArrayBuffer;
}

function sanitizeErrorMessage(err) {
  const raw = err && err.message ? String(err.message) : String(err || 'Erro inesperado.');
  const firstLine = raw.split(/\r?\n/)[0].trim();
  const preservedCodes = ['FFMPEG_NOT_FOUND', 'INVALID_FILE_TYPE', 'INVALID_PATH', 'NO_EMBEDDED_IMAGES', 'UNTRUSTED_SENDER'];
  for (const code of preservedCodes) {
    if (firstLine === code || firstLine.includes(code)) {
      return code;
    }
  }
  return firstLine
    .replace(/'[A-Za-z]:[\\/][^'\r\n]*'|"[A-Za-z]:[\\/][^"\r\n]*"|`[A-Za-z]:[\\/][^`\r\n]*`/g, "'[arquivo]'")
    .replace(/'\\\\[^'\r\n]*'|"\\\\[^"\r\n]*"|`\\\\[^`\r\n]*`/g, "'[caminho]'")
    .replace(/'\/(?:Users|home|tmp|var|private|mnt|Volumes|opt|etc|root|srv|media)\/[^'\r\n]*'|"\/(?:Users|home|tmp|var|private|mnt|Volumes|opt|etc|root|srv|media)\/[^"\r\n]*"|`\/(?:Users|home|tmp|var|private|mnt|Volumes|opt|etc|root|srv|media)\/[^`\r\n]*`/gi, "'[arquivo]'")
    .replace(/[A-Za-z]:[\\/][^\s"'`<>|]+/g, '[arquivo]')
    .replace(/\\\\[^\s"'`<>|]+/g, '[caminho]')
    .replace(/\/(?:Users|home|tmp|var|private|mnt|Volumes|opt|etc|root|srv|media)\/[^\s"'`<>|]+/gi, '[arquivo]') || 'Erro ao processar solicitação.';
}

function extsFor(...cats) {
  const set = new Set();
  for (const cat of cats) {
    const list = FORMAT_CATEGORIES[cat] || [];
    for (const ext of list) {
      set.add(ext.replace(/^\./, '').toLowerCase());
    }
  }
  return Array.from(set);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 940,
    height: 760,
    minWidth: 380,
    minHeight: 540,
    frame: true,
    titleBarStyle: 'default',
    backgroundColor: '#141625',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const mainPagePath = path.join(__dirname, 'index.html');
  const mainPageUrl = pathToFileURL(mainPagePath).href;
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event, targetUrl) => {
    if (targetUrl !== mainPageUrl) {
      event.preventDefault();
    }
  });

  mainWindow.loadFile(mainPagePath);
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
    for (const win of BrowserWindow.getAllWindows()) {
      try { win.destroy(); } catch {}
    }
    if (process.platform !== 'darwin' && process.env.ELECTRON_RUN_TESTS !== '1') {
      app.quit();
    }
  });
}

app.whenReady().then(() => {
  if (process.env.ELECTRON_RUN_TESTS === '1') {
    return;
  }
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.env.ELECTRON_RUN_TESTS === '1') {
    return;
  }
  if (mainWindow && !mainWindow.isDestroyed()) {
    return;
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Handlers IPC

ipcMain.handle('select-file', async (event) => {
  assertTrustedIpcSender(event);
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [
      {
        name: 'Todos os Arquivos Suportados (Documentos, Mídias e Imagens)',
        extensions: extsFor('word', 'excel', 'powerpoint', 'markdown', 'text', 'html', 'code', 'image', 'vector', 'pdf', 'media')
      },
      { name: 'Word, Notas & Texto Rico', extensions: extsFor('word', 'markdown', 'text') },
      { name: 'Planilhas & Tabelas (Excel, CSV, ODS)', extensions: extsFor('excel') },
      { name: 'Apresentações (PowerPoint, ODP)', extensions: extsFor('powerpoint') },
      { name: 'Fotos, Imagens & Vetores', extensions: extsFor('image', 'vector') },
      { name: 'Vídeo & Áudio (MP4, MKV, MP3, WAV, WhatsApp OPUS)', extensions: extsFor('media') },
      { name: 'Web & Código', extensions: extsFor('html', 'code') },
      { name: 'PDF', extensions: extsFor('pdf') },
      { name: 'Todos os Arquivos (*.*)', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths;
  }
  return [];
});

ipcMain.handle('select-directory', async (event, defaultPath) => {
  assertTrustedIpcSender(event);
  let safeDefaultPath;
  if (typeof defaultPath === 'string' && defaultPath.trim().length > 0 && !defaultPath.includes('\0')) {
    safeDefaultPath = path.resolve(defaultPath);
  }
  const result = await dialog.showOpenDialog(mainWindow, {
    defaultPath: safeDefaultPath,
    properties: ['openDirectory', 'createDirectory']
  });

  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths[0];
  }
  return null;
});

ipcMain.handle('save-pdf', async (event, defaultName) => {
  assertTrustedIpcSender(event);
  const safeDefaultName = typeof defaultName === 'string' && !defaultName.includes('\0') ? path.basename(defaultName) : 'documento.pdf';
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: safeDefaultName,
    filters: [{ name: 'Documento PDF (*.pdf)', extensions: ['pdf'] }]
  });

  if (!result.canceled && result.filePath) {
    return path.normalize(path.resolve(result.filePath));
  }
  return null;
});

ipcMain.handle('save-custom-file', async (event, defaultName, filters) => {
  assertTrustedIpcSender(event);
  const safeDefaultName = typeof defaultName === 'string' && !defaultName.includes('\0') ? path.basename(defaultName) : 'arquivo';
  const safeFilters = Array.isArray(filters) && filters.length > 0
    ? filters.map(f => ({
        name: String(f && f.name ? f.name : 'Arquivo'),
        extensions: Array.isArray(f && f.extensions) ? f.extensions.map(e => String(e).replace(/[^a-zA-Z0-9*]/g, '')) : ['*']
      }))
    : [{ name: 'Todos os Arquivos (*.*)', extensions: ['*'] }];

  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: safeDefaultName,
    filters: safeFilters
  });

  if (!result.canceled && result.filePath) {
    return path.normalize(path.resolve(result.filePath));
  }
  return null;
});

ipcMain.handle('get-file-info', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    const resolvedPath = validateExistingFilePath(filePath);
    const stats = fs.statSync(resolvedPath);
    const name = path.basename(resolvedPath);
    const ext = path.extname(resolvedPath).toLowerCase();
    const size = stats.size;
    const meta = getFormatMetadata(ext);

    return {
      name,
      ext,
      size,
      ...meta
    };
  } catch (error) {
    console.error('Erro ao obter info do arquivo:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('save-pdf-file', async (event, savePath, pdfBuffer) => {
  try {
    assertTrustedIpcSender(event);
    const resolvedSavePath = validateWritableOutputPath(savePath);
    if (!isValidBinaryPayload(pdfBuffer)) {
      throw new Error('INVALID_PAYLOAD');
    }
    const buf = pdfBuffer instanceof ArrayBuffer
      ? Buffer.from(pdfBuffer)
      : Buffer.from(pdfBuffer.buffer, pdfBuffer.byteOffset, pdfBuffer.byteLength);
    fs.writeFileSync(resolvedSavePath, buf);
    return true;
  } catch (error) {
    console.error('Erro ao salvar PDF:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('read-file-buffer', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    const resolvedPath = validateExistingFilePath(filePath);
    return fs.readFileSync(resolvedPath);
  } catch (error) {
    console.error('Erro ao ler arquivo:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('open-path', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    const resolvedPath = validateExistingPath(filePath);
    const err = await shell.openPath(resolvedPath);
    if (err) {
      throw new Error(err);
    }
    return true;
  } catch (error) {
    console.error('Erro ao abrir caminho:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('show-item-in-folder', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    const resolvedPath = validateExistingPath(filePath);
    shell.showItemInFolder(resolvedPath);
    return true;
  } catch (error) {
    console.error('Erro ao mostrar arquivo na pasta:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('open-external', async (event, rawUrl) => {
  assertTrustedIpcSender(event);
  if (typeof rawUrl !== 'string' || rawUrl.length === 0 || rawUrl.length > 2048 || rawUrl.includes('\0')) {
    return false;
  }
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  if (parsed.protocol === 'mailto:') {
    if (parsed.pathname.toLowerCase() === 'cscarlinhos@hotmail.com') {
      await shell.openExternal(parsed.href);
      return true;
    }
    return false;
  }
  if (parsed.protocol === 'https:' && ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
    await shell.openExternal(parsed.href);
    return true;
  }
  return false;
});

ipcMain.handle('get-system-locale', (event) => {
  assertTrustedIpcSender(event);
  return app.getLocale();
});

ipcMain.handle('join-path', (event, ...segments) => {
  assertTrustedIpcSender(event);
  if (!segments.length || segments.some(s => typeof s !== 'string' || s.length === 0 || s.includes('\0'))) {
    throw new Error('INVALID_PATH');
  }
  const base = path.resolve(segments[0]);
  const joined = path.resolve(base, ...segments.slice(1));
  const rel = path.relative(base, joined);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error('INVALID_PATH');
  }
  return joined;
});

ipcMain.handle('optimize-pdf', async (event, pdfBuffer) => {
  try {
    assertTrustedIpcSender(event);
    if (!isValidBinaryPayload(pdfBuffer)) {
      throw new Error('INVALID_PAYLOAD');
    }
    const pdfDoc = await PDFDocument.load(pdfBuffer, { ignoreEncryption: true });

    pdfDoc.setTitle('');
    pdfDoc.setAuthor('');
    pdfDoc.setSubject('');
    pdfDoc.setKeywords([]);
    pdfDoc.setProducer('UniConversor');
    pdfDoc.setCreator('UniConversor');

    const pdfBytes = await pdfDoc.save({
      useObjectStreams: true,
      addDefaultPage: false
    });

    return Buffer.from(pdfBytes);
  } catch (error) {
    console.error('Erro na otimização:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

/**
 * Processa um arquivo PDF existente aplicando reconfiguração proporcional de página
 * (A4, Carta/Letter, Orientação e Margem) quando solicitado pelo usuário.
 */
async function processExistingPdf(filePath, options) {
  const buf = fs.readFileSync(filePath);
  if (!buf || buf.length < 5 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') {
    throw new Error('O arquivo PDF está vazio ou corrompido.');
  }
  const needsPageSize = options.pageSize && options.pageSize !== 'auto';
  const needsOrientation = options.orientation && options.orientation !== 'auto';
  const needsMargin = options.margin && options.margin !== 'default';

  if (!needsPageSize && !needsOrientation && !needsMargin) {
    return buf;
  }

  try {
    const srcDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
    const outDoc = await PDFDocument.create();
    outDoc.setCreator('UniConversor Studio');
    outDoc.setProducer('UniConversor Studio');

    const isLandscape = options.orientation === 'landscape';
    const isLetter = options.pageSize === 'Letter';
    const baseW = isLetter ? 612 : 595.28;
    const baseH = isLetter ? 792 : 841.89;

    const pageCount = srcDoc.getPageCount();
    for (let i = 0; i < pageCount; i++) {
      const srcPage = srcDoc.getPage(i);
      const { width: srcW, height: srcH } = srcPage.getSize();

      let targetW, targetH;
      if (!needsPageSize) {
        targetW = isLandscape ? Math.max(srcW, srcH) : Math.min(srcW, srcH);
        targetH = isLandscape ? Math.min(srcW, srcH) : Math.max(srcW, srcH);
      } else {
        const pageIsLand = isLandscape || (options.orientation === 'auto' && srcW > srcH);
        targetW = pageIsLand ? baseH : baseW;
        targetH = pageIsLand ? baseW : baseH;
      }

      const [embedded] = await outDoc.embedPdf(srcDoc, [i]);
      const newPage = outDoc.addPage([targetW, targetH]);

      const marginMap = { default: 0, compact: 14, none: 0 };
      const m = marginMap[options.margin] !== undefined ? marginMap[options.margin] : 0;
      const availW = targetW - (m * 2);
      const availH = targetH - (m * 2);

      const scale = Math.min(availW / srcW, availH / srcH);
      const drawW = srcW * scale;
      const drawH = srcH * scale;
      const drawX = m + (availW - drawW) / 2;
      const drawY = m + (availH - drawH) / 2;

      newPage.drawPage(embedded, {
        x: drawX,
        y: drawY,
        width: drawW,
        height: drawH
      });
    }

    const saved = await outDoc.save({ useObjectStreams: true });
    return Buffer.from(saved);
  } catch (err) {
    console.warn('Falha ao reformatar PDF existente, mantendo original:', err.message);
    return buf;
  }
}

async function convertSingleFileToPdf(filePath, userOptions = {}) {
  if (!filePath || !fs.existsSync(filePath)) {
    throw new Error('O arquivo selecionado não foi encontrado no disco.');
  }

  const ext = path.extname(filePath).toLowerCase();
  const category = getFormatCategory(ext);
  const options = {
    pageSize: userOptions.pageSize || 'auto',       // 'auto' | 'A4' | 'Letter'
    orientation: userOptions.orientation || 'auto', // 'auto' | 'portrait' | 'landscape'
    margin: userOptions.margin || 'default'         // 'default' | 'compact' | 'none'
  };

  switch (category) {
    case 'image':
      return await convertImageToPDF(filePath, options);

    case 'vector':
      return await convertSvgToPDF(filePath, options);

    case 'word':
      return await convertWordOrRichTextToPDF(filePath, ext, options);

    case 'excel':
      return await convertSpreadsheetToPDF(filePath, ext, options);

    case 'powerpoint':
      return await convertPresentationToPDF(filePath, ext, options);

    case 'markdown':
      return await convertMarkdownToPDF(filePath, options);

    case 'text':
      return await convertNoteTextToPDF(filePath, options);

    case 'html':
      return await convertHtmlFileToPDF(filePath, options);

    case 'code':
      return await convertCodeOrStructuredToPDF(filePath, ext, options);

    case 'pdf':
      return await processExistingPdf(filePath, options);

    default:
      return await convertUnknownFileToPDF(filePath, ext, options);
  }
}

ipcMain.handle('convert-to-pdf', async (event, filePath, userOptions = {}) => {
  try {
    assertTrustedIpcSender(event);
    const resolvedPath = validateExistingFilePath(filePath);
    return await convertSingleFileToPdf(resolvedPath, userOptions);
  } catch (error) {
    console.error('Erro na conversão individual:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('merge-to-single-pdf', async (event, filePaths, userOptions = {}) => {
  try {
    assertTrustedIpcSender(event);
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
      throw new Error('Nenhum arquivo fornecido para unificar.');
    }

    const resolvedPaths = filePaths.map(p => validateExistingFilePath(p));
    const mergedDoc = await PDFDocument.create();

    for (let i = 0; i < resolvedPaths.length; i++) {
      const fPath = resolvedPaths[i];
      const pdfBuf = await convertSingleFileToPdf(fPath, userOptions);
      const subDoc = await PDFDocument.load(pdfBuf, { ignoreEncryption: true });
      const copiedPages = await mergedDoc.copyPages(subDoc, subDoc.getPageIndices());
      copiedPages.forEach(page => mergedDoc.addPage(page));
    }

    const mergedBytes = await mergedDoc.save({ useObjectStreams: true });
    return Buffer.from(mergedBytes);
  } catch (error) {
    console.error('Erro ao mesclar arquivos em PDF único:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

ipcMain.handle('convert-batch-separate', async (event, filePaths, targetDir, userOptions = {}) => {
  try {
    assertTrustedIpcSender(event);
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
      throw new Error('Nenhum arquivo fornecido para conversão em lote.');
    }
    const resolvedPaths = filePaths.map(p => validateExistingFilePath(p));
    const resolvedTargetDir = validateExistingDirectoryPath(targetDir);

    const generatedFiles = [];
    const nameCounts = {};

    for (let i = 0; i < resolvedPaths.length; i++) {
      const fPath = resolvedPaths[i];
      const pdfBuf = await convertSingleFileToPdf(fPath, userOptions);
      const origBase = path.basename(fPath, path.extname(fPath));

      let candidateName = `${origBase}.pdf`;
      if (nameCounts[candidateName]) {
        nameCounts[candidateName]++;
        candidateName = `${origBase} (${nameCounts[candidateName]}).pdf`;
      } else {
        nameCounts[candidateName] = 1;
      }

      const outPath = path.join(resolvedTargetDir, candidateName);
      fs.writeFileSync(outPath, Buffer.from(pdfBuf));
      generatedFiles.push(outPath);
    }

    return {
      targetDir: resolvedTargetDir,
      count: generatedFiles.length,
      files: generatedFiles
    };
  } catch (error) {
    console.error('Erro na conversão de múltiplos arquivos separados:', error);
    throw new Error(sanitizeErrorMessage(error));
  }
});

// Conversões bidirecionais de PDF

/**
 * Reconstrói ligaduras tipográficas (ti, ft, fi, fl) que alguns geradores de PDF
 * mapeiam como caractere nulo (\u0000) sem tabela ToUnicode, e remove caracteres de
 * controle ilegais na especificação XML 1.0 (que causam erro ao abrir no MS Word/PowerPoint/Excel).
 */
function repairPdfLigaturesAndCleanText(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';
  return rawText
    // Ligadura 'ft' em palavras comuns (Software, Microsoft, etc.)
    .replace(/([Ss]o)\x00(ware)/g, '$1ft$2')
    .replace(/([Mm]icroso)\x00/g, '$1ft')
    .replace(/([Cc]ra|[Ss]hi|[Dd]ra|[Ll]i)\x00\b/g, '$1ft')
    // Ligadura 'ti' entre letras ou no início/fim de palavras em português/inglês
    .replace(/([A-Za-zÀ-ÖØ-öø-ÿ])\x00([A-Za-zÀ-ÖØ-öø-ÿ])/g, '$1ti$2')
    .replace(/(^|[\s(\["'“‘/-])\x00([A-Za-zÀ-ÖØ-öø-ÿ]{2,})/g, '$1ti$2')
    .replace(/([A-Za-zÀ-ÖØ-öø-ÿ]{2,})\x00(?=[\s.,;:!?)}\]'"”’/-]|$)/g, '$1ti')
    // Remove quaisquer bytes nulos ou caracteres de controle XML 1.0 ilegais remanescentes
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, '')
    // Remove marcadores "-- 1 of 2 --" adicionados por algumas versões do pdf-parse
    .replace(/^\s*--\s*\d+\s+of\s+\d+\s*--\s*$/gm, '');
}

function escapeXmlStrict(str) {
  return repairPdfLigaturesAndCleanText(String(str || ''))
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function extractTextFromPdf(pdfPath) {
  const buf = fs.readFileSync(pdfPath);
  if (!buf || buf.length < 5 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') {
    throw new Error('O arquivo PDF está vazio ou corrompido.');
  }
  if (PDFParse) {
    try {
      const parser = new PDFParse({ data: buf });
      const res = await parser.getText();
      if (res && (res.text || (res.pages && res.pages.length > 0))) {
        const rawPages = (res.pages && res.pages.length > 0) ? res.pages.map(p => p.text || '') : [res.text || ''];
        const pages = rawPages.map(p => repairPdfLigaturesAndCleanText(p).trim()).filter(p => p.length > 0);
        const finalPages = pages.length > 0 ? pages : [repairPdfLigaturesAndCleanText(res.text || '')];
        return { text: finalPages.join('\n\n'), pages: finalPages };
      }
    } catch (e) {
      console.warn('PDFParse falhou, ativando extrator nativo de fluxos PDF:', e.message);
    }
  }

  // Fallback nativo Node/zlib (funciona mesmo dentro de pacotes .asar sem worker externo)
  try {
    const zlib = require('zlib');
    const rawStr = buf.toString('latin1');
    const textChunks = [];
    const extractFromTextStream = (s) => {
      const tj = s.match(/\(([^()]{1,400})\)\s*Tj/g) || [];
      tj.forEach(m => {
        const clean = repairPdfLigaturesAndCleanText(
          m.replace(/^\(/, '').replace(/\)\s*Tj$/, '').replace(/\\([()\\])/g, '$1')
        );
        if (clean.trim()) textChunks.push(clean);
      });
      const tjArr = s.match(/\[(.*?)\]\s*TJ/g) || [];
      tjArr.forEach(m => {
        const sub = m.match(/\(([^()]+)\)/g);
        if (sub) {
          const line = repairPdfLigaturesAndCleanText(sub.map(x => x.slice(1, -1)).join(''));
          if (line.trim()) textChunks.push(line);
        }
      });
    };

    extractFromTextStream(rawStr);
    const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
    let match;
    while ((match = streamRegex.exec(rawStr)) !== null) {
      try {
        const streamBuf = Buffer.from(match[1], 'latin1');
        const inflated = zlib.inflateSync(streamBuf).toString('latin1');
        extractFromTextStream(inflated);
      } catch (_) {}
    }

    const joined = textChunks.join('\n').trim();
    if (joined.length > 0) {
      return { text: joined, pages: [joined] };
    }
  } catch (_) {}

  return { text: '', pages: [''] };
}

function getPdfStreamFilters(dict, context) {
  const filterObj = context.lookup(dict.get(PDFName.of('Filter')));
  if (!filterObj) return [];
  if (filterObj instanceof PDFArray) {
    return filterObj.asArray().map(item => {
      const resolved = context.lookup(item);
      return resolved ? resolved.toString() : '';
    }).filter(Boolean);
  }
  return [filterObj.toString()];
}

function readPdfNumeric(dict, key, context, fallback = 0) {
  const val = context.lookup(dict.get(PDFName.of(key)));
  if (!val) return fallback;
  if (typeof val.asNumber === 'function') return val.asNumber();
  const parsed = parseInt(val.toString(), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function undoPngPredictor(raw, rowBytes, bpp) {
  const stride = rowBytes + 1;
  const rowCount = Math.floor(raw.length / stride);
  if (rowCount <= 0 || rowBytes <= 0) return raw;
  const out = Buffer.alloc(rowCount * rowBytes);
  for (let row = 0; row < rowCount; row++) {
    const srcOffset = row * stride;
    const dstOffset = row * rowBytes;
    const filterType = raw[srcOffset];
    for (let i = 0; i < rowBytes; i++) {
      const x = raw[srcOffset + 1 + i];
      const a = i >= bpp ? out[dstOffset + i - bpp] : 0;
      const b = row > 0 ? out[dstOffset - rowBytes + i] : 0;
      const c = (row > 0 && i >= bpp) ? out[dstOffset - rowBytes + i - bpp] : 0;
      let recon = x;
      if (filterType === 1) recon = (x + a) & 0xFF;
      else if (filterType === 2) recon = (x + b) & 0xFF;
      else if (filterType === 3) recon = (x + Math.floor((a + b) / 2)) & 0xFF;
      else if (filterType === 4) recon = (x + paethPredictor(a, b, c)) & 0xFF;
      out[dstOffset + i] = recon;
    }
  }
  return out;
}

function undoTiffPredictor(raw, width, height, channels) {
  const rowBytes = width * channels;
  if (raw.length < rowBytes * height) return raw;
  const out = Buffer.from(raw);
  for (let row = 0; row < height; row++) {
    const base = row * rowBytes;
    for (let col = channels; col < rowBytes; col++) {
      out[base + col] = (out[base + col] + out[base + col - channels]) & 0xFF;
    }
  }
  return out;
}

function readDecodeParms(dict, context) {
  let dp = context.lookup(dict.get(PDFName.of('DecodeParms')));
  if (dp instanceof PDFArray) {
    dp = context.lookup(dp.get(0));
  }
  if (!dp || typeof dp.get !== 'function') return null;
  return {
    predictor: readPdfNumeric(dp, 'Predictor', context, 1),
    colors: readPdfNumeric(dp, 'Colors', context, 0),
    columns: readPdfNumeric(dp, 'Columns', context, 0),
    bpc: readPdfNumeric(dp, 'BitsPerComponent', context, 0)
  };
}

function resolvePdfColorSpace(csObj, context) {
  const resolved = context.lookup(csObj);
  if (!resolved) return { channels: 3, isCmyk: false, palette: null, baseChannels: 3 };
  if (!(resolved instanceof PDFArray)) {
    const name = resolved.toString();
    if (name === '/DeviceGray' || name === '/CalGray') return { channels: 1, isCmyk: false, palette: null, baseChannels: 1 };
    if (name === '/DeviceCMYK') return { channels: 4, isCmyk: true, palette: null, baseChannels: 4 };
    return { channels: 3, isCmyk: false, palette: null, baseChannels: 3 };
  }
  const arr = resolved.asArray();
  const csName = context.lookup(arr[0])?.toString() || '';
  if (csName === '/ICCBased' && arr[1]) {
    const iccStream = context.lookup(arr[1]);
    const n = iccStream && iccStream.dict ? readPdfNumeric(iccStream.dict, 'N', context, 3) : 3;
    return { channels: n, isCmyk: n === 4, palette: null, baseChannels: n };
  }
  if (csName === '/CalGray') return { channels: 1, isCmyk: false, palette: null, baseChannels: 1 };
  if (csName === '/CalRGB') return { channels: 3, isCmyk: false, palette: null, baseChannels: 3 };
  if (csName === '/Indexed' && arr.length >= 4) {
    const baseInfo = resolvePdfColorSpace(arr[1], context);
    const lookupObj = context.lookup(arr[3]);
    let palette = null;
    if (lookupObj instanceof PDFRawStream && lookupObj.contents) {
      const pFilters = getPdfStreamFilters(lookupObj.dict, context);
      if (pFilters.length === 1 && pFilters[0] === '/FlateDecode') {
        try { palette = zlib.inflateSync(Buffer.from(lookupObj.contents)); } catch (_) { palette = null; }
      } else if (pFilters.length === 0) {
        palette = Buffer.from(lookupObj.contents);
      }
    } else if (lookupObj instanceof PDFHexString || lookupObj instanceof PDFString) {
      palette = Buffer.from(lookupObj.asBytes());
    }
    return {
      channels: baseInfo.channels,
      isCmyk: baseInfo.isCmyk,
      palette,
      baseChannels: baseInfo.channels
    };
  }
  return { channels: 3, isCmyk: false, palette: null, baseChannels: 3 };
}

function applyPdfPredictorIfNeeded(raw, dp, defaultColors, defaultColumns, bpc) {
  if (!dp || dp.predictor <= 1) return raw;
  const colors = dp.colors > 0 ? dp.colors : defaultColors;
  const columns = dp.columns > 0 ? dp.columns : defaultColumns;
  const effBpc = dp.bpc > 0 ? dp.bpc : bpc;
  if (dp.predictor >= 10) {
    const rowBytes = Math.ceil((columns * colors * effBpc) / 8);
    const bpp = Math.max(1, Math.ceil((colors * effBpc) / 8));
    return undoPngPredictor(raw, rowBytes, bpp);
  }
  if (dp.predictor === 2 && effBpc === 8) {
    const height = Math.floor(raw.length / Math.max(1, columns * colors));
    return undoTiffPredictor(raw, columns, height, colors);
  }
  return raw;
}

function hasPngMagic(buf) {
  return buf && buf.length >= 8 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47 &&
    buf[4] === 0x0D && buf[5] === 0x0A && buf[6] === 0x1A && buf[7] === 0x0A;
}

async function extractSinglePdfImageObject(obj, context) {
  if (!(obj instanceof PDFRawStream) || !obj.contents) return null;
  const subtype = context.lookup(obj.dict.get(PDFName.of('Subtype')));
  if (!subtype || subtype.toString() !== '/Image') return null;

  const imageMask = context.lookup(obj.dict.get(PDFName.of('ImageMask')));
  if (imageMask && imageMask.toString() === 'true') return null;

  const width = readPdfNumeric(obj.dict, 'Width', context, 0);
  const height = readPdfNumeric(obj.dict, 'Height', context, 0);
  const bpc = readPdfNumeric(obj.dict, 'BitsPerComponent', context, 8);
  const filters = getPdfStreamFilters(obj.dict, context);

  if (filters.length === 1 && filters[0] === '/DCTDecode') {
    return { ext: 'jpg', mime: 'image/jpeg', data: Buffer.from(obj.contents), width, height };
  }
  if (filters.length === 2 && filters[0] === '/FlateDecode' && filters[1] === '/DCTDecode') {
    const jpgBuf = zlib.inflateSync(Buffer.from(obj.contents));
    return { ext: 'jpg', mime: 'image/jpeg', data: jpgBuf, width, height };
  }
  if (filters.length === 1 && filters[0] === '/JPXDecode') {
    return { ext: 'jp2', mime: 'image/jp2', data: Buffer.from(obj.contents), width, height };
  }

  if (filters.length === 0 || (filters.length === 1 && filters[0] === '/FlateDecode')) {
    let raw = filters[0] === '/FlateDecode'
      ? zlib.inflateSync(Buffer.from(obj.contents))
      : Buffer.from(obj.contents);

    if (hasPngMagic(raw)) {
      return { ext: 'png', mime: 'image/png', data: raw, width, height };
    }

    if (!sharp || width <= 0 || height <= 0 || bpc !== 8) {
      return null;
    }

    const csInfo = resolvePdfColorSpace(obj.dict.get(PDFName.of('ColorSpace')), context);
    const dp = readDecodeParms(obj.dict, context);
    const encodedColors = csInfo.palette ? 1 : csInfo.channels;
    raw = applyPdfPredictorIfNeeded(raw, dp, encodedColors, width, bpc);

    if (csInfo.palette) {
      const pixelCount = width * height;
      if (raw.length < pixelCount) return null;
      const baseCh = csInfo.baseChannels || 3;
      const expanded = Buffer.alloc(pixelCount * baseCh);
      const pal = csInfo.palette;
      for (let i = 0; i < pixelCount; i++) {
        const idx = raw[i] * baseCh;
        for (let c = 0; c < baseCh; c++) {
          expanded[i * baseCh + c] = idx + c < pal.length ? pal[idx + c] : 0;
        }
      }
      raw = expanded;
    }

    let channels = csInfo.channels;
    let isCmyk = csInfo.isCmyk;

    const sMaskObj = context.lookup(obj.dict.get(PDFName.of('SMask')));
    if (sMaskObj instanceof PDFRawStream && sMaskObj.contents && channels === 3 && !isCmyk) {
      try {
        const maskFilters = getPdfStreamFilters(sMaskObj.dict, context);
        if (maskFilters.length === 0 || (maskFilters.length === 1 && maskFilters[0] === '/FlateDecode')) {
          let maskRaw = maskFilters[0] === '/FlateDecode'
            ? zlib.inflateSync(Buffer.from(sMaskObj.contents))
            : Buffer.from(sMaskObj.contents);
          const maskDp = readDecodeParms(sMaskObj.dict, context);
          maskRaw = applyPdfPredictorIfNeeded(maskRaw, maskDp, 1, width, 8);
          if (maskRaw.length >= width * height && raw.length >= width * height * 3) {
            const rgba = Buffer.alloc(width * height * 4);
            for (let p = 0; p < width * height; p++) {
              rgba[p * 4] = raw[p * 3];
              rgba[p * 4 + 1] = raw[p * 3 + 1];
              rgba[p * 4 + 2] = raw[p * 3 + 2];
              rgba[p * 4 + 3] = maskRaw[p];
            }
            raw = rgba;
            channels = 4;
          }
        }
      } catch (_) {}
    }

    const expectedLen = width * height * channels;
    if (raw.length < expectedLen) return null;
    const pixelBuf = raw.subarray(0, expectedLen);

    let pngBuf;
    if (isCmyk && channels === 4) {
      pngBuf = await sharp(pixelBuf, { raw: { width, height, channels: 4 } })
        .pipelineColourspace('cmyk')
        .toColourspace('srgb')
        .png()
        .toBuffer();
    } else if (channels === 1 || channels === 3 || channels === 4) {
      pngBuf = await sharp(pixelBuf, { raw: { width, height, channels } })
        .png()
        .toBuffer();
    } else {
      return null;
    }

    return { ext: 'png', mime: 'image/png', data: pngBuf, width, height };
  }

  return null;
}

async function extractPdfImages(pdfPath) {
  const images = [];
  try {
    const bytes = fs.readFileSync(pdfPath);
    const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    for (const [, obj] of pdfDoc.context.enumerateIndirectObjects()) {
      try {
        const extracted = await extractSinglePdfImageObject(obj, pdfDoc.context);
        if (extracted) {
          images.push(extracted);
        }
      } catch (imgErr) {
        console.warn('Imagem embutida ignorada:', imgErr.message);
      }
    }
  } catch (err) {
    console.warn('Extração de imagens embutidas do PDF:', err.message);
  }
  return images;
}

function computeImageEmus(widthPx, heightPx, maxWidthEmu = 4500000, maxHeightEmu = 5000000) {
  const w = widthPx > 0 ? widthPx : 400;
  const h = heightPx > 0 ? heightPx : 300;
  let cx = Math.round(w * 9525);
  let cy = Math.round(h * 9525);
  if (cx > maxWidthEmu) {
    const ratio = maxWidthEmu / cx;
    cx = maxWidthEmu;
    cy = Math.round(cy * ratio);
  }
  if (cy > maxHeightEmu) {
    const ratio = maxHeightEmu / cy;
    cy = maxHeightEmu;
    cx = Math.round(cx * ratio);
  }
  return { cx: Math.max(457200, cx), cy: Math.max(457200, cy) };
}

async function convertPdfToDocx(pdfPath) {
  const { pages } = await extractTextFromPdf(pdfPath);
  const allImages = await extractPdfImages(pdfPath);
  const embeddableImages = allImages.filter(img => img.ext === 'jpg' || img.ext === 'jpeg' || img.ext === 'png');
  const zip = new JSZip();

  const seenExts = new Map();
  let imageDocRels = '';
  embeddableImages.forEach((img, idx) => {
    const ext = img.ext === 'jpg' ? 'jpeg' : img.ext;
    seenExts.set(ext, img.mime);
    const rId = `rIdImg${idx + 1}`;
    const targetName = `media/image${idx + 1}.${ext}`;
    imageDocRels += `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${targetName}"/>`;
    zip.file(`word/${targetName}`, img.data);
  });

  let imageContentTypes = '';
  for (const [ext, mime] of seenExts.entries()) {
    imageContentTypes += `<Default Extension="${ext}" ContentType="${mime}"/>`;
  }

  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  ${imageContentTypes}
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`);

  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

  zip.file('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  ${imageDocRels}
</Relationships>`);

  zip.file('word/styles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:color w:val="1E293B"/></w:rPr></w:rPrDefault>
    <w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault>
  </w:docDefaults>
</w:styles>`);

  let bodyXml = '';

  for (let pIdx = 0; pIdx < pages.length; pIdx++) {
    const rawLines = pages[pIdx].split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      const lineClean = escapeXmlStrict(line);
      const isHeaderSection = line.length >= 3 && line.length <= 70 && line === line.toUpperCase() && /\p{L}/u.test(line);
      const isBullet = /^[•·▪▸\-*]\s+/.test(line);

      if (isHeaderSection) {
        bodyXml += `
        <w:p>
          <w:pPr>
            <w:spacing w:before="240" w:after="80"/>
            <w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="CBD5E1"/></w:pBdr>
          </w:pPr>
          <w:r>
            <w:rPr><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/><w:color w:val="0F172A"/></w:rPr>
            <w:t>${lineClean}</w:t>
          </w:r>
        </w:p>`;
      } else if (isBullet) {
        bodyXml += `
        <w:p>
          <w:pPr><w:ind w:left="280" w:hanging="140"/><w:spacing w:before="20" w:after="40"/></w:pPr>
          <w:r><w:rPr><w:color w:val="1E293B"/></w:rPr><w:t>${lineClean}</w:t></w:r>
        </w:p>`;
      } else {
        bodyXml += `
        <w:p>
          <w:pPr><w:spacing w:before="20" w:after="60"/></w:pPr>
          <w:r><w:rPr><w:color w:val="1E293B"/></w:rPr><w:t>${lineClean}</w:t></w:r>
        </w:p>`;
      }
    }

    if (pIdx < pages.length - 1) {
      bodyXml += `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
    }
  }

  embeddableImages.forEach((img, idx) => {
    const { cx, cy } = computeImageEmus(img.width, img.height);
    const rId = `rIdImg${idx + 1}`;
    const docPrId = idx + 1;
    bodyXml += `
    <w:p>
      <w:pPr><w:jc w:val="center"/><w:spacing w:before="140" w:after="140"/></w:pPr>
      <w:r>
        <w:drawing>
          <wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
            <wp:extent cx="${cx}" cy="${cy}"/>
            <wp:docPr id="${docPrId}" name="Embedded Image ${idx + 1}"/>
            <wp:cNvGraphicFramePr/>
            <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
              <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                  <pic:nvPicPr>
                    <pic:cNvPr id="${docPrId}" name="Image ${idx + 1}"/>
                    <pic:cNvPicPr/>
                  </pic:nvPicPr>
                  <pic:blipFill>
                    <a:blip r:embed="${rId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>
                    <a:stretch><a:fillRect/></a:stretch>
                  </pic:blipFill>
                  <pic:spPr>
                    <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
                    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                  </pic:spPr>
                </pic:pic>
              </a:graphicData>
            </a:graphic>
          </wp:inline>
        </w:drawing>
      </w:r>
    </w:p>`;
  });

  if (!bodyXml) {
    bodyXml = `<w:p><w:r><w:t xml:space="preserve"> </w:t></w:r></w:p>`;
  }

  zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/>
    </w:sectPr>
  </w:body>
</w:document>`);

  const bytes = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  return Buffer.from(bytes);
}

async function convertPdfToXlsx(pdfPath) {
  const { pages } = await extractTextFromPdf(pdfPath);
  const wb = xlsx.utils.book_new();

  pages.forEach((pageText, idx) => {
    const cleanPage = repairPdfLigaturesAndCleanText(pageText);
    const lines = cleanPage.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const dataRows = [];
    let maxCols = 2;

    lines.forEach((line, lineIdx) => {
      if (line.includes('\t')) {
        const parts = line.split(/\t+/).map(p => p.trim());
        maxCols = Math.max(maxCols, parts.length);
        dataRows.push(parts);
      } else if (line.includes('|')) {
        const parts = line.split('|').map(p => p.trim());
        maxCols = Math.max(maxCols, parts.length);
        dataRows.push(parts);
      } else {
        dataRows.push([lineIdx + 1, line]);
      }
    });

    const hasDelimited = dataRows.some(r => typeof r[0] === 'string' || r.length > 2);
    const header = hasDelimited
      ? Array.from({ length: maxCols }, (_, cIdx) => `Coluna ${cIdx + 1}`)
      : ['#', 'Conteúdo'];
    const rows = [header, ...dataRows];

    const ws = xlsx.utils.aoa_to_sheet(rows.length > 0 ? rows : [['', '']]);
    ws['!cols'] = hasDelimited
      ? Array.from({ length: maxCols }, () => ({ wch: 32 }))
      : [{ wch: 10 }, { wch: 95 }];
    xlsx.utils.book_append_sheet(wb, ws, `Pagina_${idx + 1}`);
  });

  const bytes = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return Buffer.from(bytes);
}

async function convertPdfToPptx(pdfPath) {
  const { pages } = await extractTextFromPdf(pdfPath);
  const allImages = await extractPdfImages(pdfPath);
  const embeddableImages = allImages.filter(img => img.ext === 'jpg' || img.ext === 'jpeg' || img.ext === 'png');
  const zip = new JSZip();
  const photo = embeddableImages.length > 0 ? embeddableImages[0] : null;

  const slides = [];
  pages.forEach((pageText) => {
    const pageLines = pageText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    for (let i = 0; i < pageLines.length; i += 12) {
      slides.push(pageLines.slice(i, i + 12));
    }
  });
  if (slides.length === 0) slides.push(['PDF']);

  let ctSlideOverrides = '';
  slides.forEach((_, i) => {
    ctSlideOverrides += `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`;
  });

  let imageContentTypes = '';
  const photoExt = photo ? (photo.ext === 'jpg' ? 'jpeg' : photo.ext) : '';
  if (photo) {
    imageContentTypes = `<Default Extension="${photoExt}" ContentType="${photo.mime}"/>`;
    zip.file(`ppt/media/image1.${photoExt}`, photo.data);
  }

  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  ${imageContentTypes}
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.theme+xml"/>
  ${ctSlideOverrides}
</Types>`);

  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`);

  let sldIdLst = '';
  let presRels = `
  <Relationship Id="rIdMaster1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rIdTheme1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>`;

  slides.forEach((_, i) => {
    sldIdLst += `<p:sldId id="${256 + i}" r:id="rIdSlide${i + 1}"/>`;
    presRels += `<Relationship Id="rIdSlide${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`;
  });

  zip.file('ppt/presentation.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rIdMaster1"/></p:sldMasterIdLst>
  <p:sldIdLst>${sldIdLst}</p:sldIdLst>
  <p:sldSz cx="12192000" cy="6858000" type="screen16x9"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`);

  zip.file('ppt/_rels/presentation.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${presRels}
</Relationships>`);

  zip.file('ppt/slideMasters/slideMaster1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rIdLayout1"/></p:sldLayoutIdLst>
</p:sldMaster>`);

  zip.file('ppt/slideMasters/_rels/slideMaster1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdLayout1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rIdTheme1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`);

  zip.file('ppt/slideLayouts/slideLayout1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`);

  zip.file('ppt/slideLayouts/_rels/slideLayout1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdMaster1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`);

  zip.file('ppt/theme/theme1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">
  <a:themeElements>
    <a:clrScheme name="Office">
      <a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>
      <a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="1F497D"/></a:dk2>
      <a:lt2><a:srgbClr val="EEECE1"/></a:lt2>
      <a:accent1><a:srgbClr val="2563EB"/></a:accent1>
      <a:accent2><a:srgbClr val="1E40AF"/></a:accent2>
      <a:accent3><a:srgbClr val="0F172A"/></a:accent3>
      <a:accent4><a:srgbClr val="64748B"/></a:accent4>
      <a:accent5><a:srgbClr val="3B82F6"/></a:accent5>
      <a:accent6><a:srgbClr val="0284C7"/></a:accent6>
      <a:hlink><a:srgbClr val="2563EB"/></a:hlink>
      <a:folHlink><a:srgbClr val="1D4ED8"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Office">
      <a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Office">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="38100"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`);

  slides.forEach((lines, i) => {
    const isFirstSlide = i === 0;
    const hasPhotoOnSlide = isFirstSlide && photo;

    let paraXml = '';
    lines.forEach((line, lIdx) => {
      const clean = escapeXmlStrict(line);
      const isTitle = lIdx === 0 && (isFirstSlide || (line.length <= 70 && line === line.toUpperCase() && /\p{L}/u.test(line)));
      const sz = isTitle ? '2000' : '1300';
      const b = isTitle ? '1' : '0';
      const color = isTitle ? '1E40AF' : '1E293B';
      paraXml += `<a:p><a:r><a:rPr sz="${sz}" b="${b}"><a:solidFill><a:srgbClr val="${color}"/></a:solidFill></a:rPr><a:t>${clean}</a:t></a:r></a:p>`;
    });

    let shapesXml = `
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="TextBox"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="685800" y="457200"/><a:ext cx="${hasPhotoOnSlide ? '8500000' : '10820400'}" cy="5943600"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>${paraXml}</p:txBody>
      </p:sp>`;

    let slideRels = `<Relationship Id="rIdLayout1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>`;

    if (hasPhotoOnSlide) {
      const { cx, cy } = computeImageEmus(photo.width, photo.height, 2200000, 3200000);
      shapesXml += `
      <p:pic>
        <p:nvPicPr>
          <p:cNvPr id="3" name="Image 1"/>
          <p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr>
          <p:nvPr/>
        </p:nvPicPr>
        <p:blipFill>
          <a:blip r:embed="rIdPhoto"/>
          <a:stretch><a:fillRect/></a:stretch>
        </p:blipFill>
        <p:spPr>
          <a:xfrm><a:off x="9400000" y="550000"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
        </p:spPr>
      </p:pic>`;
      slideRels += `\n<Relationship Id="rIdPhoto" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image1.${photoExt}"/>`;
    }

    zip.file(`ppt/slides/slide${i + 1}.xml`, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${shapesXml}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`);

    zip.file(`ppt/slides/_rels/slide${i + 1}.xml.rels`, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${slideRels}
</Relationships>`);
  });

  const bytes = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  return Buffer.from(bytes);
}

async function convertPdfToTxt(pdfPath) {
  const { text } = await extractTextFromPdf(pdfPath);
  return Buffer.from(text || '', 'utf8');
}

const pendingPdfRenderJobs = new Map();

ipcMain.handle('pdf-renderer:get-job', (event) => {
  assertTrustedIpcSender(event);
  const job = pendingPdfRenderJobs.get(event.sender.id);
  if (!job) {
    throw new Error('INVALID_RENDER_JOB');
  }
  return {
    pdfBytes: job.pdfBytes,
    scale: job.scale,
    mimeType: job.mimeType
  };
});

ipcMain.on('pdf-renderer:submit-result', (event, res) => {
  try {
    assertTrustedIpcSender(event);
  } catch {
    return;
  }
  const job = pendingPdfRenderJobs.get(event.sender.id);
  if (!job) return;
  job.onResult(res);
});

async function renderPdfPagesToImages(pdfPath, options = {}) {
  const format = (options && options.format === 'jpeg') ? 'jpeg' : 'png';
  const rawDpi = (options && options.dpi) ? parseInt(options.dpi, 10) : 300;
  const dpi = Number.isFinite(rawDpi) ? Math.min(600, Math.max(72, rawDpi)) : 300;
  const scale = dpi / 72;

  return new Promise(async (resolve, reject) => {
    let win = null;
    let senderId = null;
    let settled = false;
    let timeoutId = null;

    const cleanup = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      if (senderId !== null) {
        pendingPdfRenderJobs.delete(senderId);
      }
      if (win && !win.isDestroyed()) {
        try { win.destroy(); } catch (_) {}
      }
      win = null;
    };

    try {
      const pdfBytes = fs.readFileSync(pdfPath);
      const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
      const ext = format === 'jpeg' ? 'jpg' : 'png';

      win = new BrowserWindow({
        show: false,
        width: 1024,
        height: 768,
        webPreferences: {
          nodeIntegration: false,
          contextIsolation: true,
          sandbox: true,
          webSecurity: true,
          allowRunningInsecureContent: false,
          preload: path.join(__dirname, 'lib', 'pdf-renderer-preload.js')
        }
      });

      senderId = win.webContents.id;
      const htmlPath = path.join(__dirname, 'lib', 'pdf-page-renderer.html');
      const rendererUrl = pathToFileURL(htmlPath).href;

      win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
      win.webContents.on('will-navigate', (event, targetUrl) => {
        if (targetUrl !== rendererUrl) {
          event.preventDefault();
        }
      });

      const resultPromise = new Promise((resResolve, resReject) => {
        pendingPdfRenderJobs.set(senderId, {
          pdfBytes,
          scale,
          mimeType,
          onResult: (res) => {
            if (settled) return;
            settled = true;
            resResolve(res);
          }
        });

        timeoutId = setTimeout(() => {
          if (!settled) {
            settled = true;
            resReject(new Error('Timeout aguardando renderização das páginas PDF.'));
          }
        }, 60000);

        win.on('closed', () => {
          if (!settled) {
            settled = true;
            resReject(new Error('Janela de renderização PDF fechada inesperadamente.'));
          }
        });
      });

      await win.loadFile(htmlPath);
      const res = await resultPromise;
      cleanup();

      if (!res || !res.ok) {
        throw new Error('Falha ao renderizar páginas do PDF: ' + (res && res.error ? res.error : 'Erro desconhecido'));
      }

      if (res.pages.length === 1) {
        return resolve({
          single: true,
          ext,
          buffer: Buffer.from(res.pages[0].b64, 'base64'),
          count: 1
        });
      }

      const zip = new JSZip();
      res.pages.forEach(p => {
        zip.file(`Pagina_${p.pageNumber}.${ext}`, Buffer.from(p.b64, 'base64'));
      });
      const zipBuffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
      resolve({
        single: false,
        ext: 'zip',
        buffer: zipBuffer,
        count: res.pages.length
      });
    } catch (err) {
      settled = true;
      cleanup();
      reject(err);
    }
  });
}

async function extractEmbeddedImagesFromPdf(pdfPath) {
  const images = await extractPdfImages(pdfPath);

  if (images.length === 0) {
    throw new Error('NO_EMBEDDED_IMAGES');
  }

  if (images.length === 1) {
    return {
      single: true,
      ext: images[0].ext,
      buffer: Buffer.from(images[0].data),
      count: 1
    };
  }

  const zip = new JSZip();
  images.forEach((img, idx) => {
    zip.file(`imagem_${idx + 1}.${img.ext}`, Buffer.from(img.data));
  });
  const zipBuffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  return {
    single: false,
    ext: 'zip',
    buffer: zipBuffer,
    count: images.length
  };
}

async function inspectPdfForImages(pdfPath) {
  try {
    const bytes = fs.readFileSync(pdfPath);
    const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const pageCount = pdfDoc.getPageCount();
    let imageCount = 0;
    let firstExt = 'jpg';

    for (const [, obj] of pdfDoc.context.enumerateIndirectObjects()) {
      try {
        const extracted = await extractSinglePdfImageObject(obj, pdfDoc.context);
        if (extracted) {
          imageCount++;
          if (imageCount === 1) {
            firstExt = extracted.ext;
          }
        }
      } catch (_) {}
    }

    return {
      ok: true,
      pageCount,
      imageCount,
      firstExt
    };
  } catch (err) {
    return {
      ok: false,
      error: sanitizeErrorMessage(err),
      pageCount: 1,
      imageCount: 0,
      firstExt: 'jpg'
    };
  }
}

async function convertPdfToImages(pdfPath, options = {}) {
  const res = await renderPdfPagesToImages(pdfPath, options);
  return res.buffer;
}

function resolveFfmpegExecutable() {
  const exeName = process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg';

  const candidates = [
    path.join(process.resourcesPath || __dirname, 'bin', exeName),
    path.join(__dirname, 'bin', exeName),
    path.join(
      process.env.LOCALAPPDATA || '',
      'Microsoft/WinGet/Packages/Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.1-essentials_build/bin/ffmpeg.exe'
    )
  ];

  for (const c of candidates) {
    if (c && fs.existsSync(c)) {
      return c;
    }
  }

  try {
    const wingetPkgs = path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Packages');
    if (fs.existsSync(wingetPkgs)) {
      const dirs = fs.readdirSync(wingetPkgs).filter(d => d.toLowerCase().includes('ffmpeg'));
      for (const d of dirs) {
        const pkgDir = path.join(wingetPkgs, d);
        const subDirs = fs.readdirSync(pkgDir);
        for (const sub of subDirs) {
          const binCandidate = path.join(pkgDir, sub, 'bin', exeName);
          if (fs.existsSync(binCandidate)) {
            return binCandidate;
          }
        }
      }
    }
  } catch (_) {}

  const lookupCmd = process.platform === 'win32' ? 'where.exe' : 'which';
  try {
    const out = execFileSync(lookupCmd, ['ffmpeg'], { stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true })
      .toString()
      .split(/\r?\n/)[0]
      .trim();
    if (out && fs.existsSync(out)) {
      return out;
    }
  } catch (_) {}

  return null;
}

function getFfmpegPath() {
  return resolveFfmpegExecutable() || 'ffmpeg';
}

function parseFfmpegTimeToSeconds(str) {
  const m = /(\d{2}):(\d{2}):(\d{2})\.(\d{2})/.exec(str);
  if (!m) return 0;
  return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseInt(m[3], 10) + parseInt(m[4], 10) / 100;
}

const ALLOWED_MEDIA_PRESETS = new Set(['extract_audio', 'convert_video']);
const ALLOWED_MEDIA_FORMATS = new Set(['mp3', 'wav', 'm4a', 'mp4']);
const ALLOWED_MEDIA_BITRATES = new Set(['128', '192', '256', '320']);

async function transcodeMediaFile(filePath, userOptions = {}) {
  const ffmpegBin = resolveFfmpegExecutable();
  if (!ffmpegBin) {
    throw new Error('FFMPEG_NOT_FOUND');
  }

  const preset = ALLOWED_MEDIA_PRESETS.has(userOptions.preset) ? userOptions.preset : 'extract_audio';
  const defaultFmt = preset === 'convert_video' ? 'mp4' : 'mp3';
  const format = ALLOWED_MEDIA_FORMATS.has(userOptions.format) ? userOptions.format : defaultFmt;
  const bitrateStr = String(userOptions.bitrate || '192');
  const bitrate = ALLOWED_MEDIA_BITRATES.has(bitrateStr) ? bitrateStr : '192';
  const normalize = !!userOptions.normalize;
  const directOutputPath = userOptions.outputPath ? validateWritableOutputPath(userOptions.outputPath) : null;

  const tempDir = createTempDir();
  const origBase = path.basename(filePath, path.extname(filePath));
  const outPath = directOutputPath || path.join(tempDir, `${origBase}.${format}`);

  const args = ['-y', '-threads', '0', '-i', filePath];

  if (preset === 'extract_audio') {
    args.push('-vn');
    if (format === 'mp3') {
      args.push('-acodec', 'libmp3lame', '-b:a', `${bitrate}k`, '-ar', '44100');
    } else if (format === 'wav') {
      args.push('-acodec', 'pcm_s16le', '-ar', '44100');
    } else if (format === 'm4a') {
      args.push('-c:a', 'aac', '-b:a', `${bitrate}k`);
    } else {
      args.push('-acodec', 'libmp3lame', '-b:a', `${bitrate}k`);
    }

    if (normalize) {
      // dynaudnorm é ~10x mais rápido que loudnorm em arquivos grandes mantendo equalização cristalina
      args.push('-af', 'dynaudnorm=f=150:g=15');
    }
  } else {
    args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'ultrafast', '-crf', '23', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '128k');
  }

  args.push(outPath);

  return new Promise((resolve, reject) => {
    const proc = spawn(ffmpegBin, args, { shell: false });
    let stderr = '';
    let totalDurationSec = 0;

    proc.stderr.on('data', d => {
      const chunk = d.toString();
      stderr += chunk;
      if (stderr.length > 8000) stderr = stderr.slice(-4000);

      if (!totalDurationSec && chunk.includes('Duration:')) {
        totalDurationSec = parseFfmpegTimeToSeconds(chunk);
      }
      if (totalDurationSec > 0 && chunk.includes('time=')) {
        const curSec = parseFfmpegTimeToSeconds(chunk.slice(chunk.lastIndexOf('time=')));
        if (curSec > 0) {
          const pct = Math.min(98, Math.max(10, Math.round((curSec / totalDurationSec) * 100)));
          if (mainWindow && !mainWindow.isDestroyed()) {
            try { mainWindow.webContents.send('conversion-progress', pct); } catch (_) {}
          }
        }
      }
    });

    proc.on('close', code => {
      if (code === 0 && fs.existsSync(outPath)) {
        if (directOutputPath) {
          const stats = fs.statSync(outPath);
          cleanupTempDir(tempDir);
          resolve({ saved: true, outputPath: outPath, size: stats.size });
        } else {
          const fileBytes = fs.readFileSync(outPath);
          cleanupTempDir(tempDir);
          resolve(Buffer.from(fileBytes));
        }
      } else {
        cleanupTempDir(tempDir);
        console.error('Erro FFmpeg:', code, stderr.slice(-500));
        reject(new Error(`Erro ao processar mídia via FFmpeg (código ${code}).`));
      }
    });

    proc.on('error', err => {
      cleanupTempDir(tempDir);
      if (err && err.code === 'ENOENT') {
        reject(new Error('FFMPEG_NOT_FOUND'));
      } else {
        console.error('Falha ao iniciar FFmpeg:', err);
        reject(new Error(sanitizeErrorMessage(err)));
      }
    });
  });
}

// Handlers IPC para conversões de PDF e mídia
ipcMain.handle('pdf-to-docx', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    return await convertPdfToDocx(validateExistingFilePath(filePath));
  } catch (err) {
    console.error('Erro pdf-to-docx:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('pdf-to-xlsx', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    return await convertPdfToXlsx(validateExistingFilePath(filePath));
  } catch (err) {
    console.error('Erro pdf-to-xlsx:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('pdf-to-pptx', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    return await convertPdfToPptx(validateExistingFilePath(filePath));
  } catch (err) {
    console.error('Erro pdf-to-pptx:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('pdf-to-images', async (event, filePath, options) => {
  try {
    assertTrustedIpcSender(event);
    return await convertPdfToImages(validateExistingFilePath(filePath), options);
  } catch (err) {
    console.error('Erro pdf-to-images:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('pdf-to-page-images', async (event, filePath, options) => {
  try {
    assertTrustedIpcSender(event);
    return await renderPdfPagesToImages(validateExistingFilePath(filePath), options);
  } catch (err) {
    console.error('Erro pdf-to-page-images:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('pdf-extract-images', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    return await extractEmbeddedImagesFromPdf(validateExistingFilePath(filePath));
  } catch (err) {
    console.error('Erro pdf-extract-images:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('inspect-pdf-for-images', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    return await inspectPdfForImages(validateExistingFilePath(filePath));
  } catch (err) {
    return {
      ok: false,
      error: sanitizeErrorMessage(err),
      pageCount: 1,
      imageCount: 0,
      firstExt: 'jpg'
    };
  }
});

ipcMain.handle('pdf-to-txt', async (event, filePath) => {
  try {
    assertTrustedIpcSender(event);
    return await convertPdfToTxt(validateExistingFilePath(filePath));
  } catch (err) {
    console.error('Erro pdf-to-txt:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

ipcMain.handle('convert-media', async (event, filePath, userOptions = {}) => {
  try {
    assertTrustedIpcSender(event);
    return await transcodeMediaFile(validateExistingFilePath(filePath), userOptions);
  } catch (err) {
    console.error('Erro convert-media:', err);
    throw new Error(sanitizeErrorMessage(err));
  }
});

// Utilitários de temporários, codificação e Chromium

function createTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'uniconversor-'));
}

function cleanupTempDir(dirPath) {
  try {
    if (dirPath && fs.existsSync(dirPath)) {
      fs.rmSync(dirPath, { recursive: true, force: true });
    }
  } catch (e) {
    console.warn('Aviso ao limpar tempDir:', e.message);
  }
}

/**
 * Lê qualquer arquivo de texto/nota detectando automaticamente UTF-8, UTF-16LE/BE (comum no Bloco de Notas do Windows)
 * ou Windows-1252 / Latin-1, garantindo que acentos em português (ç, ã, é, ô) e emojis nunca fiquem corrompidos.
 */
function readTextSmartEncoding(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length === 0) return '';

  // BOM UTF-8
  if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    return buf.subarray(3).toString('utf8');
  }
  // BOM UTF-16 LE (padrão Windows Notepad Unicode)
  if (buf.length >= 2 && buf[0] === 0xFF && buf[1] === 0xFE) {
    return buf.subarray(2).toString('utf16le');
  }
  // BOM UTF-16 BE
  if (buf.length >= 2 && buf[0] === 0xFE && buf[1] === 0xFF) {
    const swapped = Buffer.alloc(buf.length - 2);
    for (let i = 2; i < buf.length - 1; i += 2) {
      swapped[i - 2] = buf[i + 1];
      swapped[i - 1] = buf[i];
    }
    return swapped.toString('utf16le');
  }

  // Verifica se é UTF-8 válido sem caracteres de substituição (\uFFFD)
  const utf8Text = buf.toString('utf8');
  if (!utf8Text.includes('\uFFFD')) {
    return utf8Text;
  }

  // Fallback para Windows-1252 / Latin-1 (muito comum em arquivos .txt/.csv/.rtf antigos no Brasil)
  try {
    const decoder = new TextDecoder('windows-1252');
    return decoder.decode(buf);
  } catch {
    return buf.toString('latin1');
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getPrintMargins(marginOption) {
  if (marginOption === 'none') {
    return { top: 0, bottom: 0, left: 0, right: 0 };
  }
  if (marginOption === 'compact') {
    return { top: 0.4, bottom: 0.4, left: 0.4, right: 0.4 }; // ~10mm em polegadas
  }
  return { top: 0.65, bottom: 0.65, left: 0.65, right: 0.65 }; // ~16.5mm em polegadas
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => {
      const cp = parseInt(dec, 10);
      return Number.isFinite(cp) && cp > 0 ? String.fromCodePoint(cp) : '';
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const cp = parseInt(hex, 16);
      return Number.isFinite(cp) && cp > 0 ? String.fromCodePoint(cp) : '';
    })
    .replace(/&amp;/g, '&');
}

function sanitizeRenderedHtml(html) {
  return String(html || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*\/?>/gi, '')
    .replace(/<(?:iframe|frame|frameset|object|embed|applet|base|meta)\b[^>]*>[\s\S]*?<\/(?:iframe|frame|frameset|object|embed|applet|base|meta)>/gi, '')
    .replace(/<(?:iframe|frame|frameset|object|embed|applet|base|meta)\b[^>]*\/?>/gi, '')
    .replace(/(?:^|[\s/])on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+(?:\/(?!>)[^\s/>]*)*)/gi, ' ')
    .replace(/(href|src|xlink:href|action|formaction)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[\s\S]*?\2/gi, '$1=$2#$2')
    .replace(/(href|src|xlink:href|action|formaction)\s*=\s*(?:javascript|vbscript|data:text\/html)[^\s>]*/gi, '$1="#"');
}

function sanitizeSvgContent(svg) {
  return String(svg || '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!ENTITY[\s\S]*?>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*\/?>/gi, '')
    .replace(/<foreignObject\b[^>]*>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<foreignObject\b[^>]*\/?>/gi, '')
    .replace(/<(?:iframe|frame|frameset|object|embed|applet|base|meta)\b[^>]*>[\s\S]*?<\/(?:iframe|frame|frameset|object|embed|applet|base|meta)>/gi, '')
    .replace(/<(?:iframe|frame|frameset|object|embed|applet|base|meta)\b[^>]*\/?>/gi, '')
    .replace(/(?:^|[\s/])on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+(?:\/(?!>)[^\s/>]*)*)/gi, ' ')
    .replace(/(href|xlink:href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[\s\S]*?\2/gi, '$1=$2#$2')
    .replace(/(href|xlink:href|src)\s*=\s*(?:javascript|vbscript|data:text\/html)[^\s>]*/gi, '$1="#"');
}

const CONVERTER_OFFLINE_CSP =
  "default-src 'none'; script-src 'none'; style-src 'unsafe-inline' file:; img-src 'self' data: blob: file:; font-src 'self' data: blob: file:; frame-src 'none'; child-src 'none'; object-src 'none'; form-action 'none';";
const CONVERTER_HTML_FILE_CSP =
  `${CONVERTER_OFFLINE_CSP} base-uri 'none';`;
const CONVERTER_DOCX_PREVIEW_CSP =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data: blob:; frame-src 'none'; child-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none';";

function resolveRealOrAbsPath(p) {
  const resolved = path.resolve(p);
  try {
    if (fs.existsSync(resolved)) {
      return fs.realpathSync(resolved);
    }
  } catch (_) {}
  return resolved;
}

function isPathInsideDir(targetPath, baseDir) {
  if (!targetPath || !baseDir) return false;
  const normTarget = process.platform === 'win32'
    ? resolveRealOrAbsPath(targetPath).toLowerCase()
    : resolveRealOrAbsPath(targetPath);
  const normBase = process.platform === 'win32'
    ? resolveRealOrAbsPath(baseDir).toLowerCase()
    : resolveRealOrAbsPath(baseDir);
  const rel = path.relative(normBase, normTarget);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function createIsolatedConverterSession({ allowedDirs = [], allowedMainUrls = [], csp = CONVERTER_OFFLINE_CSP } = {}) {
  const partitionName = `temp-conv-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const ses = session.fromPartition(partitionName, { cache: false });
  const mainUrlSet = new Set(allowedMainUrls);
  const resolvedDirs = allowedDirs.filter(Boolean).map(d => path.resolve(d));

  ses.setPermissionRequestHandler((_, __, cb) => cb(false));
  ses.setPermissionCheckHandler(() => false);

  ses.webRequest.onBeforeRequest((details, callback) => {
    try {
      if (details.resourceType === 'subFrame' || details.resourceType === 'object') {
        return callback({ cancel: true });
      }

      const reqUrl = String(details.url || '');
      if (reqUrl.startsWith('data:') || reqUrl.startsWith('blob:')) {
        if (details.resourceType === 'mainFrame') {
          return callback({ cancel: true });
        }
        return callback({});
      }

      if (reqUrl.startsWith('file://')) {
        if (details.resourceType === 'mainFrame') {
          const baseReqUrl = reqUrl.split('#')[0];
          if (!mainUrlSet.has(reqUrl) && !mainUrlSet.has(baseReqUrl)) {
            return callback({ cancel: true });
          }
        }
        const parsed = new URL(reqUrl);
        parsed.search = '';
        parsed.hash = '';
        const fsPath = fileURLToPath(parsed);
        const allowed = resolvedDirs.some(dir => isPathInsideDir(fsPath, dir));
        return callback(allowed ? {} : { cancel: true });
      }

      return callback({ cancel: true });
    } catch (_) {
      return callback({ cancel: true });
    }
  });

  ses.webRequest.onHeadersReceived((details, callback) => {
    const headers = { ...(details.responseHeaders || {}) };
    for (const key of Object.keys(headers)) {
      if (key.toLowerCase() === 'content-security-policy') {
        delete headers[key];
      }
    }
    headers['Content-Security-Policy'] = [csp];
    callback({ responseHeaders: headers });
  });

  return ses;
}

async function cleanupIsolatedSession(ses) {
  if (!ses) return;
  try { ses.webRequest.onBeforeRequest(null); } catch (_) {}
  try { ses.webRequest.onHeadersReceived(null); } catch (_) {}
  try { await ses.clearCache(); } catch (_) {}
  try { await ses.clearStorageData(); } catch (_) {}
}

/**
 * Renderiza HTML completo para PDF usando o motor Chromium nativo do Electron (webContents.printToPDF).
 * Escreve em arquivo temporário para suportar documentos grandes, fontes locais, imagens base64/file:// e CSS @page.
 */
async function renderHtmlToPdfViaChromium(htmlContent, options = {}, baseDir = null) {
  const tempDir = createTempDir();
  const tempHtmlPath = path.join(tempDir, 'render.html');
  const tempHtmlUrl = pathToFileURL(tempHtmlPath).href;
  const resolvedBaseDir = baseDir ? path.resolve(baseDir) : null;

  let finalHtml = htmlContent;
  if (resolvedBaseDir) {
    const baseDirWithSep = resolvedBaseDir.endsWith(path.sep) ? resolvedBaseDir : resolvedBaseDir + path.sep;
    const baseHref = pathToFileURL(baseDirWithSep).href;
    if (/<head\b[^>]*>/i.test(finalHtml)) {
      finalHtml = finalHtml.replace(/<head\b([^>]*)>/i, `<head$1><base href="${escapeHtml(baseHref)}">`);
    }
  }

  fs.writeFileSync(tempHtmlPath, finalHtml, 'utf8');

  const allowedDirs = resolvedBaseDir ? [tempDir, resolvedBaseDir] : [tempDir];
  const ses = createIsolatedConverterSession({
    allowedDirs,
    allowedMainUrls: [tempHtmlUrl],
    csp: CONVERTER_OFFLINE_CSP
  });

  const printWin = new BrowserWindow({
    width: 1200,
    height: 900,
    show: false,
    webPreferences: {
      session: ses,
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      javascript: false
    }
  });

  printWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  printWin.webContents.on('will-navigate', (event, targetUrl) => {
    if (targetUrl !== tempHtmlUrl) {
      event.preventDefault();
    }
  });
  printWin.webContents.on('will-frame-navigate', (event) => {
    if (!event.isMainFrame || event.url !== tempHtmlUrl) {
      event.preventDefault();
    }
  });

  try {
    await printWin.loadFile(tempHtmlPath);
    await new Promise(r => setTimeout(r, 150));

    const pageSize = (options.pageSize === 'Letter') ? 'Letter' : 'A4';
    const landscape = options.orientation === 'landscape';
    const margins = getPrintMargins(options.margin);

    const pdfBuffer = await printWin.webContents.printToPDF({
      pageSize,
      landscape,
      printBackground: true,
      preferCSSPageSize: options.preferCSSPageSize !== false,
      margins
    });

    return Buffer.from(pdfBuffer);
  } finally {
    if (!printWin.isDestroyed()) {
      printWin.close();
    }
    await cleanupIsolatedSession(ses);
    cleanupTempDir(tempDir);
  }
}

// Motores nativos (Microsoft Office COM e LibreOffice Headless)

/**
 * Converte documentos Office no Windows usando a automação COM oficial do Microsoft Office
 * (Word.Application, Excel.Application, PowerPoint.Application).
 * Garante 100% de fidelidade visual idêntica ao "Salvar como PDF" nativo do Office!
 */
async function convertViaMicrosoftOfficeCOM(filePath, appType, options = {}) {
  if (process.platform !== 'win32') {
    throw new Error('Microsoft Office COM disponível apenas no Windows.');
  }

  const tempDir = createTempDir();
  const outPdfPath = path.join(tempDir, 'output.pdf');
  const scriptPath = path.join(tempDir, 'convert.ps1');

  const tempSrcPath = path.join(tempDir, 'source' + path.extname(filePath));
  fs.copyFileSync(path.resolve(filePath), tempSrcPath);
  const resolvedSrc = path.resolve(tempSrcPath);
  const resolvedDst = path.resolve(outPdfPath);
  const orientationOverride = options.orientation === 'landscape' ? 1 : (options.orientation === 'portrait' ? 0 : -1);
  const xlOrient = options.orientation === 'portrait' ? 1 : (options.orientation === 'landscape' ? 2 : 0);
  let psScript = '';
  let psArgs = [];

  if (appType === 'word') {
    // wdExportFormatPDF = 17, wdOrientationPortrait = 0, wdOrientationLandscape = 1
    psScript = `
param(
  [Parameter(Mandatory=$true)][string]$srcPath,
  [Parameter(Mandatory=$true)][string]$dstPath,
  [int]$orient = -1
)
$ErrorActionPreference = 'Stop'
$word = $null
$doc = $null
try {
  $word = New-Object -ComObject Word.Application
  $word.Visible = $false
  $word.DisplayAlerts = 0
  $doc = $word.Documents.Open($srcPath, $false, $true, $false)
  if ($orient -eq 0 -or $orient -eq 1) {
    try { $doc.PageSetup.Orientation = $orient } catch {}
  }
  $doc.ExportAsFixedFormat($dstPath, 17, $false, 0, 0, 1, 1, 0, $true, $true, 1, $true, $true, $false)
} finally {
  if ($doc -ne $null) {
    try { $doc.Close(0) } catch {}
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($doc) | Out-Null
  }
  if ($word -ne $null) {
    try { $word.Quit(0) } catch {}
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
  }
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
`;
    psArgs = ['-SrcPath', resolvedSrc, '-DstPath', resolvedDst, '-Orient', String(orientationOverride)];
  } else if (appType === 'excel') {
    // xlTypePDF = 0, xlPortrait = 1, xlLandscape = 2
    psScript = `
param(
  [Parameter(Mandatory=$true)][string]$srcPath,
  [Parameter(Mandatory=$true)][string]$dstPath,
  [int]$xlOrient = 0
)
$ErrorActionPreference = 'Stop'
$excel = $null
$wb = $null
try {
  $excel = New-Object -ComObject Excel.Application
  $excel.Visible = $false
  $excel.DisplayAlerts = $false
  $excel.ScreenUpdating = $false
  $excel.PrintCommunication = $false
  $wb = $excel.Workbooks.Open($srcPath, 0, $true)
  if ($xlOrient -eq 1 -or $xlOrient -eq 2) {
    foreach ($ws in $wb.Worksheets) {
      try { $ws.PageSetup.Orientation = $xlOrient } catch {}
    }
  }
  $excel.PrintCommunication = $true
  $wb.ExportAsFixedFormat(0, $dstPath, 0, $true, $false)
} finally {
  if ($wb -ne $null) {
    try { $wb.Close($false) } catch {}
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($wb) | Out-Null
  }
  if ($excel -ne $null) {
    try { $excel.Quit() } catch {}
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
  }
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
`;
    psArgs = ['-SrcPath', resolvedSrc, '-DstPath', resolvedDst, '-XlOrient', String(xlOrient)];
  } else if (appType === 'powerpoint') {
    // ppSaveAsPDF = 32, msoTrue = -1, msoFalse = 0
    psScript = `
param(
  [Parameter(Mandatory=$true)][string]$srcPath,
  [Parameter(Mandatory=$true)][string]$dstPath
)
$ErrorActionPreference = 'Stop'
$ppt = $null
$pres = $null
try {
  $ppt = New-Object -ComObject PowerPoint.Application
  $pres = $ppt.Presentations.Open($srcPath, -1, 0, 0)
  $pres.SaveAs($dstPath, 32)
} finally {
  if ($pres -ne $null) {
    try { $pres.Close() } catch {}
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($pres) | Out-Null
  }
  if ($ppt -ne $null) {
    try { $ppt.Quit() } catch {}
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) | Out-Null
  }
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
`;
    psArgs = ['-SrcPath', resolvedSrc, '-DstPath', resolvedDst];
  } else {
    cleanupTempDir(tempDir);
    throw new Error(`Tipo de aplicativo Office desconhecido: ${appType}`);
  }

  // Salva o script PowerShell com BOM UTF-8 para suportar caminhos com acentos no Windows
  fs.writeFileSync(scriptPath, '\uFEFF' + psScript, 'utf8');

  try {
    await new Promise((resolve, reject) => {
      const child = spawn('powershell.exe', [
        '-NoProfile',
        '-NonInteractive',
        '-ExecutionPolicy', 'Bypass',
        '-File', scriptPath,
        ...psArgs
      ], { windowsHide: true, shell: false });

      let stderr = '';
      let isSettled = false;

      const timer = setTimeout(() => {
        if (!isSettled) {
          isSettled = true;
          try { child.kill('SIGKILL'); } catch {}
          reject(new Error(`Timeout de 6s excedido no Microsoft Office COM (${appType})`));
        }
      }, 6000);

      child.stderr.on('data', (d) => { stderr += d.toString(); });
      child.on('error', (err) => {
        if (!isSettled) {
          isSettled = true;
          clearTimeout(timer);
          reject(err);
        }
      });
      child.on('close', (code) => {
        if (!isSettled) {
          isSettled = true;
          clearTimeout(timer);
          if (code === 0 && fs.existsSync(outPdfPath)) {
            resolve();
          } else {
            reject(new Error(`Office COM (${appType}) falhou (código ${code}): ${stderr.trim()}`));
          }
        }
      });
    });

    return fs.readFileSync(outPdfPath);
  } finally {
    cleanupTempDir(tempDir);
  }
}

/**
 * Localiza de forma real e verificada o executável do LibreOffice em Windows, macOS ou Linux.
 * Corrige o bug anterior onde 'libreoffice' === 'libreoffice' sempre retornava verdadeiro.
 */
function findLibreOfficeExecutable() {
  const candidates = [
    'C:\\Program Files\\LibreOffice\\program\\soffice.exe',
    'C:\\Program Files (x86)\\LibreOffice\\program\\soffice.exe',
    'C:\\Program Files\\LibreOffice 7\\program\\soffice.exe',
    'C:\\Program Files\\LibreOffice 24\\program\\soffice.exe',
    '/Applications/LibreOffice.app/Contents/MacOS/soffice',
    '/usr/bin/libreoffice',
    '/usr/bin/soffice',
    '/usr/local/bin/libreoffice',
    '/snap/bin/libreoffice'
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  // Tenta localizar no PATH do sistema operacional
  const lookupCmd = process.platform === 'win32' ? 'where.exe' : 'which';
  for (const binName of ['soffice', 'libreoffice']) {
    try {
      const out = execFileSync(lookupCmd, [binName], { stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true })
        .toString()
        .split(/\r?\n/)[0]
        .trim();
      if (out && fs.existsSync(out)) {
        return out;
      }
    } catch {
      // Não está no PATH
    }
  }

  return null;
}

async function convertViaLibreOffice(filePath) {
  const sofficePath = findLibreOfficeExecutable();
  if (!sofficePath) {
    throw new Error('LibreOffice não encontrado no sistema.');
  }

  const tempDir = createTempDir();
  const baseName = path.basename(filePath, path.extname(filePath));
  const expectedPdfPath = path.join(tempDir, `${baseName}.pdf`);

  try {
    await new Promise((resolve, reject) => {
      const child = spawn(sofficePath, [
        '--headless',
        '--convert-to', 'pdf',
        '--outdir', tempDir,
        filePath
      ], { windowsHide: true });

      let stderr = '';
      child.stderr.on('data', (d) => { stderr += d.toString(); });
      child.on('error', reject);
      child.on('close', () => {
        if (fs.existsSync(expectedPdfPath)) {
          resolve();
        } else {
          // Procura qualquer .pdf gerado no diretório temporário
          const files = fs.readdirSync(tempDir).filter(f => f.toLowerCase().endsWith('.pdf'));
          if (files.length > 0) {
            fs.renameSync(path.join(tempDir, files[0]), expectedPdfPath);
            resolve();
          } else {
            reject(new Error(`LibreOffice não gerou o PDF. ${stderr}`));
          }
        }
      });
    });

    return fs.readFileSync(expectedPdfPath);
  } finally {
    cleanupTempDir(tempDir);
  }
}

// Conversores específicos por categoria

/**
 * 1. WORD & DOCUMENTOS DE TEXTO RICO (.docx, .doc, .rtf, .odt)
 */
async function convertWordOrRichTextToPDF(filePath, ext, options) {
  // Para RTF e ODT, utiliza direto os renderizadores integrados com alto desempenho
  if (ext === '.rtf') {
    return await convertRtfViaChromium(filePath, options);
  }
  if (ext === '.odt') {
    return await convertOdtViaChromium(filePath, options);
  }

  // Tier 1: Microsoft Word Nativo (Windows) para DOCX/DOC — 100% fidelidade
  if (process.platform === 'win32' && ['.docx', '.doc', '.docm', '.dotx', '.dotm'].includes(ext)) {
    try {
      return await convertViaMicrosoftOfficeCOM(filePath, 'word', options);
    } catch (wordErr) {
      console.warn('MS Word COM indisponível ou falhou, tentando próximo motor:', wordErr.message);
    }
  }

  // Tier 2: LibreOffice Headless
  try {
    return await convertViaLibreOffice(filePath);
  } catch (loErr) {
    console.warn('LibreOffice indisponível, usando motor Chromium + renderizador rico integrado:', loErr.message);
  }

  // Tier 3: Renderizadores Puros Integrados + Chromium printToPDF
  if (ext === '.docx' || ext === '.docm' || ext === '.dotx' || ext === '.dotm') {
    return await convertDocxViaChromiumPreview(filePath, options);
  }

  if (ext === '.rtf') {
    return await convertRtfViaChromium(filePath, options);
  }

  if (ext === '.odt') {
    return await convertOdtViaChromium(filePath, options);
  }

  throw new Error(`Para converter arquivos ${ext} antigos sem Microsoft Word ou LibreOffice, salve como .docx ou instale o Microsoft Word / LibreOffice.`);
}

/**
 * Renderiza .docx usando docx-preview dentro do Chromium (preserva páginas, cabeçalhos, rodapés,
 * tabelas, bordas, cores, fontes, alinhamentos e imagens) com fallback para Mammoth.
 */
async function convertDocxViaChromiumPreview(docxPath, options) {
  const jszipPath = path.join(__dirname, 'node_modules', 'jszip', 'dist', 'jszip.min.js');
  const docxPreviewPath = path.join(__dirname, 'node_modules', 'docx-preview', 'dist', 'docx-preview.min.js');

  if (fs.existsSync(jszipPath) && fs.existsSync(docxPreviewPath)) {
    try {
      const docxBase64 = fs.readFileSync(docxPath).toString('base64');
      const jszipCode = fs.readFileSync(jszipPath, 'utf8');
      const docxPreviewCode = fs.readFileSync(docxPreviewPath, 'utf8');

      const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="${CONVERTER_DOCX_PREVIEW_CSP}">
  <script>${jszipCode}</script>
  <script>${docxPreviewCode}</script>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .docx-wrapper {
      background: #ffffff !important;
      padding: 0 !important;
      display: block !important;
    }
    .docx-wrapper > section.docx {
      box-shadow: none !important;
      margin: 0 auto !important;
      page-break-after: always;
      break-after: page;
    }
    .docx-wrapper > section.docx:last-child {
      page-break-after: auto;
      break-after: auto;
    }
  </style>
</head>
<body>
  <div id="docx-container"></div>
  <script>
    window.__docxReady = (async () => {
      const b64 = ${JSON.stringify(docxBase64)};
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const container = document.getElementById('docx-container');
      await window.docx.renderAsync(bytes.buffer, container, null, {
        inWrapper: true,
        ignoreWidth: false,
        ignoreHeight: false,
        ignoreFonts: false,
        breakPages: true,
        renderHeaders: true,
        renderFooters: true,
        renderFootnotes: true,
        renderEndnotes: true,
        useBase64URL: true
      });
      return true;
    })();
  </script>
</body>
</html>`;

      const tempDir = createTempDir();
      const tempHtmlPath = path.join(tempDir, 'docx-render.html');
      const tempHtmlUrl = pathToFileURL(tempHtmlPath).href;
      fs.writeFileSync(tempHtmlPath, html, 'utf8');

      const ses = createIsolatedConverterSession({
        allowedDirs: [tempDir],
        allowedMainUrls: [tempHtmlUrl],
        csp: CONVERTER_DOCX_PREVIEW_CSP
      });

      const printWin = new BrowserWindow({
        width: 1200,
        height: 900,
        show: false,
        webPreferences: {
          session: ses,
          nodeIntegration: false,
          contextIsolation: true,
          sandbox: true,
          webSecurity: true,
          allowRunningInsecureContent: false
        }
      });

      printWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
      printWin.webContents.on('will-navigate', (event, targetUrl) => {
        if (targetUrl !== tempHtmlUrl) {
          event.preventDefault();
        }
      });
      printWin.webContents.on('will-frame-navigate', (event) => {
        if (!event.isMainFrame || event.url !== tempHtmlUrl) {
          event.preventDefault();
        }
      });

      try {
        await printWin.loadFile(tempHtmlPath);
        await printWin.webContents.executeJavaScript(`window.__docxReady`);
        await printWin.webContents.executeJavaScript(`new Promise(r => setTimeout(r, 200))`);

        const pdfBuffer = await printWin.webContents.printToPDF({
          pageSize: options.pageSize === 'Letter' ? 'Letter' : 'A4',
          landscape: options.orientation === 'landscape',
          printBackground: true,
          preferCSSPageSize: true,
          margins: { top: 0, bottom: 0, left: 0, right: 0 }
        });
        return Buffer.from(pdfBuffer);
      } finally {
        if (!printWin.isDestroyed()) printWin.close();
        await cleanupIsolatedSession(ses);
        cleanupTempDir(tempDir);
      }
    } catch (previewErr) {
      console.warn('docx-preview falhou, usando Mammoth fallback:', previewErr.message);
    }
  }

  // Fallback Mammoth + Chromium printToPDF
  const result = await mammoth.convertToHtml({
    path: docxPath,
    convertImage: mammoth.images.imgElement((image) =>
      image.read('base64').then((imageBuffer) => ({
        src: `data:${image.contentType};base64,${imageBuffer}`
      }))
    )
  });

  const styledHtml = buildDocumentHtmlWrapper(sanitizeRenderedHtml(result.value), {
    title: path.basename(docxPath),
    fontFamily: `'Calibri', 'Segoe UI', 'Arial', sans-serif`
  });

  return await renderHtmlToPdfViaChromium(styledHtml, options, path.dirname(docxPath));
}

/**
 * Fallback para arquivos .RTF (Rich Text Format / WordPad / Notes) quando Word/LibreOffice não estão instalados
 */
async function convertRtfViaChromium(rtfPath, options) {
  const raw = readTextSmartEncoding(rtfPath);

  // Converte controles RTF básicos (\par, \line, \tab, \b, \i, \ul, \'xx hex characters e Unicode \uN)
  let htmlBody = raw;
  // Remove grupos de cabeçalho RTF não-visíveis ({\fonttbl...}, {\colortbl...}, {\stylesheet...}, {\info...})
  let clean = htmlBody
    .replace(/\{\\fonttbl[\s\S]*?\}/gi, '')
    .replace(/\{\\colortbl[\s\S]*?\}/gi, '')
    .replace(/\{\\\*?\\stylesheet[\s\S]*?\}/gi, '')
    .replace(/\{\\info[\s\S]*?\}/gi, '')
    .replace(/\{\\\*\\[a-z0-9]+[\s\S]*?\}/gi, '');

  // Decodifica caracteres hexadecimais \'xx (Windows-1252)
  clean = clean.replace(/\\'([0-9a-fA-F]{2})/g, (_, hex) => {
    const code = parseInt(hex, 16);
    try {
      return new TextDecoder('windows-1252').decode(new Uint8Array([code]));
    } catch {
      return String.fromCharCode(code);
    }
  });

  // Decodifica Unicode \uN?
  clean = clean.replace(/\\u(-?\d+)\??/g, (_, num) => {
    let code = parseInt(num, 10);
    if (code < 0) code += 65536;
    return String.fromCodePoint(code);
  });

  clean = escapeHtml(clean)
    .replace(/\\par\b\s*/g, '\n')
    .replace(/\\line\b\s*/g, '\n')
    .replace(/\\tab\b\s*/g, '\t')
    .replace(/\\[a-zA-Z]+-?\d*\s?/g, '')
    .replace(/[{}]/g, '')
    .trim();

  const html = buildNoteTextHtml(clean, path.basename(rtfPath));
  return await renderHtmlToPdfViaChromium(html, options);
}

/**
 * Fallback para arquivos .ODT (OpenDocument Text) extraindo content.xml via JSZip
 */
async function convertOdtViaChromium(odtPath, options) {
  const data = fs.readFileSync(odtPath);
  const zip = await JSZip.loadAsync(data);
  const contentFile = zip.file('content.xml');
  if (!contentFile) {
    throw new Error('Arquivo ODT inválido (content.xml ausente).');
  }
  const xml = await contentFile.async('string');

  const textBodyMatch = xml.match(/<office:text\b[^>]*>([\s\S]*?)<\/office:text>/i);
  let bodyXml = textBodyMatch
    ? textBodyMatch[1]
    : xml
        .replace(/<office:automatic-styles\b[^>]*>[\s\S]*?<\/office:automatic-styles>/gi, '')
        .replace(/<office:scripts\b[^>]*>[\s\S]*?<\/office:scripts>/gi, '');

  const S = '\uE000';
  const E = '\uE001';
  bodyXml = bodyXml.replace(/[\uE000\uE001]/g, '');

  bodyXml = bodyXml
    .replace(/<text:h\b([^>]*)>([\s\S]*?)<\/text:h>/gi, (_, attrs, inner) => {
      const m = /text:outline-level="(\d+)"/i.exec(attrs);
      const lvl = m ? Math.min(6, Math.max(1, parseInt(m[1], 10))) : 2;
      return `${S}h${lvl}${E}${inner}${S}/h${lvl}${E}`;
    })
    .replace(/<text:p\b[^>]*>([\s\S]*?)<\/text:p>/gi, `${S}p${E}$1${S}/p${E}`)
    .replace(/<text:list\b[^>]*>([\s\S]*?)<\/text:list>/gi, `${S}ul${E}$1${S}/ul${E}`)
    .replace(/<text:list-item\b[^>]*>([\s\S]*?)<\/text:list-item>/gi, `${S}li${E}$1${S}/li${E}`)
    .replace(/<text:line-break\s*\/?>/gi, `${S}br${E}`)
    .replace(/<text:tab\s*\/?>/gi, `${S}emsp${E}`)
    .replace(/<text:s(?:\s+text:c="(\d+)")?\s*\/?>/gi, (_, n) => ' '.repeat(Math.min(20, parseInt(n || '1', 10))))
    .replace(/<table:table\b[^>]*>([\s\S]*?)<\/table:table>/gi, `${S}table${E}$1${S}/table${E}`)
    .replace(/<table:table-row\b[^>]*>([\s\S]*?)<\/table:table-row>/gi, `${S}tr${E}$1${S}/tr${E}`)
    .replace(/<table:table-cell\b[^>]*>([\s\S]*?)<\/table:table-cell>/gi, `${S}td${E}$1${S}/td${E}`)
    .replace(/<[^>]+>/g, '');

  const decodedText = decodeXmlEntities(bodyXml);
  const escapedText = escapeHtml(decodedText);
  const htmlBody = escapedText
    .replace(/\uE000(\/?(?:h[1-6]|p|ul|li|table|tr|td))\uE001/g, '<$1>')
    .replace(/\uE000br\uE001/g, '<br>')
    .replace(/\uE000emsp\uE001/g, '&emsp;');

  const styledHtml = buildDocumentHtmlWrapper(htmlBody, {
    title: path.basename(odtPath),
    fontFamily: `'Segoe UI', 'Calibri', 'Arial', sans-serif`
  });

  return await renderHtmlToPdfViaChromium(styledHtml, options);
}

/**
 * 2. PLANILHAS E DADOS TABULARES (.xlsx, .xls, .xlsm, .xlsb, .ods, .csv, .tsv)
 */
async function convertSpreadsheetToPDF(filePath, ext, options) {
  // Para ODS e CSV, utiliza direto o motor SheetJS integrado para conversão instantânea
  if (ext === '.ods' || ext === '.csv' || ext === '.tsv') {
    // Segue para o Tier 3 SheetJS abaixo
  } else if (process.platform === 'win32' && ['.xlsx', '.xls', '.xlsm', '.xlsb'].includes(ext)) {
    // Para planilhas nativas do Excel no Windows, tenta Microsoft Excel COM primeiro
    try {
      return await convertViaMicrosoftOfficeCOM(filePath, 'excel', options);
    } catch (excelErr) {
      console.warn('MS Excel COM falhou ou indisponível, tentando próximo motor:', excelErr.message);
    }
  }

  // Tier 2: LibreOffice Headless
  if (['.xlsx', '.xls', '.xlsm', '.xlsb'].includes(ext)) {
    try {
      return await convertViaLibreOffice(filePath);
    } catch (loErr) {
      console.warn('LibreOffice indisponível para planilha, usando renderizador HTML/Chromium:', loErr.message);
    }
  }

  // Tier 3: Renderizador rico de tabelas via SheetJS (xlsx) + Chromium printToPDF
  const fileStats = fs.statSync(filePath);
  if (!fileStats.isFile()) {
    throw new Error('INVALID_FILE_TYPE');
  }
  if (fileStats.size > 100 * 1024 * 1024) {
    throw new Error('Planilha excede o limite máximo suportado (100 MB).');
  }

  let workbook;
  if (ext === '.csv' || ext === '.tsv') {
    const rawText = readTextSmartEncoding(filePath);
    workbook = xlsx.read(rawText, { type: 'string', raw: false });
  } else {
    workbook = xlsx.readFile(filePath, {
      cellStyles: true,
      cellNF: true,
      cellDates: true
    });
  }

  let sheetsHtml = '';
  let maxColumnsAcrossSheets = 0;

  workbook.SheetNames.forEach((sheetName, idx) => {
    const sheet = workbook.Sheets[sheetName];
    if (!sheet || !sheet['!ref']) return;

    const range = xlsx.utils.decode_range(sheet['!ref']);
    const colCount = range.e.c - range.s.c + 1;
    if (colCount > maxColumnsAcrossSheets) maxColumnsAcrossSheets = colCount;

    const tableHtml = xlsx.utils.sheet_to_html(sheet, { id: `sheet-${idx}`, editable: false });
    // Extrai apenas a tag <table>...</table> gerada pelo SheetJS
    const tableMatch = tableHtml.match(/<table[\s\S]*?<\/table>/i);
    if (tableMatch) {
      sheetsHtml += `
        <section class="sheet-section ${idx > 0 ? 'page-break' : ''}">
          ${workbook.SheetNames.length > 1 ? `<div class="sheet-header">${escapeHtml(sheetName)}</div>` : ''}
          <div class="table-wrap">${sanitizeRenderedHtml(tableMatch[0])}</div>
        </section>
      `;
    }
  });

  if (!sheetsHtml) {
    sheetsHtml = `<p class="empty-notice">Planilha vazia.</p>`;
  }

  const effectiveOrientation =
    options.orientation !== 'auto'
      ? options.orientation
      : (maxColumnsAcrossSheets > 6 ? 'landscape' : 'portrait');
  const cssMargin = options.margin === 'none' ? '0mm' : (options.margin === 'compact' ? '8mm' : '12mm');

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <style>
    @page {
      size: ${options.pageSize === 'Letter' ? 'Letter' : 'A4'} ${effectiveOrientation};
      margin: ${cssMargin};
    }
    * { box-sizing: border-box; }
    body {
      font-family: 'Calibri', 'Segoe UI', Arial, sans-serif;
      font-size: 9.5pt;
      line-height: 1.35;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet-section.page-break {
      page-break-before: always;
      break-before: page;
    }
    .sheet-header {
      font-size: 12pt;
      font-weight: 700;
      color: #1e293b;
      padding-bottom: 6pt;
      margin-bottom: 8pt;
      border-bottom: 2px solid #cbd5e1;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      table-layout: auto;
      font-size: ${maxColumnsAcrossSheets > 10 ? '7.5pt' : '9pt'};
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 4pt 6pt;
      vertical-align: middle;
      overflow-wrap: break-word;
      word-break: break-word;
    }
    tr:first-child td, th {
      background-color: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }
    tr:nth-child(even) td {
      background-color: #f8fafc;
    }
    tr {
      page-break-inside: avoid;
      break-inside: avoid;
    }
  </style>
</head>
<body>
  ${sheetsHtml}
</body>
</html>`;

  return await renderHtmlToPdfViaChromium(html, {
    ...options,
    orientation: effectiveOrientation,
    preferCSSPageSize: true
  });
}

/**
 * 3. APRESENTAÇÕES DE SLIDES (.pptx, .ppt, .ppsx, .pps, .odp)
 */
async function convertPresentationToPDF(filePath, ext, options) {
  // Tier 1: Microsoft PowerPoint COM no Windows — 100% fidelidade
  if (process.platform === 'win32') {
    try {
      return await convertViaMicrosoftOfficeCOM(filePath, 'powerpoint', options);
    } catch (pptErr) {
      console.warn('MS PowerPoint COM falhou ou indisponível, tentando próximo motor:', pptErr.message);
    }
  }

  // Tier 2: LibreOffice Headless
  try {
    return await convertViaLibreOffice(filePath);
  } catch (loErr) {
    console.warn('LibreOffice indisponível para slides, tentando extrator OOXML:', loErr.message);
  }

  // Tier 3: Extrator OOXML para .pptx / .ppsx via JSZip + Chromium printToPDF
  if (ext === '.pptx' || ext === '.ppsx' || ext === '.pptm') {
    return await convertPptxViaChromiumFallback(filePath);
  }

  throw new Error(`Para converter apresentações ${ext} sem Microsoft PowerPoint ou LibreOffice, salve como .pptx ou instale o PowerPoint / LibreOffice.`);
}

async function convertPptxViaChromiumFallback(pptxPath) {
  const data = fs.readFileSync(pptxPath);
  const zip = await JSZip.loadAsync(data);

  const slideFiles = Object.keys(zip.files)
    .filter(name => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const na = parseInt(a.match(/slide(\d+)\.xml/i)[1], 10);
      const nb = parseInt(b.match(/slide(\d+)\.xml/i)[1], 10);
      return na - nb;
    });

  if (slideFiles.length === 0) {
    throw new Error('Nenhum slide encontrado no arquivo PPTX.');
  }

  let slidesHtml = '';
  for (let i = 0; i < slideFiles.length; i++) {
    const slideXml = await zip.file(slideFiles[i]).async('string');
    const paragraphs = [];
    const pMatches = slideXml.match(/<a:p\b[\s\S]*?<\/a:p>/gi) || [];
    for (const pXml of pMatches) {
      const texts = [];
      const tMatches = pXml.match(/<a:t>([\s\S]*?)<\/a:t>/gi) || [];
      for (const tXml of tMatches) {
        texts.push(decodeXmlEntities(tXml.replace(/<\/?a:t>/gi, '')));
      }
      const line = texts.join('').trim();
      if (line) paragraphs.push(line);
    }

    const title = escapeHtml(paragraphs[0] || `Slide ${i + 1}`);
    const bodyItems = paragraphs.slice(1);

    slidesHtml += `
      <section class="slide">
        <div class="slide-inner">
          <h1 class="slide-title">${title}</h1>
          <div class="slide-body">
            ${bodyItems.map(item => `<p class="slide-p">${escapeHtml(item)}</p>`).join('')}
          </div>
          <div class="slide-footer">${i + 1} / ${slideFiles.length}</div>
        </div>
      </section>
    `;
  }

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <style>
    @page { size: 297mm 167mm; margin: 0; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: #fff; font-family: 'Segoe UI', 'Calibri', sans-serif; }
    .slide {
      width: 297mm;
      height: 167mm;
      padding: 18mm 22mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      break-after: page;
      background: #ffffff;
      color: #0f172a;
      position: relative;
    }
    .slide:last-child { page-break-after: auto; break-after: auto; }
    .slide-title { font-size: 26pt; font-weight: 700; color: #1e293b; margin: 0 0 12mm 0; }
    .slide-body { flex: 1; font-size: 15pt; line-height: 1.5; color: #334155; }
    .slide-p { margin: 0 0 5mm 0; }
    .slide-footer { font-size: 10pt; color: #64748b; text-align: right; }
  </style>
</head>
<body>${slidesHtml}</body>
</html>`;

  return await renderHtmlToPdfViaChromium(html, {
    orientation: 'landscape',
    margin: 'none',
    preferCSSPageSize: true
  });
}

/**
 * 4. NOTAS E ARQUIVOS DE TEXTO (.txt, .note, .notes, .log, etc.)
 * Preserva 100% das quebras de linha, múltiplos espaços, tabulações, acentuação, listas,
 * tabelas ASCII e emojis, sem nunca cortar linhas longas nem sobrepor páginas!
 */
async function convertNoteTextToPDF(filePath, options) {
  const text = readTextSmartEncoding(filePath);
  const html = buildNoteTextHtml(text, path.basename(filePath));
  return await renderHtmlToPdfViaChromium(html, options, path.dirname(filePath));
}

function buildNoteTextHtml(text, fileName) {
  // Normaliza quebras de linha CRLF -> LF mantendo todas as linhas em branco e espaços originais
  const normalized = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Detecta se a nota usa fonte monoespaçada (ex: tabelas ASCII, recibos, logs) ou prosa/notas comuns
  const hasAsciiBoxOrColumns = /[┌┬┐├┼┤└┴┘│─╔╦╗╠╬╣╚╩╝║═]|\t.*\t/.test(normalized);
  const fontStack = hasAsciiBoxOrColumns
    ? `'Cascadia Mono', 'Consolas', 'Courier New', monospace`
    : `'Segoe UI', -apple-system, BlinkMacSystemFont, 'Calibri', Roboto, sans-serif`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(fileName)}</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #111827;
      font-family: ${fontStack};
      font-size: 11pt;
      line-height: 1.55;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .note-content {
      white-space: pre-wrap;
      overflow-wrap: break-word;
      word-break: break-word;
      tab-size: 4;
      -moz-tab-size: 4;
      font-variant-ligatures: none;
      margin: 0;
    }
  </style>
</head>
<body>
  <div class="note-content">${escapeHtml(normalized)}</div>
</body>
</html>`;
}

/**
 * 5. MARKDOWN & NOTAS RICAS (.md, .markdown — Obsidian, Notion, Apple/Bear Notes, GitHub)
 */
async function convertMarkdownToPDF(filePath, options) {
  const { marked } = await import('marked');
  const rawMd = readTextSmartEncoding(filePath);

  // Remove frontmatter YAML se existir no topo da nota (ou transforma em metadados limpos)
  let bodyMd = rawMd;
  let frontmatterHtml = '';
  const fmMatch = rawMd.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (fmMatch) {
    bodyMd = rawMd.slice(fmMatch[0].length);
    const metaLines = fmMatch[1]
      .split(/\r?\n/)
      .filter(l => l.includes(':'))
      .map(l => {
        const idx = l.indexOf(':');
        const k = l.slice(0, idx).trim();
        const v = l.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
        return `<span class="fm-badge"><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</span>`;
      });
    if (metaLines.length > 0) {
      frontmatterHtml = `<div class="frontmatter-bar">${metaLines.join('')}</div>`;
    }
  }

  marked.setOptions({
    gfm: true,
    breaks: true
  });

  const renderedHtml = sanitizeRenderedHtml(marked.parse(bodyMd));
  const fullHtml = buildDocumentHtmlWrapper(frontmatterHtml + renderedHtml, {
    title: path.basename(filePath),
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Calibri', Roboto, sans-serif`
  });

  return await renderHtmlToPdfViaChromium(fullHtml, options, path.dirname(filePath));
}

function buildDocumentHtmlWrapper(bodyHtml, { title = '', fontFamily = `'Segoe UI', sans-serif` } = {}) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      font-family: ${fontFamily};
      font-size: 11pt;
      line-height: 1.55;
      color: #111827;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .frontmatter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 6pt;
      margin-bottom: 14pt;
      padding-bottom: 10pt;
      border-bottom: 1px solid #e2e8f0;
    }
    .fm-badge {
      font-size: 9pt;
      background: #f1f5f9;
      color: #334155;
      padding: 3pt 7pt;
      border-radius: 4pt;
      border: 1px solid #cbd5e1;
    }
    h1, h2, h3, h4, h5, h6 {
      color: #0f172a;
      font-weight: 700;
      line-height: 1.3;
      page-break-after: avoid;
      break-after: avoid;
    }
    h1 { font-size: 20pt; margin: 0 0 10pt 0; padding-bottom: 4pt; border-bottom: 1px solid #e2e8f0; }
    h2 { font-size: 15.5pt; margin: 16pt 0 8pt 0; }
    h3 { font-size: 13pt; margin: 13pt 0 6pt 0; }
    h4 { font-size: 11.5pt; margin: 10pt 0 4pt 0; }
    p { margin: 0 0 8pt 0; orphans: 3; widows: 3; }
    ul, ol { margin: 0 0 9pt 0; padding-left: 1.6em; }
    li { margin: 3pt 0; }
    li > input[type="checkbox"] {
      margin-right: 6pt;
      transform: scale(1.1);
      vertical-align: middle;
    }
    blockquote {
      margin: 10pt 0;
      padding: 8pt 12pt;
      border-left: 4px solid #3b82f6;
      background: #f8fafc;
      color: #334155;
      border-radius: 0 4pt 4pt 0;
    }
    blockquote p:last-child { margin-bottom: 0; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10pt 0;
      font-size: 10pt;
      page-break-inside: auto;
    }
    tr { page-break-inside: avoid; break-inside: avoid; }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 6pt 8pt;
      text-align: left;
      vertical-align: top;
    }
    th {
      background-color: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }
    tr:nth-child(even) td { background-color: #f8fafc; }
    code {
      font-family: 'Cascadia Mono', 'Consolas', 'Courier New', monospace;
      font-size: 9.5pt;
      background: #f1f5f9;
      padding: 1.5pt 4pt;
      border-radius: 3pt;
      color: #0f172a;
    }
    pre {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 10pt 12pt;
      border-radius: 6pt;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      font-size: 9pt;
      line-height: 1.45;
      margin: 10pt 0;
      page-break-inside: avoid;
    }
    pre code { background: none; padding: 0; border: none; }
    img {
      max-width: 100%;
      height: auto;
      display: block;
      margin: 10pt auto;
      page-break-inside: avoid;
    }
    hr {
      border: none;
      border-top: 1px solid #cbd5e1;
      margin: 14pt 0;
    }
    a { color: #2563eb; text-decoration: underline; }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
}

/**
 * 6. ARQUIVOS HTML / WEB (.html, .htm, .xhtml, .mhtml)
 * Carrega diretamente no motor Chromium do Electron para manter 100% do CSS, fontes,
 * imagens relativas e layout da página.
 */
async function convertHtmlFileToPDF(filePath, options) {
  const resolvedHtmlPath = path.resolve(filePath);
  const baseDir = path.dirname(resolvedHtmlPath);
  const allowedUrl = pathToFileURL(resolvedHtmlPath).href;
  const ses = createIsolatedConverterSession({
    allowedDirs: [baseDir],
    allowedMainUrls: [allowedUrl],
    csp: CONVERTER_HTML_FILE_CSP
  });

  const printWin = new BrowserWindow({
    width: 1200,
    height: 900,
    show: false,
    webPreferences: {
      session: ses,
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      javascript: false
    }
  });

  printWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  printWin.webContents.on('will-navigate', (event, targetUrl) => {
    if (targetUrl !== allowedUrl) {
      event.preventDefault();
    }
  });
  printWin.webContents.on('will-frame-navigate', (event) => {
    if (!event.isMainFrame || event.url !== allowedUrl) {
      event.preventDefault();
    }
  });

  try {
    await printWin.loadFile(resolvedHtmlPath);
    await new Promise(r => setTimeout(r, 150));

    const pdfBuffer = await printWin.webContents.printToPDF({
      pageSize: options.pageSize === 'Letter' ? 'Letter' : 'A4',
      landscape: options.orientation === 'landscape',
      printBackground: true,
      preferCSSPageSize: true,
      margins: getPrintMargins(options.margin)
    });

    return Buffer.from(pdfBuffer);
  } finally {
    if (!printWin.isDestroyed()) printWin.close();
    await cleanupIsolatedSession(ses);
  }
}

/**
 * 7. CÓDIGO-FONTE E DADOS ESTRUTURADOS (.json, .xml, .yaml, .sql, .js, .ts, .py, etc.)
 */
async function convertCodeOrStructuredToPDF(filePath, ext, options) {
  let raw = readTextSmartEncoding(filePath);

  if (ext === '.json') {
    try {
      raw = JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      // Mantém original se não for JSON estrito (ex: JSONC)
    }
  }

  const lines = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const numberedRows = lines
    .map((line, i) => `<tr><td class="ln">${i + 1}</td><td class="lc">${escapeHtml(line) || ' '}</td></tr>`)
    .join('');

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: 'Cascadia Mono', 'Consolas', 'Courier New', monospace;
      font-size: 9pt;
      line-height: 1.45;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .code-header {
      font-family: 'Segoe UI', sans-serif;
      font-size: 10pt;
      font-weight: 700;
      color: #334155;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-bottom: none;
      padding: 6pt 10pt;
      border-radius: 6pt 6pt 0 0;
    }
    table.code-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #cbd5e1;
    }
    td.ln {
      width: 1%;
      white-space: nowrap;
      text-align: right;
      padding: 1pt 8pt;
      color: #64748b;
      background: #f8fafc;
      border-right: 1px solid #e2e8f0;
      user-select: none;
      vertical-align: top;
    }
    td.lc {
      padding: 1pt 8pt;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
      tab-size: 4;
      vertical-align: top;
    }
  </style>
</head>
<body>
  <div class="code-header">${escapeHtml(path.basename(filePath))}</div>
  <table class="code-table"><tbody>${numberedRows}</tbody></table>
</body>
</html>`;

  return await renderHtmlToPdfViaChromium(html, options);
}

/**
 * 8. IMAGENS RASTER (.jpg, .jpeg, .png, .gif, .bmp, .webp, .tiff, .avif, .ico)
 * Usa sharp para corrigir rotação EXIF automaticamente e suporta qualquer formato de imagem!
 */
async function convertImageToPDF(imagePath, options = {}) {
  let pngBuffer = null;
  let imgW = 595;
  let imgH = 842;
  const imgExt = path.extname(imagePath).toLowerCase();

  // Tratamento especializado para fotos HEIC/HEIF de celulares modernos (iPhone / Samsung)
  if (['.heic', '.heif', '.heics', '.heifs'].includes(imgExt)) {
    try {
      const heicDecode = require('heic-decode');
      const inputBuffer = fs.readFileSync(imagePath);
      const { width, height, data } = await heicDecode({ buffer: inputBuffer });
      if (sharp) {
        pngBuffer = await sharp(Buffer.from(data), {
          raw: { width, height, channels: 4 }
        }).png().toBuffer();
        imgW = width || 595;
        imgH = height || 842;
      }
    } catch (heicErr) {
      console.warn('Fallback para rotina padrão em arquivo HEIC/HEIF:', heicErr.message);
    }
  }

  if (!pngBuffer && sharp) {
    try {
      const imagePipeline = sharp(imagePath, { animated: false }).rotate();
      const metadata = await imagePipeline.metadata();
      pngBuffer = await imagePipeline.png().toBuffer();
      imgW = metadata.width || 595;
      imgH = metadata.height || 842;
    } catch (sharpErr) {
      console.warn('Fallback de sharp para Chromium em convertImageToPDF:', sharpErr.message);
    }
  }

  // Se sharp não estiver disponível no runtime do Electron ou falhar, usa nativeImage / Chromium
  if (!pngBuffer) {
    const { nativeImage } = require('electron');
    const nImg = nativeImage.createFromPath(imagePath);
    if (!nImg.isEmpty()) {
      const size = nImg.getSize();
      imgW = size.width || 595;
      imgH = size.height || 842;
      pngBuffer = nImg.toPNG();
    } else {
      if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(imgExt)) {
        throw new Error('Arquivo de imagem inválido ou corrompido.');
      }
      // Renderiza via Chromium (suporta WebP, AVIF, GIF, BMP, TIFF, ICO com orientação EXIF automática via image-orientation: from-image)
      const imgUrl = pathToFileURL(imagePath).href;
      const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #ffffff;
    }
    img {
      max-width: 100%;
      max-height: 100vh;
      width: auto;
      height: auto;
      image-orientation: from-image;
      display: block;
    }
  </style>
</head>
<body><img src="${escapeHtml(imgUrl)}" alt=""></body>
</html>`;
      return await renderHtmlToPdfViaChromium(html, options, path.dirname(imagePath));
    }
  }

  const pdfDoc = await PDFDocument.create();
  const embeddedImage = await pdfDoc.embedPng(pngBuffer);

  imgW = embeddedImage.width || imgW;
  imgH = embeddedImage.height || imgH;

  // Se pageSize for 'auto' (Padrão para imagens), cria a página com a proporção exata 1:1 da imagem sem cortes
  if (!options.pageSize || options.pageSize === 'auto') {
    const page = pdfDoc.addPage([imgW, imgH]);
    page.drawImage(embeddedImage, {
      x: 0,
      y: 0,
      width: imgW,
      height: imgH
    });
  } else {
    // Ajusta a imagem dentro de uma página A4 ou Letter mantendo 100% da proporção (aspect ratio)
    const baseDims = options.pageSize === 'Letter' ? [612, 792] : [595.28, 841.89];
    const isLandscape =
      options.orientation === 'landscape' ||
      (options.orientation === 'auto' && imgW > imgH);
    const pageW = isLandscape ? baseDims[1] : baseDims[0];
    const pageH = isLandscape ? baseDims[0] : baseDims[1];

    const pad = options.margin === 'none' ? 0 : (options.margin === 'compact' ? 20 : 36);
    const availW = Math.max(10, pageW - pad * 2);
    const availH = Math.max(10, pageH - pad * 2);
    const scale = Math.min(availW / imgW, availH / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    const page = pdfDoc.addPage([pageW, pageH]);
    page.drawImage(embeddedImage, { x, y, width: drawW, height: drawH });
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

/**
 * 9. GRÁFICOS VETORIAIS (.svg)
 * Renderiza como vetor puro via Chromium para manter curvas e textos infinitamente nítidos.
 */
async function convertSvgToPDF(svgPath, options = {}) {
  const svgContent = sanitizeSvgContent(readTextSmartEncoding(svgPath));
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
    }
    svg {
      max-width: 100%;
      max-height: 100vh;
      width: auto;
      height: auto;
    }
  </style>
</head>
<body>${svgContent}</body>
</html>`;

  return await renderHtmlToPdfViaChromium(html, options, path.dirname(svgPath));
}

/**
 * 10. FALLBACK UNIVERSAL PARA ARQUIVOS DESCONHECIDOS
 * Verifica se é um arquivo textual (ex: nota sem extensão ou formato customizado) e converte preservando formatação.
 */
async function convertUnknownFileToPDF(filePath, ext, options) {
  const buf = fs.readFileSync(filePath);
  // Verifica se os primeiros 4KB parecem texto legível (sem bytes nulos excessivos fora de UTF-16)
  const sample = buf.subarray(0, Math.min(buf.length, 4096));
  let nullBytes = 0;
  for (let i = 0; i < sample.length; i++) {
    if (sample[i] === 0) nullBytes++;
  }

  const isLikelyUtf16 =
    (buf.length >= 2 && buf[0] === 0xFF && buf[1] === 0xFE) ||
    (buf.length >= 2 && buf[0] === 0xFE && buf[1] === 0xFF);

  if (isLikelyUtf16 || nullBytes / Math.max(1, sample.length) < 0.05) {
    return await convertNoteTextToPDF(filePath, options);
  }

  // Se for binário, tenta LibreOffice como última alternativa
  try {
    return await convertViaLibreOffice(filePath);
  } catch {
    throw new Error(
      `O formato "${ext || 'desconhecido'}" é um arquivo binário proprietário não suportado diretamente. Use arquivos Word, Notas, Markdown, Excel, PowerPoint, HTML, PDF ou Imagens.`
    );
  }
}

module.exports = {
  convertSingleFileToPdf,
  convertViaMicrosoftOfficeCOM,
  convertViaLibreOffice,
  convertWordOrRichTextToPDF,
  convertSpreadsheetToPDF,
  convertPresentationToPDF,
  convertNoteTextToPDF,
  convertMarkdownToPDF,
  convertHtmlFileToPDF,
  convertCodeOrStructuredToPDF,
  convertImageToPDF,
  convertSvgToPDF,
  convertUnknownFileToPDF,
  convertPdfToDocx,
  convertPdfToXlsx,
  convertPdfToPptx,
  convertPdfToImages,
  renderPdfPagesToImages,
  extractEmbeddedImagesFromPdf,
  inspectPdfForImages,
  convertPdfToTxt,
  transcodeMediaFile,
  getFfmpegPath,
  getFormatMetadata,
  FORMAT_CATEGORIES,
  sanitizeErrorMessage,
  sanitizeRenderedHtml,
  sanitizeSvgContent
};
