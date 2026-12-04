const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

process.env.ELECTRON_RUN_TESTS = '1';

const ROOT_DIR = path.resolve(__dirname, '..');
const FIXTURES_DIR = path.join(__dirname, 'arquivos-de-teste');
const OUTPUT_DIR = path.join(__dirname, 'saida-pdf');
const REPORT_JSON_PATH = path.join(__dirname, 'resultado-testes.json');

app.whenReady().then(async () => {
  console.log('INICIANDO BATERIA COMPLETA DE TESTES DE CONVERSÃO PARA PDF');

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Carrega o motor principal de conversão
  const mainModule = require(path.join(ROOT_DIR, 'main.js'));
  const { convertSingleFileToPdf } = mainModule;

  // Garante que as fixtures existam
  const fixtureFiles = fs.readdirSync(FIXTURES_DIR).filter(f => !f.startsWith('.'));
  console.log(`Encontrados ${fixtureFiles.length} arquivos de teste em ${FIXTURES_DIR}`);

  const results = [];
  let passedCount = 0;
  let failedCount = 0;

  for (const fileName of fixtureFiles) {
    const inputPath = path.join(FIXTURES_DIR, fileName);
    const ext = path.extname(fileName).toLowerCase();
    const baseName = path.basename(fileName, ext);
    const outputPath = path.join(OUTPUT_DIR, `${baseName}_de_${ext.replace('.', '')}.pdf`);

    const inputStat = fs.statSync(inputPath);
    const startTime = Date.now();
    let status = 'PASS';
    let errorMessage = null;
    let pageCount = 0;
    let dimensions = [];
    let pdfSize = 0;

    try {
      console.log(`[TESTANDO] Formato: ${ext.toUpperCase().padEnd(8)} Arquivo: ${fileName}`);
      
      const pdfBuffer = await convertSingleFileToPdf(inputPath, {
        pageSize: 'auto',
        orientation: 'auto',
        margin: 'default'
      });

      if (!pdfBuffer || pdfBuffer.length < 100) {
        throw new Error(`Buffer PDF gerado vazio ou muito pequeno (${pdfBuffer ? pdfBuffer.length : 0} bytes)`);
      }

      // Validação de cabeçalho mágico %PDF-
      const header = pdfBuffer.subarray(0, 5).toString('ascii');
      if (!header.startsWith('%PDF-')) {
        throw new Error(`Cabeçalho inválido no arquivo gerado: "${header}". Esperado: "%PDF-"`);
      }

      // Validação estrutural profunda com pdf-lib
      const pdfDoc = await PDFDocument.load(pdfBuffer, { ignoreEncryption: true });
      pageCount = pdfDoc.getPageCount();
      if (pageCount < 1) {
        throw new Error('PDF gerado não contém nenhuma página legível.');
      }

      const pages = pdfDoc.getPages();
      dimensions = pages.map(p => ({
        width: Math.round(p.getWidth()),
        height: Math.round(p.getHeight())
      }));

      // Salva o PDF no disco para inspeção
      fs.writeFileSync(outputPath, pdfBuffer);
      pdfSize = pdfBuffer.length;
      passedCount++;
      console.log(`  -> [PASS] Páginas: ${pageCount} | Tamanho: ${(pdfSize / 1024).toFixed(1)} KB | Tempo: ${Date.now() - startTime}ms`);
    } catch (err) {
      status = 'FAIL';
      errorMessage = err.message;
      failedCount++;
      console.error(`  -> [FAIL] Erro na conversão de ${fileName}:`, err.message);
    }

    results.push({
      testType: 'single',
      fileName,
      extension: ext,
      inputSizeBytes: inputStat.size,
      outputPdfPath: path.relative(ROOT_DIR, outputPath).replace(/\\/g, '/'),
      outputSizeBytes: pdfSize,
      status,
      pageCount,
      dimensions,
      durationMs: Date.now() - startTime,
      errorMessage
    });
  }

  // Teste de Múltiplos Arquivos (Modo Mesclagem / Merge)
  console.log('\n[TESTANDO] Múltiplos Arquivos - Modo Mesclagem Unificada (Merge in 1 PDF)...');
  const mergeStartTime = Date.now();
  const sampleMergeFiles = [
    path.join(FIXTURES_DIR, 'amostra.md'),
    path.join(FIXTURES_DIR, 'amostra.txt'),
    path.join(FIXTURES_DIR, 'amostra.html'),
    path.join(FIXTURES_DIR, 'amostra.svg')
  ];

  try {
    const mergeOutputPath = path.join(OUTPUT_DIR, 'multiplos_mesclados_unificado.pdf');
    
    // Simula a lógica de merge do main.js
    const mergedPdfDoc = await PDFDocument.create();
    for (const fPath of sampleMergeFiles) {
      const singleBuf = await convertSingleFileToPdf(fPath, { pageSize: 'auto' });
      const srcDoc = await PDFDocument.load(singleBuf, { ignoreEncryption: true });
      const copiedPages = await mergedPdfDoc.copyPages(srcDoc, srcDoc.getPageIndices());
      copiedPages.forEach(page => mergedPdfDoc.addPage(page));
    }

    const mergedBytes = await mergedPdfDoc.save();
    fs.writeFileSync(mergeOutputPath, mergedBytes);

    const mergedVerifyDoc = await PDFDocument.load(mergedBytes);
    const mergedPages = mergedVerifyDoc.getPageCount();

    if (mergedPages < 4) {
      throw new Error(`Número de páginas esperado >= 4, obtido: ${mergedPages}`);
    }

    passedCount++;
    console.log(`  -> [PASS] Merge bem-sucedido! Páginas totais: ${mergedPages} | Tamanho: ${(mergedBytes.length / 1024).toFixed(1)} KB | Tempo: ${Date.now() - mergeStartTime}ms`);

    results.push({
      testType: 'multi-merge',
      fileName: '4 Arquivos (MD + TXT + HTML + SVG)',
      extension: 'multi-merge',
      inputSizeBytes: sampleMergeFiles.reduce((acc, f) => acc + fs.statSync(f).size, 0),
      outputPdfPath: path.relative(ROOT_DIR, mergeOutputPath).replace(/\\/g, '/'),
      outputSizeBytes: mergedBytes.length,
      status: 'PASS',
      pageCount: mergedPages,
      durationMs: Date.now() - mergeStartTime,
      errorMessage: null
    });
  } catch (err) {
    failedCount++;
    console.error('  -> [FAIL] Erro no teste de merge:', err.message);
    results.push({
      testType: 'multi-merge',
      fileName: '4 Arquivos (MD + TXT + HTML + SVG)',
      extension: 'multi-merge',
      status: 'FAIL',
      errorMessage: err.message
    });
  }

  // Teste de Múltiplos Arquivos (Modo Separado em Lote)
  console.log('\n[TESTANDO] Múltiplos Arquivos - Modo Separado (Batch em Lote)...');
  const batchStartTime = Date.now();
  const batchDir = path.join(OUTPUT_DIR, 'lote-separado');
  if (!fs.existsSync(batchDir)) fs.mkdirSync(batchDir, { recursive: true });

  try {
    const sampleBatchFiles = [
      path.join(FIXTURES_DIR, 'amostra.json'),
      path.join(FIXTURES_DIR, 'amostra.sql'),
      path.join(FIXTURES_DIR, 'amostra.py')
    ];

    const batchGenerated = [];
    for (const fPath of sampleBatchFiles) {
      const base = path.basename(fPath, path.extname(fPath));
      const outP = path.join(batchDir, `${base}_${path.extname(fPath).replace('.', '')}.pdf`);
      const bBuf = await convertSingleFileToPdf(fPath, {});
      fs.writeFileSync(outP, bBuf);
      
      const doc = await PDFDocument.load(bBuf);
      batchGenerated.push({ path: outP, pages: doc.getPageCount() });
    }

    if (batchGenerated.length !== sampleBatchFiles.length) {
      throw new Error(`Esperado ${sampleBatchFiles.length} arquivos gerados, obtido ${batchGenerated.length}`);
    }

    passedCount++;
    console.log(`  -> [PASS] Batch de ${batchGenerated.length} arquivos gerado separadamente com sucesso! Tempo: ${Date.now() - batchStartTime}ms`);

    results.push({
      testType: 'multi-batch',
      fileName: '3 Arquivos (JSON + SQL + PY)',
      extension: 'multi-batch',
      status: 'PASS',
      pageCount: batchGenerated.reduce((a, b) => a + b.pages, 0),
      durationMs: Date.now() - batchStartTime,
      errorMessage: null
    });
  } catch (err) {
    failedCount++;
    console.error('  -> [FAIL] Erro no teste batch:', err.message);
    results.push({
      testType: 'multi-batch',
      fileName: '3 Arquivos (JSON + SQL + PY)',
      extension: 'multi-batch',
      status: 'FAIL',
      errorMessage: err.message
    });
  }

  // Testes Bidirecionais de PDF (PDF -> DOCX, XLSX, PPTX, PNG, TXT) e ligaduras nulas (\x00)
  console.log('\n[TESTANDO] Conversões Bidirecionais de PDF (PDF -> Word, Excel, PowerPoint, PNG, TXT + Validação MS Office Real)...');
  const samplePdfPath = path.join(FIXTURES_DIR, 'amostra.pdf');
  const biDir = path.join(OUTPUT_DIR, 'bidirecional');
  if (!fs.existsSync(biDir)) fs.mkdirSync(biDir, { recursive: true });

  // Cria um PDF com ligaduras nulas (\x00) para validar reconstrução tipográfica
  const ligaturePdfPath = path.join(biDir, 'pdf_ligaduras_nulas.pdf');
  const rawPdfWithNulls = Buffer.concat([
    Buffer.from('%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >> endobj\n4 0 obj << /Length 120 >>\nstream\nBT /F1 12 Tf 72 720 Td (Relatorio de Pra', 'latin1'),
    Buffer.from([0x00]),
    Buffer.from('ca - So', 'latin1'),
    Buffer.from([0x00]),
    Buffer.from('ware & O', 'latin1'),
    Buffer.from([0x00]),
    Buffer.from('mizacao - Gestao administra', 'latin1'),
    Buffer.from([0x00]),
    Buffer.from('va) Tj ET\nendstream\nendobj\nxref\n0 5\ntrailer << /Size 5 /Root 1 0 R >>\n%%EOF\n', 'latin1')
  ]);
  fs.writeFileSync(ligaturePdfPath, rawPdfWithNulls);

  const biTests = [
    { name: 'PDF -> Word (.docx) [Validação MS Word Real]', ext: '.docx', fn: () => mainModule.convertPdfToDocx(ligaturePdfPath) },
    { name: 'PDF -> Excel (.xlsx) [Validação MS Excel Real]', ext: '.xlsx', fn: () => mainModule.convertPdfToXlsx(ligaturePdfPath) },
    { name: 'PDF -> PowerPoint (.pptx) [Validação MS PowerPoint Real]', ext: '.pptx', fn: () => mainModule.convertPdfToPptx(ligaturePdfPath) },
    { name: 'PDF -> Imagem HD (.png)', ext: '.png', fn: () => mainModule.convertPdfToImages(samplePdfPath) },
    { name: 'PDF -> Texto Limpo (.txt) [Reconstrução de Ligaduras]', ext: '.txt', fn: () => mainModule.convertPdfToTxt(ligaturePdfPath) }
  ];

  const generatedOfficePaths = {};

  for (const bt of biTests) {
    const t0 = Date.now();
    try {
      const outBuf = await bt.fn();
      if (!outBuf || outBuf.length < 10) {
        throw new Error(`Saída vazia para ${bt.name}`);
      }
      const outP = path.join(biDir, `amostra_pdf_convertido${bt.ext}`);
      fs.writeFileSync(outP, outBuf);
      generatedOfficePaths[bt.ext] = outP;

      if (bt.ext === '.txt') {
        const txtContent = outBuf.toString('utf8');
        if (txtContent.includes('\u0000')) {
          throw new Error('O texto extraído ainda contém bytes nulos (\\u0000)!');
        }
        if (!txtContent.includes('Pratica') || !txtContent.includes('Software') || !txtContent.includes('Otimizacao') || !txtContent.includes('administrativa')) {
          throw new Error('Falha na reconstrução de ligaduras: ' + txtContent);
        }
      }

      passedCount++;
      console.log(`  -> [PASS] ${bt.name} gerado (${(outBuf.length / 1024).toFixed(1)} KB) em ${Date.now() - t0}ms`);
      results.push({
        testType: 'bidirectional-pdf',
        fileName: bt.name,
        extension: bt.ext,
        outputSizeBytes: outBuf.length,
        status: 'PASS',
        durationMs: Date.now() - t0,
        errorMessage: null
      });
    } catch (err) {
      failedCount++;
      console.error(`  -> [FAIL] ${bt.name}:`, err.message);
      results.push({
        testType: 'bidirectional-pdf',
        fileName: bt.name,
        extension: bt.ext,
        status: 'FAIL',
        errorMessage: err.message
      });
    }
  }

  // Validação Real de Abertura no Microsoft Word, Excel e PowerPoint via COM (Windows)
  if (process.platform === 'win32' && generatedOfficePaths['.docx'] && generatedOfficePaths['.xlsx'] && generatedOfficePaths['.pptx']) {
    const tOffice = Date.now();
    try {
      const { execFileSync } = require('child_process');
      const psVerifyPath = path.join(biDir, 'verify-office-open.ps1');
      const psVerifyScript = `
$ErrorActionPreference = 'Stop'
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
  $doc = $word.Documents.Open('${generatedOfficePaths['.docx'].replace(/'/g, "''")}')
  $wordText = $doc.Content.Text.Trim()
  $doc.Close(0)
  if (-not $wordText.Contains('Pratica') -or -not $wordText.Contains('Software')) {
    throw "Texto do DOCX no Word não contém ligaduras reconstruídas: $wordText"
  }
} finally {
  $word.Quit()
}

$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$excel.DisplayAlerts = $false
try {
  $wb = $excel.Workbooks.Open('${generatedOfficePaths['.xlsx'].replace(/'/g, "''")}')
  $wb.Close($false)
} finally {
  $excel.Quit()
}

$ppt = New-Object -ComObject PowerPoint.Application
try {
  $pres = $ppt.Presentations.Open('${generatedOfficePaths['.pptx'].replace(/'/g, "''")}', -1, 0, 0)
  $slideCount = $pres.Slides.Count
  $pres.Close()
  if ($slideCount -lt 1) { throw "PPTX sem slides" }
} finally {
  $ppt.Quit()
}
Write-Output "OFFICE_REAL_OPEN_PASS"
`;
      fs.writeFileSync(psVerifyPath, psVerifyScript, 'utf8');
      const verifyOut = execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psVerifyPath], { encoding: 'utf8', timeout: 25000 });
      if (!verifyOut.includes('OFFICE_REAL_OPEN_PASS')) {
        throw new Error('Saída inesperada da validação Office COM: ' + verifyOut);
      }
      passedCount++;
      console.log(`  -> [PASS] Abertura Real no Microsoft Word, Excel e PowerPoint confirmada sem erros! (${Date.now() - tOffice}ms)`);
      results.push({
        testType: 'office-real-open',
        fileName: 'Abertura Real no MS Word (.docx), Excel (.xlsx) e PowerPoint (.pptx)',
        extension: 'office-com',
        status: 'PASS',
        durationMs: Date.now() - tOffice,
        errorMessage: null
      });
    } catch (err) {
      failedCount++;
      console.error('  -> [FAIL] Erro ao abrir arquivo gerado no Microsoft Office real:', err.message);
      results.push({
        testType: 'office-real-open',
        fileName: 'Abertura Real no MS Word (.docx), Excel (.xlsx) e PowerPoint (.pptx)',
        extension: 'office-com',
        status: 'FAIL',
        errorMessage: err.message
      });
    }
  }

  // Testes de Áudio e Vídeo (MP4 -> MP3, WAV, MP4 Universal)
  console.log('\n[TESTANDO] Extração de Áudio (MP3 / WAV) e Vídeo Universal (MP4)...');
  const { spawn } = require('child_process');
  const ffmpegBin = mainModule.getFfmpegPath();
  const mediaDir = path.join(OUTPUT_DIR, 'midia');
  if (!fs.existsSync(mediaDir)) fs.mkdirSync(mediaDir, { recursive: true });
  const sampleVideoPath = path.join(mediaDir, 'video_origem_teste.mp4');

  try {
    // Gera um vídeo sintético de 1.5s com áudio senoidal 440Hz
    await new Promise((resolve, reject) => {
      const p = spawn(ffmpegBin, [
        '-y', '-f', 'lavfi', '-i', 'testsrc=duration=1.5:size=320x240:rate=15',
        '-f', 'lavfi', '-i', 'sine=frequency=440:duration=1.5',
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', sampleVideoPath
      ], { shell: false });
      p.on('close', code => code === 0 ? resolve() : reject(new Error(`FFmpeg gerador retornou ${code}`)));
    });

    const mediaTests = [
      {
        name: 'Vídeo MP4 -> Extrair Áudio MP3 (192kbps + Equalização)',
        ext: '.mp3',
        opts: { preset: 'extract_audio', format: 'mp3', bitrate: '192', normalize: true, outputPath: path.join(mediaDir, 'audio_extraido.mp3') }
      },
      {
        name: 'Vídeo MP4 -> Extrair Áudio WAV Sem Perdas',
        ext: '.wav',
        opts: { preset: 'extract_audio', format: 'wav', normalize: false, outputPath: path.join(mediaDir, 'audio_extraido.wav') }
      },
      {
        name: 'Vídeo -> Conversão MP4 Universal',
        ext: '.mp4',
        opts: { preset: 'convert_video', format: 'mp4', outputPath: path.join(mediaDir, 'video_universal.mp4') }
      }
    ];

    for (const mt of mediaTests) {
      const t0 = Date.now();
      const res = await mainModule.transcodeMediaFile(sampleVideoPath, mt.opts);
      if (!res || !res.saved || !fs.existsSync(mt.opts.outputPath) || res.size < 500) {
        throw new Error(`Arquivo de mídia inválido para ${mt.name}`);
      }
      passedCount++;
      console.log(`  -> [PASS] ${mt.name} (${(res.size / 1024).toFixed(1)} KB) em ${Date.now() - t0}ms`);
      results.push({
        testType: 'media-transcode',
        fileName: mt.name,
        extension: mt.ext,
        outputSizeBytes: res.size,
        status: 'PASS',
        durationMs: Date.now() - t0,
        errorMessage: null
      });
    }
  } catch (err) {
    failedCount++;
    console.error('  -> [FAIL] Erro nos testes de mídia:', err.message);
    results.push({
      testType: 'media-transcode',
      fileName: 'Extração de Áudio e Vídeo',
      extension: 'media',
      status: 'FAIL',
      errorMessage: err.message
    });
  }

  // Teste de Abertura Real da Interface (UI / DOM / Botão Extrair Áudio)
  console.log('\n[TESTANDO] Abertura Real da Janela UI e Simulação de Fluxo de Áudio & Temas...');
  try {
    const t0 = Date.now();
    const uiWin = new BrowserWindow({
      show: false,
      width: 940,
      height: 760,
      webPreferences: {
        preload: path.join(ROOT_DIR, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false
      }
    });

    await uiWin.loadFile(path.join(ROOT_DIR, 'index.html'));
    const uiCheck = await uiWin.webContents.executeJavaScript(`
      (async () => {
        const errors = [];
        window.addEventListener('error', e => errors.push(e.message));
        // Testa alternância de temas (Auto -> Dark -> Light)
        const themeBtn = document.getElementById('themeToggleBtn');
        if (!themeBtn) throw new Error('Botão de tema não encontrado');
        themeBtn.click();
        themeBtn.click();
        // Testa troca de aba para Áudio & Vídeo
        const tabMedia = document.getElementById('tabMedia');
        if (!tabMedia) throw new Error('Aba de Mídia não encontrada');
        tabMedia.click();
        // Testa função showProgress e resetUI (onde ocorria o erro de githubStarBanner)
        if (typeof showProgress === 'function') {
          showProgress('Teste de progresso...');
        }
        // Testa adição concorrente de 1 arquivo (simulando drop duplo/bubbling) para garantir ZERO duplicação
        const testSample = ${JSON.stringify(samplePdfPath)};
        await Promise.all([
          addFilesToList([testSample]),
          addFilesToList([testSample, testSample])
        ]);
        const countAfterDrop = fileList.length;
        if (countAfterDrop !== 1) {
          throw new Error('Duplicação detectada ao soltar 1 arquivo! fileList.length = ' + countAfterDrop);
        }
        if (typeof resetUI === 'function') {
          resetUI();
        }
        // Testa todos os 9 idiomas no PC (Documentos + Mídia)
        const langs = ['pt-BR', 'pt-PT', 'en', 'es', 'fr', 'de', 'ru', 'zh-CN', 'ja'];
        const langSnapshots = {};
        for (const l of langs) {
          applyLanguage(l);
          setCategory('documents');
          const docSub = document.getElementById('appSubtitle').textContent;
          setCategory('media');
          const mediaUpload = document.getElementById('uploadText').textContent;
          const mediaBtn = document.getElementById('convertBtnText').textContent;
          if (!docSub || !mediaUpload || !mediaBtn) {
            throw new Error('Texto vazio no idioma PC: ' + l);
          }
          langSnapshots[l] = { mediaUpload, mediaBtn };
        }
        applyLanguage('pt-BR');
        return {
          ok: errors.length === 0 && countAfterDrop === 1 && Object.keys(langSnapshots).length === 9,
          errors,
          countAfterDrop,
          theme: document.documentElement.getAttribute('data-theme'),
          btnLabel: document.getElementById('convertBtnText').textContent,
          langsTested: Object.keys(langSnapshots).length
        };
      })();
    `);

    uiWin.destroy();

    if (!uiCheck || !uiCheck.ok) {
      throw new Error('Falha na verificação da interface Desktop: ' + JSON.stringify(uiCheck));
    }

    // Testa também a interface Mobile (mobile/www/index.html) em todos os 9 idiomas e temas
    const mobileWin = new BrowserWindow({
      show: false,
      width: 412,
      height: 892,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false
      }
    });

    await mobileWin.loadFile(path.join(ROOT_DIR, 'mobile', 'www', 'index.html'));
    const mobileCheck = await mobileWin.webContents.executeJavaScript(`
      (async () => {
        const errors = [];
        window.addEventListener('error', e => errors.push(e.message));
        const themeBtn = document.getElementById('themeToggleBtn');
        if (!themeBtn) throw new Error('Botão de tema mobile não encontrado');
        themeBtn.click();
        themeBtn.click();

        const langSelect = document.getElementById('languageSelect');
        if (!langSelect) throw new Error('Seletor de idioma mobile não encontrado');
        if (document.getElementById('tabMedia') !== null) {
          throw new Error('Elemento #tabMedia não deveria existir na interface Mobile');
        }
        const openAfdianBtn = document.getElementById('openAfdianBtn');
        if (!openAfdianBtn) throw new Error('Botão #openAfdianBtn não encontrado na interface Mobile');

        const langs = ['pt-BR', 'pt-PT', 'en', 'es', 'fr', 'de', 'ru', 'zh-CN', 'ja'];
        for (const l of langs) {
          langSelect.value = l;
          langSelect.dispatchEvent(new Event('change'));
          const docUpload = document.getElementById('uploadText').textContent;
          const docBtn = document.getElementById('convertBtnText').textContent;
          const afdianText = document.getElementById('openAfdianBtnText')?.textContent;
          if (!docUpload || !docBtn || !afdianText) {
            throw new Error('Texto vazio no idioma Mobile: ' + l);
          }
        }
        return {
          ok: errors.length === 0,
          errors,
          langsTested: langs.length,
          hasTabMedia: document.getElementById('tabMedia') !== null,
          hasOpenAfdianBtn: Boolean(openAfdianBtn),
          lastBtn: document.getElementById('convertBtnText').textContent
        };
      })();
    `);

    mobileWin.destroy();

    if (!mobileCheck || !mobileCheck.ok) {
      throw new Error('Falha na verificação da interface Mobile: ' + JSON.stringify(mobileCheck));
    }

    passedCount++;
    console.log(`  -> [PASS] UI Real PC & Mobile (9 Idiomas + Temas + Anti-Duplicação) validada! Botão Mídia PC: "${uiCheck.btnLabel}" | Mobile (JA): "${mobileCheck.lastBtn}" | Tempo: ${Date.now() - t0}ms`);
    results.push({
      testType: 'ui-real-open',
      fileName: 'Interface Desktop (Temas + Abas + Progresso)',
      extension: 'ui',
      status: 'PASS',
      durationMs: Date.now() - t0,
      errorMessage: null
    });
  } catch (err) {
    failedCount++;
    console.error('  -> [FAIL] Erro na validação da UI Real:', err.message);
    results.push({
      testType: 'ui-real-open',
      fileName: 'Interface Desktop (Temas + Abas + Progresso)',
      extension: 'ui',
      status: 'FAIL',
      errorMessage: err.message
    });
  }

  // Resumo e Gravação do Relatório
  const totalTests = results.length;
  const successRate = ((passedCount / totalTests) * 100).toFixed(1);

  const report = {
    suiteTitle: 'Relatório Oficial de Testes de Conversão e Fidelidade UniConversor',
    timestamp: new Date().toISOString(),
    platform: process.platform,
    arch: process.arch,
    summary: {
      total: totalTests,
      passed: passedCount,
      failed: failedCount,
      successRate: `${successRate}%`
    },
    results
  };

  fs.writeFileSync(REPORT_JSON_PATH, JSON.stringify(report, null, 2), 'utf8');
  console.log(`\nBATERIA FINALIZADA: ${passedCount}/${totalTests} APROVADOS (${successRate}%)`);
  console.log(`Relatório salvo em: ${REPORT_JSON_PATH}`);

  if (failedCount > 0) {
    app.exit(1);
  } else {
    app.exit(0);
  }
});
