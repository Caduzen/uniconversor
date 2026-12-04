const { contextBridge, ipcRenderer } = require('electron');

const params = new URLSearchParams(typeof window !== 'undefined' && window.location ? window.location.search : '');
const bridgeMode = params.get('bridge') || 'android';

if (bridgeMode === 'android') {
  contextBridge.exposeInMainWorld('AndroidBridge', {
    savePdfToDownloads: (base64Data, rawFileName) =>
      ipcRenderer.sendSync('e2e-mob-bridge', { fn: 'savePdfToDownloads', base64Data, rawFileName }),
    saveFileToDownloads: (base64Data, rawFileName, mimeType) =>
      ipcRenderer.sendSync('e2e-mob-bridge', { fn: 'saveFileToDownloads', base64Data, rawFileName, mimeType }),
    openPdfFile: (base64Data, rawFileName) =>
      ipcRenderer.sendSync('e2e-mob-bridge', { fn: 'openPdfFile', base64Data, rawFileName }),
    sharePdfFile: (base64Data, rawFileName) =>
      ipcRenderer.sendSync('e2e-mob-bridge', { fn: 'sharePdfFile', base64Data, rawFileName }),
    shareAssetImage: (assetFileName) =>
      ipcRenderer.sendSync('e2e-mob-bridge', { fn: 'shareAssetImage', assetFileName }),
    openExternalUrl: (url) =>
      ipcRenderer.sendSync('e2e-mob-bridge', { fn: 'openExternalUrl', url }),
    renderPdfPageToPngBase64: (base64Pdf) =>
      ipcRenderer.sendSync('e2e-mob-render', { mode: 'single', base64Pdf }),
    renderAllPdfPagesToPngBase64Json: (base64Pdf) =>
      ipcRenderer.sendSync('e2e-mob-render', { mode: 'all', base64Pdf })
  });
} else if (bridgeMode === 'ios') {
  contextBridge.exposeInMainWorld('webkit', {
    messageHandlers: {
      iOSBridge: {
        postMessage: (payload) => ipcRenderer.sendSync('e2e-mob-ios', payload)
      }
    }
  });
}
