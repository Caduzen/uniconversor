// Dicionário de idiomas (9 idiomas suportados)
const TRANSLATIONS = {
    'pt-BR': {
        pageTitle: "UniConversor — Conversão Universal de Alta Fidelidade",
        ariaTopNav: "Preferências globais e apoio",
        ariaGitStarBtn: "Apoiar projeto com uma estrela no GitHub",
        ariaThemeToggle: "Alternar tema de cores",
        titleThemeToggle: "Tema: Automático / Escuro / Claro",
        ariaLanguageSelect: "Selecionar idioma do aplicativo",
        ariaCategoryTabs: "Modo de Operação",
        ariaUploadArea: "Selecionar ou arrastar um ou múltiplos arquivos para converter em PDF",
        ariaUploadMediaArea: "Selecionar ou arrastar vídeos ou áudios para converter",
        ariaFileList: "Lista de arquivos selecionados",
        ariaConversionOptions: "Opções de conversão e formato",
        ariaImageSubOptions: "Ajustes de saída de imagem",
        altPixQr: "QR Code PIX Solidário",
        ariaOpenBmc: "Abrir Buy Me a Coffee",
        ariaOpenKofi: "Abrir Ko-fi",
        ariaOpenAfdian: "Abrir Afdian",
        ariaContactPartnership: "Entrar em contato para parcerias e outras formas de apoio",
        ariaFormatBadges: "Lista de formatos suportados",
        ariaPdfHintBox: "Dica para arquivos PDF",
        dragReorderTitle: "Segure e arraste para reordenar",
        orderAriaLabel: "Ordem {index}",
        docFallbackLabel: "Documento",
        reorderGroupAriaLabel: "Reordenar arquivo",
        moveUpTitle: "Mover para cima",
        moveDownTitle: "Mover para baixo",
        removeFileTitle: "Remover da lista",
        totalSizeLabel: "Total: {size}",
        errMixedQueue: "Não é possível misturar documentos/PDFs com arquivos de áudio ou vídeo na mesma fila. Converta cada categoria separadamente.",
        errFfmpegMissing: "Conversor de mídia (FFmpeg) não encontrado no sistema. Instale o FFmpeg (ex.: \"winget install Gyan.FFmpeg.Essentials\" no Windows) e reinicie o aplicativo.",
        mediaFilterVideo: "Vídeo",
        mediaFilterAudio: "Áudio",
        progressBatchMedia: "Processando {count} arquivos de mídia em lote...",
        successBatchMediaTitle: "{count} arquivos de mídia convertidos!",
        successBatchMediaMeta: "{count} arquivos convertidos para {fmt} na pasta de destino",
        filterImageFile: "Imagem {ext} (*.{ext})",
        filterZipPages: "Arquivo ZIP com Páginas (*.zip)",
        pageCountMeta: "{count} página(s) • {size}",
        successSinglePageImage: "Imagem {ext} gerada com sucesso!",
        successPagesZip: "Páginas em alta resolução salvas no ZIP!",
        progressBatchPageImages: "Convertendo {count} PDFs em imagens...",
        successBatchPageImagesTitle: "{count} PDFs convertidos em imagens!",
        successBatchPageImagesMeta: "{count} PDFs convertidos em imagens na pasta de destino",
        errNoEmbeddedImages: "Nenhuma foto ou imagem embutida foi encontrada dentro deste PDF.",
        filterZipAllImages: "Arquivo ZIP com Todas as Imagens (*.zip)",
        extractedImagesMeta: "{count} imagem(ns) extraída(s) • {size}",
        successSingleExtractedImage: "Foto embutida extraída com sucesso!",
        successExtractedImagesZip: "Todas as imagens extraídas no ZIP!",
        progressBatchExtractImages: "Extraindo imagens de {count} PDFs...",
        successBatchExtractImagesTitle: "Imagens extraídas de {count} PDFs!",
        successBatchExtractImagesMeta: "Imagens extraídas para a pasta de destino",
        filterDocx: "Documento Word (.docx)",
        filterXlsx: "Planilha Excel (.xlsx)",
        filterPptx: "Apresentação PowerPoint (.pptx)",
        filterTxt: "Texto Puro (.txt)",
        progressBatchPdfTo: "Convertendo {count} arquivos PDF para {fmt}...",
        successBatchPdfToTitle: "{count} PDFs convertidos para {fmt}!",
        successBatchPdfToMeta: "{count} PDFs convertidos para {fmt} na pasta de destino",
        mergedMetaSummary: "{count} arquivos unificados",
        savedInDestFolder: "Salvos na pasta de destino",

        starChipText: "Apoiar no GitHub",
        themeLabelAuto: "Auto",
        themeLabelDark: "Escuro",
        themeLabelLight: "Claro",
        tabDocsTitle: "Documentos & PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Áudio & Vídeo",
        tabMediaBadge: "Vídeo ➔ MP3 / MP4",
        targetFormatTitle: "O que deseja fazer com seus arquivos PDF?",
        targetTitleMerge: "Organizar & Otimizar PDF",
        targetDescMerge: "Juntar múltiplos PDFs, reordenar páginas ou reduzir tamanho",
        targetTitleWord: "Converter para Word (.docx)",
        targetDescWord: "Extrai texto editável preservando parágrafos e tabelas",
        targetTitleExcel: "Extrair para Excel (.xlsx)",
        targetDescExcel: "Detecta linhas e colunas para gerar planilha com células",
        targetTitlePptx: "Apresentação PowerPoint (.pptx)",
        targetDescPptx: "Gera slides widescreen de alta nitidez prontos para editar",
        targetTitlePageImages: "Páginas para Imagem (JPG / PNG)",
        targetDescPageImages: "Converte cada página inteira do PDF em imagem limpa em alta resolução",
        badgePageImages: "Página Inteira • 300 DPI",
        targetTitleExtractImages: "Extrair Imagens Embutidas",
        targetDescExtractImages: "Extrai todas as fotos, gráficos e logos embutidos dentro do PDF",
        badgeExtractImages: "Fotos & Logos • Sem Perdas",
        btnPageToImages: "Converter Páginas em Imagens",
        btnExtractImages: "Extrair Fotos e Logos do PDF",
        progressPageToImages: "Renderizando páginas do PDF em imagens de alta definição...",
        progressExtractImages: "Extraindo fotos, logos e gráficos embutidos no PDF...",
        labelImageFormat: "Formato de Saída",
        labelImageDpi: "Resolução da Página",
        optImgPng: "PNG (Sem Perdas / Nítido)",
        optImgJpg: "JPG (Compacto / Fotográfico)",
        optDpi300: "300 DPI (Ultra HD / Impressão)",
        optDpi150: "150 DPI (Recomendado / Balanceado)",
        optDpi72: "72 DPI (Econômico / Telas)",
        targetTitleText: "Texto Limpo (.txt)",
        targetDescText: "Extrai todo o texto puro para Bloco de Notas ou Notion",
        mediaPresetTitle: "Ação de Mídia Desejada:",
        presetAudioTitle: "Extrair Áudio (MP3 / WAV / AAC)",
        presetAudioDesc: "Ideal para vídeos, palestras e áudios de WhatsApp (.opus / .ogg)",
        presetVideoTitle: "Vídeo MP4 Universal",
        presetVideoDesc: "Converte MKV, MOV ou AVI para MP4 leve, compatível com WhatsApp e TV",
        labelMediaFormat: "Formato de Saída",
        labelMediaQuality: "Qualidade / Taxa de Bits",
        optBitrate192: "192 kbps (Recomendado — Alta Qualidade)",
        optBitrate320: "320 kbps (Máxima Fidelidade Sonora)",
        optBitrate128: "128 kbps (Econômico — Menor Tamanho)",
        labelNormalizeAudio: "Equalizar Volume (Remove áudio baixo)",
        badgeMedia: "Vídeo & Áudio (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Arraste vídeos ou áudios aqui",
        uploadMediaSubtext: "Extração de MP3 e conversão de MP4 com aceleração de hardware nativa",
        optFormatMp3: "MP3 Universal (Compatível com tudo)",
        optFormatWav: "WAV Sem Perdas (Qualidade de Estúdio)",
        optFormatM4a: "M4A / AAC (Apple, iPhone & Web)",
        optFormatMp4: "MP4 H.264 (Vídeo Compatível)",
        btnExtractAudio: "Extrair Áudio {fmt}",
        btnConvertVideo: "Converter para Vídeo MP4",
        btnPdfToDocx: "Converter PDF para Word (.docx)",
        btnPdfToXlsx: "Extrair PDF para Excel (.xlsx)",
        btnPdfToPptx: "Converter PDF para PowerPoint (.pptx)",
        btnPdfToImages: "Extrair Páginas em Imagens HD",
        btnPdfToTxt: "Extrair Texto Limpo (.txt)",
        progressExtractingAudio: "Extraindo áudio {fmt} em alta velocidade...",
        progressConvertingVideo: "Transcodificando vídeo com alta fidelidade...",
        progressConvertingPdfTo: "Convertendo PDF para {fmt} com preservação de estrutura...",
        successAudioTitle: "Áudio {fmt} extraído com sucesso!",
        successVideoTitle: "Vídeo MP4 gerado com sucesso!",
        successDocTitle: "Arquivo {fmt} gerado com sucesso!",
        openAudioBtn: "Ouvir Áudio",
        openVideoBtn: "Abrir Vídeo",
        openFileBtn: "Abrir Arquivo",

        title: 'UniConversor',
        subtitle: 'Converta Word, Notas, Markdown, Planilhas, Slides, HTML e Imagens para PDF sem perder a formatação original',
        uploadText: 'Arraste e solte um ou múltiplos arquivos aqui',
        uploadSubtext: 'Preserva fontes, tabelas, recuos, quebras de linha, cores e imagens originais',
        selectFileBtn: 'Selecionar Arquivos',
        addMoreFilesBtn: 'Adicionar Mais',
        clearAllFilesBtn: 'Limpar Todos',
        outputModeTitle: 'Modo de Exportação para Múltiplos Arquivos:',
        modeMergeTitle: 'Juntar em 1 PDF só',
        modeMergeSub: '(Mesclagem na ordem abaixo)',
        modeSeparateTitle: 'Manter arquivos separados',
        modeSeparateSub: '(1 PDF para cada arquivo)',
        reorderHintText: 'Arraste os cards para organizar a ordem das páginas no PDF ou use as setas.',
        labelPageSize: 'Tamanho da Página',
        optPageOriginal: 'Original do Arquivo (Padrão)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'Carta / Letter (216 × 279 mm)',
        labelOrientation: 'Orientação',
        optOrientAuto: 'Original / Automática',
        optOrientPortrait: 'Retrato (Vertical)',
        optOrientLandscape: 'Paisagem (Horizontal)',
        labelMargin: 'Margens',
        optMarginDefault: 'Original / Padrão',
        optMarginCompact: 'Compacta (10 mm)',
        optMarginNone: 'Sem Margem (0 mm)',
        convertSingleBtn: 'Converter para PDF Fiel',
        convertMergeBtn: 'Juntar e Converter {count} Arquivos em 1 PDF',
        convertSeparateBtn: 'Converter {count} Arquivos Separadamente',
        optimizeBtn: 'Otimizar e Reduzir Tamanho do PDF',
        progressConverting: 'Processando arquivos com fidelidade original...',
        progressMerging: 'Unificando documentos na ordem selecionada...',
        progressOptimizing: 'Otimizando estrutura do PDF sem perda de qualidade...',
        successTitle: 'PDF gerado com sucesso!',
        successBatchTitle: '{count} PDFs gerados com sucesso!',
        successMeta: 'Formatação original preservada',
        openPdfBtn: 'Abrir PDF',
        openFolderBtn: 'Abrir Pasta de Destino',
        showInFolderBtn: 'Mostrar na Pasta',
        newConversionBtn: 'Nova Conversão',
        pixBadge: 'Apoio Solidário',
        pixBadgeSub: 'Projeto Livre & Independente',
        pixCardTitle: 'Se gostou do sistema, nos compre uma coca-cola 🥺',
        pixCardDesc: 'Faça um PIX pelo QR Code ou apoie através das carteiras internacionais abaixo.',
        pixMethodTag: 'Chave PIX (Brasil)',
        intlSupportTag: 'Apoio Internacional (Estrangeiros)',
        pixQrHint: 'Aponte a câmera do celular',
        intlDesc: 'Doe com cartão internacional, Apple Pay, Google Pay, Alipay ou WeChat Pay:',
        contactPartnershipText: 'Contato para Parcerias',
        contactCopied: 'E-mail Copiado! ✓',
        errorTitle: 'Não foi possível concluir a conversão',
        retryBtn: 'Voltar e Tentar Novamente',
        footerTitle: 'Formatos suportados com preservação de layout original:',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Notas & Texto (TXT, MD, NOTE)',
        badgeSheets: 'Planilhas (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Slides (PPTX, PPT, ODP)',
        badgeCode: 'Web & Código (HTML, JSON, XML, SQL)',
        badgeImages: 'Fotos & Imagens (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'Documentos PDF (Juntar, Reordenar & Otimizar)',
        pdfHintTitle: 'Dica de PDFs:',
        pdfHintText: 'Se adicionar arquivos PDF, você pode juntá-los a outros documentos ou mesclar múltiplos PDFs em um só na ordem que preferir. Também é possível alterar o formato/página (A4, Carta) ou otimizar o tamanho, tanto em um PDF único unificado quanto em arquivos separados.',
        fileSingular: '1 arquivo',
        filesPlural: '{count} arquivos'
    },
    'pt-PT': {
        pageTitle: "UniConversor — Conversão Universal de Alta Fidelidade",
        ariaTopNav: "Preferências globais e apoio",
        ariaGitStarBtn: "Apoiar projeto com uma estrela no GitHub",
        ariaThemeToggle: "Alternar tema de cores",
        titleThemeToggle: "Tema: Automático / Escuro / Claro",
        ariaLanguageSelect: "Selecionar idioma da aplicação",
        ariaCategoryTabs: "Modo de Operação",
        ariaUploadArea: "Selecionar ou arrastar um ou múltiplos ficheiros para converter em PDF",
        ariaUploadMediaArea: "Selecionar ou arrastar vídeos ou áudios para converter",
        ariaFileList: "Lista de ficheiros selecionados",
        ariaConversionOptions: "Opções de conversão e formato",
        ariaImageSubOptions: "Ajustes de saída de imagem",
        altPixQr: "Código QR PIX Solidário",
        ariaOpenBmc: "Abrir Buy Me a Coffee",
        ariaOpenKofi: "Abrir Ko-fi",
        ariaOpenAfdian: "Abrir Afdian",
        ariaContactPartnership: "Entrar em contacto para parcerias e outras formas de apoio",
        ariaFormatBadges: "Lista de formatos suportados",
        ariaPdfHintBox: "Dica para ficheiros PDF",
        dragReorderTitle: "Segure e arraste para reordenar",
        orderAriaLabel: "Ordem {index}",
        docFallbackLabel: "Documento",
        reorderGroupAriaLabel: "Reordenar ficheiro",
        moveUpTitle: "Mover para cima",
        moveDownTitle: "Mover para baixo",
        removeFileTitle: "Remover da lista",
        totalSizeLabel: "Total: {size}",
        errMixedQueue: "Não é possível misturar documentos/PDFs com ficheiros de áudio ou vídeo na mesma fila. Converta cada categoria separadamente.",
        errFfmpegMissing: "Conversor de multimédia (FFmpeg) não encontrado no sistema. Instale o FFmpeg e reinicie a aplicação.",
        mediaFilterVideo: "Vídeo",
        mediaFilterAudio: "Áudio",
        progressBatchMedia: "A processar {count} ficheiros de multimédia em lote...",
        successBatchMediaTitle: "{count} ficheiros de multimédia convertidos!",
        successBatchMediaMeta: "{count} ficheiros convertidos para {fmt} na pasta de destino",
        filterImageFile: "Imagem {ext} (*.{ext})",
        filterZipPages: "Ficheiro ZIP com Páginas (*.zip)",
        pageCountMeta: "{count} página(s) • {size}",
        successSinglePageImage: "Imagem {ext} criada com sucesso!",
        successPagesZip: "Páginas em alta resolução guardadas no ZIP!",
        progressBatchPageImages: "A converter {count} PDFs em imagens...",
        successBatchPageImagesTitle: "{count} PDFs convertidos em imagens!",
        successBatchPageImagesMeta: "{count} PDFs convertidos em imagens na pasta de destino",
        errNoEmbeddedImages: "Nenhuma foto ou imagem embutida foi encontrada neste PDF.",
        filterZipAllImages: "Ficheiro ZIP com Todas as Imagens (*.zip)",
        extractedImagesMeta: "{count} imagem(ns) extraída(s) • {size}",
        successSingleExtractedImage: "Foto embutida extraída com sucesso!",
        successExtractedImagesZip: "Todas as imagens extraídas no ZIP!",
        progressBatchExtractImages: "A extrair imagens de {count} PDFs...",
        successBatchExtractImagesTitle: "Imagens extraídas de {count} PDFs!",
        successBatchExtractImagesMeta: "Imagens extraídas para a pasta de destino",
        filterDocx: "Documento Word (.docx)",
        filterXlsx: "Folha de Cálculo Excel (.xlsx)",
        filterPptx: "Apresentação PowerPoint (.pptx)",
        filterTxt: "Texto Simples (.txt)",
        progressBatchPdfTo: "A converter {count} ficheiros PDF para {fmt}...",
        successBatchPdfToTitle: "{count} PDFs convertidos para {fmt}!",
        successBatchPdfToMeta: "{count} PDFs convertidos para {fmt} na pasta de destino",
        mergedMetaSummary: "{count} ficheiros unificados",
        savedInDestFolder: "Guardados na pasta de destino",

        starChipText: "Apoiar no GitHub",
        themeLabelAuto: "Auto",
        themeLabelDark: "Escuro",
        themeLabelLight: "Claro",
        tabDocsTitle: "Documentos & PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Áudio & Vídeo",
        tabMediaBadge: "Vídeo ➔ MP3 / MP4",
        targetFormatTitle: "O que deseja fazer com os seus ficheiros PDF?",
        targetTitleMerge: "Organizar & Otimizar PDF",
        targetDescMerge: "Juntar múltiplos PDFs, reordenar páginas ou reduzir tamanho",
        targetTitleWord: "Converter para Word (.docx)",
        targetDescWord: "Extrai texto editável preservando parágrafos e tabelas",
        targetTitleExcel: "Extrair para Excel (.xlsx)",
        targetDescExcel: "Deteta linhas e colunas para gerar folha de cálculo",
        targetTitlePptx: "Apresentação PowerPoint (.pptx)",
        targetDescPptx: "Gera diapositivos widescreen de alta nitidez",
        targetTitlePageImages: "Páginas para Imagem (JPG / PNG)",
        targetDescPageImages: "Converte cada página inteira do PDF numa imagem nítida em alta resolução",
        badgePageImages: "Página Inteira • 300 DPI",
        targetTitleExtractImages: "Extrair Imagens Embutidas",
        targetDescExtractImages: "Extrai todas as fotos, gráficos e logótipos embutidos no PDF",
        badgeExtractImages: "Fotos & Gráficos • Sem Perdas",
        btnPageToImages: "Converter Páginas em Imagens",
        btnExtractImages: "Extrair Fotos e Logótipos do PDF",
        progressPageToImages: "A renderizar páginas do PDF em imagens de alta definição...",
        progressExtractImages: "A extrair fotos, logótipos e gráficos embutidos no PDF...",
        labelImageFormat: "Formato de Saída",
        labelImageDpi: "Resolução da Página",
        optImgPng: "PNG (Sem Perdas / Nítido)",
        optImgJpg: "JPG (Compacto / Fotográfico)",
        optDpi300: "300 DPI (Ultra HD / Impressão)",
        optDpi150: "150 DPI (Recomendado / Equilibrado)",
        optDpi72: "72 DPI (Económico / Ecrãs)",
        targetTitleText: "Texto Limpo (.txt)",
        targetDescText: "Extrai texto puro para Bloco de Notas ou Notion",
        mediaPresetTitle: "Ação de Multimédia:",
        presetAudioTitle: "Extrair Áudio (MP3 / WAV / AAC)",
        presetAudioDesc: "Ideal para vídeos, aulas e áudios de WhatsApp",
        presetVideoTitle: "Vídeo MP4 Universal",
        presetVideoDesc: "Converte MKV, MOV ou AVI para MP4 compatível com TV e WhatsApp",
        labelMediaFormat: "Formato de Saída",
        labelMediaQuality: "Qualidade / Taxa de Bits",
        optBitrate192: "192 kbps (Recomendado — Alta Qualidade)",
        optBitrate320: "320 kbps (Máxima Fidelidade Sonora)",
        optBitrate128: "128 kbps (Económico — Menor Tamanho)",
        labelNormalizeAudio: "Equalizar Volume (Normaliza som baixo)",
        badgeMedia: "Vídeo & Áudio (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Arraste vídeos ou áudios aqui",
        uploadMediaSubtext: "Extração de MP3 e conversão de MP4 com aceleração de hardware nativa",
        optFormatMp3: "MP3 Universal (Compatível com tudo)",
        optFormatWav: "WAV Sem Perdas (Qualidade de Estúdio)",
        optFormatM4a: "M4A / AAC (Apple, iPhone & Web)",
        optFormatMp4: "MP4 H.264 (Vídeo Compatível)",
        btnExtractAudio: "Extrair Áudio {fmt}",
        btnConvertVideo: "Converter para Vídeo MP4",
        btnPdfToDocx: "Converter PDF para Word (.docx)",
        btnPdfToXlsx: "Extrair PDF para Excel (.xlsx)",
        btnPdfToPptx: "Converter PDF para PowerPoint (.pptx)",
        btnPdfToImages: "Extrair Páginas em Imagens HD",
        btnPdfToTxt: "Extrair Texto Limpo (.txt)",
        progressExtractingAudio: "A extrair áudio {fmt} em alta velocidade...",
        progressConvertingVideo: "A transcodificar vídeo com alta fidelidade...",
        progressConvertingPdfTo: "A converter PDF para {fmt} com preservação de estrutura...",
        successAudioTitle: "Áudio {fmt} extraído com sucesso!",
        successVideoTitle: "Vídeo MP4 criado com sucesso!",
        successDocTitle: "Ficheiro {fmt} criado com sucesso!",
        openAudioBtn: "Ouvir Áudio",
        openVideoBtn: "Abrir Vídeo",
        openFileBtn: "Abrir Ficheiro",

        title: 'UniConversor',
        subtitle: 'Converta Word, Notas, Markdown, Folhas de Cálculo, Slides, HTML e Imagens para PDF sem perder a formatação original',
        uploadText: 'Arraste e solte um ou múltiplos ficheiros aqui',
        uploadSubtext: 'Preserva tipos de letra, tabelas, avanços, quebras de linha, cores e imagens originais',
        selectFileBtn: 'Selecionar Ficheiros',
        addMoreFilesBtn: 'Adicionar Mais',
        clearAllFilesBtn: 'Limpar Todos',
        outputModeTitle: 'Modo de Exportação para Múltiplos Ficheiros:',
        modeMergeTitle: 'Juntar num só PDF',
        modeMergeSub: '(Fusão na ordem abaixo)',
        modeSeparateTitle: 'Manter ficheiros separados',
        modeSeparateSub: '(1 PDF para cada ficheiro)',
        reorderHintText: 'Arraste os cartões para ordenar as páginas no PDF ou utilize as setas.',
        labelPageSize: 'Tamanho da Página',
        optPageOriginal: 'Original do Ficheiro (Padrão)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'Carta / Letter (216 × 279 mm)',
        labelOrientation: 'Orientação',
        optOrientAuto: 'Original / Automática',
        optOrientPortrait: 'Ao Alto (Vertical)',
        optOrientLandscape: 'Ao Baixo (Horizontal)',
        labelMargin: 'Margens',
        optMarginDefault: 'Original / Padrão',
        optMarginCompact: 'Compacta (10 mm)',
        optMarginNone: 'Sem Margem (0 mm)',
        convertSingleBtn: 'Converter para PDF Fiel',
        convertMergeBtn: 'Juntar e Converter {count} Ficheiros num só PDF',
        convertSeparateBtn: 'Converter {count} Ficheiros Separadamente',
        optimizeBtn: 'Otimizar e Reduzir Tamanho do PDF',
        progressConverting: 'A processar ficheiros com fidelidade original...',
        progressMerging: 'A unir documentos na ordem selecionada...',
        progressOptimizing: 'A otimizar estrutura do PDF sem perda de qualidade...',
        successTitle: 'PDF criado com sucesso!',
        successBatchTitle: '{count} PDFs criados com sucesso!',
        successMeta: 'Formatação original preservada',
        openPdfBtn: 'Abrir PDF',
        openFolderBtn: 'Abrir Pasta de Destino',
        showInFolderBtn: 'Mostrar na Pasta',
        newConversionBtn: 'Nova Conversão',
        pixBadge: 'Apoio Solidário',
        pixBadgeSub: 'Projeto Livre & Independente',
        pixCardTitle: 'Se gostou do sistema, compre-nos uma coca-cola 🥺',
        pixCardDesc: 'Faça um PIX pelo QR Code ou apoie através das carteiras internacionais abaixo.',
        pixMethodTag: 'Chave PIX (Brasil)',
        intlSupportTag: 'Apoio Internacional (Estrangeiros)',
        pixQrHint: 'Aponte a câmara do telemóvel',
        intlDesc: 'Doe com cartão internacional, Apple Pay, Google Pay, Alipay ou WeChat Pay:',
        contactPartnershipText: 'Contacto para Parcerias',
        contactCopied: 'E-mail Copiado! ✓',
        errorTitle: 'Não foi possível concluir a conversão',
        retryBtn: 'Voltar e Tentar Novamente',
        footerTitle: 'Formatos suportados com preservação de esquema original:',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Notas & Texto (TXT, MD, NOTE)',
        badgeSheets: 'Folhas de Cálculo (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Apresentações (PPTX, PPT, ODP)',
        badgeCode: 'Web & Código (HTML, JSON, XML, SQL)',
        badgeImages: 'Fotos & Imagens (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'Documentos PDF (Unir, Reordenar & Otimizar)',
        pdfHintTitle: 'Dica de PDFs:',
        pdfHintText: 'Se adicionar ficheiros PDF, pode juntá-los a outros documentos ou combinar múltiplos PDFs num só na ordem que preferir. Também é possível alterar o formato/página (A4, Letter) ou otimizar o tamanho, tanto num PDF único unificado como em ficheiros separados.',
        fileSingular: '1 ficheiro',
        filesPlural: '{count} ficheiros'
    },
    'en': {
        pageTitle: "UniConversor — High-Fidelity Universal Converter",
        ariaTopNav: "Global preferences and support",
        ariaGitStarBtn: "Support the project with a star on GitHub",
        ariaThemeToggle: "Switch color theme",
        titleThemeToggle: "Theme: Auto / Dark / Light",
        ariaLanguageSelect: "Select application language",
        ariaCategoryTabs: "Operation Mode",
        ariaUploadArea: "Select or drag one or multiple files to convert to PDF",
        ariaUploadMediaArea: "Select or drag videos or audio files to convert",
        ariaFileList: "Selected files list",
        ariaConversionOptions: "Conversion and format options",
        ariaImageSubOptions: "Image output settings",
        altPixQr: "Support PIX QR Code",
        ariaOpenBmc: "Open Buy Me a Coffee",
        ariaOpenKofi: "Open Ko-fi",
        ariaOpenAfdian: "Open Afdian",
        ariaContactPartnership: "Contact for partnerships and other support options",
        ariaFormatBadges: "Supported formats list",
        ariaPdfHintBox: "Tip for PDF files",
        dragReorderTitle: "Hold and drag to reorder",
        orderAriaLabel: "Order {index}",
        docFallbackLabel: "Document",
        reorderGroupAriaLabel: "Reorder file",
        moveUpTitle: "Move up",
        moveDownTitle: "Move down",
        removeFileTitle: "Remove from list",
        totalSizeLabel: "Total: {size}",
        errMixedQueue: "Cannot mix documents/PDFs with audio or video files in the same queue. Please convert each category separately.",
        errFfmpegMissing: "Media converter (FFmpeg) was not found on this system. Please install FFmpeg (e.g., \"winget install Gyan.FFmpeg.Essentials\" on Windows) and restart the app.",
        mediaFilterVideo: "Video",
        mediaFilterAudio: "Audio",
        progressBatchMedia: "Processing {count} media files in batch...",
        successBatchMediaTitle: "{count} media files converted!",
        successBatchMediaMeta: "{count} files converted to {fmt} in the destination folder",
        filterImageFile: "{ext} Image (*.{ext})",
        filterZipPages: "ZIP Archive with Pages (*.zip)",
        pageCountMeta: "{count} page(s) • {size}",
        successSinglePageImage: "{ext} image generated successfully!",
        successPagesZip: "High-resolution pages saved in ZIP!",
        progressBatchPageImages: "Converting {count} PDFs to images...",
        successBatchPageImagesTitle: "{count} PDFs converted to images!",
        successBatchPageImagesMeta: "{count} PDFs converted to images in the destination folder",
        errNoEmbeddedImages: "No embedded photos or images were found inside this PDF.",
        filterZipAllImages: "ZIP Archive with All Images (*.zip)",
        extractedImagesMeta: "{count} image(s) extracted • {size}",
        successSingleExtractedImage: "Embedded photo extracted successfully!",
        successExtractedImagesZip: "All images extracted to ZIP!",
        progressBatchExtractImages: "Extracting images from {count} PDFs...",
        successBatchExtractImagesTitle: "Images extracted from {count} PDFs!",
        successBatchExtractImagesMeta: "Images extracted to the destination folder",
        filterDocx: "Word Document (.docx)",
        filterXlsx: "Excel Spreadsheet (.xlsx)",
        filterPptx: "PowerPoint Presentation (.pptx)",
        filterTxt: "Plain Text (.txt)",
        progressBatchPdfTo: "Converting {count} PDF files to {fmt}...",
        successBatchPdfToTitle: "{count} PDFs converted to {fmt}!",
        successBatchPdfToMeta: "{count} PDFs converted to {fmt} in the destination folder",
        mergedMetaSummary: "{count} files merged",
        savedInDestFolder: "Saved in the destination folder",

        starChipText: "Star on GitHub",
        themeLabelAuto: "Auto",
        themeLabelDark: "Dark",
        themeLabelLight: "Light",
        tabDocsTitle: "Documents & PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Audio & Video",
        tabMediaBadge: "Video ➔ MP3 / MP4",
        targetFormatTitle: "What would you like to do with your PDF files?",
        targetTitleMerge: "Organize & Optimize PDF",
        targetDescMerge: "Merge multiple PDFs, reorder pages or compress size",
        targetTitleWord: "Convert to Word (.docx)",
        targetDescWord: "Extract editable text preserving paragraphs and tables",
        targetTitleExcel: "Extract to Excel (.xlsx)",
        targetDescExcel: "Detect lines and columns to generate spreadsheet cells",
        targetTitlePptx: "PowerPoint Presentation (.pptx)",
        targetDescPptx: "Generate high-res widescreen presentation slides",
        targetTitlePageImages: "Pages to Images (JPG / PNG)",
        targetDescPageImages: "Converts each entire PDF page into a crisp, high-resolution image",
        badgePageImages: "Full Page • 300 DPI",
        targetTitleExtractImages: "Extract Embedded Images",
        targetDescExtractImages: "Extracts all photos, graphics, and logos embedded inside the PDF",
        badgeExtractImages: "Photos & Logos • Lossless",
        btnPageToImages: "Convert Pages to Images",
        btnExtractImages: "Extract Embedded Photos & Logos",
        progressPageToImages: "Rendering PDF pages into high-definition images...",
        progressExtractImages: "Extracting photos, logos, and graphics embedded in PDF...",
        labelImageFormat: "Output Format",
        labelImageDpi: "Page Resolution",
        optImgPng: "PNG (Lossless / Sharp)",
        optImgJpg: "JPG (Compact / Photographic)",
        optDpi300: "300 DPI (Ultra HD / Print)",
        optDpi150: "150 DPI (Recommended / Balanced)",
        optDpi72: "72 DPI (Economy / Screens)",
        targetTitleText: "Clean Plain Text (.txt)",
        targetDescText: "Extract plain text for Notepad, Markdown or Notion",
        mediaPresetTitle: "Desired Media Action:",
        presetAudioTitle: "Extract Audio (MP3 / WAV / AAC)",
        presetAudioDesc: "Ideal for videos, talks and WhatsApp voice notes (.opus / .ogg)",
        presetVideoTitle: "Universal MP4 Video",
        presetVideoDesc: "Convert MKV, MOV or AVI to lightweight MP4 for TV and WhatsApp",
        labelMediaFormat: "Output Format",
        labelMediaQuality: "Audio Quality / Bitrate",
        optBitrate192: "192 kbps (Recommended — High Quality)",
        optBitrate320: "320 kbps (Maximum Fidelity)",
        optBitrate128: "128 kbps (Economy — Smallest Size)",
        labelNormalizeAudio: "Equalize Volume (Fix low speech)",
        badgeMedia: "Video & Audio (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Drag and drop videos or audio files here",
        uploadMediaSubtext: "MP3 audio extraction and MP4 conversion with native hardware acceleration",
        optFormatMp3: "Universal MP3 (Compatible with everything)",
        optFormatWav: "Lossless WAV (Studio Quality)",
        optFormatM4a: "M4A / AAC (Apple, iPhone & Web)",
        optFormatMp4: "MP4 H.264 (Compatible Video)",
        btnExtractAudio: "Extract {fmt} Audio",
        btnConvertVideo: "Convert to MP4 Video",
        btnPdfToDocx: "Convert PDF to Word (.docx)",
        btnPdfToXlsx: "Extract PDF to Excel (.xlsx)",
        btnPdfToPptx: "Convert PDF to PowerPoint (.pptx)",
        btnPdfToImages: "Extract Pages as HD Images",
        btnPdfToTxt: "Extract Plain Text (.txt)",
        progressExtractingAudio: "Extracting {fmt} audio at high speed...",
        progressConvertingVideo: "Transcoding video with high fidelity...",
        progressConvertingPdfTo: "Converting PDF to {fmt} preserving structure...",
        successAudioTitle: "{fmt} audio extracted successfully!",
        successVideoTitle: "MP4 video generated successfully!",
        successDocTitle: "{fmt} file generated successfully!",
        openAudioBtn: "Play Audio",
        openVideoBtn: "Open Video",
        openFileBtn: "Open File",

        title: 'UniConversor',
        subtitle: 'Convert Word, Notes, Markdown, Spreadsheets, Slides, HTML and Images to PDF without losing original formatting',
        uploadText: 'Drag and drop one or multiple files here',
        uploadSubtext: 'Preserves fonts, tables, indents, line breaks, colors, and original images',
        selectFileBtn: 'Select Files',
        addMoreFilesBtn: 'Add More',
        clearAllFilesBtn: 'Clear All',
        outputModeTitle: 'Export Mode for Multiple Files:',
        modeMergeTitle: 'Merge into a single PDF',
        modeMergeSub: '(Combined in the order below)',
        modeSeparateTitle: 'Keep files separate',
        modeSeparateSub: '(1 PDF for each file)',
        reorderHintText: 'Drag cards to reorder pages in the combined PDF or use the arrow buttons.',
        labelPageSize: 'Page Size',
        optPageOriginal: 'Original File Size (Default)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'Letter (216 × 279 mm)',
        labelOrientation: 'Orientation',
        optOrientAuto: 'Original / Automatic',
        optOrientPortrait: 'Portrait (Vertical)',
        optOrientLandscape: 'Landscape (Horizontal)',
        labelMargin: 'Margins',
        optMarginDefault: 'Original / Default',
        optMarginCompact: 'Compact (10 mm)',
        optMarginNone: 'No Margins (0 mm)',
        convertSingleBtn: 'Convert to Faithful PDF',
        convertMergeBtn: 'Merge and Convert {count} Files into 1 PDF',
        convertSeparateBtn: 'Convert {count} Files Separately',
        optimizeBtn: 'Optimize & Reduce PDF Size',
        progressConverting: 'Processing files with original fidelity...',
        progressMerging: 'Merging documents in selected order...',
        progressOptimizing: 'Optimizing PDF structure without quality loss...',
        successTitle: 'PDF generated successfully!',
        successBatchTitle: '{count} PDFs generated successfully!',
        successMeta: 'Original formatting preserved',
        openPdfBtn: 'Open PDF',
        openFolderBtn: 'Open Destination Folder',
        showInFolderBtn: 'Show in Folder',
        newConversionBtn: 'New Conversion',
        pixBadge: 'Community Support',
        pixBadgeSub: 'Free & Independent Project',
        pixCardTitle: 'If you liked this app, buy us a Coke 🥺',
        pixCardDesc: 'Make a PIX donation via QR Code or support via the international wallets below.',
        pixMethodTag: 'PIX Key (Brazil)',
        intlSupportTag: 'International Support (Global)',
        pixQrHint: 'Scan with your mobile camera',
        intlDesc: 'Donate via international card, Apple Pay, Google Pay, Alipay, or WeChat Pay:',
        contactPartnershipText: 'Partnership & Contact',
        contactCopied: 'Email Copied! ✓',
        errorTitle: 'Could not complete conversion',
        retryBtn: 'Back and Try Again',
        footerTitle: 'Supported formats with original layout preservation:',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Notes & Text (TXT, MD, NOTE)',
        badgeSheets: 'Spreadsheets (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Slides (PPTX, PPT, ODP)',
        badgeCode: 'Web & Code (HTML, JSON, XML, SQL)',
        badgeImages: 'Photos & Images (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'PDF Documents (Merge, Reorder & Optimize)',
        pdfHintTitle: 'PDF Tip:',
        pdfHintText: 'If you add PDF files, you can join them with other documents or merge multiple PDFs into one in any order you choose. You can also change the page format (A4, Letter) or optimize the file size, whether in a single unified PDF or in separate files.',
        fileSingular: '1 file',
        filesPlural: '{count} files'
    },
    'es': {
        pageTitle: "UniConversor — Conversión Universal de Alta Fidelidad",
        ariaTopNav: "Preferencias globales y apoyo",
        ariaGitStarBtn: "Apoyar el proyecto con una estrella en GitHub",
        ariaThemeToggle: "Cambiar tema de colores",
        titleThemeToggle: "Tema: Automático / Oscuro / Claro",
        ariaLanguageSelect: "Seleccionar idioma de la aplicación",
        ariaCategoryTabs: "Modo de Operación",
        ariaUploadArea: "Seleccionar o arrastrar uno o varios archivos para convertir a PDF",
        ariaUploadMediaArea: "Seleccionar o arrastrar videos o archivos de audio para convertir",
        ariaFileList: "Lista de archivos seleccionados",
        ariaConversionOptions: "Opciones de conversión y formato",
        ariaImageSubOptions: "Ajustes de salida de imagen",
        altPixQr: "Código QR PIX Solidario",
        ariaOpenBmc: "Abrir Buy Me a Coffee",
        ariaOpenKofi: "Abrir Ko-fi",
        ariaOpenAfdian: "Abrir Afdian",
        ariaContactPartnership: "Contactar para alianzas y otras formas de apoyo",
        ariaFormatBadges: "Lista de formatos admitidos",
        ariaPdfHintBox: "Consejo para archivos PDF",
        dragReorderTitle: "Mantén y arrastra para reordenar",
        orderAriaLabel: "Orden {index}",
        docFallbackLabel: "Documento",
        reorderGroupAriaLabel: "Reordenar archivo",
        moveUpTitle: "Subir",
        moveDownTitle: "Bajar",
        removeFileTitle: "Quitar de la lista",
        totalSizeLabel: "Total: {size}",
        errMixedQueue: "No es posible mezclar documentos/PDFs con archivos de audio o video en la misma cola. Convierta cada categoría por separado.",
        errFfmpegMissing: "No se encontró el conversor de medios (FFmpeg) en el sistema. Instale FFmpeg y reinicie la aplicación.",
        mediaFilterVideo: "Video",
        mediaFilterAudio: "Audio",
        progressBatchMedia: "Procesando {count} archivos multimedia por lotes...",
        successBatchMediaTitle: "¡{count} archivos multimedia convertidos!",
        successBatchMediaMeta: "{count} archivos convertidos a {fmt} en la carpeta de destino",
        filterImageFile: "Imagen {ext} (*.{ext})",
        filterZipPages: "Archivo ZIP con Páginas (*.zip)",
        pageCountMeta: "{count} página(s) • {size}",
        successSinglePageImage: "¡Imagen {ext} generada con éxito!",
        successPagesZip: "¡Páginas en alta resolución guardadas en el ZIP!",
        progressBatchPageImages: "Convirtiendo {count} PDFs a imágenes...",
        successBatchPageImagesTitle: "¡{count} PDFs convertidos a imágenes!",
        successBatchPageImagesMeta: "{count} PDFs convertidos a imágenes en la carpeta de destino",
        errNoEmbeddedImages: "No se encontraron fotos ni imágenes incrustadas dentro de este PDF.",
        filterZipAllImages: "Archivo ZIP con Todas las Imágenes (*.zip)",
        extractedImagesMeta: "{count} imagen(es) extraída(s) • {size}",
        successSingleExtractedImage: "¡Foto incrustada extraída con éxito!",
        successExtractedImagesZip: "¡Todas las imágenes extraídas en el ZIP!",
        progressBatchExtractImages: "Extrayendo imágenes de {count} PDFs...",
        successBatchExtractImagesTitle: "¡Imágenes extraídas de {count} PDFs!",
        successBatchExtractImagesMeta: "Imágenes extraídas en la carpeta de destino",
        filterDocx: "Documento de Word (.docx)",
        filterXlsx: "Hoja de cálculo Excel (.xlsx)",
        filterPptx: "Presentación de PowerPoint (.pptx)",
        filterTxt: "Texto sin formato (.txt)",
        progressBatchPdfTo: "Convirtiendo {count} archivos PDF a {fmt}...",
        successBatchPdfToTitle: "¡{count} PDFs convertidos a {fmt}!",
        successBatchPdfToMeta: "{count} PDFs convertidos a {fmt} en la carpeta de destino",
        mergedMetaSummary: "{count} archivos combinados",
        savedInDestFolder: "Guardados en la carpeta de destino",

        starChipText: "Apoyar en GitHub",
        themeLabelAuto: "Auto",
        themeLabelDark: "Oscuro",
        themeLabelLight: "Claro",
        tabDocsTitle: "Documentos y PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Audio y Video",
        tabMediaBadge: "Video ➔ MP3 / MP4",
        targetFormatTitle: "¿Qué desea hacer con sus archivos PDF?",
        targetTitleMerge: "Organizar y Optimizar PDF",
        targetDescMerge: "Unir múltiples PDFs, reordenar páginas o reducir tamaño",
        targetTitleWord: "Convertir a Word (.docx)",
        targetDescWord: "Extrae texto editable preservando párrafos y tablas",
        targetTitleExcel: "Extraer a Excel (.xlsx)",
        targetDescExcel: "Detecta filas y columnas para crear celdas",
        targetTitlePptx: "Presentación PowerPoint (.pptx)",
        targetDescPptx: "Genera diapositivas panorámicas listas para editar",
        targetTitlePageImages: "Páginas a Imagen (JPG / PNG)",
        targetDescPageImages: "Convierte cada página completa del PDF en una imagen nítida en alta resolución",
        badgePageImages: "Página Completa • 300 DPI",
        targetTitleExtractImages: "Extraer Imágenes Incrustadas",
        targetDescExtractImages: "Extrae todas las fotos, gráficos y logotipos incrustados en el PDF",
        badgeExtractImages: "Fotos y Logos • Sin Pérdida",
        btnPageToImages: "Convertir Páginas a Imágenes",
        btnExtractImages: "Extraer Fotos y Logos del PDF",
        progressPageToImages: "Renderizando páginas del PDF en imágenes de alta definición...",
        progressExtractImages: "Extrayendo fotos, logos y gráficos incrustados en el PDF...",
        labelImageFormat: "Formato de Salida",
        labelImageDpi: "Resolución de Página",
        optImgPng: "PNG (Sin Pérdida / Nítido)",
        optImgJpg: "JPG (Compacto / Fotográfico)",
        optDpi300: "300 DPI (Ultra HD / Impresión)",
        optDpi150: "150 DPI (Recomendado / Equilibrado)",
        optDpi72: "72 DPI (Económico / Pantallas)",
        targetTitleText: "Texto Plano (.txt)",
        targetDescText: "Extrae texto sin formato para Bloc de Notas o Notion",
        mediaPresetTitle: "Acción de Medios:",
        presetAudioTitle: "Extraer Audio (MP3 / WAV / AAC)",
        presetAudioDesc: "Ideal para videos, audios y notas de voz de WhatsApp",
        presetVideoTitle: "Video MP4 Universal",
        presetVideoDesc: "Convierte MKV, MOV o AVI a MP4 ligero para TV y WhatsApp",
        labelMediaFormat: "Formato de Salida",
        labelMediaQuality: "Calidad / Tasa de Bits",
        optBitrate192: "192 kbps (Recomendado — Alta Calidad)",
        optBitrate320: "320 kbps (Máxima Fidelidad)",
        optBitrate128: "128 kbps (Económico — Menor Tamaño)",
        labelNormalizeAudio: "Normalizar Volumen (Nivelar audio bajo)",
        badgeMedia: "Video y Audio (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Arrastre videos o archivos de audio aquí",
        uploadMediaSubtext: "Extracción de MP3 y conversión de MP4 con aceleración nativa",
        optFormatMp3: "MP3 Universal (Compatible con todo)",
        optFormatWav: "WAV Sin Pérdidas (Calidad de Estudio)",
        optFormatM4a: "M4A / AAC (Apple, iPhone y Web)",
        optFormatMp4: "MP4 H.264 (Video Compatible)",
        btnExtractAudio: "Extraer Audio {fmt}",
        btnConvertVideo: "Convertir a Video MP4",
        btnPdfToDocx: "Convertir PDF a Word (.docx)",
        btnPdfToXlsx: "Extraer PDF a Excel (.xlsx)",
        btnPdfToPptx: "Convertir PDF a PowerPoint (.pptx)",
        btnPdfToImages: "Extraer Páginas en Imágenes HD",
        btnPdfToTxt: "Extraer Texto Plano (.txt)",
        progressExtractingAudio: "Extrayendo audio {fmt} a alta velocidad...",
        progressConvertingVideo: "Transcodificando video con alta fidelidad...",
        progressConvertingPdfTo: "Convirtiendo PDF a {fmt} preservando estructura...",
        successAudioTitle: "¡Audio {fmt} extraído con éxito!",
        successVideoTitle: "¡Video MP4 generado con éxito!",
        successDocTitle: "¡Archivo {fmt} generado con éxito!",
        openAudioBtn: "Escuchar Audio",
        openVideoBtn: "Abrir Video",
        openFileBtn: "Abrir Archivo",

        title: 'UniConversor',
        subtitle: 'Convierta Word, Notas, Markdown, Hojas de cálculo, Diapositivas, HTML e Imágenes a PDF sin perder el formato original',
        uploadText: 'Arrastre y suelte uno o varios archivos aquí',
        uploadSubtext: 'Conserva fuentes, tablas, sangrías, saltos de línea, colores e imágenes originales',
        selectFileBtn: 'Seleccionar Archivos',
        addMoreFilesBtn: 'Agregar Más',
        clearAllFilesBtn: 'Limpiar Todos',
        outputModeTitle: 'Modo de exportación para múltiples archivos:',
        modeMergeTitle: 'Unir en 1 solo PDF',
        modeMergeSub: '(Combinados en el orden de abajo)',
        modeSeparateTitle: 'Mantener archivos separados',
        modeSeparateSub: '(1 PDF para cada archivo)',
        reorderHintText: 'Arrastre las tarjetas para ordenar las páginas en el PDF o use las flechas.',
        labelPageSize: 'Tamaño de Página',
        optPageOriginal: 'Original del Archivo (Predeterminado)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'Carta / Letter (216 × 279 mm)',
        labelOrientation: 'Orientación',
        optOrientAuto: 'Original / Automática',
        optOrientPortrait: 'Vertical',
        optOrientLandscape: 'Horizontal',
        labelMargin: 'Márgenes',
        optMarginDefault: 'Original / Predeterminado',
        optMarginCompact: 'Compacto (10 mm)',
        optMarginNone: 'Sin Márgenes (0 mm)',
        convertSingleBtn: 'Convertir a PDF Fiel',
        convertMergeBtn: 'Unir y Convertir {count} Archivos en 1 PDF',
        convertSeparateBtn: 'Convertir {count} Archivos por Separado',
        optimizeBtn: 'Optimizar y Reducir Tamaño de PDF',
        progressConverting: 'Procesando archivos con fidelidad original...',
        progressMerging: 'Combinando documentos en el orden seleccionado...',
        progressOptimizing: 'Optimizando estructura de PDF sin pérdida de calidad...',
        successTitle: '¡PDF generado con éxito!',
        successBatchTitle: '¡{count} PDFs generados con éxito!',
        successMeta: 'Formato original preservado',
        openPdfBtn: 'Abrir PDF',
        openFolderBtn: 'Abrir Carpeta de Destino',
        showInFolderBtn: 'Mostrar en Carpeta',
        newConversionBtn: 'Nueva Conversión',
        pixBadge: 'Apoyo Solidario',
        pixBadgeSub: 'Proyecto Libre e Independiente',
        pixCardTitle: 'Si te gustó el sistema, ¡cómpranos una Coca-Cola! 🥺',
        pixCardDesc: 'Haz una donación por PIX mediante el código QR o apoya a través de las billeteras internacionales.',
        pixMethodTag: 'Clave PIX (Brasil)',
        intlSupportTag: 'Apoyo Internacional (Extranjeros)',
        pixQrHint: 'Apunta con la cámara de tu móvil',
        intlDesc: 'Dona con tarjeta internacional, Apple Pay, Google Pay, Alipay o WeChat Pay:',
        contactPartnershipText: 'Contacto para Alianzas',
        contactCopied: '¡Correo Copiado! ✓',
        errorTitle: 'No se pudo completar la conversión',
        retryBtn: 'Volver e Intentar de Nuevo',
        footerTitle: 'Formatos admitidos con preservación de diseño original:',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Notas y Texto (TXT, MD, NOTE)',
        badgeSheets: 'Hojas de Cálculo (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Diapositivas (PPTX, PPT, ODP)',
        badgeCode: 'Web y Código (HTML, JSON, XML, SQL)',
        badgeImages: 'Fotos e Imágenes (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'Documentos PDF (Unir, Reordenar y Optimizar)',
        pdfHintTitle: 'Consejo sobre PDFs:',
        pdfHintText: 'Si añade archivos PDF, puede unirlos a otros documentos o combinar múltiples PDFs en uno solo en el orden que prefiera. También es posible cambiar el formato de página (A4, Carta) u optimizar el tamaño, tanto en un PDF único unificado como en archivos separados.',
        fileSingular: '1 archivo',
        filesPlural: '{count} archivos'
    },
    'fr': {
        pageTitle: "UniConversor — Conversion Universelle Haute Fidélité",
        ariaTopNav: "Préférences globales et soutien",
        ariaGitStarBtn: "Soutenir le projet avec une étoile sur GitHub",
        ariaThemeToggle: "Changer le thème de couleurs",
        titleThemeToggle: "Thème : Auto / Sombre / Clair",
        ariaLanguageSelect: "Sélectionner la langue de l'application",
        ariaCategoryTabs: "Mode d'Opération",
        ariaUploadArea: "Sélectionner ou glisser un ou plusieurs fichiers à convertir en PDF",
        ariaUploadMediaArea: "Sélectionner ou glisser des vidéos ou fichiers audio à convertir",
        ariaFileList: "Liste des fichiers sélectionnés",
        ariaConversionOptions: "Options de conversion et de format",
        ariaImageSubOptions: "Paramètres de sortie d'image",
        altPixQr: "Code QR PIX Solidaire",
        ariaOpenBmc: "Ouvrir Buy Me a Coffee",
        ariaOpenKofi: "Ouvrir Ko-fi",
        ariaOpenAfdian: "Ouvrir Afdian",
        ariaContactPartnership: "Contacter pour des partenariats et d'autres formes de soutien",
        ariaFormatBadges: "Liste des formats pris en charge",
        ariaPdfHintBox: "Astuce pour les fichiers PDF",
        dragReorderTitle: "Maintenez et glissez pour réorganiser",
        orderAriaLabel: "Ordre {index}",
        docFallbackLabel: "Document",
        reorderGroupAriaLabel: "Réorganiser le fichier",
        moveUpTitle: "Monter",
        moveDownTitle: "Descendre",
        removeFileTitle: "Retirer de la liste",
        totalSizeLabel: "Total : {size}",
        errMixedQueue: "Impossible de mélanger des documents/PDF avec des fichiers audio ou vidéo dans la même file. Convertissez chaque catégorie séparément.",
        errFfmpegMissing: "Le convertisseur média (FFmpeg) est introuvable sur ce système. Veuillez installer FFmpeg et redémarrer l'application.",
        mediaFilterVideo: "Vidéo",
        mediaFilterAudio: "Audio",
        progressBatchMedia: "Traitement par lot de {count} fichiers média...",
        successBatchMediaTitle: "{count} fichiers média convertis !",
        successBatchMediaMeta: "{count} fichiers convertis en {fmt} dans le dossier de destination",
        filterImageFile: "Image {ext} (*.{ext})",
        filterZipPages: "Archive ZIP avec Pages (*.zip)",
        pageCountMeta: "{count} page(s) • {size}",
        successSinglePageImage: "Image {ext} générée avec succès !",
        successPagesZip: "Pages haute résolution enregistrées dans le ZIP !",
        progressBatchPageImages: "Conversion de {count} PDF en images...",
        successBatchPageImagesTitle: "{count} PDF convertis en images !",
        successBatchPageImagesMeta: "{count} PDF convertis en images dans le dossier de destination",
        errNoEmbeddedImages: "Aucune photo ou image intégrée n'a été trouvée dans ce PDF.",
        filterZipAllImages: "Archive ZIP avec Toutes les Images (*.zip)",
        extractedImagesMeta: "{count} image(s) extraite(s) • {size}",
        successSingleExtractedImage: "Photo intégrée extraite avec succès !",
        successExtractedImagesZip: "Toutes les images extraites dans le ZIP !",
        progressBatchExtractImages: "Extraction des images de {count} PDF...",
        successBatchExtractImagesTitle: "Images extraites de {count} PDF !",
        successBatchExtractImagesMeta: "Images extraites dans le dossier de destination",
        filterDocx: "Document Word (.docx)",
        filterXlsx: "Feuille de calcul Excel (.xlsx)",
        filterPptx: "Présentation PowerPoint (.pptx)",
        filterTxt: "Texte brut (.txt)",
        progressBatchPdfTo: "Conversion de {count} fichiers PDF en {fmt}...",
        successBatchPdfToTitle: "{count} PDF convertis en {fmt} !",
        successBatchPdfToMeta: "{count} PDF convertis en {fmt} dans le dossier de destination",
        mergedMetaSummary: "{count} fichiers fusionnés",
        savedInDestFolder: "Enregistrés dans le dossier de destination",

        starChipText: "Soutenir sur GitHub",
        themeLabelAuto: "Auto",
        themeLabelDark: "Sombre",
        themeLabelLight: "Clair",
        tabDocsTitle: "Documents & PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Audio & Vidéo",
        tabMediaBadge: "Vidéo ➔ MP3 / MP4",
        targetFormatTitle: "Que souhaitez-vous faire avec vos fichiers PDF ?",
        targetTitleMerge: "Organiser & Optimiser PDF",
        targetDescMerge: "Fusionner plusieurs PDF, réorganiser ou compresser",
        targetTitleWord: "Convertir en Word (.docx)",
        targetDescWord: "Extrait le texte modifiable avec tableaux et paragraphes",
        targetTitleExcel: "Extraire vers Excel (.xlsx)",
        targetDescExcel: "Détecte les tableaux pour créer des cellules de calcul",
        targetTitlePptx: "Présentation PowerPoint (.pptx)",
        targetDescPptx: "Génère des diapositives haute définition prêtes à modifier",
        targetTitlePageImages: "Pages en Images (JPG / PNG)",
        targetDescPageImages: "Convertit chaque page entière du PDF en une image nette en haute résolution",
        badgePageImages: "Page Entière • 300 DPI",
        targetTitleExtractImages: "Extraire les Images Intégrées",
        targetDescExtractImages: "Extrait toutes les photos, graphiques et logos incorporés dans le PDF",
        badgeExtractImages: "Photos & Logos • Sans Perte",
        btnPageToImages: "Convertir les Pages en Images",
        btnExtractImages: "Extraire Photos et Logos du PDF",
        progressPageToImages: "Rendu des pages PDF en images haute définition...",
        progressExtractImages: "Extraction des photos, logos et graphiques incorporés au PDF...",
        labelImageFormat: "Format de Sortie",
        labelImageDpi: "Résolution de Page",
        optImgPng: "PNG (Sans Perte / Net)",
        optImgJpg: "JPG (Compact / Photo)",
        optDpi300: "300 DPI (Ultra HD / Impression)",
        optDpi150: "150 DPI (Recommandé / Équilibré)",
        optDpi72: "72 DPI (Économique / Écrans)",
        targetTitleText: "Texte Brut (.txt)",
        targetDescText: "Extrait le texte pur pour Bloc-notes ou Notion",
        mediaPresetTitle: "Action Média Souhaitée :",
        presetAudioTitle: "Extraire l’Audio (MP3 / WAV / AAC)",
        presetAudioDesc: "Idéal pour vidéos, cours et vocaux WhatsApp (.opus / .ogg)",
        presetVideoTitle: "Vidéo MP4 Universelle",
        presetVideoDesc: "Convertit MKV, MOV ou AVI en MP4 léger pour TV et WhatsApp",
        labelMediaFormat: "Format de Sortie",
        labelMediaQuality: "Qualité / Débit Audio",
        optBitrate192: "192 kbps (Recommandé — Haute Qualité)",
        optBitrate320: "320 kbps (Fidélité Maximale)",
        optBitrate128: "128 kbps (Économique — Petit Fichier)",
        labelNormalizeAudio: "Égaliser le Volume (Ajuster voix faibles)",
        badgeMedia: "Vidéo & Audio (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Glissez et déposez des vidéos ou fichiers audio ici",
        uploadMediaSubtext: "Extraction MP3 et conversion MP4 avec accélération matérielle native",
        optFormatMp3: "MP3 Universel (Compatible partout)",
        optFormatWav: "WAV Sans Perte (Qualité Studio)",
        optFormatM4a: "M4A / AAC (Apple, iPhone & Web)",
        optFormatMp4: "MP4 H.264 (Vidéo Compatible)",
        btnExtractAudio: "Extraire l'Audio {fmt}",
        btnConvertVideo: "Convertir en Vidéo MP4",
        btnPdfToDocx: "Convertir PDF en Word (.docx)",
        btnPdfToXlsx: "Extraire PDF vers Excel (.xlsx)",
        btnPdfToPptx: "Convertir PDF en PowerPoint (.pptx)",
        btnPdfToImages: "Extraire les Pages en Images HD",
        btnPdfToTxt: "Extraire le Texte Brut (.txt)",
        progressExtractingAudio: "Extraction de l'audio {fmt} à haute vitesse...",
        progressConvertingVideo: "Transcodage vidéo haute fidélité en cours...",
        progressConvertingPdfTo: "Conversion du PDF en {fmt}...",
        successAudioTitle: "Audio {fmt} extrait avec succès !",
        successVideoTitle: "Vidéo MP4 générée avec succès !",
        successDocTitle: "Fichier {fmt} généré avec succès !",
        openAudioBtn: "Écouter l'Audio",
        openVideoBtn: "Ouvrir la Vidéo",
        openFileBtn: "Ouvrir le Fichier",

        title: 'UniConversor',
        subtitle: 'Convertissez Word, Notes, Markdown, Feuilles de calcul, Présentations, HTML et Images en PDF sans altérer la mise en page',
        uploadText: 'Glissez et déposez un ou plusieurs fichiers ici',
        uploadSubtext: 'Préserve polices, tableaux, retraits, sauts de ligne, couleurs et images d\'origine',
        selectFileBtn: 'Sélectionner des fichiers',
        addMoreFilesBtn: 'Ajouter plus',
        clearAllFilesBtn: 'Tout effacer',
        outputModeTitle: 'Mode d\'exportation pour fichiers multiples :',
        modeMergeTitle: 'Fusionner en 1 seul PDF',
        modeMergeSub: '(Combiné selon l\'ordre ci-dessous)',
        modeSeparateTitle: 'Garder les fichiers séparés',
        modeSeparateSub: '(1 PDF pour chaque fichier)',
        reorderHintText: 'Glissez les cartes pour réorganiser les pages du PDF ou utilisez les flèches.',
        labelPageSize: 'Format de page',
        optPageOriginal: 'Format d\'origine (Par défaut)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'Lettre / Letter (216 × 279 mm)',
        labelOrientation: 'Orientation',
        optOrientAuto: 'D\'origine / Automatique',
        optOrientPortrait: 'Portrait (Vertical)',
        optOrientLandscape: 'Paysage (Horizontal)',
        labelMargin: 'Marges',
        optMarginDefault: 'D\'origine / Par défaut',
        optMarginCompact: 'Compacte (10 mm)',
        optMarginNone: 'Sans marge (0 mm)',
        convertSingleBtn: 'Convertir en PDF fidèle',
        convertMergeBtn: 'Fusionner et convertir {count} fichiers en 1 PDF',
        convertSeparateBtn: 'Convertir {count} fichiers séparément',
        optimizeBtn: 'Optimiser et réduire la taille du PDF',
        progressConverting: 'Traitement des fichiers avec fidélité absolue...',
        progressMerging: 'Fusion des documents dans l\'ordre sélectionné...',
        progressOptimizing: 'Optimisation de la structure PDF sans perte de qualité...',
        successTitle: 'PDF généré avec succès !',
        successBatchTitle: '{count} PDFs générés avec succès !',
        successMeta: 'Mise en page d\'origine préservée',
        openPdfBtn: 'Ouvrir le PDF',
        openFolderBtn: 'Ouvrir le dossier de destination',
        showInFolderBtn: 'Afficher dans le dossier',
        newConversionBtn: 'Nouvelle conversion',
        pixBadge: 'Soutien Solidaire',
        pixBadgeSub: 'Projet Libre & Indépendant',
        pixCardTitle: 'Si vous avez aimé ce logiciel, offrez-nous un Coca-Cola 🥺',
        pixCardDesc: 'Faites un don PIX via QR Code ou soutenez-nous via les portefeuilles internationaux ci-dessous.',
        pixMethodTag: 'Clé PIX (Brésil)',
        intlSupportTag: 'Soutien International (Monde)',
        pixQrHint: 'Pointez l\'appareil photo de votre smartphone',
        intlDesc: 'Faites un don par carte bancaire, Apple Pay, Google Pay, Alipay ou WeChat Pay :',
        contactPartnershipText: 'Contact & Partenariats',
        contactCopied: 'E-mail copié ! ✓',
        errorTitle: 'Échec de la conversion',
        retryBtn: 'Retour et réessayer',
        footerTitle: 'Formats pris en charge avec préservation du rendu d\'origine :',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Notes & Texte (TXT, MD, NOTE)',
        badgeSheets: 'Tableurs (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Diapositives (PPTX, PPT, ODP)',
        badgeCode: 'Web & Code (HTML, JSON, XML, SQL)',
        badgeImages: 'Photos & Images (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'Documents PDF (Fusionner, Réorganiser & Optimiser)',
        pdfHintTitle: 'Astuce PDF :',
        pdfHintText: 'Si vous ajoutez des fichiers PDF, vous pouvez les associer à d\'autres documents ou fusionner plusieurs PDF en un seul dans l\'ordre de votre choix. Vous pouvez également modifier le format de page (A4, Lettre) ou optimiser la taille, aussi bien dans un PDF unifié que dans des fichiers séparés.',
        fileSingular: '1 fichier',
        filesPlural: '{count} fichiers'
    },
    'de': {
        pageTitle: "UniConversor — Universelle High-Fidelity-Konvertierung",
        ariaTopNav: "Globale Einstellungen und Support",
        ariaGitStarBtn: "Projekt mit einem Stern auf GitHub unterstützen",
        ariaThemeToggle: "Farbthema wechseln",
        titleThemeToggle: "Design: Auto / Dunkel / Hell",
        ariaLanguageSelect: "Anwendungssprache auswählen",
        ariaCategoryTabs: "Betriebsmodus",
        ariaUploadArea: "Eine oder mehrere Dateien zum Konvertieren in PDF auswählen oder hierher ziehen",
        ariaUploadMediaArea: "Videos oder Audiodateien zum Konvertieren auswählen oder hierher ziehen",
        ariaFileList: "Liste der ausgewählten Dateien",
        ariaConversionOptions: "Konvertierungs- und Formatoptionen",
        ariaImageSubOptions: "Bildausgabe-Einstellungen",
        altPixQr: "PIX-Unterstützungs-QR-Code",
        ariaOpenBmc: "Buy Me a Coffee öffnen",
        ariaOpenKofi: "Ko-fi öffnen",
        ariaOpenAfdian: "Afdian öffnen",
        ariaContactPartnership: "Kontakt für Partnerschaften und weitere Unterstützungsmöglichkeiten",
        ariaFormatBadges: "Liste unterstützter Formate",
        ariaPdfHintBox: "Hinweis für PDF-Dateien",
        dragReorderTitle: "Zum Neuordnen ziehen",
        orderAriaLabel: "Position {index}",
        docFallbackLabel: "Dokument",
        reorderGroupAriaLabel: "Datei neu anordnen",
        moveUpTitle: "Nach oben",
        moveDownTitle: "Nach unten",
        removeFileTitle: "Aus Liste entfernen",
        totalSizeLabel: "Gesamt: {size}",
        errMixedQueue: "Dokumente/PDFs können nicht mit Audio- oder Videodateien in derselben Warteschlange gemischt werden. Bitte konvertieren Sie jede Kategorie getrennt.",
        errFfmpegMissing: "Der Medienkonverter (FFmpeg) wurde auf diesem System nicht gefunden. Bitte installieren Sie FFmpeg und starten Sie die App neu.",
        mediaFilterVideo: "Video",
        mediaFilterAudio: "Audio",
        progressBatchMedia: "{count} Mediendateien werden im Stapel verarbeitet...",
        successBatchMediaTitle: "{count} Mediendateien konvertiert!",
        successBatchMediaMeta: "{count} Dateien in {fmt} im Zielordner konvertiert",
        filterImageFile: "{ext}-Bild (*.{ext})",
        filterZipPages: "ZIP-Archiv mit Seiten (*.zip)",
        pageCountMeta: "{count} Seite(n) • {size}",
        successSinglePageImage: "{ext}-Bild erfolgreich erstellt!",
        successPagesZip: "Hochauflösende Seiten im ZIP gespeichert!",
        progressBatchPageImages: "{count} PDFs werden in Bilder konvertiert...",
        successBatchPageImagesTitle: "{count} PDFs in Bilder konvertiert!",
        successBatchPageImagesMeta: "{count} PDFs im Zielordner in Bilder konvertiert",
        errNoEmbeddedImages: "In dieser PDF wurden keine eingebetteten Fotos oder Bilder gefunden.",
        filterZipAllImages: "ZIP-Archiv mit allen Bildern (*.zip)",
        extractedImagesMeta: "{count} Bild(er) extrahiert • {size}",
        successSingleExtractedImage: "Eingebettetes Foto erfolgreich extrahiert!",
        successExtractedImagesZip: "Alle Bilder im ZIP extrahiert!",
        progressBatchExtractImages: "Bilder werden aus {count} PDFs extrahiert...",
        successBatchExtractImagesTitle: "Bilder aus {count} PDFs extrahiert!",
        successBatchExtractImagesMeta: "Bilder in den Zielordner extrahiert",
        filterDocx: "Word-Dokument (.docx)",
        filterXlsx: "Excel-Tabelle (.xlsx)",
        filterPptx: "PowerPoint-Präsentation (.pptx)",
        filterTxt: "Reiner Text (.txt)",
        progressBatchPdfTo: "{count} PDF-Dateien werden in {fmt} konvertiert...",
        successBatchPdfToTitle: "{count} PDFs in {fmt} konvertiert!",
        successBatchPdfToMeta: "{count} PDFs im Zielordner in {fmt} konvertiert",
        mergedMetaSummary: "{count} Dateien zusammengeführt",
        savedInDestFolder: "Im Zielordner gespeichert",

        starChipText: "Auf GitHub bewerten",
        themeLabelAuto: "Auto",
        themeLabelDark: "Dunkel",
        themeLabelLight: "Hell",
        tabDocsTitle: "Dokumente & PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Audio & Video",
        tabMediaBadge: "Video ➔ MP3 / MP4",
        targetFormatTitle: "Was möchten Sie mit Ihren PDF-Dateien tun?",
        targetTitleMerge: "PDF Organisieren & Optimieren",
        targetDescMerge: "Mehrere PDFs zusammenführen, Seiten ordnen oder komprimieren",
        targetTitleWord: "In Word konvertieren (.docx)",
        targetDescWord: "Extrahiert bearbeitbaren Text unter Beibehaltung von Tabellen",
        targetTitleExcel: "In Excel extrahieren (.xlsx)",
        targetDescExcel: "Erkennt Tabellenzeilen und -spalten zur Zellerstellung",
        targetTitlePptx: "PowerPoint Präsentation (.pptx)",
        targetDescPptx: "Erstellt gestochen scharfe Breitbild-Folien",
        targetTitlePageImages: "Seiten zu Bildern (JPG / PNG)",
        targetDescPageImages: "Konvertiert jede vollständige PDF-Seite in ein gestochen scharfes, hochauflösendes Bild",
        badgePageImages: "Ganze Seite • 300 DPI",
        targetTitleExtractImages: "Eingebettete Bilder extrahieren",
        targetDescExtractImages: "Extrahiert alle im PDF eingebetteten Fotos, Grafiken und Logos",
        badgeExtractImages: "Fotos & Logos • Verlustfrei",
        btnPageToImages: "Seiten in Bilder umwandeln",
        btnExtractImages: "Fotos und Logos aus PDF extrahieren",
        progressPageToImages: "PDF-Seiten werden in hochauflösende Bilder gerendert...",
        progressExtractImages: "Eingebettete Fotos, Logos und Grafiken werden aus PDF extrahiert...",
        labelImageFormat: "Ausgabeformat",
        labelImageDpi: "Seitenauflösung",
        optImgPng: "PNG (Verlustfrei / Scharf)",
        optImgJpg: "JPG (Kompakt / Foto)",
        optDpi300: "300 DPI (Ultra HD / Druck)",
        optDpi150: "150 DPI (Empfohlen / Ausgewogen)",
        optDpi72: "72 DPI (Sparsam / Bildschirme)",
        targetTitleText: "Reiner Text (.txt)",
        targetDescText: "Extrahiert Text für Editor oder Notion",
        mediaPresetTitle: "Gewünschte Medien-Aktion:",
        presetAudioTitle: "Audio extrahieren (MP3 / WAV / AAC)",
        presetAudioDesc: "Ideal für Videos, Vorlesungen und WhatsApp-Sprachnachrichten",
        presetVideoTitle: "Universelles MP4-Video",
        presetVideoDesc: "Konvertiert MKV, MOV oder AVI in schlankes MP4 für TV und WhatsApp",
        labelMediaFormat: "Ausgabeformat",
        labelMediaQuality: "Qualität / Bitrate",
        optBitrate192: "192 kbit/s (Empfohlen — Hohe Qualität)",
        optBitrate320: "320 kbit/s (Maximale Klangtreue)",
        optBitrate128: "128 kbit/s (Sparsam — Geringste Größe)",
        labelNormalizeAudio: "Lautstärke anpassen (Gleicht leise Sprache an)",
        badgeMedia: "Video & Audio (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Videos oder Audiodateien hierher ziehen",
        uploadMediaSubtext: "MP3-Audioextraktion und MP4-Konvertierung mit nativer Hardwarebeschleunigung",
        optFormatMp3: "Universelles MP3 (Überall kompatibel)",
        optFormatWav: "Verlustfreies WAV (Studioqualität)",
        optFormatM4a: "M4A / AAC (Apple, iPhone & Web)",
        optFormatMp4: "MP4 H.264 (Kompatibles Video)",
        btnExtractAudio: "{fmt}-Audio extrahieren",
        btnConvertVideo: "In MP4-Video konvertieren",
        btnPdfToDocx: "PDF in Word konvertieren (.docx)",
        btnPdfToXlsx: "PDF in Excel extrahieren (.xlsx)",
        btnPdfToPptx: "PDF in PowerPoint konvertieren (.pptx)",
        btnPdfToImages: "Seiten als HD-Bilder extrahieren",
        btnPdfToTxt: "Reinen Text extrahieren (.txt)",
        progressExtractingAudio: "{fmt}-Audio wird mit hoher Geschwindigkeit extrahiert...",
        progressConvertingVideo: "Video wird in hoher Qualität transkodiert...",
        progressConvertingPdfTo: "PDF wird in {fmt} konvertiert...",
        successAudioTitle: "{fmt}-Audio erfolgreich extrahiert!",
        successVideoTitle: "MP4-Video erfolgreich erstellt!",
        successDocTitle: "{fmt}-Datei erfolgreich erstellt!",
        openAudioBtn: "Audio abspielen",
        openVideoBtn: "Video öffnen",
        openFileBtn: "Datei öffnen",

        title: 'UniConversor',
        subtitle: 'Konvertieren Sie Word, Notizen, Markdown, Tabellen, Folien, HTML und Bilder in PDF, ohne das Original-Layout zu verlieren',
        uploadText: 'Ziehen Sie eine oder mehrere Dateien hierher',
        uploadSubtext: 'Behält Schriftarten, Tabellen, Einzüge, Zeilenumbrüche, Farben und Originalbilder bei',
        selectFileBtn: 'Dateien auswählen',
        addMoreFilesBtn: 'Weitere hinzufügen',
        clearAllFilesBtn: 'Alle löschen',
        outputModeTitle: 'Exportmodus für mehrere Dateien:',
        modeMergeTitle: 'In 1 einzige PDF zusammenführen',
        modeMergeSub: '(Reihenfolge wie unten angegeben)',
        modeSeparateTitle: 'Dateien getrennt behalten',
        modeSeparateSub: '(1 PDF für jede Datei)',
        reorderHintText: 'Ziehen Sie Karten, um die Seitenfolge im PDF zu ändern, oder nutzen Sie die Pfeile.',
        labelPageSize: 'Seitengröße',
        optPageOriginal: 'Originalgröße (Standard)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'Letter (216 × 279 mm)',
        labelOrientation: 'Ausrichtung',
        optOrientAuto: 'Original / Automatisch',
        optOrientPortrait: 'Hochformat',
        optOrientLandscape: 'Querformat',
        labelMargin: 'Ränder',
        optMarginDefault: 'Original / Standard',
        optMarginCompact: 'Kompakt (10 mm)',
        optMarginNone: 'Keine Ränder (0 mm)',
        convertSingleBtn: 'Originalgetreu in PDF konvertieren',
        convertMergeBtn: '{count} Dateien in 1 PDF zusammenführen',
        convertSeparateBtn: '{count} Dateien separat konvertieren',
        optimizeBtn: 'PDF optimieren & verkleinern',
        progressConverting: 'Dateien werden mit voller Originaltreue verarbeitet...',
        progressMerging: 'Dokumente werden in gewählter Reihenfolge zusammengeführt...',
        progressOptimizing: 'PDF-Struktur wird ohne Qualitätsverlust optimiert...',
        successTitle: 'PDF erfolgreich erstellt!',
        successBatchTitle: '{count} PDFs erfolgreich erstellt!',
        successMeta: 'Original-Formatierung beibehalten',
        openPdfBtn: 'PDF öffnen',
        openFolderBtn: 'Zielordner öffnen',
        showInFolderBtn: 'Im Ordner anzeigen',
        newConversionBtn: 'Neue Konvertierung',
        pixBadge: 'Solidarische Unterstützung',
        pixBadgeSub: 'Freies & Unabhängiges Projekt',
        pixCardTitle: 'Gefällt Ihnen das System? Spenden Sie uns eine Cola! 🥺',
        pixCardDesc: 'Spenden Sie per PIX über den QR-Code oder unterstützen Sie uns über die internationalen Wallets unten.',
        pixMethodTag: 'PIX-Schlüssel (Brasilien)',
        intlSupportTag: 'Internationale Unterstützung (Weltweit)',
        pixQrHint: 'Mit der Handykamera scannen',
        intlDesc: 'Spenden Sie mit internationaler Karte, Apple Pay, Google Pay, Alipay oder WeChat Pay:',
        contactPartnershipText: 'Kontakt & Partnerschaften',
        contactCopied: 'E-Mail kopiert! ✓',
        errorTitle: 'Konvertierung fehlgeschlagen',
        retryBtn: 'Zurück und erneut versuchen',
        footerTitle: 'Unterstützte Formate mit Erhalt des Originallayouts:',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Notizen & Text (TXT, MD, NOTE)',
        badgeSheets: 'Tabellen (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Präsentationen (PPTX, PPT, ODP)',
        badgeCode: 'Web & Code (HTML, JSON, XML, SQL)',
        badgeImages: 'Fotos & Bilder (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'PDF-Dokumente (Zusammenführen, Neu ordnen & Optimieren)',
        pdfHintTitle: 'PDF-Tipp:',
        pdfHintText: 'Wenn Sie PDF-Dateien hinzufügen, können Sie diese mit anderen Dokumenten zusammenführen oder mehrere PDFs in beliebiger Reihenfolge kombinieren. Zudem können Sie das Seitenformat (A4, Letter) anpassen oder die Dateigröße optimieren – sowohl in einer zusammengeführten PDF als auch in separaten Dateien.',
        fileSingular: '1 Datei',
        filesPlural: '{count} Dateien'
    },
    'ru': {
        pageTitle: "UniConversor — Универсальный конвертер высокой точности",
        ariaTopNav: "Общие настройки и поддержка",
        ariaGitStarBtn: "Поддержать проект звездой на GitHub",
        ariaThemeToggle: "Переключить цветовую тему",
        titleThemeToggle: "Тема: Авто / Темная / Светлая",
        ariaLanguageSelect: "Выбрать язык приложения",
        ariaCategoryTabs: "Режим работы",
        ariaUploadArea: "Выберите или перетащите один или несколько файлов для конвертации в PDF",
        ariaUploadMediaArea: "Выберите или перетащите видео или аудиофайлы для конвертации",
        ariaFileList: "Список выбранных файлов",
        ariaConversionOptions: "Параметры конвертации и формата",
        ariaImageSubOptions: "Настройки вывода изображений",
        altPixQr: "QR-код PIX для поддержки",
        ariaOpenBmc: "Открыть Buy Me a Coffee",
        ariaOpenKofi: "Открыть Ko-fi",
        ariaOpenAfdian: "Открыть Afdian",
        ariaContactPartnership: "Связаться по вопросам партнерства и поддержки",
        ariaFormatBadges: "Список поддерживаемых форматов",
        ariaPdfHintBox: "Совет по работе с PDF",
        dragReorderTitle: "Удерживайте и перетащите для изменения порядка",
        orderAriaLabel: "Позиция {index}",
        docFallbackLabel: "Документ",
        reorderGroupAriaLabel: "Изменить порядок файла",
        moveUpTitle: "Вверх",
        moveDownTitle: "Вниз",
        removeFileTitle: "Удалить из списка",
        totalSizeLabel: "Всего: {size}",
        errMixedQueue: "Нельзя смешивать документы/PDF с аудио- или видеофайлами в одной очереди. Конвертируйте каждую категорию отдельно.",
        errFfmpegMissing: "Медиаконвертер (FFmpeg) не найден в системе. Установите FFmpeg и перезапустите приложение.",
        mediaFilterVideo: "Видео",
        mediaFilterAudio: "Аудио",
        progressBatchMedia: "Пакетная обработка {count} медиафайлов...",
        successBatchMediaTitle: "{count} медиафайлов конвертировано!",
        successBatchMediaMeta: "{count} файлов конвертировано в {fmt} в папке назначения",
        filterImageFile: "Изображение {ext} (*.{ext})",
        filterZipPages: "ZIP-архив со страницами (*.zip)",
        pageCountMeta: "{count} стр. • {size}",
        successSinglePageImage: "Изображение {ext} успешно создано!",
        successPagesZip: "Страницы в высоком разрешении сохранены в ZIP!",
        progressBatchPageImages: "Конвертация {count} PDF в изображения...",
        successBatchPageImagesTitle: "{count} PDF конвертировано в изображения!",
        successBatchPageImagesMeta: "{count} PDF конвертировано в изображения в папке назначения",
        errNoEmbeddedImages: "В этом PDF не найдено встроенных фотографий или изображений.",
        filterZipAllImages: "ZIP-архив со всеми изображениями (*.zip)",
        extractedImagesMeta: "Извлечено изображений: {count} • {size}",
        successSingleExtractedImage: "Встроенное фото успешно извлечено!",
        successExtractedImagesZip: "Все изображения извлечены в ZIP!",
        progressBatchExtractImages: "Извлечение изображений из {count} PDF...",
        successBatchExtractImagesTitle: "Изображения извлечены из {count} PDF!",
        successBatchExtractImagesMeta: "Изображения извлечены в папку назначения",
        filterDocx: "Документ Word (.docx)",
        filterXlsx: "Таблица Excel (.xlsx)",
        filterPptx: "Презентация PowerPoint (.pptx)",
        filterTxt: "Обычный текст (.txt)",
        progressBatchPdfTo: "Конвертация {count} PDF-файлов в {fmt}...",
        successBatchPdfToTitle: "{count} PDF конвертировано в {fmt}!",
        successBatchPdfToMeta: "{count} PDF конвертировано в {fmt} в папке назначения",
        mergedMetaSummary: "Объединено файлов: {count}",
        savedInDestFolder: "Сохранено в папке назначения",

        starChipText: "Звезда на GitHub",
        themeLabelAuto: "Авто",
        themeLabelDark: "Темная",
        themeLabelLight: "Светлая",
        tabDocsTitle: "Документы и PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "Аудио и Видео",
        tabMediaBadge: "Видео ➔ MP3 / MP4",
        targetFormatTitle: "Что вы хотите сделать с вашими PDF-файлами?",
        targetTitleMerge: "Организовать и сжать PDF",
        targetDescMerge: "Объединить несколько PDF, изменить порядок страниц или уменьшить размер",
        targetTitleWord: "Конвертировать в Word (.docx)",
        targetDescWord: "Извлекает редактируемый текст с сохранением таблиц и абзацев",
        targetTitleExcel: "Извлечь в Excel (.xlsx)",
        targetDescExcel: "Распознает строки и столбцы для создания таблицы",
        targetTitlePptx: "Презентация PowerPoint (.pptx)",
        targetDescPptx: "Создает четкие широкоформатные слайды для редактирования",
        targetTitlePageImages: "Страницы в изображения (JPG / PNG)",
        targetDescPageImages: "Преобразует каждую страницу PDF в четкое изображение высокого разрешения",
        badgePageImages: "Вся страница • 300 DPI",
        targetTitleExtractImages: "Извлечь встроенные изображения",
        targetDescExtractImages: "Извлекает все фотографии, графику и логотипы, встроенные в PDF",
        badgeExtractImages: "Фото и логотипы • Без потерь",
        btnPageToImages: "Конвертировать страницы в изображения",
        btnExtractImages: "Извлечь фото и графику из PDF",
        progressPageToImages: "Рендеринг страниц PDF в изображения высокого разрешения...",
        progressExtractImages: "Извлечение встроенных фото, логотипов и графики из PDF...",
        labelImageFormat: "Формат вывода",
        labelImageDpi: "Разрешение страницы",
        optImgPng: "PNG (Без потерь / Четкий)",
        optImgJpg: "JPG (Компактный / Фото)",
        optDpi300: "300 DPI (Ultra HD / Печать)",
        optDpi150: "150 DPI (Рекомендуется / Баланс)",
        optDpi72: "72 DPI (Экономный / Экраны)",
        targetTitleText: "Простой текст (.txt)",
        targetDescText: "Извлекает чистый текст для Блокнота или Notion",
        mediaPresetTitle: "Действие с медиа:",
        presetAudioTitle: "Извлечь аудио (MP3 / WAV / AAC)",
        presetAudioDesc: "Идеально для видео, лекций и голосовых сообщений WhatsApp",
        presetVideoTitle: "Универсальное видео MP4",
        presetVideoDesc: "Конвертирует MKV, MOV или AVI в компактный MP4 для ТВ и WhatsApp",
        labelMediaFormat: "Формат вывода",
        labelMediaQuality: "Качество / Битрейт",
        optBitrate192: "192 кбит/с (Рекомендуется — Высокое качество)",
        optBitrate320: "320 кбит/с (Максимальная точность)",
        optBitrate128: "128 кбит/с (Экономичный — Меньший размер)",
        labelNormalizeAudio: "Выровнять громкость (Усилить тихий звук)",
        badgeMedia: "Видео и Аудио (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "Перетащите видео или аудиофайлы сюда",
        uploadMediaSubtext: "Извлечение MP3 и конвертация MP4 с нативным ускорением",
        optFormatMp3: "Универсальный MP3 (Совместим со всем)",
        optFormatWav: "WAV без потерь (Студийное качество)",
        optFormatM4a: "M4A / AAC (Apple, iPhone и Веб)",
        optFormatMp4: "MP4 H.264 (Совместимое видео)",
        btnExtractAudio: "Извлечь аудио {fmt}",
        btnConvertVideo: "Конвертировать в видео MP4",
        btnPdfToDocx: "Конвертировать PDF в Word (.docx)",
        btnPdfToXlsx: "Извлечь PDF в Excel (.xlsx)",
        btnPdfToPptx: "Конвертировать PDF в PowerPoint (.pptx)",
        btnPdfToImages: "Извлечь страницы как HD-изображения",
        btnPdfToTxt: "Извлечь чистый текст (.txt)",
        progressExtractingAudio: "Высокоскоростное извлечение аудио {fmt}...",
        progressConvertingVideo: "Транскодирование видео с высокой четкостью...",
        progressConvertingPdfTo: "Конвертация PDF в {fmt}...",
        successAudioTitle: "Аудио {fmt} успешно извлечено!",
        successVideoTitle: "Видео MP4 успешно создано!",
        successDocTitle: "Файл {fmt} успешно создан!",
        openAudioBtn: "Прослушать аудио",
        openVideoBtn: "Открыть видео",
        openFileBtn: "Открыть файл",

        title: 'UniConversor',
        subtitle: 'Конвертируйте Word, Заметки, Markdown, Таблицы, Слайды, HTML и Изображения в PDF с сохранением форматирования',
        uploadText: 'Перетащите один или несколько файлов сюда',
        uploadSubtext: 'Сохраняет шрифты, таблицы, отступы, переносы строк, цвета и исходные изображения',
        selectFileBtn: 'Выбрать файлы',
        addMoreFilesBtn: 'Добавить еще',
        clearAllFilesBtn: 'Очистить все',
        outputModeTitle: 'Режим экспорта для нескольких файлов:',
        modeMergeTitle: 'Объединить в один общий PDF',
        modeMergeSub: '(Порядок страниц как в списке ниже)',
        modeSeparateTitle: 'Сохранить файлы раздельно',
        modeSeparateSub: '(1 PDF для каждого файла)',
        reorderHintText: 'Перетаскивайте карточки для изменения порядка страниц или используйте стрелки.',
        labelPageSize: 'Размер страницы',
        optPageOriginal: 'Исходный размер (По умолчанию)',
        optPageA4: 'A4 (210 × 297 мм)',
        optPageLetter: 'Letter (216 × 279 мм)',
        labelOrientation: 'Ориентация',
        optOrientAuto: 'Исходная / Авто',
        optOrientPortrait: 'Книжная (Вертикальная)',
        optOrientLandscape: 'Альбомная (Горизонтальная)',
        labelMargin: 'Поля',
        optMarginDefault: 'Исходные / По умолчанию',
        optMarginCompact: 'Компактные (10 мм)',
        optMarginNone: 'Без полей (0 мм)',
        convertSingleBtn: 'Конвертировать в точный PDF',
        convertMergeBtn: 'Объединить {count} файлов в 1 PDF',
        convertSeparateBtn: 'Конвертировать {count} файлов раздельно',
        optimizeBtn: 'Оптимизировать и сжать PDF',
        progressConverting: 'Обработка файлов с сохранением макета...',
        progressMerging: 'Объединение документов в выбранном порядке...',
        progressOptimizing: 'Оптимизация структуры PDF без потери качества...',
        successTitle: 'PDF успешно сформирован!',
        successBatchTitle: '{count} файлов PDF успешно сформированы!',
        successMeta: 'Исходное форматирование полностью сохранено',
        openPdfBtn: 'Открыть PDF',
        openFolderBtn: 'Открыть папку назначения',
        showInFolderBtn: 'Показать в папке',
        newConversionBtn: 'Новая конвертация',
        pixBadge: 'Поддержка проекта',
        pixBadgeSub: 'Свободный и независимый проект',
        pixCardTitle: 'Понравилась программа? Угостите нас кока-колой 🥺',
        pixCardDesc: 'Сделайте донат по PIX через QR-код или поддержите через международные кошельки ниже.',
        pixMethodTag: 'Ключ PIX (Бразилия)',
        intlSupportTag: 'Международная поддержка (Все страны)',
        pixQrHint: 'Наведите камеру смартфона',
        intlDesc: 'Поддержите проект картой, Apple Pay, Google Pay, Alipay или WeChat Pay:',
        contactPartnershipText: 'Связь и сотрудничество',
        contactCopied: 'Email скопирован! ✓',
        errorTitle: 'Не удалось выполнить конвертацию',
        retryBtn: 'Вернуться и попробовать снова',
        footerTitle: 'Поддерживаемые форматы с сохранением макета:',
        badgeWord: 'Word (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'Заметки и Текст (TXT, MD, NOTE)',
        badgeSheets: 'Таблицы (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'Презентации (PPTX, PPT, ODP)',
        badgeCode: 'Веб и Код (HTML, JSON, XML, SQL)',
        badgeImages: 'Фото и Изображения (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'PDF-документы (Объединение, Сортировка и Оптимизация)',
        pdfHintTitle: 'Совет по PDF:',
        pdfHintText: 'При добавлении файлов PDF вы можете объединять их с другими документами или соединять несколько PDF в один в желаемом порядке. Также можно изменить формат страницы (A4, Letter) или оптимизировать размер как в едином общем PDF, так и в отдельных файлах.',
        fileSingular: '1 файл',
        filesPlural: '{count} файлов'
    },
    'zh-CN': {
        pageTitle: "UniConversor — 高保真通用格式转换器",
        ariaTopNav: "全局偏好设置与支持",
        ariaGitStarBtn: "在 GitHub 上点星支持本项目",
        ariaThemeToggle: "切换颜色主题",
        titleThemeToggle: "主题：自动 / 深色 / 浅色",
        ariaLanguageSelect: "选择应用语言",
        ariaCategoryTabs: "操作模式",
        ariaUploadArea: "选择或拖放一个或多个文件以转换为 PDF",
        ariaUploadMediaArea: "选择或拖放视频或音频文件进行转换",
        ariaFileList: "已选文件列表",
        ariaConversionOptions: "转换与格式选项",
        ariaImageSubOptions: "图像输出设置",
        altPixQr: "PIX 捐赠二维码",
        ariaOpenBmc: "打开 Buy Me a Coffee",
        ariaOpenKofi: "打开 Ko-fi",
        ariaOpenAfdian: "打开爱发电 (Afdian)",
        ariaContactPartnership: "联系商务合作与其他支持方式",
        ariaFormatBadges: "支持的格式列表",
        ariaPdfHintBox: "PDF 文件提示",
        dragReorderTitle: "按住并拖动以重新排序",
        orderAriaLabel: "第 {index} 项",
        docFallbackLabel: "文档",
        reorderGroupAriaLabel: "调整文件顺序",
        moveUpTitle: "上移",
        moveDownTitle: "下移",
        removeFileTitle: "从列表中移除",
        totalSizeLabel: "总计：{size}",
        errMixedQueue: "无法在同一队列中混用文档/PDF 与音视频文件，请按类别分别转换。",
        errFfmpegMissing: "未在系统中找到媒体转换器 (FFmpeg)。请安装 FFmpeg 后重启应用。",
        mediaFilterVideo: "视频",
        mediaFilterAudio: "音频",
        progressBatchMedia: "正在批量处理 {count} 个媒体文件...",
        successBatchMediaTitle: "已成功转换 {count} 个媒体文件！",
        successBatchMediaMeta: "已将 {count} 个文件转换为 {fmt} 并保存至目标文件夹",
        filterImageFile: "{ext} 图像 (*.{ext})",
        filterZipPages: "包含页面的 ZIP 压缩包 (*.zip)",
        pageCountMeta: "{count} 页 • {size}",
        successSinglePageImage: "{ext} 图像生成成功！",
        successPagesZip: "高清页面已保存至 ZIP 压缩包！",
        progressBatchPageImages: "正在将 {count} 个 PDF 转换为图像...",
        successBatchPageImagesTitle: "已将 {count} 个 PDF 转换为图像！",
        successBatchPageImagesMeta: "已将 {count} 个 PDF 转换为图像并保存至目标文件夹",
        errNoEmbeddedImages: "在此 PDF 中未找到内嵌的照片或图像。",
        filterZipAllImages: "包含所有图像的 ZIP 压缩包 (*.zip)",
        extractedImagesMeta: "已提取 {count} 张图像 • {size}",
        successSingleExtractedImage: "内嵌照片提取成功！",
        successExtractedImagesZip: "所有图像已提取至 ZIP 压缩包！",
        progressBatchExtractImages: "正在从 {count} 个 PDF 提取图像...",
        successBatchExtractImagesTitle: "已从 {count} 个 PDF 提取图像！",
        successBatchExtractImagesMeta: "图像已提取至目标文件夹",
        filterDocx: "Word 文档 (.docx)",
        filterXlsx: "Excel 电子表格 (.xlsx)",
        filterPptx: "PowerPoint 演示文稿 (.pptx)",
        filterTxt: "纯文本 (.txt)",
        progressBatchPdfTo: "正在将 {count} 个 PDF 文件转换为 {fmt}...",
        successBatchPdfToTitle: "已将 {count} 个 PDF 转换为 {fmt}！",
        successBatchPdfToMeta: "已将 {count} 个 PDF 转换为 {fmt} 并保存至目标文件夹",
        mergedMetaSummary: "已合并 {count} 个文件",
        savedInDestFolder: "已保存至目标文件夹",

        starChipText: "在 GitHub 上点星",
        themeLabelAuto: "自动",
        themeLabelDark: "深色",
        themeLabelLight: "浅色",
        tabDocsTitle: "文档与 PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "音频与视频",
        tabMediaBadge: "视频 ➔ MP3 / MP4",
        targetFormatTitle: "您希望如何处理这些 PDF 文件？",
        targetTitleMerge: "整理并优化 PDF",
        targetDescMerge: "合并多个 PDF、调整页面顺序或压缩体积",
        targetTitleWord: "转换为 Word 文档 (.docx)",
        targetDescWord: "提取可编辑文本并保留段落与表格结构",
        targetTitleExcel: "提取为 Excel 表格 (.xlsx)",
        targetDescExcel: "自动识别行列生成单元格电子表格",
        targetTitlePptx: "PowerPoint 演示文稿 (.pptx)",
        targetDescPptx: "生成高清晰度宽屏幻灯片，随时编辑",
        targetTitlePageImages: "PDF 页面转图片 (JPG / PNG)",
        targetDescPageImages: "将 PDF 的每一完整页面转换为清晰的高分辨率图像",
        badgePageImages: "完整页面 • 300 DPI",
        targetTitleExtractImages: "提取内嵌图像与照片",
        targetDescExtractImages: "提取 PDF 内部嵌入的所有照片、图表和徽标",
        badgeExtractImages: "照片与徽标 • 无损原画",
        btnPageToImages: "将页面转换为高画质图片",
        btnExtractImages: "提取 PDF 内嵌照片与图片",
        progressPageToImages: "正在将 PDF 页面渲染为高分辨率图像...",
        progressExtractImages: "正在提取 PDF 中内嵌的照片、徽标与图形...",
        labelImageFormat: "输出格式",
        labelImageDpi: "页面分辨率",
        optImgPng: "PNG (无损清晰)",
        optImgJpg: "JPG (紧凑照片)",
        optDpi300: "300 DPI (超清印刷)",
        optDpi150: "150 DPI (推荐均衡)",
        optDpi72: "72 DPI (经济省容)",
        targetTitleText: "纯文本文件 (.txt)",
        targetDescText: "提取纯文本内容，方便记事本或 Notion 使用",
        mediaPresetTitle: "选择媒体处理方式：",
        presetAudioTitle: "提取音频 (MP3 / WAV / AAC)",
        presetAudioDesc: "适用于提取视频背景音、讲座和微信/WhatsApp语音",
        presetVideoTitle: "通用 MP4 视频",
        presetVideoDesc: "将 MKV、MOV 或 AVI 转换为电视和手机兼容的轻量 MP4",
        labelMediaFormat: "输出格式",
        labelMediaQuality: "音频质量 / 码率",
        optBitrate192: "192 kbps (推荐 — 高品质)",
        optBitrate320: "320 kbps (最高保真度)",
        optBitrate128: "128 kbps (省空间 — 较小体积)",
        labelNormalizeAudio: "音量均衡 (修复人声过小)",
        badgeMedia: "视频与音频 (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "将视频或音频文件拖放到此处",
        uploadMediaSubtext: "支持 MP3 音频提取与 MP4 视频高速硬件加速转换",
        optFormatMp3: "通用 MP3 (全平台兼容)",
        optFormatWav: "无损 WAV (录音室原声品质)",
        optFormatM4a: "M4A / AAC (Apple、iPhone 与网页)",
        optFormatMp4: "MP4 H.264 (通用高清视频)",
        btnExtractAudio: "提取 {fmt} 音频",
        btnConvertVideo: "转换为 MP4 视频",
        btnPdfToDocx: "将 PDF 转换为 Word (.docx)",
        btnPdfToXlsx: "将 PDF 提取为 Excel (.xlsx)",
        btnPdfToPptx: "将 PDF 转换为 PowerPoint (.pptx)",
        btnPdfToImages: "提取页面为高清图片",
        btnPdfToTxt: "提取纯文本 (.txt)",
        progressExtractingAudio: "正在高速提取 {fmt} 音频...",
        progressConvertingVideo: "正在高保真转换视频...",
        progressConvertingPdfTo: "正在将 PDF 转换为 {fmt}...",
        successAudioTitle: "{fmt} 音频提取成功！",
        successVideoTitle: "MP4 视频生成成功！",
        successDocTitle: "{fmt} 文件生成成功！",
        openAudioBtn: "播放音频",
        openVideoBtn: "打开视频",
        openFileBtn: "打开文件",

        title: 'UniConversor',
        subtitle: '将 Word、备忘录、Markdown、表格、幻灯片、HTML 和图片转换为 PDF，完整保留原始格式',
        uploadText: '将一个或多个文件拖放到此处',
        uploadSubtext: '保留字体、表格、缩进、换行、颜色以及原始图片',
        selectFileBtn: '选择文件',
        addMoreFilesBtn: '添加更多文件',
        clearAllFilesBtn: '清空列表',
        outputModeTitle: '多文件导出模式：',
        modeMergeTitle: '合并为一个 PDF 文件',
        modeMergeSub: '(按下方卡片顺序合并)',
        modeSeparateTitle: '保持各文件独立',
        modeSeparateSub: '(每个文件单独生成 1 个 PDF)',
        reorderHintText: '拖动卡片可调整 PDF 页面先后顺序，或点击箭头移动。',
        labelPageSize: '页面尺寸',
        optPageOriginal: '原始文件大小 (默认)',
        optPageA4: 'A4 (210 × 297 毫米)',
        optPageLetter: '信纸 / Letter (216 × 279 毫米)',
        labelOrientation: '页面方向',
        optOrientAuto: '原始 / 自动',
        optOrientPortrait: '纵向 (垂直)',
        optOrientLandscape: '横向 (水平)',
        labelMargin: '边距',
        optMarginDefault: '原始 / 默认',
        optMarginCompact: '紧凑 (10 毫米)',
        optMarginNone: '无边距 (0 毫米)',
        convertSingleBtn: '精准转换为 PDF',
        convertMergeBtn: '合并并转换 {count} 个文件为 1 个 PDF',
        convertSeparateBtn: '分别转换 {count} 个文件',
        optimizeBtn: '优化并减小 PDF 体积',
        progressConverting: '正在以原始保真度处理文件...',
        progressMerging: '正在按指定顺序合并文件...',
        progressOptimizing: '正在无损优化 PDF 结构...',
        successTitle: 'PDF 生成成功！',
        successBatchTitle: '{count} 个 PDF 生成成功！',
        successMeta: '已完整保留原始排版与格式',
        openPdfBtn: '打开 PDF',
        openFolderBtn: '打开输出目录',
        showInFolderBtn: '在文件夹中显示',
        newConversionBtn: '转换新文件',
        pixBadge: '支持开发者',
        pixBadgeSub: '自由与独立开发项目',
        pixCardTitle: '如果喜欢这个系统，请我们喝瓶可乐吧 🥺',
        pixCardDesc: '通过二维码进行 PIX 赞助，或通过下方的国际赞助平台支持我们。',
        pixMethodTag: 'PIX支付（巴西）',
        intlSupportTag: '国际赞助（海外支持）',
        pixQrHint: '使用手机扫一扫',
        intlDesc: '支持爱发电 (支付宝 / 微信支付)、国际信用卡、Apple Pay 或 Google Pay 赞助：',
        contactPartnershipText: '商务合作与联系',
        contactCopied: '邮箱已复制！✓',
        errorTitle: '无法完成转换',
        retryBtn: '返回并重试',
        footerTitle: '支持保留原貌的格式列表：',
        badgeWord: 'Word 文档 (DOCX, DOC, RTF, ODT)',
        badgeNotes: '备忘录与文本 (TXT, MD, NOTE)',
        badgeSheets: '电子表格 (XLSX, XLS, CSV, ODS)',
        badgeSlides: '幻灯片演示 (PPTX, PPT, ODP)',
        badgeCode: '网页与代码 (HTML, JSON, XML, SQL)',
        badgeImages: '照片与图像 (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'PDF 文档 (合并、重排与压缩优化)',
        pdfHintTitle: 'PDF 技巧：',
        pdfHintText: '若添加 PDF 文件，您可以将其与其他格式文档合并，或将多个 PDF 按任意顺序拼合成一份。您还可以调整页面规格（A4、Letter信纸）或压缩优化文件体积，既支持单份合并导出，也支持分别独立导出。',
        fileSingular: '1 个文件',
        filesPlural: '{count} 个文件'
    },
    'ja': {
        pageTitle: "UniConversor — 高精度ユニバーサルコンバーター",
        ariaTopNav: "グローバル設定とサポート",
        ariaGitStarBtn: "GitHub でスターを付けて応援する",
        ariaThemeToggle: "カラーテーマを切り替え",
        titleThemeToggle: "テーマ：自動 / ダーク / ライト",
        ariaLanguageSelect: "アプリの言語を選択",
        ariaCategoryTabs: "操作モード",
        ariaUploadArea: "PDF に変換する1つまたは複数のファイルを選択またはドラッグ",
        ariaUploadMediaArea: "変換する動画または音声ファイルを選択またはドラッグ",
        ariaFileList: "選択されたファイル一覧",
        ariaConversionOptions: "変換とフォーマット設定",
        ariaImageSubOptions: "画像出力設定",
        altPixQr: "PIX 寄付用 QR コード",
        ariaOpenBmc: "Buy Me a Coffee を開く",
        ariaOpenKofi: "Ko-fi を開く",
        ariaOpenAfdian: "Afdian を開く",
        ariaContactPartnership: "提携やその他のサポートについて連絡する",
        ariaFormatBadges: "対応フォーマット一覧",
        ariaPdfHintBox: "PDF ファイルのヒント",
        dragReorderTitle: "ドラッグして並べ替え",
        orderAriaLabel: "順序 {index}",
        docFallbackLabel: "ドキュメント",
        reorderGroupAriaLabel: "ファイルを並べ替え",
        moveUpTitle: "上へ移動",
        moveDownTitle: "下へ移動",
        removeFileTitle: "リストから削除",
        totalSizeLabel: "合計: {size}",
        errMixedQueue: "ドキュメント/PDF と音声・動画ファイルを同じキューに混在させることはできません。カテゴリごとに分けて変換してください。",
        errFfmpegMissing: "システムにメディア変換エンジン (FFmpeg) が見つかりませんでした。FFmpeg をインストールしてアプリを再起動してください。",
        mediaFilterVideo: "動画",
        mediaFilterAudio: "音声",
        progressBatchMedia: "{count} 件のメディアファイルを一括処理中...",
        successBatchMediaTitle: "{count} 件のメディアファイルを変換しました！",
        successBatchMediaMeta: "{count} 件のファイルを {fmt} に変換して保存先フォルダへ出力しました",
        filterImageFile: "{ext} 画像 (*.{ext})",
        filterZipPages: "ページ画像入り ZIP (*.zip)",
        pageCountMeta: "{count} ページ • {size}",
        successSinglePageImage: "{ext} 画像を生成しました！",
        successPagesZip: "高解像度ページを ZIP に保存しました！",
        progressBatchPageImages: "{count} 件の PDF を画像に変換中...",
        successBatchPageImagesTitle: "{count} 件の PDF を画像に変換しました！",
        successBatchPageImagesMeta: "{count} 件の PDF を画像として保存先フォルダに出力しました",
        errNoEmbeddedImages: "この PDF 内に埋め込み画像や写真は見つかりませんでした。",
        filterZipAllImages: "全画像入り ZIP (*.zip)",
        extractedImagesMeta: "{count} 枚の画像を抽出 • {size}",
        successSingleExtractedImage: "埋め込み写真を抽出しました！",
        successExtractedImagesZip: "すべての画像を ZIP に抽出しました！",
        progressBatchExtractImages: "{count} 件の PDF から画像を抽出中...",
        successBatchExtractImagesTitle: "{count} 件の PDF から画像を抽出しました！",
        successBatchExtractImagesMeta: "画像を保存先フォルダに抽出しました",
        filterDocx: "Word 文書 (.docx)",
        filterXlsx: "Excel スプレッドシート (.xlsx)",
        filterPptx: "PowerPoint プレゼンテーション (.pptx)",
        filterTxt: "プレーンテキスト (.txt)",
        progressBatchPdfTo: "{count} 件の PDF を {fmt} に変換中...",
        successBatchPdfToTitle: "{count} 件の PDF を {fmt} に変換しました！",
        successBatchPdfToMeta: "{count} 件の PDF を {fmt} に変換して保存先フォルダに出力しました",
        mergedMetaSummary: "{count} 件のファイルを統合",
        savedInDestFolder: "保存先フォルダに出力しました",

        starChipText: "GitHubで応援 ⭐",
        themeLabelAuto: "自動",
        themeLabelDark: "ダーク",
        themeLabelLight: "ライト",
        tabDocsTitle: "ドキュメント＆PDF",
        tabDocsBadge: "PDF ⇄ Office",
        tabMediaTitle: "音声＆動画",
        tabMediaBadge: "動画 ➔ MP3 / MP4",
        targetFormatTitle: "PDFファイルをどのように処理しますか？",
        targetTitleMerge: "PDFの整理と最適化",
        targetDescMerge: "複数のPDFを結合、ページ順序の変更、または容量削減",
        targetTitleWord: "Wordに変換 (.docx)",
        targetDescWord: "段落や表のレイアウトを保ちながら編集可能な文章を抽出",
        targetTitleExcel: "Excelに抽出 (.xlsx)",
        targetDescExcel: "行と列を自動検出してセル単位のスプレッドシートを生成",
        targetTitlePptx: "PowerPointスライド (.pptx)",
        targetDescPptx: "編集可能な高解像度ワイドスライドを生成",
        targetTitlePageImages: "ページ全体を画像に変換 (JPG / PNG)",
        targetDescPageImages: "PDFの各ページ全体を高解像度の鮮明な画像に変換します",
        badgePageImages: "ページ全体 • 300 DPI",
        targetTitleExtractImages: "埋め込み画像を抽出",
        targetDescExtractImages: "PDF内の写真、図表、ロゴなどの埋め込み画像をすべて抽出します",
        badgeExtractImages: "写真・ロゴ • 無劣化抽出",
        btnPageToImages: "ページを画像に変換",
        btnExtractImages: "埋め込み写真・ロゴを抽出",
        progressPageToImages: "PDFページを高解像度画像にレンダリング中...",
        progressExtractImages: "PDFに埋め込まれた写真、ロゴ、グラフィックを抽出中...",
        labelImageFormat: "出力形式",
        labelImageDpi: "ページ解像度",
        optImgPng: "PNG (可逆圧縮 / 高精細)",
        optImgJpg: "JPG (軽量写真)",
        optDpi300: "300 DPI (超高精細 / 印刷向け)",
        optDpi150: "150 DPI (おすすめ / バランス)",
        optDpi72: "72 DPI (軽量 / 画面表示)",
        targetTitleText: "プレーンテキスト (.txt)",
        targetDescText: "メモ帳やNotion用の書式なしテキストを抽出",
        mediaPresetTitle: "メディア処理の選択：",
        presetAudioTitle: "音声を抽出 (MP3 / WAV / AAC)",
        presetAudioDesc: "動画、講義音声、WhatsApp音声メッセージの変換に最適",
        presetVideoTitle: "高互換 MP4 動画",
        presetVideoDesc: "MKV、MOV、AVI をTVやスマホで再生可能な軽量MP4に変換",
        labelMediaFormat: "出力フォーマット",
        labelMediaQuality: "音質 / ビットレート",
        optBitrate192: "192 kbps (推奨 — 高音質)",
        optBitrate320: "320 kbps (最高忠実度)",
        optBitrate128: "128 kbps (軽量 — 最小サイズ)",
        labelNormalizeAudio: "音量イコライズ (小声を聞き取りやすく調整)",
        badgeMedia: "動画＆音声 (MP4, MKV, AVI, MOV, FLV, WMV, M4V, OGG, OPUS, MP3, WAV, AAC, WMA)",
        uploadMediaText: "動画や音声ファイルをここにドラッグ＆ドロップ",
        uploadMediaSubtext: "MP3音声抽出およびMP4動画変換にネイティブ対応",
        optFormatMp3: "高互換 MP3 (すべての機器に対応)",
        optFormatWav: "無劣化 WAV (スタジオ音質)",
        optFormatM4a: "M4A / AAC (Apple・iPhone・Web)",
        optFormatMp4: "MP4 H.264 (高互換ビデオ)",
        btnExtractAudio: "{fmt} 音声を抽出",
        btnConvertVideo: "MP4 動画に変換",
        btnPdfToDocx: "PDFをWordに変換 (.docx)",
        btnPdfToXlsx: "PDFをExcelに抽出 (.xlsx)",
        btnPdfToPptx: "PDFをPowerPointに変換 (.pptx)",
        btnPdfToImages: "ページを高精細画像として抽出",
        btnPdfToTxt: "プレーンテキストを抽出 (.txt)",
        progressExtractingAudio: "{fmt} 音声を高速抽出中...",
        progressConvertingVideo: "高品質で動画を変換中...",
        progressConvertingPdfTo: "PDFを {fmt} に変換中...",
        successAudioTitle: "{fmt} 音声の抽出が完了しました！",
        successVideoTitle: "MP4 動画の作成が完了しました！",
        successDocTitle: "{fmt} ファイルの作成が完了しました！",
        openAudioBtn: "音声を再生",
        openVideoBtn: "動画を開く",
        openFileBtn: "ファイルを開く",

        title: 'UniConversor',
        subtitle: 'Word、メモ、Markdown、スプレッドシート、スライド、HTML、画像を元の書式を損なわずに高品質PDFへ変換',
        uploadText: '1つまたは複数のファイルをドラッグ＆ドロップ',
        uploadSubtext: 'フォント、表、インデント、改行、カラー、元画像を完全に保持します',
        selectFileBtn: 'ファイルを選択',
        addMoreFilesBtn: 'さらにファイルを追加',
        clearAllFilesBtn: 'すべてクリア',
        outputModeTitle: '複数ファイルのエクスポート設定：',
        modeMergeTitle: '1つのPDFに統合する',
        modeMergeSub: '(下記の並び順で結合されます)',
        modeSeparateTitle: '個別のPDFとして保持する',
        modeSeparateSub: '(各ファイルごとに1つのPDFを作成)',
        reorderHintText: 'カードをドラッグしてページ順序を入れ替えるか、矢印ボタンをご利用ください。',
        labelPageSize: '用紙サイズ',
        optPageOriginal: '元のファイルサイズ (標準)',
        optPageA4: 'A4 (210 × 297 mm)',
        optPageLetter: 'レター / Letter (216 × 279 mm)',
        labelOrientation: 'ページの向き',
        optOrientAuto: '元の向き / 自動',
        optOrientPortrait: '縦向き (ポートレート)',
        optOrientLandscape: '横向き (ランドスケープ)',
        labelMargin: '余白設定',
        optMarginDefault: '元の余白 / 標準',
        optMarginCompact: '狭い (10 mm)',
        optMarginNone: '余白なし (0 mm)',
        convertSingleBtn: '高精度でPDFに変換',
        convertMergeBtn: '{count}個のファイルを1つのPDFに統合変換',
        convertSeparateBtn: '{count}個のファイルを個別にPDF変換',
        optimizeBtn: 'PDFを最適化して容量削減',
        progressConverting: '元のレイアウトを忠実に保ったまま処理中...',
        progressMerging: '指定された順序でPDFを結合中...',
        progressOptimizing: '品質を損なうことなくPDF構造を最適化中...',
        successTitle: 'PDFの生成が完了しました！',
        successBatchTitle: '{count}個のPDFが生成されました！',
        successMeta: '元の書式とレイアウトが正確に保持されています',
        openPdfBtn: 'PDFを開く',
        openFolderBtn: '保存先フォルダを開く',
        showInFolderBtn: 'フォルダで表示',
        newConversionBtn: '新しい変換',
        pixBadge: '開発者を応援',
        pixBadgeSub: '自由で独立したオープン開発',
        pixCardTitle: 'このソフトが役に立ちましたら、コーラを一杯ごちそうしてください 🥺',
        pixCardDesc: 'QRコードからPIXで送金するか、以下の国際決済ウォレットからご支援いただけます。',
        pixMethodTag: 'PIX送金（ブラジル）',
        intlSupportTag: '国際支援（海外からの応援）',
        pixQrHint: 'スマートフォンのカメラで読み取り',
        intlDesc: 'クレジットカード、Apple Pay、Google Pay、Alipay、WeChat Pay で支援：',
        contactPartnershipText: '提携・お問い合わせ',
        contactCopied: 'メールアドレスをコピーしました！✓',
        errorTitle: '変換を完了できませんでした',
        retryBtn: '戻ってやり直す',
        footerTitle: '元のレイアウトを保持して変換可能な形式：',
        badgeWord: 'Word文書 (DOCX, DOC, RTF, ODT)',
        badgeNotes: 'メモ＆テキスト (TXT, MD, NOTE)',
        badgeSheets: 'スプレッドシート (XLSX, XLS, CSV, ODS)',
        badgeSlides: 'プレゼンテーション (PPTX, PPT, ODP)',
        badgeCode: 'Web＆コード (HTML, JSON, XML, SQL)',
        badgeImages: '写真＆画像 (PNG, JPG, JFIF, HEIC, WEBP, AVIF, SVG, TIFF, BMP)',
        badgePdf: 'PDF文書 (結合・並び替え・軽量化)',
        pdfHintTitle: 'PDF活用のヒント：',
        pdfHintText: 'PDFファイルを追加した場合、他の形式の文書と結合したり、複数のPDFを自由な順序で1つにまとめることができます。また、ページサイズ（A4、レター）の変更やファイルサイズの最適化も、単一の結合PDFまたは個別ファイルの両方で行えます。',
        fileSingular: '1 ファイル',
        filesPlural: '{count} ファイル'
    }
};

// Elementos do DOM
const topNavBar = document.getElementById('topNavBar');
const categoryTabs = document.getElementById('categoryTabs');
const languageSelect = document.getElementById('languageSelect');
const appTitle = document.getElementById('appTitle');
const appSubtitle = document.getElementById('appSubtitle');

const gitStarBtn = document.getElementById('gitStarBtn');
const starChipText = document.getElementById('starChipText');

// Tema
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

// Segmented Control de Categorias
const tabDocuments = document.getElementById('tabDocuments');
const tabMedia = document.getElementById('tabMedia');
const tabDocsTitle = document.getElementById('tabDocsTitle');
const tabDocsBadge = document.getElementById('tabDocsBadge');
const tabMediaTitle = document.getElementById('tabMediaTitle');
const tabMediaBadge = document.getElementById('tabMediaBadge');

// Opções contextuais
const pdfTargetSelector = document.getElementById('pdfTargetSelector');
const targetFormatTitle = document.getElementById('targetFormatTitle');
const imageSubOptions = document.getElementById('imageSubOptions');
const docPageOptions = document.getElementById('docPageOptions');
const mediaOptionsPanel = document.getElementById('mediaOptionsPanel');
const mediaPresetTitle = document.getElementById('mediaPresetTitle');
const presetAudioCard = document.getElementById('presetAudioCard');
const presetVideoCard = document.getElementById('presetVideoCard');
const presetAudioTitle = document.getElementById('presetAudioTitle');
const presetAudioDesc = document.getElementById('presetAudioDesc');
const presetVideoTitle = document.getElementById('presetVideoTitle');
const presetVideoDesc = document.getElementById('presetVideoDesc');
const labelMediaFormat = document.getElementById('labelMediaFormat');
const mediaFormatSelect = document.getElementById('mediaFormatSelect');
const labelMediaQuality = document.getElementById('labelMediaQuality');
const mediaBitrateSelect = document.getElementById('mediaBitrateSelect');
const labelNormalizeAudio = document.getElementById('labelNormalizeAudio');
const normalizeAudioCheck = document.getElementById('normalizeAudioCheck');
const badgeMedia = document.getElementById('badgeMedia');

const uploadArea = document.getElementById('uploadArea');
const uploadText = document.getElementById('uploadText');
const uploadSubtext = document.getElementById('uploadSubtext');
const selectFileBtn = document.getElementById('selectFileBtn');
const selectFileBtnText = document.getElementById('selectFileBtnText');

const fileManager = document.getElementById('fileManager');
const fileCountBadge = document.getElementById('fileCountBadge');
const fileTotalSize = document.getElementById('fileTotalSize');
const addMoreFilesBtn = document.getElementById('addMoreFilesBtn');
const addMoreFilesBtnText = document.getElementById('addMoreFilesBtnText');
const clearAllFilesBtn = document.getElementById('clearAllFilesBtn');
const clearAllFilesBtnText = document.getElementById('clearAllFilesBtnText');

const outputModeSelector = document.getElementById('outputModeSelector');
const outputModeTitle = document.getElementById('outputModeTitle');
const modeMergeRadio = document.getElementById('modeMergeRadio');
const modeSeparateRadio = document.getElementById('modeSeparateRadio');
const modeMergeTitle = document.getElementById('modeMergeTitle');
const modeMergeSub = document.getElementById('modeMergeSub');
const modeSeparateTitle = document.getElementById('modeSeparateTitle');
const modeSeparateSub = document.getElementById('modeSeparateSub');

const reorderHintBanner = document.getElementById('reorderHintBanner');
const reorderHintText = document.getElementById('reorderHintText');
const fileListScrollable = document.getElementById('fileListScrollable');

const conversionOptions = document.getElementById('conversionOptions');
const labelPageSize = document.getElementById('labelPageSize');
const pageSizeSelect = document.getElementById('pageSizeSelect');
const optPageOriginal = document.getElementById('optPageOriginal');
const optPageA4 = document.getElementById('optPageA4');
const optPageLetter = document.getElementById('optPageLetter');

const labelOrientation = document.getElementById('labelOrientation');
const orientationSelect = document.getElementById('orientationSelect');
const optOrientAuto = document.getElementById('optOrientAuto');
const optOrientPortrait = document.getElementById('optOrientPortrait');
const optOrientLandscape = document.getElementById('optOrientLandscape');

const labelMargin = document.getElementById('labelMargin');
const marginSelect = document.getElementById('marginSelect');
const optMarginDefault = document.getElementById('optMarginDefault');
const optMarginCompact = document.getElementById('optMarginCompact');
const optMarginNone = document.getElementById('optMarginNone');

const actions = document.getElementById('actions');
const convertBtn = document.getElementById('convertBtn');
const convertBtnText = document.getElementById('convertBtnText');
const optimizeBtn = document.getElementById('optimizeBtn');
const optimizeBtnText = document.getElementById('optimizeBtnText');

const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

const successMessage = document.getElementById('successMessage');
const successTitle = document.getElementById('successTitle');
const successMeta = document.getElementById('successMeta');
const successDetails = document.getElementById('successDetails');
const openPdfBtn = document.getElementById('openPdfBtn');
const openPdfBtnText = document.getElementById('openPdfBtnText');
const showInFolderBtn = document.getElementById('showInFolderBtn');
const showInFolderBtnText = document.getElementById('showInFolderBtnText');
const newConversionBtn = document.getElementById('newConversionBtn');
const newConversionBtnText = document.getElementById('newConversionBtnText');

const pixBadge = document.getElementById('pixBadge');
const pixBadgeSub = document.getElementById('pixBadgeSub');
const pixCardTitle = document.getElementById('pixCardTitle');
const pixCardDesc = document.getElementById('pixCardDesc');
const pixMethodTag = document.getElementById('pixMethodTag');
const pixQrImg = document.getElementById('pixQrImg');
const intlSupportTag = document.getElementById('intlSupportTag');
const intlDesc = document.getElementById('intlDesc');
const pixQrHint = document.getElementById('pixQrHint');
const openBmcBtn = document.getElementById('openBmcBtn');
const openKofiBtn = document.getElementById('openKofiBtn');
const openAfdianBtn = document.getElementById('openAfdianBtn');
const contactPartnershipBtn = document.getElementById('contactPartnershipBtn');
const contactPartnershipText = document.getElementById('contactPartnershipText');

const errorMessage = document.getElementById('errorMessage');
const errorTitle = document.getElementById('errorTitle');
const errorDetails = document.getElementById('errorDetails');
const retryBtn = document.getElementById('retryBtn');
const retryBtnText = document.getElementById('retryBtnText');

const footerTitle = document.getElementById('footerTitle');
const formatBadgesList = document.getElementById('formatBadgesList');
const badgeWord = document.getElementById('badgeWord');
const badgeNotes = document.getElementById('badgeNotes');
const badgeSheets = document.getElementById('badgeSheets');
const badgeSlides = document.getElementById('badgeSlides');
const badgeCode = document.getElementById('badgeCode');
const badgeImages = document.getElementById('badgeImages');
const badgePdf = document.getElementById('badgePdf');
const pdfHintBox = document.getElementById('pdfHintBox');
const pdfHintTitle = document.getElementById('pdfHintTitle');
const pdfHintText = document.getElementById('pdfHintText');

// Estado da aplicação
const MEDIA_EXTS = [
    '.mp4', '.mkv', '.avi', '.mov', '.webm', '.flv', '.wmv', '.m4v',
    '.mp3', '.wav', '.m4a', '.aac', '.opus', '.ogg', '.flac', '.wma'
];
function isMediaExt(ext) {
    return MEDIA_EXTS.includes(String(ext || '').toLowerCase());
}

async function safeJoinPath(dir, fileName) {
    if (window.electronAPI && typeof window.electronAPI.joinPath === 'function') {
        return await window.electronAPI.joinPath(dir, fileName);
    }
    const sep = dir.includes('/') && !dir.includes('\\') ? '/' : '\\';
    return `${dir.replace(/[\\/]+$/, '')}${sep}${fileName}`;
}

function formatConversionError(err, t) {
    const raw = (err && err.message ? err.message : String(err || ''))
        .replace(/^Error invoking remote method '[^']+':\s*/i, '')
        .replace(/^Error:\s*/i, '')
        .trim();
    if (/FFMPEG_NOT_FOUND|spawn\s+ffmpeg|ffmpeg.*enoent|conversor de m[íi]dia.*n[ãa]o encontrado/i.test(raw)) {
        return t.errFfmpegMissing || raw;
    }
    if (/NO_EMBEDDED_IMAGES/i.test(raw)) {
        return t.errNoEmbeddedImages || raw;
    }
    return raw;
}

let currentLanguage = 'pt-BR';
let currentTheme = 'auto'; // 'auto' | 'dark' | 'light'
let activeCategory = 'documents'; // 'documents' | 'media'
let selectedPdfAction = 'optimize_merge';
let selectedMediaPreset = 'extract_audio';
let fileList = []; // Array de itens { path, name, size, ext, badge, typeLabel, engineLabel }
let outputMode = 'merge'; // 'merge' | 'separate'
let lastSavedPdfPath = null;
let lastSavedFolderPath = null;
let progressIntervalId = null;
let draggedItemIndex = null;
let preserveQueueOnRetry = false;

// Gerenciamento de idioma e i18n
async function initLanguage() {
    const savedLang = localStorage.getItem('uniconversor_lang') || localStorage.getItem('pdf_converter_lang');
    if (savedLang && TRANSLATIONS[savedLang]) {
        currentLanguage = savedLang;
        if (!localStorage.getItem('uniconversor_lang')) {
            localStorage.setItem('uniconversor_lang', savedLang);
        }
    } else {
        let systemLang = 'pt-BR';
        try {
            if (window.electronAPI && window.electronAPI.getSystemLocale) {
                systemLang = await window.electronAPI.getSystemLocale();
            }
        } catch {
            systemLang = navigator.language || 'en';
        }

        const lower = (systemLang || '').toLowerCase();
        if (lower.startsWith('pt-pt')) {
            currentLanguage = 'pt-PT';
        } else if (lower.startsWith('pt')) {
            currentLanguage = 'pt-BR';
        } else if (lower.startsWith('es')) {
            currentLanguage = 'es';
        } else if (lower.startsWith('fr')) {
            currentLanguage = 'fr';
        } else if (lower.startsWith('de')) {
            currentLanguage = 'de';
        } else if (lower.startsWith('ru')) {
            currentLanguage = 'ru';
        } else if (lower.startsWith('zh')) {
            currentLanguage = 'zh-CN';
        } else if (lower.startsWith('ja')) {
            currentLanguage = 'ja';
        } else {
            currentLanguage = 'en';
        }
    }

    languageSelect.value = currentLanguage;
    applyLanguage(currentLanguage);
}

function applyLanguage(lang) {
    const t = TRANSLATIONS[lang] || TRANSLATIONS['pt-BR'];
    currentLanguage = lang;
    document.documentElement.lang = lang;
    if (t.pageTitle) document.title = t.pageTitle;

    if (topNavBar && t.ariaTopNav) topNavBar.setAttribute('aria-label', t.ariaTopNav);
    if (gitStarBtn && t.ariaGitStarBtn) gitStarBtn.setAttribute('aria-label', t.ariaGitStarBtn);
    if (themeToggleBtn) {
        if (t.ariaThemeToggle) themeToggleBtn.setAttribute('aria-label', t.ariaThemeToggle);
        if (t.titleThemeToggle) themeToggleBtn.setAttribute('title', t.titleThemeToggle);
    }
    if (languageSelect && t.ariaLanguageSelect) languageSelect.setAttribute('aria-label', t.ariaLanguageSelect);
    if (categoryTabs && t.ariaCategoryTabs) categoryTabs.setAttribute('aria-label', t.ariaCategoryTabs);
    if (uploadArea) {
        uploadArea.setAttribute('aria-label', activeCategory === 'media' ? (t.ariaUploadMediaArea || t.ariaUploadArea) : t.ariaUploadArea);
    }
    if (addMoreFilesBtn && t.addMoreFilesBtn) addMoreFilesBtn.setAttribute('aria-label', t.addMoreFilesBtn);
    if (clearAllFilesBtn && t.clearAllFilesBtn) clearAllFilesBtn.setAttribute('aria-label', t.clearAllFilesBtn);
    if (fileListScrollable && t.ariaFileList) fileListScrollable.setAttribute('aria-label', t.ariaFileList);
    if (conversionOptions && t.ariaConversionOptions) conversionOptions.setAttribute('aria-label', t.ariaConversionOptions);
    if (imageSubOptions && t.ariaImageSubOptions) imageSubOptions.setAttribute('aria-label', t.ariaImageSubOptions);
    if (pixQrImg && t.altPixQr) pixQrImg.setAttribute('alt', t.altPixQr);
    if (openBmcBtn && t.ariaOpenBmc) openBmcBtn.setAttribute('aria-label', t.ariaOpenBmc);
    if (openKofiBtn && t.ariaOpenKofi) openKofiBtn.setAttribute('aria-label', t.ariaOpenKofi);
    if (openAfdianBtn && t.ariaOpenAfdian) openAfdianBtn.setAttribute('aria-label', t.ariaOpenAfdian);
    if (contactPartnershipBtn && t.ariaContactPartnership) contactPartnershipBtn.setAttribute('aria-label', t.ariaContactPartnership);
    if (formatBadgesList && t.ariaFormatBadges) formatBadgesList.setAttribute('aria-label', t.ariaFormatBadges);
    if (pdfHintBox && t.ariaPdfHintBox) pdfHintBox.setAttribute('aria-label', t.ariaPdfHintBox);
    if (progressContainer && progressContainer.classList.contains('hidden') && progressText && t.progressConverting) {
        progressText.textContent = t.progressConverting;
    }

    if (appTitle) appTitle.textContent = t.title;
    if (appSubtitle) appSubtitle.textContent = t.subtitle;

    if (activeCategory === 'media') {
        if (uploadText) uploadText.textContent = t.uploadMediaText || t.uploadText;
        if (uploadSubtext) uploadSubtext.textContent = t.uploadMediaSubtext || t.uploadSubtext;
    } else {
        if (uploadText) uploadText.textContent = t.uploadText;
        if (uploadSubtext) uploadSubtext.textContent = t.uploadSubtext;
    }
    selectFileBtnText.textContent = t.selectFileBtn;

    addMoreFilesBtnText.textContent = t.addMoreFilesBtn;
    clearAllFilesBtnText.textContent = t.clearAllFilesBtn;

    outputModeTitle.textContent = t.outputModeTitle;
    modeMergeTitle.textContent = t.modeMergeTitle;
    modeMergeSub.textContent = t.modeMergeSub;
    modeSeparateTitle.textContent = t.modeSeparateTitle;
    modeSeparateSub.textContent = t.modeSeparateSub;

    reorderHintText.textContent = t.reorderHintText;

    labelPageSize.textContent = t.labelPageSize;
    optPageOriginal.textContent = t.optPageOriginal;
    optPageA4.textContent = t.optPageA4;
    optPageLetter.textContent = t.optPageLetter;

    labelOrientation.textContent = t.labelOrientation;
    optOrientAuto.textContent = t.optOrientAuto;
    optOrientPortrait.textContent = t.optOrientPortrait;
    optOrientLandscape.textContent = t.optOrientLandscape;

    labelMargin.textContent = t.labelMargin;
    optMarginDefault.textContent = t.optMarginDefault;
    optMarginCompact.textContent = t.optMarginCompact;
    optMarginNone.textContent = t.optMarginNone;

    optimizeBtnText.textContent = t.optimizeBtn;

    pixBadge.textContent = t.pixBadge;
    pixBadgeSub.textContent = t.pixBadgeSub;
    pixCardTitle.textContent = t.pixCardTitle;
    pixCardDesc.textContent = t.pixCardDesc;
    pixMethodTag.textContent = t.pixMethodTag;
    if (intlSupportTag) intlSupportTag.textContent = t.intlSupportTag;
    if (intlDesc) intlDesc.textContent = t.intlDesc;
    pixQrHint.textContent = t.pixQrHint;
    if (contactPartnershipText && (!contactPartnershipBtn || !contactPartnershipBtn.classList.contains('copied'))) {
        contactPartnershipText.textContent = t.contactPartnershipText;
    }

    newConversionBtnText.textContent = t.newConversionBtn;
    errorTitle.textContent = t.errorTitle;
    retryBtnText.textContent = t.retryBtn;

    footerTitle.textContent = t.footerTitle;
    badgeWord.textContent = t.badgeWord;
    badgeNotes.textContent = t.badgeNotes;
    badgeSheets.textContent = t.badgeSheets;
    badgeSlides.textContent = t.badgeSlides;
    badgeCode.textContent = t.badgeCode;
    badgeImages.textContent = t.badgeImages;
    if (badgePdf) badgePdf.textContent = t.badgePdf;
    if (pdfHintTitle) pdfHintTitle.textContent = t.pdfHintTitle;
    if (pdfHintText) pdfHintText.textContent = t.pdfHintText;

    if (starChipText) starChipText.textContent = t.starChipText;
    if (tabDocsTitle) tabDocsTitle.textContent = t.tabDocsTitle;
    if (tabDocsBadge) tabDocsBadge.textContent = t.tabDocsBadge;
    if (tabMediaTitle) tabMediaTitle.textContent = t.tabMediaTitle;
    if (tabMediaBadge) tabMediaBadge.textContent = t.tabMediaBadge;

    if (targetFormatTitle) targetFormatTitle.textContent = t.targetFormatTitle;
    const setElemText = (id, txt) => { const el = document.getElementById(id); if (el && txt) el.textContent = txt; };
    setElemText('targetTitleMerge', t.targetTitleMerge);
    setElemText('targetDescMerge', t.targetDescMerge);
    setElemText('targetTitleWord', t.targetTitleWord);
    setElemText('targetDescWord', t.targetDescWord);
    setElemText('targetTitleExcel', t.targetTitleExcel);
    setElemText('targetDescExcel', t.targetDescExcel);
    setElemText('targetTitlePptx', t.targetTitlePptx);
    setElemText('targetDescPptx', t.targetDescPptx);
    setElemText('badgePageImages', t.badgePageImages);
    setElemText('targetTitlePageImages', t.targetTitlePageImages);
    setElemText('targetDescPageImages', t.targetDescPageImages);
    setElemText('badgeExtractImages', t.badgeExtractImages);
    setElemText('targetTitleExtractImages', t.targetTitleExtractImages);
    setElemText('targetDescExtractImages', t.targetDescExtractImages);
    setElemText('labelImageFormat', t.labelImageFormat);
    setElemText('labelImageDpi', t.labelImageDpi);
    setElemText('optImgPng', t.optImgPng);
    setElemText('optImgJpg', t.optImgJpg);
    setElemText('optDpi300', t.optDpi300);
    setElemText('optDpi150', t.optDpi150);
    setElemText('optDpi72', t.optDpi72);
    setElemText('targetTitleText', t.targetTitleText);
    setElemText('targetDescText', t.targetDescText);

    if (mediaPresetTitle) mediaPresetTitle.textContent = t.mediaPresetTitle;
    if (presetAudioTitle) presetAudioTitle.textContent = t.presetAudioTitle;
    if (presetAudioDesc) presetAudioDesc.textContent = t.presetAudioDesc || '';
    if (presetVideoTitle) presetVideoTitle.textContent = t.presetVideoTitle;
    if (presetVideoDesc) presetVideoDesc.textContent = t.presetVideoDesc || '';
    if (labelMediaFormat) labelMediaFormat.textContent = t.labelMediaFormat;
    setElemText('optFormatMp3', t.optFormatMp3);
    setElemText('optFormatWav', t.optFormatWav);
    setElemText('optFormatM4a', t.optFormatM4a);
    setElemText('optFormatMp4', t.optFormatMp4);
    if (labelMediaQuality) labelMediaQuality.textContent = t.labelMediaQuality;
    setElemText('optBitrate192', t.optBitrate192);
    setElemText('optBitrate320', t.optBitrate320);
    setElemText('optBitrate128', t.optBitrate128);
    if (labelNormalizeAudio) labelNormalizeAudio.textContent = t.labelNormalizeAudio;
    if (badgeMedia) badgeMedia.textContent = t.badgeMedia;

    applyThemeClasses(currentTheme);

    if (fileList.length > 0) {
        renderFileList();
    } else {
        updateConvertButtonText();
        updateFileCountAndSize();
    }
}

languageSelect.addEventListener('change', (e) => {
    const selected = e.target.value;
    localStorage.setItem('uniconversor_lang', selected);
    applyLanguage(selected);
});

// Gerenciador de temas (Auto / Escuro / Claro)
function initTheme() {
    const legacyTheme = localStorage.getItem('pdf_converter_theme');
    const saved = localStorage.getItem('uniconversor_theme') || legacyTheme || 'auto';
    if (!localStorage.getItem('uniconversor_theme') && legacyTheme) {
        localStorage.setItem('uniconversor_theme', saved);
    }
    setTheme(saved, false);

    const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
    mediaDark.addEventListener('change', () => {
        if (currentTheme === 'auto') {
            applyThemeClasses('auto');
        }
    });

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const next = currentTheme === 'auto' ? 'dark' : (currentTheme === 'dark' ? 'light' : 'auto');
            setTheme(next, true);
        });
    }
}

function setTheme(theme, save = true) {
    currentTheme = theme;
    if (save) {
        localStorage.setItem('uniconversor_theme', theme);
    }
    applyThemeClasses(theme);
}

function applyThemeClasses(theme) {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    if (theme === 'auto') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        if (themeIcon) themeIcon.textContent = '🌓';
        if (themeLabel) themeLabel.textContent = t.themeLabelAuto || 'Auto';
    } else if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeIcon) themeIcon.textContent = '🌙';
        if (themeLabel) themeLabel.textContent = t.themeLabelDark || 'Escuro';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeIcon) themeIcon.textContent = '☀️';
        if (themeLabel) themeLabel.textContent = t.themeLabelLight || 'Claro';
    }
}

// Segmented Control: categorias (Documentos & PDF / Áudio & Vídeo)
function setCategory(cat) {
    activeCategory = cat;
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    if (cat === 'media') {
        if (tabMedia) { tabMedia.classList.add('active'); tabMedia.setAttribute('aria-selected', 'true'); }
        if (tabDocuments) { tabDocuments.classList.remove('active'); tabDocuments.setAttribute('aria-selected', 'false'); }
        if (docPageOptions) docPageOptions.classList.add('hidden');
        if (pdfTargetSelector) pdfTargetSelector.classList.add('hidden');
        if (mediaOptionsPanel) mediaOptionsPanel.classList.remove('hidden');
        if (uploadText) uploadText.textContent = t.uploadMediaText;
        if (uploadSubtext) uploadSubtext.textContent = t.uploadMediaSubtext;
        if (uploadArea && t.ariaUploadMediaArea) uploadArea.setAttribute('aria-label', t.ariaUploadMediaArea);
    } else {
        if (tabDocuments) { tabDocuments.classList.add('active'); tabDocuments.setAttribute('aria-selected', 'true'); }
        if (tabMedia) { tabMedia.classList.remove('active'); tabMedia.setAttribute('aria-selected', 'false'); }
        if (mediaOptionsPanel) mediaOptionsPanel.classList.add('hidden');
        if (uploadText) uploadText.textContent = t.uploadText;
        if (uploadSubtext) uploadSubtext.textContent = t.uploadSubtext;
        if (uploadArea && t.ariaUploadArea) uploadArea.setAttribute('aria-label', t.ariaUploadArea);
        updateContextualPanels();
    }
    updateConvertButtonText();
}

function updateContextualPanels() {
    const imgSub = document.getElementById('imageSubOptions');
    const dpiGroup = document.getElementById('imageDpiGroup');

    if (activeCategory === 'media') {
        if (mediaOptionsPanel) mediaOptionsPanel.classList.remove('hidden');
        if (docPageOptions) docPageOptions.classList.add('hidden');
        if (pdfTargetSelector) pdfTargetSelector.classList.add('hidden');
        if (imgSub) imgSub.classList.add('hidden');
        return;
    }

    const hasPdf = fileList.some(f => f.ext === '.pdf');
    if (hasPdf) {
        if (pdfTargetSelector) pdfTargetSelector.classList.remove('hidden');
        if (selectedPdfAction === 'optimize_merge') {
            if (docPageOptions) docPageOptions.classList.remove('hidden');
        } else {
            if (docPageOptions) docPageOptions.classList.add('hidden');
        }

        if (selectedPdfAction === 'to_page_images') {
            if (imgSub) imgSub.classList.remove('hidden');
            if (dpiGroup) dpiGroup.classList.remove('hidden');
        } else if (selectedPdfAction === 'to_extracted_images') {
            if (imgSub) imgSub.classList.remove('hidden');
            if (dpiGroup) dpiGroup.classList.add('hidden');
        } else {
            if (imgSub) imgSub.classList.add('hidden');
        }
    } else {
        if (pdfTargetSelector) pdfTargetSelector.classList.add('hidden');
        if (docPageOptions) docPageOptions.classList.remove('hidden');
        if (imgSub) imgSub.classList.add('hidden');
    }
}

if (tabDocuments) {
    tabDocuments.addEventListener('click', () => setCategory('documents'));
}

if (tabMedia) {
    tabMedia.addEventListener('click', () => setCategory('media'));
}

// Configura ouvintes dos cards de ação para PDF (clique e teclado)
function selectTargetCard(card) {
    if (!card) return;
    document.querySelectorAll('#pdfTargetSelector .target-card').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
    });
    card.classList.add('active');
    card.setAttribute('aria-checked', 'true');
    const radio = card.querySelector('input[type="radio"]');
    if (radio) {
        radio.checked = true;
        selectedPdfAction = radio.value;
    }
    updateContextualPanels();
    updateConvertButtonText();
}

const pdfTargetCards = Array.from(document.querySelectorAll('#pdfTargetSelector .target-card'));
pdfTargetCards.forEach((card, cardIdx) => {
    card.addEventListener('click', () => selectTargetCard(card));
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            selectTargetCard(card);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextCard = pdfTargetCards[(cardIdx + 1) % pdfTargetCards.length];
            nextCard.focus();
            selectTargetCard(nextCard);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevCard = pdfTargetCards[(cardIdx - 1 + pdfTargetCards.length) % pdfTargetCards.length];
            prevCard.focus();
            selectTargetCard(prevCard);
        }
    });
});

// Configura ouvintes dos presets de mídia
if (presetAudioCard) {
    presetAudioCard.addEventListener('click', () => {
        presetAudioCard.classList.add('active');
        if (presetVideoCard) presetVideoCard.classList.remove('active');
        selectedMediaPreset = 'extract_audio';
        if (mediaFormatSelect) mediaFormatSelect.value = 'mp3';
        updateConvertButtonText();
    });
}

if (presetVideoCard) {
    presetVideoCard.addEventListener('click', () => {
        presetVideoCard.classList.add('active');
        if (presetAudioCard) presetAudioCard.classList.remove('active');
        selectedMediaPreset = 'convert_video';
        if (mediaFormatSelect) mediaFormatSelect.value = 'mp4';
        updateConvertButtonText();
    });
}

if (mediaFormatSelect) {
    mediaFormatSelect.addEventListener('change', () => {
        updateConvertButtonText();
    });
}

// Gerenciador de arquivos e reordenação
const pendingFilePaths = new Set();

function createSvgIcon(viewBox, elements, attrs = {}) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('aria-hidden', 'true');
    for (const [k, v] of Object.entries(attrs)) {
        svg.setAttribute(k, String(v));
    }
    for (const elSpec of elements) {
        const node = document.createElementNS(svgNS, elSpec.tag);
        for (const [k, v] of Object.entries(elSpec.attrs || {})) {
            node.setAttribute(k, String(v));
        }
        svg.appendChild(node);
    }
    return svg;
}

async function addFilesToList(paths) {
    if (!paths || paths.length === 0) return;

    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    let mixedRejected = false;
    const seenInBatch = new Set();

    for (const rawPath of paths) {
        if (!rawPath || typeof rawPath !== 'string') continue;
        const filePath = rawPath.trim();
        if (!filePath) continue;
        const normKey = filePath.toLowerCase();

        if (seenInBatch.has(normKey) || pendingFilePaths.has(normKey)) continue;
        const exists = fileList.some(item => item.path.toLowerCase() === normKey);
        if (exists) continue;

        seenInBatch.add(normKey);
        pendingFilePaths.add(normKey);

        try {
            const info = await window.electronAPI.getFileInfo(filePath);
            if (fileList.some(item => item.path.toLowerCase() === normKey)) {
                continue;
            }
            const isMedia = isMediaExt(info.ext);
            const queueHasMedia = fileList.some(f => isMediaExt(f.ext));
            const queueHasDocs = fileList.some(f => !isMediaExt(f.ext));

            if ((isMedia && queueHasDocs) || (!isMedia && queueHasMedia)) {
                mixedRejected = true;
                continue;
            }

            if (isMedia && activeCategory !== 'media') {
                setCategory('media');
            } else if (!isMedia && activeCategory === 'media' && fileList.length === 0) {
                setCategory('documents');
            }

            fileList.push({
                path: filePath,
                name: info.name,
                size: info.size,
                ext: info.ext,
                badge: info.badge,
                typeLabel: info.typeLabel,
                engineLabel: info.engineLabel
            });
        } catch (err) {
            console.warn('Erro ao obter informações do arquivo:', filePath, err.message);
        } finally {
            pendingFilePaths.delete(normKey);
        }
    }

    if (fileList.length > 0) {
        uploadArea.classList.add('hidden');
        fileManager.classList.remove('hidden');
        actions.classList.remove('hidden');
        conversionOptions.classList.remove('hidden');
        updateContextualPanels();
        renderFileList();
    }

    if (mixedRejected) {
        showError(t.errMixedQueue, { keepQueue: fileList.length > 0 });
    }
}

function renderFileList() {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    fileListScrollable.replaceChildren();

    fileList.forEach((file, index) => {
        const card = document.createElement('div');
        card.className = 'file-card-item';
        card.setAttribute('draggable', outputMode === 'merge' ? 'true' : 'false');
        card.setAttribute('data-index', String(index));
        card.setAttribute('role', 'listitem');

        const isFirst = index === 0;
        const isLast = index === fileList.length - 1;
        const sizeFormatted = formatFileSize(file.size);

        const dragHandle = document.createElement('div');
        dragHandle.className = 'drag-handle';
        dragHandle.setAttribute('title', t.dragReorderTitle);
        dragHandle.setAttribute('aria-grabbed', 'false');
        dragHandle.appendChild(createSvgIcon('0 0 24 24', [
            { tag: 'circle', attrs: { cx: 9, cy: 6, r: 1.8 } },
            { tag: 'circle', attrs: { cx: 15, cy: 6, r: 1.8 } },
            { tag: 'circle', attrs: { cx: 9, cy: 12, r: 1.8 } },
            { tag: 'circle', attrs: { cx: 15, cy: 12, r: 1.8 } },
            { tag: 'circle', attrs: { cx: 9, cy: 18, r: 1.8 } },
            { tag: 'circle', attrs: { cx: 15, cy: 18, r: 1.8 } }
        ], { width: 18, height: 18, fill: 'currentColor' }));

        const orderBadge = document.createElement('span');
        orderBadge.className = 'badge-order';
        orderBadge.setAttribute('aria-label', t.orderAriaLabel.replace('{index}', String(index + 1)));
        orderBadge.textContent = `#${index + 1}`;

        const formatBadge = document.createElement('span');
        formatBadge.className = 'badge badge-format';
        formatBadge.textContent = file.badge || 'DOC';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'file-item-info';

        const nameP = document.createElement('p');
        nameP.className = 'file-item-name';
        nameP.setAttribute('title', file.name || '');
        nameP.textContent = file.name || '';

        const sizeSpan = document.createElement('span');
        sizeSpan.className = 'file-item-size';
        sizeSpan.textContent = `${sizeFormatted} • ${file.typeLabel || t.docFallbackLabel}`;

        infoDiv.append(nameP, sizeSpan);

        const reorderGroup = document.createElement('div');
        reorderGroup.className = 'reorder-actions';
        reorderGroup.setAttribute('role', 'group');
        reorderGroup.setAttribute('aria-label', t.reorderGroupAriaLabel);

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'btn-micro-icon btn-move-up';
        upBtn.setAttribute('data-action', 'up');
        upBtn.setAttribute('data-index', String(index));
        upBtn.setAttribute('title', t.moveUpTitle);
        upBtn.setAttribute('aria-label', t.moveUpTitle);
        upBtn.disabled = isFirst;
        upBtn.appendChild(createSvgIcon('0 0 24 24', [
            { tag: 'polyline', attrs: { points: '18 15 12 9 6 15' } }
        ], { width: 14, height: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5 }));

        const downBtn = document.createElement('button');
        downBtn.type = 'button';
        downBtn.className = 'btn-micro-icon btn-move-down';
        downBtn.setAttribute('data-action', 'down');
        downBtn.setAttribute('data-index', String(index));
        downBtn.setAttribute('title', t.moveDownTitle);
        downBtn.setAttribute('aria-label', t.moveDownTitle);
        downBtn.disabled = isLast;
        downBtn.appendChild(createSvgIcon('0 0 24 24', [
            { tag: 'polyline', attrs: { points: '6 9 12 15 18 9' } }
        ], { width: 14, height: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5 }));

        reorderGroup.append(upBtn, downBtn);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn-micro-remove';
        removeBtn.setAttribute('data-action', 'remove');
        removeBtn.setAttribute('data-index', String(index));
        removeBtn.setAttribute('title', t.removeFileTitle);
        removeBtn.setAttribute('aria-label', t.removeFileTitle);
        removeBtn.appendChild(createSvgIcon('0 0 24 24', [
            { tag: 'line', attrs: { x1: 18, y1: 6, x2: 6, y2: 18 } },
            { tag: 'line', attrs: { x1: 6, y1: 6, x2: 18, y2: 18 } }
        ], { width: 16, height: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }));

        card.append(dragHandle, orderBadge, formatBadge, infoDiv, reorderGroup, removeBtn);

        // Eventos de Drag and Drop HTML5 Fluido
        card.addEventListener('dragstart', (e) => {
            if (outputMode !== 'merge') return;
            draggedItemIndex = index;
            card.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(index));
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            document.querySelectorAll('.file-card-item').forEach(el => el.classList.remove('drag-over-item'));
            draggedItemIndex = null;
        });

        card.addEventListener('dragover', (e) => {
            if (outputMode !== 'merge') return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            card.classList.add('drag-over-item');
        });

        card.addEventListener('dragleave', () => {
            card.classList.remove('drag-over-item');
        });

        card.addEventListener('drop', (e) => {
            if (outputMode !== 'merge') return;
            e.preventDefault();
            e.stopPropagation();
            card.classList.remove('drag-over-item');

            const targetIndex = parseInt(card.getAttribute('data-index'), 10);
            if (draggedItemIndex !== null && draggedItemIndex !== targetIndex) {
                const [movedItem] = fileList.splice(draggedItemIndex, 1);
                fileList.splice(targetIndex, 0, movedItem);
                renderFileList();
            }
        });

        fileListScrollable.appendChild(card);
    });

    // Seletor de Modo e Dica de Reordenação (apenas para documentos/PDF)
    if (fileList.length > 1 && activeCategory !== 'media') {
        outputModeSelector.classList.remove('hidden');
        if (outputMode === 'merge') {
            reorderHintBanner.classList.remove('hidden');
        } else {
            reorderHintBanner.classList.add('hidden');
        }
    } else {
        outputModeSelector.classList.add('hidden');
        reorderHintBanner.classList.add('hidden');
    }

    // Se houver apenas 1 arquivo e for PDF, mostra botão de otimização
    if (fileList.length === 1 && fileList[0].ext === '.pdf') {
        optimizeBtn.classList.remove('hidden');
    } else {
        optimizeBtn.classList.add('hidden');
    }

    updateFileCountAndSize();
    updateConvertButtonText();
}

function updateFileCountAndSize() {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    const count = fileList.length;

    if (count === 1) {
        fileCountBadge.textContent = t.fileSingular || '1 arquivo';
    } else {
        fileCountBadge.textContent = (t.filesPlural || '{count} arquivos').replace('{count}', count);
    }

    const totalBytes = fileList.reduce((acc, f) => acc + (f.size || 0), 0);
    fileTotalSize.textContent = t.totalSizeLabel.replace('{size}', formatFileSize(totalBytes));
}

function updateConvertButtonText() {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    const count = fileList.length;

    if (activeCategory === 'media') {
        const fmt = (mediaFormatSelect ? mediaFormatSelect.value : 'mp3').toUpperCase();
        convertBtnText.textContent = selectedMediaPreset === 'convert_video'
            ? (t.btnConvertVideo || 'Converter para Vídeo MP4')
            : (t.btnExtractAudio || 'Extrair Áudio {fmt}').replace('{fmt}', fmt);
        return;
    }

    const hasPdf = fileList.some(f => f.ext === '.pdf');
    if (hasPdf && selectedPdfAction !== 'optimize_merge') {
        if (selectedPdfAction === 'to_docx') convertBtnText.textContent = t.btnPdfToDocx || 'Converter PDF para Word (.docx)';
        else if (selectedPdfAction === 'to_xlsx') convertBtnText.textContent = t.btnPdfToXlsx || 'Extrair PDF para Excel (.xlsx)';
        else if (selectedPdfAction === 'to_pptx') convertBtnText.textContent = t.btnPdfToPptx || 'Converter PDF para PowerPoint (.pptx)';
        else if (selectedPdfAction === 'to_page_images' || selectedPdfAction === 'to_images') convertBtnText.textContent = t.btnPageToImages || t.btnPdfToImages || 'Converter Páginas em Imagens';
        else if (selectedPdfAction === 'to_extracted_images') convertBtnText.textContent = t.btnExtractImages || 'Extrair Fotos e Logos do PDF';
        else if (selectedPdfAction === 'to_txt') convertBtnText.textContent = t.btnPdfToTxt || 'Extrair Texto Limpo (.txt)';
        return;
    }

    if (count <= 1) {
        convertBtnText.textContent = t.convertSingleBtn;
    } else if (outputMode === 'merge') {
        convertBtnText.textContent = t.convertMergeBtn.replace('{count}', count);
    } else {
        convertBtnText.textContent = t.convertSeparateBtn.replace('{count}', count);
    }
}

// Delegação de cliques para botões de mover e remover
fileListScrollable.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('button');
    if (!targetBtn) return;

    const action = targetBtn.getAttribute('data-action');
    const index = parseInt(targetBtn.getAttribute('data-index'), 10);
    if (isNaN(index)) return;

    if (action === 'up' && index > 0) {
        const item = fileList.splice(index, 1)[0];
        fileList.splice(index - 1, 0, item);
        renderFileList();
    } else if (action === 'down' && index < fileList.length - 1) {
        const item = fileList.splice(index, 1)[0];
        fileList.splice(index + 1, 0, item);
        renderFileList();
    } else if (action === 'remove') {
        fileList.splice(index, 1);
        if (fileList.length === 0) {
            resetUI();
        } else {
            updateContextualPanels();
            renderFileList();
        }
    }
});

// Troca de modo de exportação (Merge vs Separate)
modeMergeRadio.addEventListener('change', () => {
    outputMode = 'merge';
    renderFileList();
});

modeSeparateRadio.addEventListener('change', () => {
    outputMode = 'separate';
    renderFileList();
});

// Adicionar mais arquivos
addMoreFilesBtn.addEventListener('click', async () => {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    try {
        const paths = await window.electronAPI.selectFile();
        if (Array.isArray(paths) && paths.length > 0) {
            await addFilesToList(paths);
        }
    } catch (err) {
        showError(formatConversionError(err, t), { keepQueue: fileList.length > 0 });
    }
});

// Limpar todos os arquivos
clearAllFilesBtn.addEventListener('click', () => {
    resetUI();
});

// Upload inicial e Drag & Drop global
selectFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerFileSelection();
});

uploadArea.addEventListener('click', triggerFileSelection);
uploadArea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerFileSelection();
    }
});

async function triggerFileSelection() {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    try {
        const paths = await window.electronAPI.selectFile();
        if (Array.isArray(paths) && paths.length > 0) {
            await addFilesToList(paths);
        }
    } catch (err) {
        showError(formatConversionError(err, t), { keepQueue: fileList.length > 0 });
    }
}

function extractPathsFromDataTransfer(dataTransfer) {
    if (!dataTransfer || !dataTransfer.files) return [];
    const files = Array.from(dataTransfer.files);
    return files.map(f => {
        if (window.electronAPI && typeof window.electronAPI.getPathForFile === 'function') {
            try {
                const p = window.electronAPI.getPathForFile(f);
                if (p) return p;
            } catch (_) {}
        }
        return f.path || '';
    }).filter(p => typeof p === 'string' && p.trim().length > 0);
}

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('drag-over');

    const paths = extractPathsFromDataTransfer(e.dataTransfer);
    if (paths.length > 0) {
        await addFilesToList(paths);
    }
});

// Suporte global para arrastar arquivos fora da caixa inicial
window.addEventListener('dragover', (e) => {
    e.preventDefault();
});

window.addEventListener('drop', async (e) => {
    e.preventDefault();
    if (draggedItemIndex !== null) return;
    const paths = extractPathsFromDataTransfer(e.dataTransfer);
    if (paths.length > 0) {
        await addFilesToList(paths);
    }
});

// Conversão (1 arquivo, merge, separado, bidirecional PDF ou mídia)
convertBtn.addEventListener('click', async () => {
    if (fileList.length === 0) return;

    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    const options = {
        pageSize: pageSizeSelect.value,
        orientation: orientationSelect.value,
        margin: marginSelect.value
    };

    // Validação contra mistura de documentos e mídia na mesma fila
    const hasMedia = fileList.some(f => isMediaExt(f.ext));
    const hasNonMedia = fileList.some(f => !isMediaExt(f.ext));
    if ((hasMedia && hasNonMedia) || (activeCategory === 'media' && !hasMedia)) {
        showError(t.errMixedQueue, { keepQueue: true });
        return;
    }

    // Rota A: Conversão de áudio e vídeo (FFmpeg)
    if (hasMedia) {
        const format = mediaFormatSelect ? mediaFormatSelect.value : (selectedMediaPreset === 'convert_video' ? 'mp4' : 'mp3');
        const bitrate = mediaBitrateSelect ? mediaBitrateSelect.value : '192';
        const normalize = normalizeAudioCheck ? normalizeAudioCheck.checked : false;

        if (fileList.length === 1) {
            const file = fileList[0];
            const isVideo = selectedMediaPreset === 'convert_video' || format === 'mp4';
            let unsubProgress = null;

            try {
                const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                const defaultName = `${baseName}.${format}`;
                const filterDesc = `${format.toUpperCase()} (${isVideo ? t.mediaFilterVideo : t.mediaFilterAudio})`;
                const savePath = await window.electronAPI.saveCustomFile(defaultName, [{ name: filterDesc, extensions: [format] }]);

                if (!savePath) {
                    return;
                }

                const fmtUpper = format.toUpperCase();
                const baseProgressLabel = isVideo
                    ? t.progressConvertingVideo
                    : t.progressExtractingAudio.replace('{fmt}', fmtUpper);
                showProgress(baseProgressLabel);

                if (window.electronAPI.onConversionProgress) {
                    unsubProgress = window.electronAPI.onConversionProgress((pct) => {
                        stopProgressAnimation();
                        if (progressFill) progressFill.style.width = `${pct}%`;
                        if (progressText) progressText.textContent = `${baseProgressLabel} (${pct}%)`;
                    });
                }

                const res = await window.electronAPI.convertMedia(file.path, {
                    preset: selectedMediaPreset,
                    format,
                    bitrate,
                    normalize,
                    outputPath: savePath
                });

                if (res && !res.saved && (res.byteLength || res.length)) {
                    await window.electronAPI.savePdfFile(savePath, res);
                }

                lastSavedPdfPath = savePath;
                lastSavedFolderPath = null;
                const sizeBytes = (res && res.size) ? res.size : (res ? (res.byteLength || res.length || 0) : 0);
                const newSize = formatFileSize(sizeBytes);
                showSuccess(
                    savePath,
                    `${fmtUpper} • ${newSize}`,
                    false,
                    isVideo ? t.successVideoTitle : t.successAudioTitle.replace('{fmt}', fmtUpper),
                    isVideo ? t.openVideoBtn : t.openAudioBtn
                );
            } catch (err) {
                showError(formatConversionError(err, t));
            } finally {
                if (typeof unsubProgress === 'function') {
                    unsubProgress();
                } else if (window.electronAPI && window.electronAPI.onConversionProgress) {
                    window.electronAPI.onConversionProgress(null);
                }
            }
            return;
        }

        // Lote de múltiplos arquivos de mídia
        let unsubProgress = null;
        try {
            const targetDir = await window.electronAPI.selectDirectory();
            if (!targetDir) return;

            const batchLabel = t.progressBatchMedia.replace('{count}', fileList.length);
            showProgress(batchLabel);
            let currentIdx = 0;

            if (window.electronAPI.onConversionProgress) {
                unsubProgress = window.electronAPI.onConversionProgress((pct) => {
                    stopProgressAnimation();
                    const totalPct = Math.min(99, Math.max(5, Math.round(((currentIdx + pct / 100) / fileList.length) * 100)));
                    if (progressFill) progressFill.style.width = `${totalPct}%`;
                    if (progressText) progressText.textContent = `${batchLabel} (${currentIdx + 1}/${fileList.length} • ${pct}%)`;
                });
            }

            for (let i = 0; i < fileList.length; i++) {
                currentIdx = i;
                const file = fileList[i];
                const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                const destPath = await safeJoinPath(targetDir, `${baseName}.${format}`);
                const res = await window.electronAPI.convertMedia(file.path, {
                    preset: selectedMediaPreset,
                    format,
                    bitrate,
                    normalize,
                    outputPath: destPath
                });
                if (res && !res.saved && (res.byteLength || res.length)) {
                    await window.electronAPI.savePdfFile(destPath, res);
                }
            }
            lastSavedPdfPath = null;
            lastSavedFolderPath = targetDir;
            showSuccess(
                targetDir,
                t.successBatchMediaMeta.replace('{count}', fileList.length).replace('{fmt}', format.toUpperCase()),
                true,
                t.successBatchMediaTitle.replace('{count}', fileList.length)
            );
        } catch (err) {
            showError(formatConversionError(err, t));
        } finally {
            if (typeof unsubProgress === 'function') {
                unsubProgress();
            } else if (window.electronAPI && window.electronAPI.onConversionProgress) {
                window.electronAPI.onConversionProgress(null);
            }
        }
        return;
    }

    // Rota B: Conversões bidirecionais de PDF (PDF -> DOCX, XLSX, PPTX, Imagens, TXT)
    const hasPdf = fileList.some(f => f.ext === '.pdf');
    if (hasPdf && selectedPdfAction !== 'optimize_merge') {
        const imageFormatSelect = document.getElementById('imageFormatSelect');
        const imageDpiSelect = document.getElementById('imageDpiSelect');
        const imgFmt = (imageFormatSelect ? imageFormatSelect.value : 'png') === 'jpg' ? 'jpeg' : 'png';
        const imgExt = imgFmt === 'jpeg' ? 'jpg' : 'png';
        const imgDpi = imageDpiSelect ? parseInt(imageDpiSelect.value, 10) : 300;

        if (selectedPdfAction === 'to_page_images' || selectedPdfAction === 'to_images') {
            if (fileList.length === 1) {
                const file = fileList[0];
                try {
                    const inspection = await window.electronAPI.inspectPdfForImages(file.path);
                    const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                    let defaultName = '';
                    let saveFilters = [];

                    if (inspection && inspection.pageCount === 1) {
                        defaultName = `${baseName}.${imgExt}`;
                        saveFilters = [{ name: t.filterImageFile.replace(/\{ext\}/g, imgExt.toUpperCase()), extensions: [imgExt] }];
                    } else {
                        defaultName = `${baseName}_Paginas.zip`;
                        saveFilters = [{ name: t.filterZipPages, extensions: ['zip'] }];
                    }

                    const savePath = await window.electronAPI.saveCustomFile(defaultName, saveFilters);
                    if (!savePath) return;

                    showProgress(t.progressPageToImages);
                    const res = await window.electronAPI.pdfToPageImages(file.path, { format: imgFmt, dpi: imgDpi });
                    await window.electronAPI.savePdfFile(savePath, res.buffer);
                    lastSavedPdfPath = savePath;
                    lastSavedFolderPath = null;
                    const newSize = formatFileSize(res.buffer.byteLength || res.buffer.length);
                    showSuccess(
                        savePath,
                        t.pageCountMeta.replace('{count}', res.count).replace('{size}', newSize),
                        false,
                        res.single ? t.successSinglePageImage.replace('{ext}', imgExt.toUpperCase()) : t.successPagesZip,
                        t.openFileBtn
                    );
                } catch (err) {
                    showError(formatConversionError(err, t));
                }
                return;
            }

            // Múltiplos arquivos
            try {
                const targetDir = await window.electronAPI.selectDirectory();
                if (!targetDir) return;
                showProgress(t.progressBatchPageImages.replace('{count}', fileList.length));
                for (let i = 0; i < fileList.length; i++) {
                    const file = fileList[i];
                    if (file.ext === '.pdf') {
                        const res = await window.electronAPI.pdfToPageImages(file.path, { format: imgFmt, dpi: imgDpi });
                        const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                        const destPath = await safeJoinPath(targetDir, `${baseName}${res.single ? '.' + res.ext : '_Paginas.zip'}`);
                        await window.electronAPI.savePdfFile(destPath, res.buffer);
                    }
                }
                lastSavedPdfPath = null;
                lastSavedFolderPath = targetDir;
                showSuccess(
                    targetDir,
                    t.successBatchPageImagesMeta.replace('{count}', fileList.length),
                    true,
                    t.successBatchPageImagesTitle.replace('{count}', fileList.length)
                );
            } catch (err) {
                showError(formatConversionError(err, t));
            }
            return;
        }

        if (selectedPdfAction === 'to_extracted_images') {
            if (fileList.length === 1) {
                const file = fileList[0];
                try {
                    const inspection = await window.electronAPI.inspectPdfForImages(file.path);
                    if (!inspection || inspection.imageCount === 0) {
                        showError(t.errNoEmbeddedImages);
                        return;
                    }

                    const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                    let defaultName = '';
                    let saveFilters = [];

                    if (inspection.imageCount === 1) {
                        const ext = inspection.firstExt || 'jpg';
                        defaultName = `${baseName}_Foto.${ext}`;
                        saveFilters = [{ name: t.filterImageFile.replace(/\{ext\}/g, ext.toUpperCase()), extensions: [ext] }];
                    } else {
                        defaultName = `${baseName}_Imagens.zip`;
                        saveFilters = [{ name: t.filterZipAllImages, extensions: ['zip'] }];
                    }

                    const savePath = await window.electronAPI.saveCustomFile(defaultName, saveFilters);
                    if (!savePath) return;

                    showProgress(t.progressExtractImages);
                    const res = await window.electronAPI.pdfExtractImages(file.path);
                    await window.electronAPI.savePdfFile(savePath, res.buffer);
                    lastSavedPdfPath = savePath;
                    lastSavedFolderPath = null;
                    const newSize = formatFileSize(res.buffer.byteLength || res.buffer.length);
                    showSuccess(
                        savePath,
                        t.extractedImagesMeta.replace('{count}', res.count).replace('{size}', newSize),
                        false,
                        res.single ? t.successSingleExtractedImage : t.successExtractedImagesZip,
                        t.openFileBtn
                    );
                } catch (err) {
                    showError(formatConversionError(err, t));
                }
                return;
            }

            // Múltiplos arquivos
            try {
                const targetDir = await window.electronAPI.selectDirectory();
                if (!targetDir) return;
                showProgress(t.progressBatchExtractImages.replace('{count}', fileList.length));
                for (let i = 0; i < fileList.length; i++) {
                    const file = fileList[i];
                    if (file.ext === '.pdf') {
                        try {
                            const res = await window.electronAPI.pdfExtractImages(file.path);
                            const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                            const destPath = await safeJoinPath(targetDir, `${baseName}${res.single ? '_Foto.' + res.ext : '_Imagens.zip'}`);
                            await window.electronAPI.savePdfFile(destPath, res.buffer);
                        } catch (_) {}
                    }
                }
                lastSavedPdfPath = null;
                lastSavedFolderPath = targetDir;
                showSuccess(
                    targetDir,
                    t.successBatchExtractImagesMeta,
                    true,
                    t.successBatchExtractImagesTitle.replace('{count}', fileList.length)
                );
            } catch (err) {
                showError(formatConversionError(err, t));
            }
            return;
        }

        const actionExtMap = {
            'to_docx': { ext: 'docx', name: t.filterDocx, call: (p) => window.electronAPI.pdfToDocx(p) },
            'to_xlsx': { ext: 'xlsx', name: t.filterXlsx, call: (p) => window.electronAPI.pdfToXlsx(p) },
            'to_pptx': { ext: 'pptx', name: t.filterPptx, call: (p) => window.electronAPI.pdfToPptx(p) },
            'to_txt': { ext: 'txt', name: t.filterTxt, call: (p) => window.electronAPI.pdfToTxt(p) }
        };

        const config = actionExtMap[selectedPdfAction];
        if (config) {
            if (fileList.length === 1) {
                const file = fileList[0];
                try {
                    const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                    const defaultName = `${baseName}.${config.ext}`;
                    const savePath = await window.electronAPI.saveCustomFile(defaultName, [{ name: config.name, extensions: [config.ext] }]);

                    if (!savePath) {
                        return;
                    }

                    const fmtUpper = config.ext.toUpperCase();
                    showProgress(t.progressConvertingPdfTo.replace('{fmt}', fmtUpper));
                    const outBuffer = await config.call(file.path);
                    await window.electronAPI.savePdfFile(savePath, outBuffer);
                    lastSavedPdfPath = savePath;
                    lastSavedFolderPath = null;
                    const newSize = formatFileSize(outBuffer.byteLength || outBuffer.length);
                    showSuccess(
                        savePath,
                        `${fmtUpper} • ${newSize}`,
                        false,
                        t.successDocTitle.replace('{fmt}', fmtUpper),
                        t.openFileBtn
                    );
                } catch (err) {
                    showError(formatConversionError(err, t));
                }
                return;
            }

            // Lote de múltiplos arquivos PDF convertidos para o formato de destino
            try {
                const targetDir = await window.electronAPI.selectDirectory();
                if (!targetDir) return;

                const fmtUpper = config.ext.toUpperCase();
                showProgress(t.progressBatchPdfTo.replace('{count}', fileList.length).replace('{fmt}', fmtUpper));
                for (let i = 0; i < fileList.length; i++) {
                    const file = fileList[i];
                    if (file.ext === '.pdf') {
                        const outBuffer = await config.call(file.path);
                        const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
                        const destPath = await safeJoinPath(targetDir, `${baseName}.${config.ext}`);
                        await window.electronAPI.savePdfFile(destPath, outBuffer);
                    }
                }
                lastSavedPdfPath = null;
                lastSavedFolderPath = targetDir;
                showSuccess(
                    targetDir,
                    t.successBatchPdfToMeta.replace('{count}', fileList.length).replace('{fmt}', fmtUpper),
                    true,
                    t.successBatchPdfToTitle.replace('{count}', fileList.length).replace('{fmt}', fmtUpper)
                );
            } catch (err) {
                showError(formatConversionError(err, t));
            }
            return;
        }
    }

    // Rota C: Conversão para PDF (1 arquivo, merge ou separado)
    if (fileList.length === 1) {
        const file = fileList[0];
        showProgress(t.progressConverting);

        try {
            const pdfBuffer = await window.electronAPI.convertToPdf(file.path, options);
            const baseName = file.ext ? file.name.slice(0, -file.ext.length) : file.name;
            const defaultName = `${baseName}.pdf`;

            const savePath = await window.electronAPI.savePdf(defaultName);
            if (savePath) {
                await window.electronAPI.savePdfFile(savePath, pdfBuffer);
                lastSavedPdfPath = savePath;
                lastSavedFolderPath = null;
                const newSize = formatFileSize(pdfBuffer.byteLength || pdfBuffer.length);
                showSuccess(savePath, `${t.successMeta} • ${newSize}`, false);
            } else {
                restoreFromCancel();
            }
        } catch (err) {
            showError(formatConversionError(err, t));
        }
        return;
    }

    if (outputMode === 'merge') {
        showProgress(t.progressMerging);

        try {
            const orderedPaths = fileList.map(f => f.path);
            const mergedBuffer = await window.electronAPI.mergeToSinglePdf(orderedPaths, options);

            const firstName = fileList[0].name.replace(/\.[^/.]+$/, '');
            const defaultName = `${firstName}_e_mais_${fileList.length - 1}_unificados.pdf`;

            const savePath = await window.electronAPI.savePdf(defaultName);
            if (savePath) {
                await window.electronAPI.savePdfFile(savePath, mergedBuffer);
                lastSavedPdfPath = savePath;
                lastSavedFolderPath = null;
                const newSize = formatFileSize(mergedBuffer.byteLength || mergedBuffer.length);
                showSuccess(savePath, `${t.successMeta} • ${t.mergedMetaSummary.replace('{count}', fileList.length)} • ${newSize}`, false);
            } else {
                restoreFromCancel();
            }
        } catch (err) {
            showError(formatConversionError(err, t));
        }
        return;
    }

    if (outputMode === 'separate') {
        try {
            const targetDir = await window.electronAPI.selectDirectory();
            if (!targetDir) {
                return;
            }

            showProgress(t.progressConverting);
            const orderedPaths = fileList.map(f => f.path);
            const result = await window.electronAPI.convertBatchSeparate(orderedPaths, targetDir, options);

            lastSavedPdfPath = result.files[0] || null;
            lastSavedFolderPath = result.targetDir;

            const batchTitle = t.successBatchTitle.replace('{count}', result.count);
            showSuccess(result.targetDir, `${batchTitle} • ${t.savedInDestFolder}`, true);
        } catch (err) {
            showError(formatConversionError(err, t));
        }
    }
});

// Otimizar PDF (se houver 1 PDF selecionado)
optimizeBtn.addEventListener('click', async () => {
    if (fileList.length !== 1 || fileList[0].ext !== '.pdf') return;

    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    const file = fileList[0];
    showProgress(t.progressOptimizing);

    try {
        const pdfBuffer = await window.electronAPI.readFileBuffer(file.path);
        const optimizedBuffer = await window.electronAPI.optimizePdf(pdfBuffer);

        const baseName = file.name.replace(/\.pdf$/i, '');
        const defaultName = `${baseName}_otimizado.pdf`;

        const savePath = await window.electronAPI.savePdf(defaultName);
        if (savePath) {
            await window.electronAPI.savePdfFile(savePath, optimizedBuffer);
            lastSavedPdfPath = savePath;
            lastSavedFolderPath = null;

            const origLen = pdfBuffer.byteLength || pdfBuffer.length;
            const optLen = optimizedBuffer.byteLength || optimizedBuffer.length;
            const originalSize = formatFileSize(origLen);
            const newSize = formatFileSize(optLen);
            const diffRatio = ((1 - optLen / Math.max(1, origLen)) * 100);
            const summary = diffRatio > 0
                ? `${originalSize} → ${newSize} (-${diffRatio.toFixed(1)}%)`
                : `${newSize}`;

            showSuccess(savePath, summary, false);
        } else {
            restoreFromCancel();
        }
    } catch (err) {
        showError(formatConversionError(err, t));
    }
});

function restoreFromCancel() {
    stopProgressAnimation();
    progressContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');
    successMessage.classList.add('hidden');
    if (fileList.length > 0) {
        uploadArea.classList.add('hidden');
        fileManager.classList.remove('hidden');
        conversionOptions.classList.remove('hidden');
        actions.classList.remove('hidden');
        updateContextualPanels();
        renderFileList();
    } else {
        uploadArea.classList.remove('hidden');
        fileManager.classList.add('hidden');
        conversionOptions.classList.add('hidden');
        actions.classList.add('hidden');
    }
}

// Telas de status: progresso, sucesso e erro
function showProgress(text) {
    stopProgressAnimation();

    uploadArea.classList.add('hidden');
    fileManager.classList.add('hidden');
    conversionOptions.classList.add('hidden');
    actions.classList.add('hidden');
    progressContainer.classList.remove('hidden');
    successMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');

    progressText.textContent = text;
    progressFill.style.width = '12%';

    let progress = 12;
    progressIntervalId = setInterval(() => {
        progress += Math.random() * 18;
        if (progress > 92) progress = 92;
        progressFill.style.width = `${progress.toFixed(0)}%`;
    }, 240);
}

function showSuccess(pathOrDir, metaText, isDirectory = false, customTitle = null, customOpenLabel = null) {
    stopProgressAnimation();
    progressFill.style.width = '100%';

    uploadArea.classList.add('hidden');
    fileManager.classList.add('hidden');
    conversionOptions.classList.add('hidden');
    actions.classList.add('hidden');
    progressContainer.classList.add('hidden');
    successMessage.classList.remove('hidden');
    errorMessage.classList.add('hidden');

    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    if (customTitle) {
        successTitle.textContent = customTitle;
    } else {
        successTitle.textContent = isDirectory
            ? t.successBatchTitle.replace('{count}', fileList.length)
            : t.successTitle;
    }

    successMeta.textContent = metaText;
    successDetails.textContent = pathOrDir;

    if (isDirectory) {
        openPdfBtn.classList.add('hidden');
        showInFolderBtnText.textContent = t.openFolderBtn || 'Abrir Pasta de Destino';
    } else {
        openPdfBtn.classList.remove('hidden');
        if (openPdfBtnText) {
            openPdfBtnText.textContent = customOpenLabel || t.openPdfBtn || 'Abrir Arquivo';
        }
        showInFolderBtnText.textContent = t.showInFolderBtn || 'Mostrar na Pasta';
    }
}

function showError(message, opts = {}) {
    stopProgressAnimation();
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    preserveQueueOnRetry = Boolean(opts.keepQueue && fileList.length > 0);

    uploadArea.classList.add('hidden');
    fileManager.classList.add('hidden');
    conversionOptions.classList.add('hidden');
    actions.classList.add('hidden');
    progressContainer.classList.add('hidden');
    successMessage.classList.add('hidden');
    errorMessage.classList.remove('hidden');

    errorDetails.textContent = formatConversionError(message, t);
}

function resetUI() {
    stopProgressAnimation();

    fileList = [];
    draggedItemIndex = null;
    lastSavedPdfPath = null;
    lastSavedFolderPath = null;
    preserveQueueOnRetry = false;
    selectedPdfAction = 'optimize_merge';

    const defaultCard = document.getElementById('targetCardMerge');
    document.querySelectorAll('#pdfTargetSelector .target-card').forEach(c => {
        const isDefault = c === defaultCard;
        c.classList.toggle('active', isDefault);
        c.setAttribute('aria-checked', isDefault ? 'true' : 'false');
        const radio = c.querySelector('input[type="radio"]');
        if (radio) radio.checked = isDefault;
    });

    uploadArea.classList.remove('hidden');
    fileManager.classList.add('hidden');
    conversionOptions.classList.add('hidden');
    actions.classList.add('hidden');
    progressContainer.classList.add('hidden');
    successMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');
    progressFill.style.width = '0%';
    updateContextualPanels();
    updateConvertButtonText();
}

function stopProgressAnimation() {
    if (progressIntervalId) {
        clearInterval(progressIntervalId);
        progressIntervalId = null;
    }
}

// Botões globais: GitHub, carteiras (BMC / Ko-fi / Afdian / PIX), abrir arquivo e reiniciar
gitStarBtn.addEventListener('click', async () => {
    const gitUrl = 'https://github.com/Caduzen/uniconversor';
    try {
        if (window.electronAPI && window.electronAPI.openExternal) {
            await window.electronAPI.openExternal(gitUrl);
        } else {
            window.open(gitUrl, '_blank', 'noopener,noreferrer');
        }
    } catch (e) {
        console.warn('Erro ao abrir link externo do GitHub:', e);
    }
});

if (openBmcBtn) {
    openBmcBtn.addEventListener('click', async () => {
        const bmcUrl = 'https://www.buymeacoffee.com/cscarlinhos';
        try {
            if (window.electronAPI && window.electronAPI.openExternal) {
                await window.electronAPI.openExternal(bmcUrl);
            } else {
                window.open(bmcUrl, '_blank', 'noopener,noreferrer');
            }
        } catch (e) {
            console.warn('Erro ao abrir Buy Me a Coffee:', e);
        }
    });
}

if (openKofiBtn) {
    openKofiBtn.addEventListener('click', async () => {
        const kofiUrl = 'https://ko-fi.com/cscarlinhos';
        try {
            if (window.electronAPI && window.electronAPI.openExternal) {
                await window.electronAPI.openExternal(kofiUrl);
            } else {
                window.open(kofiUrl, '_blank', 'noopener,noreferrer');
            }
        } catch (e) {
            console.warn('Erro ao abrir Ko-fi:', e);
        }
    });
}

if (openAfdianBtn) {
    openAfdianBtn.addEventListener('click', async () => {
        const afdianUrl = 'https://afdian.com/a/cscarlinhos';
        try {
            if (window.electronAPI && window.electronAPI.openExternal) {
                await window.electronAPI.openExternal(afdianUrl);
            } else {
                window.open(afdianUrl, '_blank', 'noopener,noreferrer');
            }
        } catch (e) {
            console.warn('Erro ao abrir Afdian:', e);
        }
    });
}

if (contactPartnershipBtn) {
    contactPartnershipBtn.addEventListener('click', async () => {
        const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
        const emailContact = 'cscarlinhos@hotmail.com';
        try {
            await navigator.clipboard.writeText(emailContact);
            contactPartnershipBtn.classList.add('copied');
            contactPartnershipText.textContent = t.contactCopied || 'E-mail Copiado! ✓';
            setTimeout(() => {
                contactPartnershipBtn.classList.remove('copied');
                contactPartnershipText.textContent = t.contactPartnershipText || 'Contato para Parcerias';
            }, 2500);
        } catch {
            const temp = document.createElement('input');
            temp.value = emailContact;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            contactPartnershipBtn.classList.add('copied');
            contactPartnershipText.textContent = t.contactCopied || 'E-mail Copiado! ✓';
            setTimeout(() => {
                contactPartnershipBtn.classList.remove('copied');
                contactPartnershipText.textContent = t.contactPartnershipText || 'Contato para Parcerias';
            }, 2500);
        }

        // Aciona o cliente de email via mailto de forma transparente
        try {
            const mailtoUrl = 'mailto:cscarlinhos@hotmail.com?subject=Contato%20-%20UniConversor';
            if (window.electronAPI && window.electronAPI.openExternal) {
                await window.electronAPI.openExternal(mailtoUrl);
            }
        } catch (err) {
            console.warn('Erro ao abrir cliente de email:', err);
        }
    });
}

openPdfBtn.addEventListener('click', async () => {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    if (!lastSavedPdfPath) return;
    try {
        await window.electronAPI.openPath(lastSavedPdfPath);
    } catch (err) {
        showError(formatConversionError(err, t));
    }
});

showInFolderBtn.addEventListener('click', async () => {
    const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['pt-BR'];
    try {
        if (lastSavedFolderPath) {
            await window.electronAPI.openPath(lastSavedFolderPath);
        } else if (lastSavedPdfPath) {
            await window.electronAPI.showItemInFolder(lastSavedPdfPath);
        }
    } catch (err) {
        showError(formatConversionError(err, t));
    }
});

newConversionBtn.addEventListener('click', resetUI);
retryBtn.addEventListener('click', () => {
    if (preserveQueueOnRetry) {
        preserveQueueOnRetry = false;
        restoreFromCancel();
    } else {
        resetUI();
    }
});

// Utilitários de escape e formatação de bytes
function formatFileSize(bytes) {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Inicializa a aplicação
initTheme();
initLanguage();
