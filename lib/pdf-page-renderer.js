import * as pdfjsLib from './pdf.min.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.mjs', import.meta.url).href;

(async () => {
  try {
    const job = await window.pdfRendererBridge.getJob();
    if (!job || !job.pdfBytes) {
      throw new Error('Dados do PDF ausentes para renderização.');
    }

    const rawBytes = job.pdfBytes instanceof Uint8Array
      ? job.pdfBytes
      : new Uint8Array(job.pdfBytes);

    const loadingTask = pdfjsLib.getDocument({ data: rawBytes });
    const pdf = await loadingTask.promise;
    const pages = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: job.scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));
      const ctx = canvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport }).promise;
      pages.push({
        pageNumber: i,
        b64: canvas.toDataURL(job.mimeType, 0.95).split(',')[1]
      });
    }

    window.pdfRendererBridge.submitResult({
      ok: true,
      numPages: pdf.numPages,
      pages
    });
  } catch (err) {
    window.pdfRendererBridge.submitResult({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
})();
