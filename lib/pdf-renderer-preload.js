const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pdfRendererBridge', {
  getJob: () => ipcRenderer.invoke('pdf-renderer:get-job'),
  submitResult: (result) => ipcRenderer.send('pdf-renderer:submit-result', result)
});
