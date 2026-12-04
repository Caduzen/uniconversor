const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getPathForFile: (file) => (webUtils && typeof webUtils.getPathForFile === 'function' ? webUtils.getPathForFile(file) : (file ? file.path : '')),
  selectFile: () => ipcRenderer.invoke('select-file'),
  selectDirectory: (defaultPath) => ipcRenderer.invoke('select-directory', defaultPath),
  savePdf: (defaultName) => ipcRenderer.invoke('save-pdf', defaultName),
  convertToPdf: (filePath, options) => ipcRenderer.invoke('convert-to-pdf', filePath, options),
  mergeToSinglePdf: (filePaths, options) => ipcRenderer.invoke('merge-to-single-pdf', filePaths, options),
  convertBatchSeparate: (filePaths, targetDir, options) => ipcRenderer.invoke('convert-batch-separate', filePaths, targetDir, options),
  optimizePdf: (pdfBuffer) => ipcRenderer.invoke('optimize-pdf', pdfBuffer),
  getFileInfo: (filePath) => ipcRenderer.invoke('get-file-info', filePath),
  savePdfFile: (savePath, pdfBuffer) => ipcRenderer.invoke('save-pdf-file', savePath, pdfBuffer),
  readFileBuffer: (filePath) => ipcRenderer.invoke('read-file-buffer', filePath),
  openPath: (filePath) => ipcRenderer.invoke('open-path', filePath),
  showItemInFolder: (filePath) => ipcRenderer.invoke('show-item-in-folder', filePath),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  getSystemLocale: () => ipcRenderer.invoke('get-system-locale'),
  joinPath: (...segments) => ipcRenderer.invoke('join-path', ...segments),
  pdfToDocx: (filePath, options) => ipcRenderer.invoke('pdf-to-docx', filePath, options),
  pdfToXlsx: (filePath, options) => ipcRenderer.invoke('pdf-to-xlsx', filePath, options),
  pdfToPptx: (filePath, options) => ipcRenderer.invoke('pdf-to-pptx', filePath, options),
  pdfToImages: (filePath, options) => ipcRenderer.invoke('pdf-to-images', filePath, options),
  pdfToPageImages: (filePath, options) => ipcRenderer.invoke('pdf-to-page-images', filePath, options),
  pdfExtractImages: (filePath) => ipcRenderer.invoke('pdf-extract-images', filePath),
  inspectPdfForImages: (filePath) => ipcRenderer.invoke('inspect-pdf-for-images', filePath),
  pdfToTxt: (filePath, options) => ipcRenderer.invoke('pdf-to-txt', filePath, options),
  convertMedia: (filePath, options) => ipcRenderer.invoke('convert-media', filePath, options),
  saveCustomFile: (defaultName, filters) => ipcRenderer.invoke('save-custom-file', defaultName, filters),
  onConversionProgress: (callback) => {
    ipcRenderer.removeAllListeners('conversion-progress');
    if (typeof callback !== 'function') {
      return () => {};
    }
    const listener = (_event, pct) => callback(pct);
    ipcRenderer.on('conversion-progress', listener);
    return () => {
      ipcRenderer.removeListener('conversion-progress', listener);
    };
  }
});
