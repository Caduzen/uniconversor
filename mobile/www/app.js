/* UniConversor Mobile v1.0.2 — Core Engine (Android & iOS) */

(function () {
    'use strict';

    // 1. Dicionário Multilíngue (9 Idiomas Nativos)
    const I18N = {
        'pt-BR': {
            targetFormatTitle: 'O que deseja fazer com seus arquivos PDF?',
            targetTitleMerge: 'Organizar & Otimizar PDF',
            targetDescMerge: 'Juntar múltiplos PDFs ou compactar tamanho',
            targetTitlePageImages: 'Páginas para Imagem (JPG / PNG)',
            targetDescPageImages: 'Converte cada página inteira do PDF em imagem limpa em alta resolução',
            badgePageImages: 'Página Inteira • 150 DPI',
            targetTitleExtractImages: 'Extrair Imagens Embutidas',
            targetDescExtractImages: 'Extrai todas as fotos, gráficos e logos embutidos dentro do PDF (como foto de perfil)',
            badgeExtractImages: 'Fotos & Logos • Sem Perdas',
            labelImageFormat: 'Formato de Saída',
            optImgPng: 'PNG (Sem Perdas / Nítido)',
            optImgJpg: 'JPG (Compacto / Fotográfico)',
            btnPageToImages: 'Converter Páginas em Imagens',
            btnExtractImages: 'Extrair Fotos e Logos do PDF',
            progressPageToImages: 'Renderizando páginas do PDF em imagens de alta definição...',
            progressExtractImages: 'Extraindo fotos, logos e gráficos embutidos no PDF...',
            successDocTitle: 'Arquivo {fmt} gerado com sucesso!',
            openFileBtn: 'Abrir Arquivo',
            filesGeneratedSummary: '{count} arquivos gerados ({size})',
            unsupportedFileToast: 'Formato não suportado offline: {ext}',
            pdfRenderUnsupported: 'Renderização de páginas PDF disponível apenas no app Android nativo.',
            noEmbeddedImages: 'Nenhuma foto ou imagem embutida foi encontrada dentro deste PDF.',
            skippedNoImagesBatchToast: '{count} PDF(s) sem imagens embutidas foram ignorados.',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Converta Word (DOCX), Planilhas, Slides, Notas, Markdown, HTML e Imagens para PDF preservando a formatação original.',
            uploadTitle: 'Toque para selecionar 1 ou mais arquivos',
            uploadSub: 'Suporta DOCX, Planilhas, Slides, TXT, Markdown, Código, Imagens (PNG, JPG, JFIF, WEBP, SVG) e PDF',
            selectBtn: 'Selecionar Arquivos',
            addMore: 'Adicionar',
            clearAll: 'Limpar',
            modeTitle: 'Modo de Exportação:',
            mergeTitle: 'Juntar em 1 PDF só',
            mergeSub: 'Unifica na ordem abaixo',
            sepTitle: 'Arquivos separados',
            sepSub: '1 PDF para cada arquivo',
            reorderHint: 'Segure e arraste pela alça ⠿ ou use ▲ ▼ para ordenar as páginas.',
            pageSize: 'Tamanho da Página',
            pageOriginal: 'Original / Automático',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'Carta / Letter',
            orientation: 'Orientação',
            orientAuto: 'Automática',
            orientPortrait: 'Retrato (Vertical)',
            orientLandscape: 'Paisagem (Horizontal)',
            margins: 'Margens',
            marginDefault: 'Padrão (15 mm)',
            marginCompact: 'Compacta (8 mm)',
            marginNone: 'Sem Margem (0 mm)',
            convertBtn: 'Converter para PDF Fiel',
            mergeBtn: 'Juntar Tudo em 1 PDF',
            batchBtn: 'Converter Arquivos em Lote',
            optimizeBtn: 'Otimizar e Compactar PDF',
            converting: 'Convertendo arquivos com fidelidade...',
            successTitle: 'PDF gerado com sucesso!',
            successMeta: 'Salvo na pasta Downloads do aparelho',
            openPdf: 'Abrir PDF',
            sharePdf: 'Compartilhar / Salvar',
            newConversion: 'Nova Conversão',
            pixBadge: 'Apoio Solidário',
            pixBadgeSub: '100% Gratuito & Sem Anúncios',
            pixTitle: 'Se gostou do sistema, nos compre uma coca-cola 🥺',
            pixDesc: 'Apoie pelo QR Code PIX (Brasil) ou pelas carteiras internacionais abaixo.',
            pixTag: 'PIX (Brasil)',
            saveQr: 'Salvar / Compartilhar QR Code',
            qrHint: 'No app do banco, escolha "Ler QR Code da Galeria"',
            intlTag: 'Apoio Internacional',
            intlDesc: 'Cartão internacional, Apple Pay ou Google Pay:',
            contactBtn: 'Contato para Parcerias',
            footer: 'Preservação nativa de layout • 100% Offline & Seguro',
            footerTitle: 'Formatos suportados com preservação de layout original:',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Notas & Texto (TXT, MD, NOTE)',
            badgeSheets: 'Planilhas (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Slides (PPTX, ODP)',
            badgeCode: 'Web & Código (HTML, JSON, XML, SQL)',
            badgeImages: 'Fotos & Imagens (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'Documentos PDF (Juntar, Reordenar, Otimizar & Imagens)',
            pdfHintTitle: 'Dica de PDFs:',
            pdfHintText: 'Se adicionar arquivos PDF, você pode juntá-los a outros documentos ou mesclar múltiplos PDFs em um só na ordem que preferir. Também é possível alterar o formato/página (A4, Carta), otimizar o tamanho ou exportar páginas e fotos.',
            fileSingular: 'arquivo',
            filePlural: 'arquivos',
            orderLabel: 'Posição',
            savedToast: 'Salvo em Downloads: ',
            qrSavedToast: 'QR Code PIX pronto para compartilhar ou salvar!'
        },
        'pt-PT': {
            targetFormatTitle: 'O que deseja fazer com os seus ficheiros PDF?',
            targetTitleMerge: 'Organizar & Otimizar PDF',
            targetDescMerge: 'Juntar múltiplos PDFs ou compactar tamanho',
            targetTitlePageImages: 'Páginas para Imagem (JPG / PNG)',
            targetDescPageImages: 'Converte cada página inteira do PDF numa imagem nítida em alta resolução',
            badgePageImages: 'Página Inteira • 150 DPI',
            targetTitleExtractImages: 'Extrair Imagens Embutidas',
            targetDescExtractImages: 'Extrai todas as fotos, gráficos e logótipos embutidos no PDF (como foto de perfil)',
            badgeExtractImages: 'Fotos & Gráficos • Sem Perdas',
            labelImageFormat: 'Formato de Saída',
            optImgPng: 'PNG (Sem Perdas / Nítido)',
            optImgJpg: 'JPG (Compacto / Fotográfico)',
            btnPageToImages: 'Converter Páginas em Imagens',
            btnExtractImages: 'Extrair Fotos e Logótipos do PDF',
            progressPageToImages: 'A renderizar páginas do PDF em imagens de alta definição...',
            progressExtractImages: 'A extrair fotos, logótipos e gráficos embutidos no PDF...',
            successDocTitle: 'Ficheiro {fmt} criado com sucesso!',
            openFileBtn: 'Abrir Ficheiro',
            filesGeneratedSummary: '{count} ficheiros gerados ({size})',
            unsupportedFileToast: 'Formato não suportado offline: {ext}',
            pdfRenderUnsupported: 'Renderização de páginas PDF disponível apenas na aplicação Android nativa.',
            noEmbeddedImages: 'Nenhuma foto ou imagem embutida foi encontrada neste PDF.',
            skippedNoImagesBatchToast: '{count} PDF(s) sem imagens embutidas foram ignorados.',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Converta Word (DOCX), Folhas de Cálculo, Slides, Notas, Markdown, HTML e Imagens para PDF mantendo a formatação original.',
            uploadTitle: 'Toque para selecionar 1 ou mais ficheiros',
            uploadSub: 'Suporta DOCX, Folhas de Cálculo, Slides, TXT, Markdown, Código, Imagens (PNG, JPG, JFIF, WEBP, SVG) e PDF',
            selectBtn: 'Selecionar Ficheiros',
            addMore: 'Adicionar',
            clearAll: 'Limpar',
            modeTitle: 'Modo de Exportação:',
            mergeTitle: 'Unir num único PDF',
            mergeSub: 'Unifica na ordem abaixo',
            sepTitle: 'Ficheiros separados',
            sepSub: '1 PDF para cada ficheiro',
            reorderHint: 'Segure e arraste pela pega ⠿ ou use ▲ ▼ para ordenar as páginas.',
            pageSize: 'Tamanho da Página',
            pageOriginal: 'Original / Automático',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'Carta / Letter',
            orientation: 'Orientação',
            orientAuto: 'Automática',
            orientPortrait: 'Retrato (Vertical)',
            orientLandscape: 'Paisagem (Horizontal)',
            margins: 'Margens',
            marginDefault: 'Padrão (15 mm)',
            marginCompact: 'Compacta (8 mm)',
            marginNone: 'Sem Margem (0 mm)',
            convertBtn: 'Converter para PDF Fiel',
            mergeBtn: 'Unir Tudo num PDF',
            batchBtn: 'Converter Ficheiros em Lote',
            optimizeBtn: 'Otimizar e Compactar PDF',
            converting: 'A converter ficheiros com fidelidade...',
            successTitle: 'PDF gerado com sucesso!',
            successMeta: 'Guardado na pasta Transferências do telemóvel',
            openPdf: 'Abrir PDF',
            sharePdf: 'Partilhar / Guardar',
            newConversion: 'Nova Conversão',
            pixBadge: 'Apoio Solidário',
            pixBadgeSub: '100% Gratuito & Sem Anúncios',
            pixTitle: 'Se gostou do sistema, pague-nos um café 🥺',
            pixDesc: 'Apoie pelo QR Code PIX ou pelas carteiras internacionais abaixo.',
            pixTag: 'PIX (Brasil)',
            saveQr: 'Guardar / Partilhar QR Code',
            qrHint: 'Na app do banco, escolha "Ler QR Code da Galeria"',
            intlTag: 'Apoio Internacional',
            intlDesc: 'Cartão internacional, Apple Pay ou Google Pay:',
            contactBtn: 'Contacto para Parcerias',
            footer: 'Preservação nativa de layout • 100% Offline & Seguro',
            footerTitle: 'Formatos suportados com preservação de esquema original:',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Notas & Texto (TXT, MD, NOTE)',
            badgeSheets: 'Folhas de Cálculo (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Apresentações (PPTX, ODP)',
            badgeCode: 'Web & Código (HTML, JSON, XML, SQL)',
            badgeImages: 'Fotos & Imagens (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'Documentos PDF (Unir, Reordenar, Otimizar & Imagens)',
            pdfHintTitle: 'Dica de PDFs:',
            pdfHintText: 'Se adicionar ficheiros PDF, pode juntá-los a outros documentos ou combinar múltiplos PDFs num só na ordem que preferir. Também é possível alterar o formato/página (A4, Letter), otimizar o tamanho ou exportar páginas e fotos.',
            fileSingular: 'ficheiro',
            filePlural: 'ficheiros',
            orderLabel: 'Posição',
            savedToast: 'Guardado em Transferências: ',
            qrSavedToast: 'QR Code pronto para partilhar ou guardar!'
        },
        'en': {
            targetFormatTitle: 'What would you like to do with your PDF files?',
            targetTitleMerge: 'Organize & Optimize PDF',
            targetDescMerge: 'Merge multiple PDFs or compress size',
            targetTitlePageImages: 'Pages to Images (JPG / PNG)',
            targetDescPageImages: 'Converts each entire PDF page into a crisp, high-resolution image',
            badgePageImages: 'Full Page • 150 DPI',
            targetTitleExtractImages: 'Extract Embedded Images',
            targetDescExtractImages: 'Extracts all photos, graphics, and logos embedded inside the PDF (e.g. profile photo)',
            badgeExtractImages: 'Photos & Logos • Lossless',
            labelImageFormat: 'Output Format',
            optImgPng: 'PNG (Lossless / Crisp)',
            optImgJpg: 'JPG (Compact / Photo)',
            btnPageToImages: 'Convert Pages to Images',
            btnExtractImages: 'Extract Embedded Photos & Logos',
            progressPageToImages: 'Rendering PDF pages into high-definition images...',
            progressExtractImages: 'Extracting photos, logos, and graphics embedded in PDF...',
            successDocTitle: '{fmt} file created successfully!',
            openFileBtn: 'Open File',
            filesGeneratedSummary: '{count} files generated ({size})',
            unsupportedFileToast: 'Format not supported offline: {ext}',
            pdfRenderUnsupported: 'PDF page rendering is available in the native Android app.',
            noEmbeddedImages: 'No embedded photos or images were found inside this PDF.',
            skippedNoImagesBatchToast: '{count} PDF(s) without embedded images were skipped.',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Convert Word (DOCX), Spreadsheets, Slides, Notes, Markdown, HTML and Images to PDF preserving 100% original formatting.',
            uploadTitle: 'Tap to select 1 or multiple files',
            uploadSub: 'Supports DOCX, Spreadsheets, Slides, TXT, Markdown, Code, Images (PNG, JPG, JFIF, WEBP, SVG) & PDF',
            selectBtn: 'Select Files',
            addMore: 'Add More',
            clearAll: 'Clear',
            modeTitle: 'Export Mode:',
            mergeTitle: 'Merge into 1 PDF',
            mergeSub: 'Combine in the order below',
            sepTitle: 'Keep separate files',
            sepSub: '1 PDF per source file',
            reorderHint: 'Hold & drag the ⠿ handle or tap ▲ ▼ to reorder pages.',
            pageSize: 'Page Size',
            pageOriginal: 'Original / Auto',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'US Letter',
            orientation: 'Orientation',
            orientAuto: 'Automatic',
            orientPortrait: 'Portrait (Vertical)',
            orientLandscape: 'Landscape (Horizontal)',
            margins: 'Margins',
            marginDefault: 'Default (15 mm)',
            marginCompact: 'Compact (8 mm)',
            marginNone: 'No Margin (0 mm)',
            convertBtn: 'Convert to Faithful PDF',
            mergeBtn: 'Merge All into 1 PDF',
            batchBtn: 'Batch Convert Files',
            optimizeBtn: 'Optimize & Compress PDF',
            converting: 'Converting files with original fidelity...',
            successTitle: 'PDF successfully created!',
            successMeta: 'Saved to your device Downloads folder',
            openPdf: 'Open PDF',
            sharePdf: 'Share / Save',
            newConversion: 'New Conversion',
            pixBadge: 'Community Support',
            pixBadgeSub: '100% Free & No Ads',
            pixTitle: 'If you like this app, buy us a coke 🥺',
            pixDesc: 'Support via PIX QR Code (Brazil) or international wallets below.',
            pixTag: 'PIX (Brazil)',
            saveQr: 'Save / Share QR Code',
            qrHint: 'Scan from gallery in your banking app',
            intlTag: 'International Support',
            intlDesc: 'International card, Apple Pay or Google Pay:',
            contactBtn: 'Partnership Contact',
            footer: 'Native layout preservation • 100% Offline & Secure',
            footerTitle: 'Supported formats with original layout preservation:',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Notes & Text (TXT, MD, NOTE)',
            badgeSheets: 'Spreadsheets (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Slides (PPTX, ODP)',
            badgeCode: 'Web & Code (HTML, JSON, XML, SQL)',
            badgeImages: 'Photos & Images (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'PDF Documents (Merge, Reorder, Optimize & Images)',
            pdfHintTitle: 'PDF Tip:',
            pdfHintText: 'If you add PDF files, you can join them with other documents or merge multiple PDFs into one in any order you choose. You can also change the page format (A4, Letter), optimize file size, or export pages and embedded images.',
            fileSingular: 'file',
            filePlural: 'files',
            orderLabel: 'Order',
            savedToast: 'Saved to Downloads: ',
            qrSavedToast: 'QR Code ready to share or save!'
        },
        'es': {
            targetFormatTitle: '¿Qué desea hacer con sus archivos PDF?',
            targetTitleMerge: 'Organizar y Optimizar PDF',
            targetDescMerge: 'Unir múltiples PDFs o reducir tamaño',
            targetTitlePageImages: 'Páginas a Imagen (JPG / PNG)',
            targetDescPageImages: 'Convierte cada página completa del PDF en una imagen nítida en alta resolución',
            badgePageImages: 'Página Completa • 150 DPI',
            targetTitleExtractImages: 'Extraer Imágenes Incrustadas',
            targetDescExtractImages: 'Extrae todas las fotos, gráficos y logotipos incrustados en el PDF (ej. foto de perfil)',
            badgeExtractImages: 'Fotos y Logos • Sin Pérdida',
            labelImageFormat: 'Formato de Salida',
            optImgPng: 'PNG (Sin Pérdidas / Nítido)',
            optImgJpg: 'JPG (Compacto / Fotográfico)',
            btnPageToImages: 'Convertir Páginas a Imágenes',
            btnExtractImages: 'Extraer Fotos y Logos del PDF',
            progressPageToImages: 'Renderizando páginas del PDF en imágenes de alta definición...',
            progressExtractImages: 'Extrayendo fotos, logos y gráficos incrustados en el PDF...',
            successDocTitle: '¡Archivo {fmt} generado con éxito!',
            openFileBtn: 'Abrir Archivo',
            filesGeneratedSummary: '{count} archivos generados ({size})',
            unsupportedFileToast: 'Formato no compatible offline: {ext}',
            pdfRenderUnsupported: 'La renderización de páginas PDF está disponible en la app nativa de Android.',
            noEmbeddedImages: 'No se encontraron fotos ni imágenes incrustadas en este PDF.',
            skippedNoImagesBatchToast: 'Se omitieron {count} PDF(s) sin imágenes incrustadas.',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Convierte Word (DOCX), Hojas de cálculo, Diapositivas, Notas, Markdown, HTML e Imágenes a PDF conservando el formato.',
            uploadTitle: 'Toca para seleccionar 1 o más archivos',
            uploadSub: 'Soporta DOCX, Hojas de cálculo, Slides, TXT, Markdown, Código, Imágenes (PNG, JPG, JFIF, WEBP, SVG) y PDF',
            selectBtn: 'Seleccionar Archivos',
            addMore: 'Añadir',
            clearAll: 'Limpiar',
            modeTitle: 'Modo de Exportación:',
            mergeTitle: 'Unir en 1 solo PDF',
            mergeSub: 'Combina en el orden inferior',
            sepTitle: 'Archivos separados',
            sepSub: '1 PDF por cada archivo',
            reorderHint: 'Arrastra desde ⠿ o usa ▲ ▼ para ordenar las páginas.',
            pageSize: 'Tamaño de Página',
            pageOriginal: 'Original / Automático',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'Carta / Letter',
            orientation: 'Orientación',
            orientAuto: 'Automática',
            orientPortrait: 'Vertical (Retrato)',
            orientLandscape: 'Horizontal (Paisaje)',
            margins: 'Márgenes',
            marginDefault: 'Estándar (15 mm)',
            marginCompact: 'Compacto (8 mm)',
            marginNone: 'Sin Margen (0 mm)',
            convertBtn: 'Convertir a PDF Fiel',
            mergeBtn: 'Unir Todo en 1 PDF',
            batchBtn: 'Convertir en Lote',
            optimizeBtn: 'Optimizar y Comprimir PDF',
            converting: 'Convirtiendo archivos con fidelidad...',
            successTitle: '¡PDF generado con éxito!',
            successMeta: 'Guardado en la carpeta Descargas',
            openPdf: 'Abrir PDF',
            sharePdf: 'Compartir / Guardar',
            newConversion: 'Nueva Conversión',
            pixBadge: 'Apoyo Solidario',
            pixBadgeSub: '100% Gratis y Sin Anuncios',
            pixTitle: 'Si te gustó el sistema, invítanos un refresco 🥺',
            pixDesc: 'Apoya con QR PIX (Brasil) o billeteras internacionales.',
            pixTag: 'PIX (Brasil)',
            saveQr: 'Guardar / Compartir QR',
            qrHint: 'Escanea desde la galería en tu banco',
            intlTag: 'Apoyo Internacional',
            intlDesc: 'Tarjeta internacional, Apple Pay o Google Pay:',
            contactBtn: 'Contacto para Alianzas',
            footer: 'Preservación nativa de diseño • 100% Offline y Seguro',
            footerTitle: 'Formatos admitidos con preservación de diseño original:',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Notas y Texto (TXT, MD, NOTE)',
            badgeSheets: 'Hojas de Cálculo (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Diapositivas (PPTX, ODP)',
            badgeCode: 'Web y Código (HTML, JSON, XML, SQL)',
            badgeImages: 'Fotos e Imágenes (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'Documentos PDF (Unir, Reordenar, Optimizar e Imágenes)',
            pdfHintTitle: 'Consejo sobre PDFs:',
            pdfHintText: 'Si añade archivos PDF, puede unirlos a otros documentos o combinar múltiples PDFs en uno solo en el orden que prefiera. También puede cambiar el formato de página (A4, Carta), optimizar el tamaño o exportar páginas e imágenes.',
            fileSingular: 'archivo',
            filePlural: 'archivos',
            orderLabel: 'Orden',
            savedToast: 'Guardado en Descargas: ',
            qrSavedToast: '¡Código QR listo para compartir!'
        },
        'fr': {
            targetFormatTitle: 'Que souhaitez-vous faire avec vos PDF ?',
            targetTitleMerge: 'Organiser & Optimiser PDF',
            targetDescMerge: 'Fusionner ou compresser les PDF',
            targetTitlePageImages: 'Pages en Images (JPG / PNG)',
            targetDescPageImages: 'Convertit chaque page entière du PDF en une image nette en haute résolution',
            badgePageImages: 'Page Entière • 150 DPI',
            targetTitleExtractImages: 'Extraire les Images Intégrées',
            targetDescExtractImages: 'Extrait toutes les photos, graphiques et logos incorporés dans le PDF (ex. photo de CV)',
            badgeExtractImages: 'Photos & Logos • Sans Perte',
            labelImageFormat: 'Format de Sortie',
            optImgPng: 'PNG (Sans Perte / Net)',
            optImgJpg: 'JPG (Compact / Photo)',
            btnPageToImages: 'Convertir les Pages en Images',
            btnExtractImages: 'Extraire Photos et Logos du PDF',
            progressPageToImages: 'Rendu des pages PDF en images haute définition...',
            progressExtractImages: 'Extraction des photos, logos et graphiques incorporés au PDF...',
            successDocTitle: 'Fichier {fmt} généré avec succès !',
            openFileBtn: 'Ouvrir le Fichier',
            filesGeneratedSummary: '{count} fichiers générés ({size})',
            unsupportedFileToast: 'Format non pris en charge hors-ligne : {ext}',
            pdfRenderUnsupported: 'Le rendu des pages PDF est disponible dans l’application Android native.',
            noEmbeddedImages: 'Aucune photo ni image intégrée trouvée dans ce PDF.',
            skippedNoImagesBatchToast: '{count} PDF sans images intégrées ignoré(s).',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Convertissez Word (DOCX), Tableurs, Slides, Notes, Markdown, HTML et Images en PDF en conservant la mise en page.',
            uploadTitle: 'Appuyez pour choisir 1 ou plusieurs fichiers',
            uploadSub: 'Prend en charge DOCX, Tableurs, Slides, TXT, Markdown, Code, Images (PNG, JPG, JFIF, WEBP, SVG) et PDF',
            selectBtn: 'Choisir des Fichiers',
            addMore: 'Ajouter',
            clearAll: 'Effacer',
            modeTitle: 'Mode d’exportation :',
            mergeTitle: 'Fusionner en 1 PDF',
            mergeSub: 'Combine dans l’ordre ci-dessous',
            sepTitle: 'Fichiers séparés',
            sepSub: '1 PDF par fichier',
            reorderHint: 'Glissez la poignée ⠿ ou utilisez ▲ ▼ pour trier.',
            pageSize: 'Format de Page',
            pageOriginal: 'Original / Auto',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'Letter US',
            orientation: 'Orientation',
            orientAuto: 'Automatique',
            orientPortrait: 'Portrait (Vertical)',
            orientLandscape: 'Paysage (Horizontal)',
            margins: 'Marges',
            marginDefault: 'Standard (15 mm)',
            marginCompact: 'Compacte (8 mm)',
            marginNone: 'Sans Marge (0 mm)',
            convertBtn: 'Convertir en PDF Fidèle',
            mergeBtn: 'Fusionner en 1 PDF',
            batchBtn: 'Convertir par Lot',
            optimizeBtn: 'Optimiser et Compresser PDF',
            converting: 'Conversion haute fidélité en cours...',
            successTitle: 'PDF généré avec succès !',
            successMeta: 'Enregistré dans le dossier Téléchargements',
            openPdf: 'Ouvrir le PDF',
            sharePdf: 'Partager / Enregistrer',
            newConversion: 'Nouvelle Conversion',
            pixBadge: 'Soutien Libre',
            pixBadgeSub: '100% Gratuit & Sans Pub',
            pixTitle: 'Si vous aimez ce projet, offrez-nous un soda 🥺',
            pixDesc: 'Soutenez via PIX (Brésil) ou portefeuilles internationaux.',
            pixTag: 'PIX (Brésil)',
            saveQr: 'Partager le QR Code',
            qrHint: 'Scannez depuis la galerie bancaire',
            intlTag: 'Soutien International',
            intlDesc: 'Carte bancaire, Apple Pay ou Google Pay :',
            contactBtn: 'Contact Partenariats',
            footer: 'Mise en page préservée • 100% Hors-ligne & Sécurisé',
            footerTitle: 'Formats pris en charge avec préservation du rendu d\'origine :',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Notes & Texte (TXT, MD, NOTE)',
            badgeSheets: 'Tableurs (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Diapositives (PPTX, ODP)',
            badgeCode: 'Web & Code (HTML, JSON, XML, SQL)',
            badgeImages: 'Photos & Images (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'Documents PDF (Fusionner, Réorganiser, Optimiser & Images)',
            pdfHintTitle: 'Astuce PDF :',
            pdfHintText: 'Si vous ajoutez des fichiers PDF, vous pouvez les associer à d\'autres documents ou fusionner plusieurs PDF en un seul dans l\'ordre de votre choix. Vous pouvez aussi modifier le format de page (A4, Lettre), optimiser la taille ou exporter pages et images.',
            fileSingular: 'fichier',
            filePlural: 'fichiers',
            orderLabel: 'Ordre',
            savedToast: 'Enregistré dans Téléchargements : ',
            qrSavedToast: 'QR Code prêt à partager !'
        },
        'de': {
            targetFormatTitle: 'Was möchten Sie mit Ihren PDF-Dateien tun?',
            targetTitleMerge: 'PDF Organisieren & Optimieren',
            targetDescMerge: 'Mehrere PDFs zusammenführen oder verkleinern',
            targetTitlePageImages: 'Seiten zu Bildern (JPG / PNG)',
            targetDescPageImages: 'Konvertiert jede vollständige PDF-Seite in ein gestochen scharfes, hochauflösendes Bild',
            badgePageImages: 'Ganze Seite • 150 DPI',
            targetTitleExtractImages: 'Eingebettete Bilder extrahieren',
            targetDescExtractImages: 'Extrahiert alle im PDF eingebetteten Fotos, Grafiken und Logos (z. B. Passfoto im Lebenslauf)',
            badgeExtractImages: 'Fotos & Logos • Verlustfrei',
            labelImageFormat: 'Ausgabeformat',
            optImgPng: 'PNG (Verlustfrei / Scharf)',
            optImgJpg: 'JPG (Kompakt / Foto)',
            btnPageToImages: 'Seiten in Bilder umwandeln',
            btnExtractImages: 'Fotos und Logos aus PDF extrahieren',
            progressPageToImages: 'PDF-Seiten werden in hochauflösende Bilder gerendert...',
            progressExtractImages: 'Eingebettete Fotos, Logos und Grafiken werden aus PDF extrahiert...',
            successDocTitle: '{fmt}-Datei erfolgreich erstellt!',
            openFileBtn: 'Datei öffnen',
            filesGeneratedSummary: '{count} Dateien erstellt ({size})',
            unsupportedFileToast: 'Format offline nicht unterstützt: {ext}',
            pdfRenderUnsupported: 'Das Rendern von PDF-Seiten ist in der nativen Android-App verfügbar.',
            noEmbeddedImages: 'Keine eingebetteten Fotos oder Bilder in diesem PDF gefunden.',
            skippedNoImagesBatchToast: '{count} PDF(s) ohne eingebettete Bilder übersprungen.',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Word (DOCX), Tabellen, Folien, Notizen, Markdown, HTML und Bilder originalgetreu in PDF umwandeln.',
            uploadTitle: 'Tippen, um 1 oder mehrere Dateien zu wählen',
            uploadSub: 'Unterstützt DOCX, Tabellen, Folien, TXT, Markdown, Code, Bilder (PNG, JPG, JFIF, WEBP, SVG) und PDF',
            selectBtn: 'Dateien Auswählen',
            addMore: 'Hinzufügen',
            clearAll: 'Leeren',
            modeTitle: 'Exportmodus:',
            mergeTitle: 'In 1 PDF zusammenfügen',
            mergeSub: 'In der Reihenfolge unten verbinden',
            sepTitle: 'Einzelne PDF-Dateien',
            sepSub: '1 PDF pro Quelldatei',
            reorderHint: 'Über ⠿ ziehen oder ▲ ▼ nutzen, um Seiten zu sortieren.',
            pageSize: 'Seitengröße',
            pageOriginal: 'Original / Automatisch',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'US Letter',
            orientation: 'Ausrichtung',
            orientAuto: 'Automatisch',
            orientPortrait: 'Hochformat',
            orientLandscape: 'Querformat',
            margins: 'Seitenränder',
            marginDefault: 'Standard (15 mm)',
            marginCompact: 'Kompakt (8 mm)',
            marginNone: 'Ohne Rand (0 mm)',
            convertBtn: 'In PDF Umwandeln',
            mergeBtn: 'Alles in 1 PDF Zusammenfügen',
            batchBtn: 'Stapelverarbeitung Starten',
            optimizeBtn: 'PDF Optimieren & Komprimieren',
            converting: 'Dateien werden originalgetreu konvertiert...',
            successTitle: 'PDF erfolgreich erstellt!',
            successMeta: 'Im Ordner Downloads gespeichert',
            openPdf: 'PDF Öffnen',
            sharePdf: 'Teilen / Speichern',
            newConversion: 'Neue Konvertierung',
            pixBadge: 'Projekt Unterstützen',
            pixBadgeSub: '100% Kostenlos & Werbefrei',
            pixTitle: 'Wenn Ihnen die App gefällt, spendieren Sie uns eine Cola 🥺',
            pixDesc: 'Unterstützung per PIX oder internationale Wallets unten.',
            pixTag: 'PIX (Brasilien)',
            saveQr: 'QR-Code Teilen / Speichern',
            qrHint: 'Aus der Galerie scannen',
            intlTag: 'Internationale Unterstützung',
            intlDesc: 'Kreditkarte, Apple Pay oder Google Pay:',
            contactBtn: 'Kontakt für Partnerschaften',
            footer: 'Originalgetreues Layout • 100% Offline & Sicher',
            footerTitle: 'Unterstützte Formate mit Erhalt des Originallayouts:',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Notizen & Text (TXT, MD, NOTE)',
            badgeSheets: 'Tabellen (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Präsentationen (PPTX, ODP)',
            badgeCode: 'Web & Code (HTML, JSON, XML, SQL)',
            badgeImages: 'Fotos & Bilder (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'PDF-Dokumente (Zusammenführen, Neu ordnen, Optimieren & Bilder)',
            pdfHintTitle: 'PDF-Tipp:',
            pdfHintText: 'Wenn Sie PDF-Dateien hinzufügen, können Sie diese mit anderen Dokumenten zusammenführen oder mehrere PDFs in beliebiger Reihenfolge kombinieren. Zudem können Sie das Seitenformat (A4, Letter) anpassen, die Dateigröße optimieren oder Seiten und Bilder exportieren.',
            fileSingular: 'Datei',
            filePlural: 'Dateien',
            orderLabel: 'Position',
            savedToast: 'Gespeichert unter Downloads: ',
            qrSavedToast: 'QR-Code bereit zum Teilen!'
        },
        'ru': {
            targetFormatTitle: 'Что вы хотите сделать с PDF-файлами?',
            targetTitleMerge: 'Организовать и сжать PDF',
            targetDescMerge: 'Объединить или сжать PDF',
            targetTitlePageImages: 'Страницы в изображения (JPG / PNG)',
            targetDescPageImages: 'Преобразует каждую страницу PDF в четкое изображение высокого разрешения',
            badgePageImages: 'Вся страница • 150 DPI',
            targetTitleExtractImages: 'Извлечь встроенные изображения',
            targetDescExtractImages: 'Извлекает все фотографии, графику и логотипы, встроенные в PDF (например, фото из резюме)',
            badgeExtractImages: 'Фото и логотипы • Без потерь',
            labelImageFormat: 'Формат вывода',
            optImgPng: 'PNG (Без потерь / Чёткий)',
            optImgJpg: 'JPG (Компактный / Фото)',
            btnPageToImages: 'Конвертировать страницы в изображения',
            btnExtractImages: 'Извлечь фото и графику из PDF',
            progressPageToImages: 'Рендеринг страниц PDF в изображения высокого разрешения...',
            progressExtractImages: 'Извлечение встроенных фото, логотипов и графики из PDF...',
            successDocTitle: 'Файл {fmt} успешно создан!',
            openFileBtn: 'Открыть файл',
            filesGeneratedSummary: 'Создано файлов: {count} ({size})',
            unsupportedFileToast: 'Формат не поддерживается оффлайн: {ext}',
            pdfRenderUnsupported: 'Рендеринг страниц PDF доступен в нативном приложении Android.',
            noEmbeddedImages: 'В этом PDF не найдены встроенные фото или изображения.',
            skippedNoImagesBatchToast: 'Пропущено PDF без встроенных изображений: {count}.',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Конвертируйте Word (DOCX), таблицы, слайды, заметки, Markdown, HTML и изображения в PDF с сохранением форматирования.',
            uploadTitle: 'Нажмите для выбора 1 или нескольких файлов',
            uploadSub: 'Поддерживает DOCX, таблицы, слайды, TXT, Markdown, код, изображения (PNG, JPG, JFIF, WEBP, SVG) и PDF',
            selectBtn: 'Выбрать файлы',
            addMore: 'Добавить',
            clearAll: 'Очистить',
            modeTitle: 'Режим экспорта:',
            mergeTitle: 'Объединить в 1 PDF',
            mergeSub: 'Слияние в указанном ниже порядке',
            sepTitle: 'Отдельные файлы',
            sepSub: '1 PDF для каждого файла',
            reorderHint: 'Перетащите за ⠿ или нажмите ▲ ▼ для изменения порядка.',
            pageSize: 'Размер страницы',
            pageOriginal: 'Оригинал / Авто',
            pageA4: 'A4 (210 × 297 мм)',
            pageLetter: 'Letter',
            orientation: 'Ориентация',
            orientAuto: 'Автоматическая',
            orientPortrait: 'Книжная',
            orientLandscape: 'Альбомная',
            margins: 'Поля',
            marginDefault: 'Стандартные (15 мм)',
            marginCompact: 'Узкие (8 мм)',
            marginNone: 'Без полей (0 мм)',
            convertBtn: 'Конвертировать в PDF',
            mergeBtn: 'Объединить всё в 1 PDF',
            batchBtn: 'Пакетная конвертация',
            optimizeBtn: 'Сжать и оптимизировать PDF',
            converting: 'Конвертация файлов с сохранением макета...',
            successTitle: 'PDF успешно создан!',
            successMeta: 'Сохранено в папку Загрузки (Downloads)',
            openPdf: 'Открыть PDF',
            sharePdf: 'Поделиться',
            newConversion: 'Новая конвертация',
            pixBadge: 'Поддержка проекта',
            pixBadgeSub: '100% бесплатно и без рекламы',
            pixTitle: 'Если вам нравится проект, угостите нас колой 🥺',
            pixDesc: 'Поддержите через PIX или международные кошельки ниже.',
            pixTag: 'PIX (Бразилия)',
            saveQr: 'Сохранить QR-код',
            qrHint: 'Сканируйте из галереи в приложении банка',
            intlTag: 'Международная поддержка',
            intlDesc: 'Карта, Apple Pay или Google Pay:',
            contactBtn: 'Сотрудничество',
            footer: 'Сохранение макета • 100% оффлайн и безопасно',
            footerTitle: 'Поддерживаемые форматы с сохранением макета:',
            badgeWord: 'Word (DOCX, RTF, ODT)',
            badgeNotes: 'Заметки и Текст (TXT, MD, NOTE)',
            badgeSheets: 'Таблицы (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'Презентации (PPTX, ODP)',
            badgeCode: 'Веб и Код (HTML, JSON, XML, SQL)',
            badgeImages: 'Фото и Изображения (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'PDF-документы (Объединение, Сортировка, Оптимизация и Изображения)',
            pdfHintTitle: 'Совет по PDF:',
            pdfHintText: 'При добавлении файлов PDF вы можете объединять их с другими документами или соединять несколько PDF в один в желаемом порядке. Также можно изменить формат страницы (A4, Letter), сжать файл или экспортировать страницы и изображения.',
            fileSingular: 'файл',
            filePlural: 'файлов',
            orderLabel: 'Позиция',
            savedToast: 'Сохранено в Загрузки: ',
            qrSavedToast: 'QR-код готов к отправке!'
        },
        'zh-CN': {
            targetFormatTitle: '您希望如何处理这些 PDF 文件？',
            targetTitleMerge: '整理并优化 PDF',
            targetDescMerge: '合并多个 PDF 或压缩文件体积',
            targetTitlePageImages: 'PDF 页面转图片 (JPG / PNG)',
            targetDescPageImages: '将 PDF 的每一完整页面转换为清晰的高分辨率图像',
            badgePageImages: '完整页面 • 150 DPI',
            targetTitleExtractImages: '提取内嵌图像与照片',
            targetDescExtractImages: '提取 PDF 内部嵌入的所有照片、图表和徽标（如简历中的个人头像）',
            badgeExtractImages: '照片与徽标 • 无损原画',
            labelImageFormat: '输出格式',
            optImgPng: 'PNG（无损 / 清晰）',
            optImgJpg: 'JPG（紧凑 / 照片）',
            btnPageToImages: '将页面转换为高画质图片',
            btnExtractImages: '提取 PDF 内嵌照片与图片',
            progressPageToImages: '正在将 PDF 页面渲染为高分辨率图像...',
            progressExtractImages: '正在提取 PDF 中内嵌的照片、徽标与图形...',
            successDocTitle: '{fmt} 文件生成成功！',
            openFileBtn: '打开文件',
            filesGeneratedSummary: '已生成 {count} 个文件 ({size})',
            unsupportedFileToast: '离线模式不支持此格式：{ext}',
            pdfRenderUnsupported: 'PDF 页面渲染仅在原生 Android 应用中可用。',
            noEmbeddedImages: '此 PDF 中未找到内嵌照片或图片。',
            skippedNoImagesBatchToast: '已跳过 {count} 个不含内嵌图像的 PDF。',
            afdianBtn: '⚡ Afdian (爱发电)',
            subtitle: '将 Word (DOCX)、表格、幻灯片、笔记、Markdown、HTML 和图片转换为 PDF，100% 保留原始排版。',
            uploadTitle: '点击选择 1 个或多个文件',
            uploadSub: '支持 DOCX、表格、幻灯片、TXT、Markdown、代码、图片 (PNG, JPG, JFIF, WEBP, SVG) 及 PDF',
            selectBtn: '选择文件',
            addMore: '添加更多',
            clearAll: '清空',
            modeTitle: '导出模式：',
            mergeTitle: '合并为 1 个 PDF',
            mergeSub: '按以下顺序合并所有文件',
            sepTitle: '保持独立文件',
            sepSub: '每个文件生成 1 个 PDF',
            reorderHint: '按住 ⠿ 拖动或点击 ▲ ▼ 调整页面顺序。',
            pageSize: '页面大小',
            pageOriginal: '原始 / 自动',
            pageA4: 'A4 (210 × 297 毫米)',
            pageLetter: '信纸 (Letter)',
            orientation: '页面方向',
            orientAuto: '自动',
            orientPortrait: '纵向 (Portrait)',
            orientLandscape: '横向 (Landscape)',
            margins: '页边距',
            marginDefault: '标准 (15 毫米)',
            marginCompact: '紧凑 (8 毫米)',
            marginNone: '无边距 (0 毫米)',
            convertBtn: '高保真转换为 PDF',
            mergeBtn: '全部合并为 1 个 PDF',
            batchBtn: '批量转换文件',
            optimizeBtn: '优化并压缩 PDF',
            converting: '正在高保真转换文件...',
            successTitle: 'PDF 生成成功！',
            successMeta: '已保存至设备 Downloads 文件夹',
            openPdf: '打开 PDF',
            sharePdf: '分享 / 保存',
            newConversion: '新的转换',
            pixBadge: '开源支持',
            pixBadgeSub: '100% 免费且无广告',
            pixTitle: '如果喜欢本系统，请我们喝杯可乐吧 🥺',
            pixDesc: '通过下方 PIX 二维码或国际钱包支持我们。',
            pixTag: 'PIX (巴西)',
            saveQr: '保存 / 分享二维码',
            qrHint: '在银行应用中从相册扫码',
            intlTag: '国际支持',
            intlDesc: '支持国际卡、Apple Pay 或 Google Pay：',
            contactBtn: '合作联系',
            footer: '原生排版保留 • 100% 离线安全运行',
            footerTitle: '支持保留原貌的格式列表：',
            badgeWord: 'Word 文档 (DOCX, RTF, ODT)',
            badgeNotes: '备忘录与文本 (TXT, MD, NOTE)',
            badgeSheets: '电子表格 (XLSX, XLS, CSV, ODS)',
            badgeSlides: '幻灯片演示 (PPTX, ODP)',
            badgeCode: '网页与代码 (HTML, JSON, XML, SQL)',
            badgeImages: '照片与图像 (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'PDF 文档 (合并、重排、压缩与图像)',
            pdfHintTitle: 'PDF 技巧：',
            pdfHintText: '若添加 PDF 文件，您可以将其与其他格式文档合并，或将多个 PDF 按任意顺序拼合成一份。您还可以调整页面规格（A4、Letter信纸）、压缩优化文件体积，或导出页面与内嵌图像。',
            fileSingular: '个文件',
            filePlural: '个文件',
            orderLabel: '顺序',
            savedToast: '已保存至下载目录：',
            qrSavedToast: '二维码已准备就绪！'
        },
        'ja': {
            targetFormatTitle: 'PDFファイルをどのように処理しますか？',
            targetTitleMerge: 'PDFの整理と最適化',
            targetDescMerge: '複数のPDFを結合または容量削減',
            targetTitlePageImages: 'ページ全体を画像に変換 (JPG / PNG)',
            targetDescPageImages: 'PDFの各ページ全体を高解像度の鮮明な画像に変換します',
            badgePageImages: 'ページ全体 • 150 DPI',
            targetTitleExtractImages: '埋め込み画像を抽出',
            targetDescExtractImages: 'PDF内の写真、図表、ロゴなどの埋め込み画像をすべて抽出します（履歴書の顔写真など）',
            badgeExtractImages: '写真・ロゴ • 無劣化抽出',
            labelImageFormat: '出力形式',
            optImgPng: 'PNG（無劣化 / 鮮明）',
            optImgJpg: 'JPG（軽量 / 写真向け）',
            btnPageToImages: 'ページを画像に変換',
            btnExtractImages: '埋め込み写真・ロゴを抽出',
            progressPageToImages: 'PDFページを高解像度画像にレンダリング中...',
            progressExtractImages: 'PDFに埋め込まれた写真、ロゴ、グラフィックを抽出中...',
            successDocTitle: '{fmt} ファイルの作成が完了しました！',
            openFileBtn: 'ファイルを開く',
            filesGeneratedSummary: '{count} 件のファイルを生成しました ({size})',
            unsupportedFileToast: 'オフライン非対応の形式です: {ext}',
            pdfRenderUnsupported: 'PDFページのレンダリングはAndroidネイティブアプリで利用できます。',
            noEmbeddedImages: 'このPDFには埋め込み写真や画像が見つかりませんでした。',
            skippedNoImagesBatchToast: '埋め込み画像のない PDF {count} 件をスキップしました。',
            afdianBtn: '⚡ Afdian',
            subtitle: 'Word (DOCX)、表計算、スライド、メモ、Markdown、HTML、画像を元のレイアウトを保ったままPDFに変換します。',
            uploadTitle: 'タップして1つまたは複数のファイルを選択',
            uploadSub: 'DOCX、表計算、スライド、TXT、Markdown、コード、画像 (PNG, JPG, JFIF, WEBP, SVG)、PDF対応',
            selectBtn: 'ファイルを選択',
            addMore: '追加',
            clearAll: 'クリア',
            modeTitle: '出力モード：',
            mergeTitle: '1つのPDFに結合',
            mergeSub: '下の順序で1つにまとめます',
            sepTitle: '個別ファイルとして出力',
            sepSub: 'ファイルごとにPDFを作成',
            reorderHint: '⠿ をドラッグするか ▲ ▼ ボタンで順序を変更できます。',
            pageSize: 'ページサイズ',
            pageOriginal: 'オリジナル / 自動',
            pageA4: 'A4 (210 × 297 mm)',
            pageLetter: 'レター (Letter)',
            orientation: 'ページの向き',
            orientAuto: '自動',
            orientPortrait: '縦向き (Portrait)',
            orientLandscape: '横向き (Landscape)',
            margins: '余白',
            marginDefault: '標準 (15 mm)',
            marginCompact: '狭い (8 mm)',
            marginNone: '余白なし (0 mm)',
            convertBtn: '高精度PDFに変換',
            mergeBtn: 'すべて1つのPDFに結合',
            batchBtn: '一括PDF変換',
            optimizeBtn: 'PDFを最適化・圧縮',
            converting: '元の書式を保持して変換中...',
            successTitle: 'PDFの作成が完了しました！',
            successMeta: '端末のダウンロードフォルダに保存されました',
            openPdf: 'PDFを開く',
            sharePdf: '共有 / 保存',
            newConversion: '新しい変換',
            pixBadge: 'コミュニティ支援',
            pixBadgeSub: '100% 無料・広告なし',
            pixTitle: '気に入っていただけたらコーラを1本ご馳走してください 🥺',
            pixDesc: 'PIX QRコードまたは国際ウォレットから支援できます。',
            pixTag: 'PIX (ブラジル)',
            saveQr: 'QRコードを保存・共有',
            qrHint: '銀行アプリでライブラリから読み取り',
            intlTag: '国際サポート',
            intlDesc: 'クレジットカード、Apple Pay、Google Pay：',
            contactBtn: 'パートナーシップのお問い合わせ',
            footer: 'ネイティブ書式保持 • 100% オフライン＆安全',
            footerTitle: '元のレイアウトを保持して変換可能な形式：',
            badgeWord: 'Word文書 (DOCX, RTF, ODT)',
            badgeNotes: 'メモ＆テキスト (TXT, MD, NOTE)',
            badgeSheets: 'スプレッドシート (XLSX, XLS, CSV, ODS)',
            badgeSlides: 'プレゼンテーション (PPTX, ODP)',
            badgeCode: 'Web＆コード (HTML, JSON, XML, SQL)',
            badgeImages: '写真＆画像 (PNG, JPG, JFIF, WEBP, SVG, GIF, BMP, ICO)',
            badgePdf: 'PDF文書 (結合・並び替え・軽量化・画像抽出)',
            pdfHintTitle: 'PDF活用のヒント：',
            pdfHintText: 'PDFファイルを追加した場合、他の形式の文書と結合したり、複数のPDFを自由な順序で1つにまとめることができます。また、ページサイズ（A4、レター）の変更、最適化、ページや画像の書き出しも行えます。',
            fileSingular: 'ファイル',
            filePlural: 'ファイル',
            orderLabel: '順序',
            savedToast: 'ダウンロードに保存しました: ',
            qrSavedToast: 'QRコードの共有準備ができました！'
        }
    };

    // 2. Estado da Aplicação
    let currentLang = 'pt-BR';
    let currentTheme = 'auto'; // 'auto' | 'dark' | 'light'
    let selectedPdfAction = 'optimize_merge';
    let selectedFiles = []; // Array de File objects nativos
    let outputMode = 'merge'; // 'merge' | 'separate'
    let generatedResults = []; // Array de { fileName, base64, size, savedPath }
    let dragSourceIndex = null;
    let successScreenTimer = null;

    const SUPPORTED_EXTENSIONS = new Set([
        'docx', 'rtf', 'odt',
        'xlsx', 'xls', 'ods', 'csv',
        'pptx', 'odp',
        'txt', 'note', 'log', 'md',
        'html', 'htm', 'json', 'xml', 'sql', 'js', 'py', 'css',
        'png', 'jpg', 'jpeg', 'jpe', 'jfif', 'pjpeg', 'pjp', 'webp', 'svg', 'bmp', 'dib', 'gif', 'ico',
        'pdf'
    ]);

    // 3. Elementos DOM
    const el = {
        langSelect: document.getElementById('languageSelect'),
        appSubtitle: document.getElementById('appSubtitle'),
        gitStarBtn: document.getElementById('gitStarBtn'),
        mobileFileInput: document.getElementById('mobileFileInput'),
        uploadArea: document.getElementById('uploadArea'),
        uploadText: document.getElementById('uploadText'),
        uploadSubtext: document.getElementById('uploadSubtext'),
        selectFileBtn: document.getElementById('selectFileBtn'),
        selectFileBtnText: document.getElementById('selectFileBtnText'),
        fileManager: document.getElementById('fileManager'),
        fileCountBadge: document.getElementById('fileCountBadge'),
        fileTotalSize: document.getElementById('fileTotalSize'),
        addMoreFilesBtn: document.getElementById('addMoreFilesBtn'),
        addMoreFilesBtnText: document.getElementById('addMoreFilesBtnText'),
        clearAllFilesBtn: document.getElementById('clearAllFilesBtn'),
        clearAllFilesBtnText: document.getElementById('clearAllFilesBtnText'),
        outputModeSelector: document.getElementById('outputModeSelector'),
        outputModeTitle: document.getElementById('outputModeTitle'),
        labelModeMerge: document.getElementById('labelModeMerge'),
        labelModeSeparate: document.getElementById('labelModeSeparate'),
        modeMergeRadio: document.getElementById('modeMergeRadio'),
        modeSeparateRadio: document.getElementById('modeSeparateRadio'),
        modeMergeTitle: document.getElementById('modeMergeTitle'),
        modeMergeSub: document.getElementById('modeMergeSub'),
        modeSeparateTitle: document.getElementById('modeSeparateTitle'),
        modeSeparateSub: document.getElementById('modeSeparateSub'),
        reorderHintBanner: document.getElementById('reorderHintBanner'),
        reorderHintText: document.getElementById('reorderHintText'),
        fileListScrollable: document.getElementById('fileListScrollable'),
        conversionOptions: document.getElementById('conversionOptions'),
        labelPageSize: document.getElementById('labelPageSize'),
        pageSizeSelect: document.getElementById('pageSizeSelect'),
        optPageOriginal: document.getElementById('optPageOriginal'),
        optPageA4: document.getElementById('optPageA4'),
        optPageLetter: document.getElementById('optPageLetter'),
        labelOrientation: document.getElementById('labelOrientation'),
        orientationSelect: document.getElementById('orientationSelect'),
        optOrientAuto: document.getElementById('optOrientAuto'),
        optOrientPortrait: document.getElementById('optOrientPortrait'),
        optOrientLandscape: document.getElementById('optOrientLandscape'),
        labelMargin: document.getElementById('labelMargin'),
        marginSelect: document.getElementById('marginSelect'),
        optMarginDefault: document.getElementById('optMarginDefault'),
        optMarginCompact: document.getElementById('optMarginCompact'),
        optMarginNone: document.getElementById('optMarginNone'),
        actions: document.getElementById('actions'),
        convertBtn: document.getElementById('convertBtn'),
        convertBtnText: document.getElementById('convertBtnText'),
        optimizeBtn: document.getElementById('optimizeBtn'),
        optimizeBtnText: document.getElementById('optimizeBtnText'),
        progressContainer: document.getElementById('progressContainer'),
        progressFill: document.getElementById('progressFill'),
        progressText: document.getElementById('progressText'),
        successMessage: document.getElementById('successMessage'),
        successTitle: document.getElementById('successTitle'),
        successMeta: document.getElementById('successMeta'),
        successDetails: document.getElementById('successDetails'),
        generatedFilesList: document.getElementById('generatedFilesList'),
        openPdfBtn: document.getElementById('openPdfBtn'),
        openPdfBtnText: document.getElementById('openPdfBtnText'),
        sharePdfBtn: document.getElementById('sharePdfBtn'),
        sharePdfBtnText: document.getElementById('sharePdfBtnText'),
        newConversionBtn: document.getElementById('newConversionBtn'),
        newConversionBtnText: document.getElementById('newConversionBtnText'),
        pixBadge: document.getElementById('pixBadge'),
        pixBadgeSub: document.getElementById('pixBadgeSub'),
        pixCardTitle: document.getElementById('pixCardTitle'),
        pixCardDesc: document.getElementById('pixCardDesc'),
        pixMethodTag: document.getElementById('pixMethodTag'),
        saveQrBtn: document.getElementById('saveQrBtn'),
        saveQrBtnText: document.getElementById('saveQrBtnText'),
        pixQrHint: document.getElementById('pixQrHint'),
        intlSupportTag: document.getElementById('intlSupportTag'),
        intlDesc: document.getElementById('intlDesc'),
        openBmcBtn: document.getElementById('openBmcBtn'),
        openKofiBtn: document.getElementById('openKofiBtn'),
        openAfdianBtn: document.getElementById('openAfdianBtn'),
        openAfdianBtnText: document.getElementById('openAfdianBtnText'),
        contactPartnershipBtn: document.getElementById('contactPartnershipBtn'),
        contactPartnershipText: document.getElementById('contactPartnershipText'),
        footerText: document.getElementById('footerText'),
        footerTitle: document.getElementById('footerTitle'),
        badgeWord: document.getElementById('badgeWord'),
        badgeNotes: document.getElementById('badgeNotes'),
        badgeSheets: document.getElementById('badgeSheets'),
        badgeSlides: document.getElementById('badgeSlides'),
        badgeCode: document.getElementById('badgeCode'),
        badgeImages: document.getElementById('badgeImages'),
        badgePdf: document.getElementById('badgePdf'),
        pdfHintTitle: document.getElementById('pdfHintTitle'),
        pdfHintText: document.getElementById('pdfHintText'),
        mobileToast: document.getElementById('mobileToast'),
        themeToggleBtn: document.getElementById('themeToggleBtn'),
        themeIcon: document.getElementById('themeIcon'),
        pdfTargetSelector: document.getElementById('pdfTargetSelector'),
        targetFormatTitle: document.getElementById('targetFormatTitle'),
        imageSubOptions: document.getElementById('imageSubOptions'),
        labelImageFormat: document.getElementById('labelImageFormat'),
        imageFormatSelect: document.getElementById('imageFormatSelect'),
        optImgPng: document.getElementById('optImgPng'),
        optImgJpg: document.getElementById('optImgJpg')
    };

    // Gerenciador de Temas Mobile (Auto / Escuro / Claro)
    function initTheme() {
        let saved = 'auto';
        try {
            saved = localStorage.getItem('uniconversor_mobile_theme')
                || localStorage.getItem('pdfconverter_mobile_theme')
                || 'auto';
        } catch (_) {}
        setTheme(saved, false);

        const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
        mediaDark.addEventListener('change', () => {
            if (currentTheme === 'auto') {
                applyThemeClasses('auto');
            }
        });

        if (el.themeToggleBtn) {
            el.themeToggleBtn.addEventListener('click', () => {
                const next = currentTheme === 'auto' ? 'dark' : (currentTheme === 'dark' ? 'light' : 'auto');
                setTheme(next, true);
            });
        }
    }

    function setTheme(theme, save = true) {
        currentTheme = theme;
        if (save) {
            try { localStorage.setItem('uniconversor_mobile_theme', theme); } catch (_) {}
        }
        applyThemeClasses(theme);
    }

    function applyThemeClasses(theme) {
        if (theme === 'auto') {
            const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
            if (el.themeIcon) el.themeIcon.textContent = '🌓';
        } else if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (el.themeIcon) el.themeIcon.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            if (el.themeIcon) el.themeIcon.textContent = '☀️';
        }
    }

    function updateMobileContextualPanels() {
        const hasPdf = selectedFiles.some(f => getFileExtension(f.name) === 'pdf');
        if (hasPdf) {
            if (el.pdfTargetSelector) el.pdfTargetSelector.classList.remove('hidden');
            if (selectedPdfAction === 'optimize_merge') {
                if (el.conversionOptions) el.conversionOptions.classList.remove('hidden');
            } else {
                if (el.conversionOptions) el.conversionOptions.classList.add('hidden');
            }

            if (selectedPdfAction === 'to_page_images') {
                if (el.imageSubOptions) el.imageSubOptions.classList.remove('hidden');
            } else {
                if (el.imageSubOptions) el.imageSubOptions.classList.add('hidden');
            }
        } else {
            if (el.pdfTargetSelector) el.pdfTargetSelector.classList.add('hidden');
            if (el.conversionOptions) el.conversionOptions.classList.remove('hidden');
            if (el.imageSubOptions) el.imageSubOptions.classList.add('hidden');
        }

        const showMultiMergeControls = selectedFiles.length > 1 && (!hasPdf || selectedPdfAction === 'optimize_merge');
        if (el.outputModeSelector) el.outputModeSelector.classList.toggle('hidden', !showMultiMergeControls);
        if (el.reorderHintBanner) el.reorderHintBanner.classList.toggle('hidden', !showMultiMergeControls);
    }

    // 4. Utilitários e Ponte Nativa (Android / iOS / Web)
    function showToast(msg) {
        if (!el.mobileToast) return;
        el.mobileToast.textContent = msg;
        el.mobileToast.classList.remove('hidden');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => {
            el.mobileToast.classList.add('hidden');
        }, 3200);
    }

    function openExternalUrl(url) {
        if (window.AndroidBridge && typeof window.AndroidBridge.openExternalUrl === 'function') {
            window.AndroidBridge.openExternalUrl(url);
        } else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iOSBridge) {
            window.webkit.messageHandlers.iOSBridge.postMessage({ action: 'openUrl', url: url });
        } else {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }

    function uint8ToBase64(bytes) {
        let binary = '';
        const chunkSize = 0x8000;
        for (let i = 0; i < bytes.length; i += chunkSize) {
            const chunk = bytes.subarray(i, i + chunkSize);
            binary += String.fromCharCode.apply(null, chunk);
        }
        return btoa(binary);
    }

    function base64ToUint8(b64) {
        const clean = String(b64 || '').replace(/^data:[^;]+;base64,/, '');
        const binary = atob(clean);
        const out = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            out[i] = binary.charCodeAt(i);
        }
        return out;
    }

    function savePdfToDevice(base64Data, fileName) {
        if (window.AndroidBridge && typeof window.AndroidBridge.savePdfToDownloads === 'function') {
            const res = window.AndroidBridge.savePdfToDownloads(base64Data, fileName);
            if (typeof res === 'string' && res.startsWith('ERROR:')) {
                throw new Error(res.slice(6) || 'Falha ao salvar PDF');
            }
            return res;
        }
        if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iOSBridge) {
            window.webkit.messageHandlers.iOSBridge.postMessage({
                action: 'savePdf',
                base64: base64Data,
                fileName: fileName
            });
            return 'iOS Files / ' + fileName;
        }
        const byteChars = atob(base64Data);
        const byteNumbers = new Array(byteChars.length);
        for (let i = 0; i < byteChars.length; i++) {
            byteNumbers[i] = byteChars.charCodeAt(i);
        }
        const blob = new Blob([new Uint8Array(byteNumbers)], { type: 'application/pdf' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
        link.remove();
        return 'Downloads/' + fileName;
    }

    function saveFileToDevice(base64Data, fileName, mimeType) {
        if (window.AndroidBridge && typeof window.AndroidBridge.saveFileToDownloads === 'function') {
            const res = window.AndroidBridge.saveFileToDownloads(base64Data, fileName, mimeType || 'application/octet-stream');
            if (typeof res === 'string' && res.startsWith('ERROR:')) {
                throw new Error(res.slice(6) || 'Falha ao salvar arquivo');
            }
            return res;
        }
        if (window.AndroidBridge && typeof window.AndroidBridge.savePdfToDownloads === 'function') {
            const res = window.AndroidBridge.savePdfToDownloads(base64Data, fileName);
            if (typeof res === 'string' && res.startsWith('ERROR:')) {
                throw new Error(res.slice(6) || 'Falha ao salvar arquivo');
            }
            return res;
        }
        if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iOSBridge) {
            window.webkit.messageHandlers.iOSBridge.postMessage({
                action: 'saveFile',
                base64: base64Data,
                fileName: fileName,
                mimeType: mimeType || 'application/octet-stream'
            });
            return 'iOS Files / ' + fileName;
        }
        const byteChars = atob(base64Data);
        const byteNumbers = new Array(byteChars.length);
        for (let i = 0; i < byteChars.length; i++) {
            byteNumbers[i] = byteChars.charCodeAt(i);
        }
        const blob = new Blob([new Uint8Array(byteNumbers)], { type: mimeType || 'application/octet-stream' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
        link.remove();
        return 'Downloads/' + fileName;
    }

    function openPdfOnDevice(base64Data, fileName) {
        if (window.AndroidBridge && typeof window.AndroidBridge.openPdfFile === 'function') {
            window.AndroidBridge.openPdfFile(base64Data, fileName);
            return;
        }
        if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iOSBridge) {
            window.webkit.messageHandlers.iOSBridge.postMessage({
                action: 'openPdf',
                base64: base64Data,
                fileName: fileName
            });
            return;
        }
        saveFileToDevice(base64Data, fileName);
    }

    function sharePdfOnDevice(base64Data, fileName) {
        if (window.AndroidBridge && typeof window.AndroidBridge.sharePdfFile === 'function') {
            window.AndroidBridge.sharePdfFile(base64Data, fileName);
            return;
        }
        if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iOSBridge) {
            window.webkit.messageHandlers.iOSBridge.postMessage({
                action: 'sharePdf',
                base64: base64Data,
                fileName: fileName
            });
            return;
        }
        const saved = saveFileToDevice(base64Data, fileName);
        const t = I18N[currentLang] || I18N['pt-BR'];
        showToast(t.savedToast + saved);
    }

    // 5. Detecção e Aplicação de Idioma
    function detectInitialLanguage() {
        try {
            const saved = localStorage.getItem('uniconversor_mobile_lang')
                || localStorage.getItem('pdfconverter_mobile_lang');
            if (saved && I18N[saved]) return saved;
        } catch (_) {}
        const nav = (navigator.language || 'pt-BR').trim();
        if (I18N[nav]) return nav;
        const lower = nav.toLowerCase();
        if (lower.startsWith('pt-pt')) return 'pt-PT';
        if (lower.startsWith('pt')) return 'pt-BR';
        if (lower.startsWith('es')) return 'es';
        if (lower.startsWith('fr')) return 'fr';
        if (lower.startsWith('de')) return 'de';
        if (lower.startsWith('ru')) return 'ru';
        if (lower.startsWith('zh')) return 'zh-CN';
        if (lower.startsWith('ja')) return 'ja';
        return 'en';
    }

    function applyLanguage(lang) {
        currentLang = I18N[lang] ? lang : 'pt-BR';
        const t = I18N[currentLang];
        document.documentElement.lang = currentLang;
        if (el.langSelect) el.langSelect.value = currentLang;

        if (el.appSubtitle) el.appSubtitle.textContent = t.subtitle;
        if (el.uploadText) el.uploadText.textContent = t.uploadTitle;
        if (el.uploadSubtext) el.uploadSubtext.textContent = t.uploadSub;
        el.selectFileBtnText.textContent = t.selectBtn;
        el.addMoreFilesBtnText.textContent = t.addMore;
        el.clearAllFilesBtnText.textContent = t.clearAll;
        el.outputModeTitle.textContent = t.modeTitle;
        el.modeMergeTitle.textContent = t.mergeTitle;
        el.modeMergeSub.textContent = t.mergeSub;
        el.modeSeparateTitle.textContent = t.sepTitle;
        el.modeSeparateSub.textContent = t.sepSub;
        el.reorderHintText.textContent = t.reorderHint;
        el.labelPageSize.textContent = t.pageSize;
        el.optPageOriginal.textContent = t.pageOriginal;
        el.optPageA4.textContent = t.pageA4;
        el.optPageLetter.textContent = t.pageLetter;
        el.labelOrientation.textContent = t.orientation;
        el.optOrientAuto.textContent = t.orientAuto;
        el.optOrientPortrait.textContent = t.orientPortrait;
        el.optOrientLandscape.textContent = t.orientLandscape;
        el.labelMargin.textContent = t.margins;
        el.optMarginDefault.textContent = t.marginDefault;
        el.optMarginCompact.textContent = t.marginCompact;
        el.optMarginNone.textContent = t.marginNone;
        el.optimizeBtnText.textContent = t.optimizeBtn;
        el.progressText.textContent = t.converting;
        el.successTitle.textContent = t.successTitle;
        el.successMeta.textContent = t.successMeta;
        el.openPdfBtnText.textContent = t.openPdf;
        el.sharePdfBtnText.textContent = t.sharePdf;
        el.newConversionBtnText.textContent = t.newConversion;
        el.pixBadge.textContent = t.pixBadge;
        el.pixBadgeSub.textContent = t.pixBadgeSub;
        el.pixCardTitle.textContent = t.pixTitle;
        el.pixCardDesc.textContent = t.pixDesc;
        el.pixMethodTag.textContent = t.pixTag;
        el.saveQrBtnText.textContent = t.saveQr;
        el.pixQrHint.textContent = t.qrHint;
        el.intlSupportTag.textContent = t.intlTag;
        el.intlDesc.textContent = t.intlDesc;
        if (el.openAfdianBtnText) el.openAfdianBtnText.textContent = t.afdianBtn;
        el.contactPartnershipText.textContent = t.contactBtn;
        el.footerText.textContent = t.footer;
        if (el.footerTitle) el.footerTitle.textContent = t.footerTitle;
        if (el.badgeWord) el.badgeWord.textContent = t.badgeWord;
        if (el.badgeNotes) el.badgeNotes.textContent = t.badgeNotes;
        if (el.badgeSheets) el.badgeSheets.textContent = t.badgeSheets;
        if (el.badgeSlides) el.badgeSlides.textContent = t.badgeSlides;
        if (el.badgeCode) el.badgeCode.textContent = t.badgeCode;
        if (el.badgeImages) el.badgeImages.textContent = t.badgeImages;
        if (el.badgePdf) el.badgePdf.textContent = t.badgePdf;
        if (el.pdfHintTitle) el.pdfHintTitle.textContent = t.pdfHintTitle;
        if (el.pdfHintText) el.pdfHintText.textContent = t.pdfHintText;

        if (el.labelImageFormat) el.labelImageFormat.textContent = t.labelImageFormat;
        if (el.optImgPng) el.optImgPng.textContent = t.optImgPng;
        if (el.optImgJpg) el.optImgJpg.textContent = t.optImgJpg;

        if (el.targetFormatTitle) el.targetFormatTitle.textContent = t.targetFormatTitle;
        const setElemText = (id, txt) => { const elem = document.getElementById(id); if (elem && txt) elem.textContent = txt; };
        setElemText('targetTitleMerge', t.targetTitleMerge);
        setElemText('targetDescMerge', t.targetDescMerge);
        setElemText('badgePageImages', t.badgePageImages);
        setElemText('targetTitlePageImages', t.targetTitlePageImages);
        setElemText('targetDescPageImages', t.targetDescPageImages);
        setElemText('badgeExtractImages', t.badgeExtractImages);
        setElemText('targetTitleExtractImages', t.targetTitleExtractImages);
        setElemText('targetDescExtractImages', t.targetDescExtractImages);

        updateConvertButtonLabel();
        if (selectedFiles.length > 0) {
            renderFileQueue();
        }
    }

    function updateConvertButtonLabel() {
        const t = I18N[currentLang] || I18N['pt-BR'];
        const hasPdf = selectedFiles.some(f => getFileExtension(f.name) === 'pdf');
        if (hasPdf && selectedPdfAction !== 'optimize_merge') {
            if (selectedPdfAction === 'to_page_images') el.convertBtnText.textContent = t.btnPageToImages;
            else if (selectedPdfAction === 'to_extracted_images') el.convertBtnText.textContent = t.btnExtractImages;
            return;
        }

        if (selectedFiles.length > 1) {
            el.convertBtnText.textContent = outputMode === 'merge' ? t.mergeBtn : t.batchBtn;
        } else {
            el.convertBtnText.textContent = t.convertBtn;
        }
    }

    // 6. Gerenciamento de Arquivos e Reordenação Tátil
    function formatBytes(bytes) {
        if (!bytes || bytes <= 0) return '0 KB';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(2) + ' MB';
    }

    function getFileExtension(fileName) {
        const parts = (fileName || '').split('.');
        return parts.length > 1 ? parts.pop().toLowerCase() : '';
    }

    function getBadgeStyle(ext) {
        if (['docx', 'rtf', 'odt'].includes(ext)) return { label: ext.toUpperCase(), cls: 'ext-word' };
        if (['xlsx', 'xls', 'ods', 'csv'].includes(ext)) return { label: ext.toUpperCase(), cls: 'ext-sheet' };
        if (['pptx', 'odp'].includes(ext)) return { label: ext.toUpperCase(), cls: 'ext-slide' };
        if (ext === 'pdf') return { label: 'PDF', cls: 'ext-pdf' };
        if (['png', 'jpg', 'jpeg', 'jpe', 'jfif', 'pjpeg', 'pjp', 'webp', 'svg', 'bmp', 'dib', 'gif', 'ico'].includes(ext)) return { label: ext.toUpperCase().slice(0, 4), cls: 'ext-img' };
        if (['html', 'htm', 'json', 'xml', 'sql', 'js', 'py', 'css'].includes(ext)) return { label: ext.toUpperCase(), cls: 'ext-code' };
        return { label: (ext || 'TXT').toUpperCase().slice(0, 4), cls: 'ext-text' };
    }

    function handleFilesSelected(fileList) {
        if (!fileList || fileList.length === 0) return;
        const t = I18N[currentLang] || I18N['pt-BR'];
        const rejected = [];
        for (let i = 0; i < fileList.length; i++) {
            const f = fileList[i];
            if (!f) continue;
            const ext = getFileExtension(f.name);
            if (!ext || !SUPPORTED_EXTENSIONS.has(ext)) {
                rejected.push((ext || f.name || '?').toUpperCase());
                continue;
            }
            const exists = selectedFiles.some(item => item.name === f.name && item.size === f.size);
            if (!exists) {
                selectedFiles.push(f);
            }
        }
        el.mobileFileInput.value = '';
        if (rejected.length > 0) {
            showToast(t.unsupportedFileToast.replace('{ext}', rejected[0]));
        }
        updateQueueView();
    }

    function updateQueueView() {
        const hasFiles = selectedFiles.length > 0;
        el.uploadArea.classList.toggle('hidden', hasFiles);
        el.fileManager.classList.toggle('hidden', !hasFiles);
        el.actions.classList.toggle('hidden', !hasFiles);
        el.successMessage.classList.add('hidden');

        if (!hasFiles) {
            el.conversionOptions.classList.add('hidden');
            if (el.pdfTargetSelector) el.pdfTargetSelector.classList.add('hidden');
            if (el.imageSubOptions) el.imageSubOptions.classList.add('hidden');
            if (el.outputModeSelector) el.outputModeSelector.classList.add('hidden');
            if (el.reorderHintBanner) el.reorderHintBanner.classList.add('hidden');
            if (el.optimizeBtn) el.optimizeBtn.classList.add('hidden');
            return;
        }

        updateMobileContextualPanels();

        // Exibir botão Otimizar quando há 1 arquivo PDF
        const isSinglePdf = selectedFiles.length === 1 && getFileExtension(selectedFiles[0].name) === 'pdf';
        el.optimizeBtn.classList.toggle('hidden', !isSinglePdf);

        updateConvertButtonLabel();
        renderFileQueue();
    }

    function renderFileQueue() {
        const t = I18N[currentLang] || I18N['pt-BR'];
        const count = selectedFiles.length;
        el.fileCountBadge.textContent = count + ' ' + (count === 1 ? t.fileSingular : t.filePlural);

        const totalBytes = selectedFiles.reduce((acc, f) => acc + (f.size || 0), 0);
        el.fileTotalSize.textContent = formatBytes(totalBytes);

        el.fileListScrollable.innerHTML = '';

        selectedFiles.forEach((file, index) => {
            const ext = getFileExtension(file.name);
            const badge = getBadgeStyle(ext);

            const card = document.createElement('div');
            card.className = 'file-card';
            card.setAttribute('role', 'listitem');
            card.dataset.index = String(index);

            const left = document.createElement('div');
            left.className = 'file-card-left';

            const grip = document.createElement('span');
            grip.className = 'drag-grip';
            grip.textContent = '⠿';
            grip.setAttribute('aria-hidden', 'true');

            const badgeSpan = document.createElement('span');
            badgeSpan.className = 'ext-badge ' + badge.cls;
            badgeSpan.textContent = badge.label;

            const infoCol = document.createElement('div');
            infoCol.className = 'file-info-col';

            const nameEl = document.createElement('span');
            nameEl.className = 'file-item-name';
            nameEl.textContent = file.name;

            const metaEl = document.createElement('span');
            metaEl.className = 'file-item-meta';
            metaEl.textContent = '#' + (index + 1) + ' • ' + formatBytes(file.size);

            infoCol.appendChild(nameEl);
            infoCol.appendChild(metaEl);

            left.appendChild(grip);
            left.appendChild(badgeSpan);
            left.appendChild(infoCol);

            const controls = document.createElement('div');
            controls.className = 'file-card-controls';

            if (selectedFiles.length > 1) {
                const upBtn = document.createElement('button');
                upBtn.type = 'button';
                upBtn.className = 'btn-icon-touch';
                upBtn.textContent = '▲';
                upBtn.disabled = index === 0;
                upBtn.setAttribute('aria-label', 'Mover para cima');
                upBtn.addEventListener('click', () => moveFile(index, index - 1));

                const downBtn = document.createElement('button');
                downBtn.type = 'button';
                downBtn.className = 'btn-icon-touch';
                downBtn.textContent = '▼';
                downBtn.disabled = index === selectedFiles.length - 1;
                downBtn.setAttribute('aria-label', 'Mover para baixo');
                downBtn.addEventListener('click', () => moveFile(index, index + 1));

                controls.appendChild(upBtn);
                controls.appendChild(downBtn);
            }

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'btn-icon-touch btn-icon-remove';
            removeBtn.textContent = '✕';
            removeBtn.setAttribute('aria-label', 'Remover arquivo');
            removeBtn.addEventListener('click', () => {
                selectedFiles.splice(index, 1);
                updateQueueView();
            });

            controls.appendChild(removeBtn);

            card.appendChild(left);
            card.appendChild(controls);

            // Eventos de Reordenação por Toque na Alça (⠿)
            attachTouchReorder(grip, card, index);

            el.fileListScrollable.appendChild(card);
        });
    }

    function moveFile(fromIdx, toIdx) {
        if (toIdx < 0 || toIdx >= selectedFiles.length || fromIdx === toIdx) return;
        const item = selectedFiles.splice(fromIdx, 1)[0];
        selectedFiles.splice(toIdx, 0, item);
        renderFileQueue();
    }

    function attachTouchReorder(gripEl, cardEl, index) {
        gripEl.addEventListener('touchstart', (e) => {
            if (selectedFiles.length < 2) return;
            dragSourceIndex = index;
            cardEl.classList.add('dragging');
        }, { passive: true });

        gripEl.addEventListener('touchmove', (e) => {
            if (dragSourceIndex === null) return;
            const touch = e.touches[0];
            if (!touch) return;
            const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
            if (!targetEl) return;
            const overCard = targetEl.closest('.file-card');
            if (overCard && overCard.dataset.index !== undefined) {
                const targetIdx = parseInt(overCard.dataset.index, 10);
                if (!isNaN(targetIdx) && targetIdx !== dragSourceIndex) {
                    const moved = selectedFiles.splice(dragSourceIndex, 1)[0];
                    selectedFiles.splice(targetIdx, 0, moved);
                    dragSourceIndex = targetIdx;
                    renderFileQueue();
                }
            }
        }, { passive: true });

        const endTouch = () => {
            dragSourceIndex = null;
            cardEl.classList.remove('dragging');
        };
        gripEl.addEventListener('touchend', endTouch, { passive: true });
        gripEl.addEventListener('touchcancel', endTouch, { passive: true });
    }

    // 7. Leitores de Arquivo e Conversores de Alta Fidelidade
    function readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error || new Error('Falha ao ler arquivo'));
            reader.readAsArrayBuffer(file);
        });
    }

    function readFileAsDataURL(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error || new Error('Falha ao ler imagem'));
            reader.readAsDataURL(file);
        });
    }

    function decodeTextBuffer(arrayBuffer) {
        const bytes = new Uint8Array(arrayBuffer);
        if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
            return new TextDecoder('utf-16le').decode(bytes.subarray(2));
        }
        if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
            return new TextDecoder('utf-16be').decode(bytes.subarray(2));
        }
        const utf8 = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
        if (utf8.includes('\uFFFD')) {
            return new TextDecoder('iso-8859-1').decode(bytes);
        }
        return utf8;
    }

    // Extrator de texto enriquecido de RTF
    function parseRtfToBlocks(rtfText) {
        const cleaned = rtfText
            .replace(/\\par\b/g, '\n')
            .replace(/\\line\b/g, '\n')
            .replace(/\\tab\b/g, '    ')
            .replace(/\\'([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
            .replace(/\\u(-?\d+)\??/g, (_, code) => {
                const c = parseInt(code, 10);
                return String.fromCharCode(c < 0 ? c + 65536 : c);
            })
            .replace(/\{\\(?:fonttbl|colortbl|stylesheet|info|pict)[^}]*\}/g, '')
            .replace(/\\[a-zA-Z]+-?\d*\s?/g, '')
            .replace(/[{}]/g, '')
            .trim();
        return cleaned.split(/\r?\n/).map(l => ({ type: 'paragraph', text: l }));
    }

    // Extrator de ODT / ODP / PPTX via JSZip
    async function parseZipDocumentToBlocks(arrayBuffer, ext) {
        if (typeof JSZip === 'undefined') {
            return [{ type: 'paragraph', text: 'Documento ' + ext.toUpperCase() }];
        }
        const zip = await JSZip.loadAsync(arrayBuffer);
        const blocks = [];

        if (ext === 'pptx') {
            const slideFiles = Object.keys(zip.files)
                .filter(name => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
                .sort((a, b) => {
                    const na = parseInt(a.match(/\d+/)[0], 10);
                    const nb = parseInt(b.match(/\d+/)[0], 10);
                    return na - nb;
                });

            for (let i = 0; i < slideFiles.length; i++) {
                const xml = await zip.files[slideFiles[i]].async('string');
                const parser = new DOMParser();
                const doc = parser.parseFromString(xml, 'application/xml');
                const paragraphs = doc.getElementsByTagName('a:p');
                blocks.push({ type: 'heading1', text: 'Slide ' + (i + 1) });
                for (let p = 0; p < paragraphs.length; p++) {
                    const runs = paragraphs[p].getElementsByTagName('a:t');
                    let line = '';
                    for (let r = 0; r < runs.length; r++) {
                        line += runs[r].textContent || '';
                    }
                    if (line.trim()) {
                        blocks.push({ type: p === 0 ? 'heading2' : 'bullet', text: line.trim() });
                    }
                }
                if (i < slideFiles.length - 1) {
                    blocks.push({ type: 'divider' });
                }
            }
            return blocks.length ? blocks : [{ type: 'paragraph', text: 'Apresentação PowerPoint' }];
        }

        // ODT / ODP (content.xml)
        if (zip.files['content.xml']) {
            const xml = await zip.files['content.xml'].async('string');
            const parser = new DOMParser();
            const doc = parser.parseFromString(xml, 'application/xml');
            const nodes = doc.querySelectorAll('h, p, list-item');
            nodes.forEach(node => {
                const txt = (node.textContent || '').trim();
                if (!txt) return;
                if (node.localName === 'h') {
                    blocks.push({ type: 'heading1', text: txt });
                } else {
                    blocks.push({ type: 'paragraph', text: txt });
                }
            });
            if (blocks.length > 0) return blocks;
        }

        return [{ type: 'paragraph', text: decodeTextBuffer(arrayBuffer).slice(0, 5000) }];
    }

    // Extrator de DOCX via Mammoth
    async function parseDocxToBlocks(arrayBuffer, fileName) {
        if (typeof mammoth !== 'undefined') {
            try {
                const result = await mammoth.convertToHtml({ arrayBuffer: arrayBuffer });
                return parseHtmlToBlocks(result.value, fileName);
            } catch (_) {}
        }
        return parseZipDocumentToBlocks(arrayBuffer, 'odt');
    }

    // Parser seguro de HTML / Markdown para Blocos Estruturados
    function parseHtmlToBlocks(htmlString, titleFallback) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlString, 'text/html');
        const blocks = [];

        function walk(node) {
            if (!node) return;
            if (node.nodeType === Node.TEXT_NODE) {
                const txt = node.textContent.replace(/\s+/g, ' ').trim();
                if (txt && (!node.parentElement || node.parentElement.tagName === 'BODY')) {
                    blocks.push({ type: 'paragraph', text: txt });
                }
                return;
            }
            if (node.nodeType !== Node.ELEMENT_NODE) return;
            const tag = node.tagName.toUpperCase();
            if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'OBJECT'].includes(tag)) return;

            if (tag === 'H1') {
                blocks.push({ type: 'heading1', text: node.textContent.trim() });
            } else if (tag === 'H2' || tag === 'H3') {
                blocks.push({ type: 'heading2', text: node.textContent.trim() });
            } else if (tag === 'P' || tag === 'BLOCKQUOTE') {
                const txt = node.textContent.trim();
                if (txt) blocks.push({ type: 'paragraph', text: txt });
            } else if (tag === 'LI') {
                const txt = node.textContent.trim();
                if (txt) blocks.push({ type: 'bullet', text: txt });
            } else if (tag === 'PRE' || tag === 'CODE') {
                if (tag === 'CODE' && node.parentElement && node.parentElement.tagName === 'PRE') return;
                const lines = (node.textContent || '').split(/\r?\n/);
                lines.forEach((l, i) => {
                    blocks.push({ type: 'code', text: String(i + 1).padStart(3, ' ') + ' | ' + l });
                });
            } else if (tag === 'TABLE') {
                const rows = [];
                const trList = node.querySelectorAll('tr');
                trList.forEach(tr => {
                    const cells = [];
                    tr.querySelectorAll('th, td').forEach(cell => {
                        cells.push((cell.textContent || '').trim());
                    });
                    if (cells.length > 0) rows.push(cells);
                });
                if (rows.length > 0) {
                    blocks.push({ type: 'table', rows: rows });
                }
            } else {
                for (let i = 0; i < node.childNodes.length; i++) {
                    walk(node.childNodes[i]);
                }
            }
        }

        walk(doc.body);
        if (blocks.length === 0) {
            const raw = (doc.body ? doc.body.textContent : htmlString) || titleFallback;
            raw.split(/\r?\n/).forEach(line => {
                if (line.trim()) blocks.push({ type: 'paragraph', text: line.trim() });
            });
        }
        return blocks;
    }

    // Parser de Markdown para Blocos Estruturados
    function parseMarkdownToBlocks(mdText) {
        const lines = mdText.split(/\r?\n/);
        const blocks = [];
        let inCode = false;
        let codeLineNum = 1;
        let tableBuffer = [];

        function flushTable() {
            if (tableBuffer.length > 0) {
                blocks.push({ type: 'table', rows: tableBuffer });
                tableBuffer = [];
            }
        }

        for (let i = 0; i < lines.length; i++) {
            const raw = lines[i];
            const trimmed = raw.trim();

            if (trimmed.startsWith('```')) {
                flushTable();
                inCode = !inCode;
                codeLineNum = 1;
                continue;
            }
            if (inCode) {
                blocks.push({ type: 'code', text: String(codeLineNum++).padStart(3, ' ') + ' | ' + raw });
                continue;
            }
            if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
                if (/^\|[\s\-:|]+\|$/.test(trimmed)) continue;
                const cells = trimmed.slice(1, -1).split('|').map(c => c.trim());
                tableBuffer.push(cells);
                continue;
            } else {
                flushTable();
            }

            if (!trimmed) continue;
            if (trimmed.startsWith('# ')) {
                blocks.push({ type: 'heading1', text: trimmed.slice(2).replace(/\*\*/g, '') });
            } else if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
                blocks.push({ type: 'heading2', text: trimmed.replace(/^#+\s*/, '').replace(/\*\*/g, '') });
            } else if (/^[-*+]\s+/.test(trimmed)) {
                blocks.push({ type: 'bullet', text: trimmed.replace(/^[-*+]\s+/, '').replace(/\*\*/g, '') });
            } else if (/^---+$/.test(trimmed)) {
                blocks.push({ type: 'divider' });
            } else {
                blocks.push({ type: 'paragraph', text: trimmed.replace(/\*\*(.*?)\*\*/g, '$1') });
            }
        }
        flushTable();
        return blocks;
    }

    // Parser de Planilhas (XLSX, XLS, ODS, CSV) via SheetJS
    function parseSpreadsheetToBlocks(arrayBuffer, ext) {
        const blocks = [];
        if (typeof XLSX !== 'undefined') {
            const wb = XLSX.read(arrayBuffer, { type: 'array' });
            wb.SheetNames.forEach((sheetName, idx) => {
                const ws = wb.Sheets[sheetName];
                const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                const nonEmpty = rows.filter(r => Array.isArray(r) && r.some(c => String(c).trim() !== ''));
                if (nonEmpty.length > 0) {
                    blocks.push({ type: 'heading2', text: 'Planilha: ' + sheetName });
                    blocks.push({ type: 'table', rows: nonEmpty.map(r => r.map(c => String(c ?? ''))) });
                    if (idx < wb.SheetNames.length - 1) blocks.push({ type: 'divider' });
                }
            });
            if (blocks.length > 0) return blocks;
        }
        // Fallback CSV simples
        const csvText = decodeTextBuffer(arrayBuffer);
        const rows = csvText.split(/\r?\n/).filter(l => l.trim()).map(l => l.split(/[;,]/));
        return [{ type: 'table', rows: rows }];
    }

    // 8. Motor de Renderização Paginada em Alta Definição (Canvas 2x -> PDF)
    function wrapCanvasLines(ctx, text, maxWidth) {
        if (!text) return [''];
        const words = String(text).split(' ');
        const lines = [];
        let current = '';

        for (let i = 0; i < words.length; i++) {
            const word = words[i];
            const test = current ? current + ' ' + word : word;
            if (ctx.measureText(test).width <= maxWidth) {
                current = test;
            } else {
                if (current) lines.push(current);
                // Caso uma palavra única seja maior que maxWidth (ex: URL longa ou CJK)
                if (ctx.measureText(word).width > maxWidth) {
                    let sub = '';
                    for (const ch of word) {
                        if (ctx.measureText(sub + ch).width <= maxWidth) {
                            sub += ch;
                        } else {
                            if (sub) lines.push(sub);
                            sub = ch;
                        }
                    }
                    current = sub;
                } else {
                    current = word;
                }
            }
        }
        if (current) lines.push(current);
        return lines.length > 0 ? lines : [''];
    }

    async function renderBlocksToPdfPages(pdfDoc, blocks, options, fileTitle) {
        const isLandscape = options.orientation === 'landscape';
        const isLetter = options.pageSize === 'Letter';

        // Dimensões em pontos PDF (72 DPI)
        const baseW = isLetter ? 612 : 595.28;
        const baseH = isLetter ? 792 : 841.89;
        const pageWidthPt = isLandscape ? baseH : baseW;
        const pageHeightPt = isLandscape ? baseW : baseH;

        // Escala 2x de alta nitidez para o Canvas
        const scale = 2;
        const canvasW = Math.round(pageWidthPt * scale);
        const canvasH = Math.round(pageHeightPt * scale);

        const marginMap = { default: 42, compact: 24, none: 14 };
        const marginPt = marginMap[options.margin] !== undefined ? marginMap[options.margin] : 42;
        const pad = marginPt * scale;
        const contentW = canvasW - pad * 2;
        const bottomLimit = canvasH - pad - 28 * scale;

        const pagesCanvases = [];
        let currentCanvas = null;
        let ctx = null;
        let cursorY = pad;

        function startNewPage() {
            currentCanvas = document.createElement('canvas');
            currentCanvas.width = canvasW;
            currentCanvas.height = canvasH;
            ctx = currentCanvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, canvasW, canvasH);
            cursorY = pad;
            pagesCanvases.push(currentCanvas);

            // Cabeçalho discreto com nome do arquivo
            if (fileTitle) {
                ctx.font = '600 ' + (9 * scale) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.fillStyle = '#64748B';
                ctx.fillText(fileTitle, pad, pad - 10 * scale);
                ctx.strokeStyle = '#E2E8F0';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(pad, pad - 5 * scale);
                ctx.lineTo(canvasW - pad, pad - 5 * scale);
                ctx.stroke();
            }
        }

        function ensureSpace(neededHeight) {
            if (!currentCanvas || cursorY + neededHeight > bottomLimit) {
                startNewPage();
            }
        }

        startNewPage();

        for (let b = 0; b < blocks.length; b++) {
            const block = blocks[b];

            if (block.type === 'divider') {
                ensureSpace(24 * scale);
                cursorY += 8 * scale;
                ctx.strokeStyle = '#CBD5E1';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(pad, cursorY);
                ctx.lineTo(canvasW - pad, cursorY);
                ctx.stroke();
                cursorY += 14 * scale;
                continue;
            }

            if (block.type === 'heading1') {
                const fontSize = 18 * scale;
                const lineH = 25 * scale;
                ctx.font = '700 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                const lines = wrapCanvasLines(ctx, block.text, contentW);
                ensureSpace(lines.length * lineH + 14 * scale);
                cursorY += 6 * scale;
                ctx.fillStyle = '#0F172A';
                lines.forEach(line => {
                    cursorY += fontSize;
                    ctx.fillText(line, pad, cursorY);
                    cursorY += (lineH - fontSize);
                });
                cursorY += 8 * scale;
                continue;
            }

            if (block.type === 'heading2') {
                const fontSize = 14 * scale;
                const lineH = 20 * scale;
                ctx.font = '700 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                const lines = wrapCanvasLines(ctx, block.text, contentW);
                ensureSpace(lines.length * lineH + 10 * scale);
                cursorY += 4 * scale;
                ctx.fillStyle = '#1E293B';
                lines.forEach(line => {
                    cursorY += fontSize;
                    ctx.fillText(line, pad, cursorY);
                    cursorY += (lineH - fontSize);
                });
                cursorY += 6 * scale;
                continue;
            }

            if (block.type === 'code') {
                const fontSize = 9.5 * scale;
                const lineH = 14 * scale;
                ctx.font = '500 ' + fontSize + 'px "Courier New", Consolas, monospace';
                const lines = wrapCanvasLines(ctx, block.text, contentW - 16 * scale);
                for (let l = 0; l < lines.length; l++) {
                    ensureSpace(lineH + 4 * scale);
                    ctx.fillStyle = '#F1F5F9';
                    ctx.fillRect(pad, cursorY, contentW, lineH + 2 * scale);
                    ctx.fillStyle = '#0F172A';
                    ctx.font = '500 ' + fontSize + 'px "Courier New", Consolas, monospace';
                    ctx.fillText(lines[l], pad + 8 * scale, cursorY + fontSize + 1 * scale);
                    cursorY += lineH + 2 * scale;
                }
                continue;
            }

            if (block.type === 'bullet') {
                const fontSize = 11 * scale;
                const lineH = 16.5 * scale;
                ctx.font = '400 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                const indent = 16 * scale;
                const lines = wrapCanvasLines(ctx, block.text, contentW - indent);
                for (let l = 0; l < lines.length; l++) {
                    ensureSpace(lineH);
                    ctx.fillStyle = '#1E293B';
                    ctx.font = '400 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                    if (l === 0) {
                        ctx.fillText('•', pad + 2 * scale, cursorY + fontSize);
                    }
                    ctx.fillText(lines[l], pad + indent, cursorY + fontSize);
                    cursorY += lineH;
                }
                cursorY += 4 * scale;
                continue;
            }

            if (block.type === 'table' && Array.isArray(block.rows) && block.rows.length > 0) {
                const maxCols = Math.min(10, Math.max(...block.rows.map(r => r.length), 1));
                const colW = contentW / maxCols;
                const fontSize = (maxCols > 6 ? 8.5 : 10) * scale;
                const cellPad = 6 * scale;

                for (let r = 0; r < block.rows.length; r++) {
                    const row = block.rows[r];
                    const isHeader = r === 0;
                    ctx.font = (isHeader ? '700 ' : '400 ') + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

                    // Calcular altura da linha conforme quebras
                    let maxCellLines = 1;
                    const wrappedCells = [];
                    for (let c = 0; c < maxCols; c++) {
                        const cellText = String(row[c] !== undefined ? row[c] : '');
                        const cLines = wrapCanvasLines(ctx, cellText, colW - cellPad * 2);
                        wrappedCells.push(cLines);
                        if (cLines.length > maxCellLines) maxCellLines = cLines.length;
                    }

                    const lineH = fontSize * 1.35;
                    const rowH = maxCellLines * lineH + cellPad * 2;
                    ensureSpace(rowH + 4 * scale);

                    // Fundo e bordas das células
                    for (let c = 0; c < maxCols; c++) {
                        const cellX = pad + c * colW;
                        ctx.fillStyle = isHeader ? '#E2E8F0' : (r % 2 === 1 ? '#F8FAFC' : '#FFFFFF');
                        ctx.fillRect(cellX, cursorY, colW, rowH);
                        ctx.strokeStyle = '#CBD5E1';
                        ctx.lineWidth = 1;
                        ctx.strokeRect(cellX, cursorY, colW, rowH);

                        ctx.fillStyle = '#0F172A';
                        ctx.font = (isHeader ? '700 ' : '400 ') + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                        const cLines = wrappedCells[c];
                        for (let cl = 0; cl < cLines.length; cl++) {
                            ctx.fillText(cLines[cl], cellX + cellPad, cursorY + cellPad + fontSize + cl * lineH);
                        }
                    }
                    cursorY += rowH;
                }
                cursorY += 10 * scale;
                continue;
            }

            // Parágrafo padrão
            const fontSize = 11 * scale;
            const lineH = 16.5 * scale;
            ctx.font = '400 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            const lines = wrapCanvasLines(ctx, block.text, contentW);
            for (let l = 0; l < lines.length; l++) {
                ensureSpace(lineH);
                ctx.fillStyle = '#1E293B';
                ctx.font = '400 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.fillText(lines[l], pad, cursorY + fontSize);
                cursorY += lineH;
            }
            cursorY += 6 * scale;
        }

        // Numerar páginas no rodapé e embutir no PDFDocument
        const totalPages = pagesCanvases.length;
        for (let i = 0; i < totalPages; i++) {
            const c = pagesCanvases[i];
            const cCtx = c.getContext('2d');
            cCtx.font = '600 ' + (9 * scale) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            cCtx.fillStyle = '#64748B';
            const pageLabel = (i + 1) + ' / ' + totalPages;
            const labelW = cCtx.measureText(pageLabel).width;
            cCtx.fillText(pageLabel, canvasW - pad - labelW, canvasH - 12 * scale);

            const dataUrl = c.toDataURL('image/jpeg', 0.92);
            const jpgImage = await pdfDoc.embedJpg(dataUrl);
            const page = pdfDoc.addPage([pageWidthPt, pageHeightPt]);
            page.drawImage(jpgImage, {
                x: 0,
                y: 0,
                width: pageWidthPt,
                height: pageHeightPt
            });
        }
    }

    // Conversor de Imagem (PNG, JPG, JFIF, WEBP, SVG, BMP, GIF, ICO) para página PDF
    async function appendImageFileToPdf(pdfDoc, file, options) {
        let dataUrl = await readFileAsDataURL(file);
        if (dataUrl.startsWith('data:image/jfif') || dataUrl.startsWith('data:application/octet-stream') || !dataUrl.includes('image/')) {
            dataUrl = dataUrl.replace(/^data:[^;]+;base64,/, 'data:image/jpeg;base64,');
        }
        const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Falha ao decodificar imagem'));
            image.src = dataUrl;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width || 800;
        canvas.height = img.naturalHeight || img.height || 600;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);

        const jpgDataUrl = canvas.toDataURL('image/jpeg', 0.92);
        const embeddedImg = await pdfDoc.embedJpg(jpgDataUrl);

        if (options.pageSize === 'auto' && options.orientation === 'auto') {
            const maxDim = 841.89;
            let w = canvas.width;
            let h = canvas.height;
            if (w > maxDim || h > maxDim) {
                const ratio = Math.min(maxDim / w, maxDim / h);
                w = w * ratio;
                h = h * ratio;
            }
            const page = pdfDoc.addPage([w, h]);
            page.drawImage(embeddedImg, { x: 0, y: 0, width: w, height: h });
            return;
        }

        const isLetter = options.pageSize === 'Letter';
        const baseW = isLetter ? 612 : 595.28;
        const baseH = isLetter ? 792 : 841.89;
        const isLand = options.orientation === 'landscape' || (options.orientation === 'auto' && canvas.width > canvas.height);
        const pageW = isLand ? baseH : baseW;
        const pageH = isLand ? baseW : baseH;
        const marginMap = { default: 32, compact: 16, none: 0 };
        const m = marginMap[options.margin] !== undefined ? marginMap[options.margin] : 32;

        const availW = pageW - m * 2;
        const availH = pageH - m * 2;
        const scale = Math.min(availW / canvas.width, availH / canvas.height);
        const drawW = canvas.width * scale;
        const drawH = canvas.height * scale;
        const drawX = m + (availW - drawW) / 2;
        const drawY = m + (availH - drawH) / 2;

        const page = pdfDoc.addPage([pageW, pageH]);
        page.drawImage(embeddedImg, { x: drawX, y: drawY, width: drawW, height: drawH });
    }

    // Converte 1 arquivo e anexa suas páginas ao `targetPdfDoc`
    async function convertSingleFileIntoPdfDoc(targetPdfDoc, file, options) {
        const ext = getFileExtension(file.name);

        // 1. Se já for PDF, adapta para o formato/página solicitado ou copia nativamente
        if (ext === 'pdf') {
            const arrayBuffer = await readFileAsArrayBuffer(file);
            const srcPdf = await PDFLib.PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
            const needsPageSize = options.pageSize && options.pageSize !== 'auto';
            const needsOrientation = options.orientation && options.orientation !== 'auto';
            const needsMargin = options.margin && options.margin !== 'default';

            if (!needsPageSize && !needsOrientation && !needsMargin) {
                const indices = srcPdf.getPageIndices();
                const copied = await targetPdfDoc.copyPages(srcPdf, indices);
                copied.forEach(p => targetPdfDoc.addPage(p));
                return;
            }

            const isLandscape = options.orientation === 'landscape';
            const isLetter = options.pageSize === 'Letter';
            const baseW = isLetter ? 612 : 595.28;
            const baseH = isLetter ? 792 : 841.89;
            const pageIndices = srcPdf.getPageIndices();
            const embeddedPages = await targetPdfDoc.embedPdf(srcPdf, pageIndices);

            for (let i = 0; i < pageIndices.length; i++) {
                const srcPage = srcPdf.getPage(i);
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
                const newPage = targetPdfDoc.addPage([targetW, targetH]);
                const marginMap = { default: 0, compact: 14, none: 0 };
                const m = marginMap[options.margin] !== undefined ? marginMap[options.margin] : 0;
                const availW = targetW - (m * 2);
                const availH = targetH - (m * 2);
                const scale = Math.min(availW / srcW, availH / srcH);
                const drawW = srcW * scale;
                const drawH = srcH * scale;
                const drawX = m + (availW - drawW) / 2;
                const drawY = m + (availH - drawH) / 2;

                newPage.drawPage(embeddedPages[i], {
                    x: drawX,
                    y: drawY,
                    width: drawW,
                    height: drawH
                });
            }
            return;
        }

        // 2. Se for imagem ou foto (PNG, JPG, JPEG, JFIF, WEBP, SVG, BMP, GIF, ICO)
        const imageExtensions = ['png', 'jpg', 'jpeg', 'jpe', 'jfif', 'pjpeg', 'pjp', 'webp', 'svg', 'bmp', 'dib', 'gif', 'ico'];
        if (imageExtensions.includes(ext)) {
            await appendImageFileToPdf(targetPdfDoc, file, options);
            return;
        }

        const arrayBuffer = await readFileAsArrayBuffer(file);
        let blocks = [];

        // 3. Planilhas (XLSX, XLS, ODS, CSV)
        if (['xlsx', 'xls', 'ods', 'csv'].includes(ext)) {
            const sheetOpts = Object.assign({}, options);
            if (sheetOpts.orientation === 'auto') sheetOpts.orientation = 'landscape';
            blocks = parseSpreadsheetToBlocks(arrayBuffer, ext);
            await renderBlocksToPdfPages(targetPdfDoc, blocks, sheetOpts, file.name);
            return;
        }

        // 4. Apresentações (PPTX, ODP)
        if (['pptx', 'odp'].includes(ext)) {
            const slideOpts = Object.assign({}, options);
            if (slideOpts.orientation === 'auto') slideOpts.orientation = 'landscape';
            blocks = await parseZipDocumentToBlocks(arrayBuffer, ext);
            await renderBlocksToPdfPages(targetPdfDoc, blocks, slideOpts, file.name);
            return;
        }

        // 5. Documentos Word / ODT / RTF
        if (ext === 'docx') {
            blocks = await parseDocxToBlocks(arrayBuffer, file.name);
            await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
            return;
        }
        if (ext === 'odt') {
            blocks = await parseZipDocumentToBlocks(arrayBuffer, 'odt');
            await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
            return;
        }
        if (ext === 'rtf') {
            const text = decodeTextBuffer(arrayBuffer);
            blocks = parseRtfToBlocks(text);
            await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
            return;
        }

        // 6. HTML / HTM
        if (ext === 'html' || ext === 'htm') {
            const htmlText = decodeTextBuffer(arrayBuffer);
            blocks = parseHtmlToBlocks(htmlText, file.name);
            await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
            return;
        }

        // 7. Markdown
        if (ext === 'md') {
            const mdText = decodeTextBuffer(arrayBuffer);
            blocks = parseMarkdownToBlocks(mdText);
            await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
            return;
        }

        // 8. Código-Fonte (JSON, XML, SQL, JS, PY, CSS)
        if (['json', 'xml', 'sql', 'js', 'py', 'css'].includes(ext)) {
            const codeText = decodeTextBuffer(arrayBuffer);
            const lines = codeText.split(/\r?\n/);
            blocks = [{ type: 'heading2', text: file.name }];
            lines.forEach((l, idx) => {
                blocks.push({ type: 'code', text: String(idx + 1).padStart(3, ' ') + ' | ' + l });
            });
            await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
            return;
        }

        // 9. Texto / Notas (.txt, .note, .log e outros)
        const rawText = decodeTextBuffer(arrayBuffer);
        const textLines = rawText.split(/\r?\n/);
        blocks = textLines.map(line => ({ type: 'paragraph', text: line }));
        await renderBlocksToPdfPages(targetPdfDoc, blocks, options, file.name);
    }

    // 8b. Decodificação de Imagens Embutidas em PDF e Conversão PNG/JPG
    async function pngBase64ToJpgBase64(pngB64) {
        const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Falha ao converter página para JPG'));
            image.src = 'data:image/png;base64,' + pngB64;
        });
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width || 1;
        canvas.height = img.naturalHeight || img.height || 1;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        return canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
    }

    function getPdfFilterNames(dict) {
        if (!dict || typeof dict.lookup !== 'function') return [];
        const f = dict.lookup(PDFLib.PDFName.of('Filter'));
        if (!f) return [];
        if (f instanceof PDFLib.PDFArray) {
            const out = [];
            for (let i = 0; i < f.size(); i++) {
                const item = f.lookup ? f.lookup(i) : f.get(i);
                out.push(item ? item.toString() : '');
            }
            return out.filter(Boolean);
        }
        return [f.toString()];
    }

    function getPdfNumber(dict, key, fallback) {
        if (!dict || typeof dict.lookup !== 'function') return fallback;
        const val = dict.lookup(PDFLib.PDFName.of(key));
        if (val && typeof val.asNumber === 'function') return val.asNumber();
        if (val && typeof val.value === 'function') {
            const n = Number(val.value());
            if (!isNaN(n)) return n;
        }
        return fallback;
    }

    function unapplyPdfPredictor(raw, predictor, columns, colors, bpc) {
        if (!predictor || predictor <= 1) return raw;
        const bytesPerRow = Math.ceil((columns * colors * bpc) / 8);
        if (bytesPerRow <= 0) return raw;

        if (predictor === 2) {
            const rows = Math.floor(raw.length / bytesPerRow);
            const out = new Uint8Array(rows * bytesPerRow);
            const step = bpc === 16 ? colors * 2 : colors;
            for (let r = 0; r < rows; r++) {
                const rowOff = r * bytesPerRow;
                for (let i = 0; i < bytesPerRow; i++) {
                    if (i < step) {
                        out[rowOff + i] = raw[rowOff + i];
                    } else if (bpc === 8) {
                        out[rowOff + i] = (raw[rowOff + i] + out[rowOff + i - step]) & 0xFF;
                    } else {
                        out[rowOff + i] = raw[rowOff + i];
                    }
                }
            }
            return out;
        }

        if (predictor >= 10) {
            const bpp = Math.max(1, Math.ceil((colors * bpc) / 8));
            const stride = bytesPerRow + 1;
            const rows = Math.floor(raw.length / stride);
            const out = new Uint8Array(rows * bytesPerRow);
            for (let r = 0; r < rows; r++) {
                const filterType = raw[r * stride];
                const inOff = r * stride + 1;
                const outOff = r * bytesPerRow;
                const prevOff = (r - 1) * bytesPerRow;
                for (let i = 0; i < bytesPerRow; i++) {
                    const x = raw[inOff + i];
                    const a = i >= bpp ? out[outOff + i - bpp] : 0;
                    const b = r > 0 ? out[prevOff + i] : 0;
                    const c = (r > 0 && i >= bpp) ? out[prevOff + i - bpp] : 0;
                    let val = x;
                    if (filterType === 1) {
                        val = (x + a) & 0xFF;
                    } else if (filterType === 2) {
                        val = (x + b) & 0xFF;
                    } else if (filterType === 3) {
                        val = (x + ((a + b) >> 1)) & 0xFF;
                    } else if (filterType === 4) {
                        const p = a + b - c;
                        const pa = Math.abs(p - a);
                        const pb = Math.abs(p - b);
                        const pc = Math.abs(p - c);
                        const pr = (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
                        val = (x + pr) & 0xFF;
                    }
                    out[outOff + i] = val;
                }
            }
            return out;
        }
        return raw;
    }

    function resolveColorSpaceInfo(csObj, context, isImageMask) {
        if (!csObj) return isImageMask ? { type: 'gray', channels: 1 } : { type: 'rgb', channels: 3 };
        const resolved = context.lookup(csObj);
        if (resolved instanceof PDFLib.PDFName) {
            const name = resolved.toString();
            if (name === '/DeviceGray' || name === '/CalGray' || name === '/G') return { type: 'gray', channels: 1 };
            if (name === '/DeviceCMYK' || name === '/CMYK') return { type: 'cmyk', channels: 4 };
            return { type: 'rgb', channels: 3 };
        }
        if (resolved instanceof PDFLib.PDFArray && resolved.size() > 0) {
            const first = resolved.lookup(0);
            const name = first ? first.toString() : '';
            if (name === '/CalGray') return { type: 'gray', channels: 1 };
            if (name === '/CalRGB' || name === '/Lab') return { type: 'rgb', channels: 3 };
            if (name === '/ICCBased' && resolved.size() > 1) {
                const iccStream = resolved.lookup(1);
                const n = (iccStream && iccStream.dict) ? getPdfNumber(iccStream.dict, 'N', 3) : 3;
                if (n === 1) return { type: 'gray', channels: 1 };
                if (n === 4) return { type: 'cmyk', channels: 4 };
                return { type: 'rgb', channels: 3 };
            }
            if ((name === '/Indexed' || name === '/I') && resolved.size() >= 4) {
                const base = resolveColorSpaceInfo(resolved.get(1), context);
                const lookupObj = resolved.lookup(3);
                let palette = new Uint8Array(0);
                if (lookupObj instanceof PDFLib.PDFRawStream) {
                    const pFilters = getPdfFilterNames(lookupObj.dict);
                    palette = pFilters.length > 0 ? PDFLib.decodePDFRawStream(lookupObj).decode() : lookupObj.contents;
                } else if (lookupObj && typeof lookupObj.asBytes === 'function') {
                    palette = lookupObj.asBytes();
                }
                return { type: 'indexed', channels: 1, base: base, palette: palette };
            }
        }
        return { type: 'rgb', channels: 3 };
    }

    function unpackPdfImageSamples(bytes, width, height, channels, bpc, scaleTo255) {
        const samplesPerRow = width * channels;
        const total = samplesPerRow * height;
        const out = new Uint8Array(total);
        if (bpc === 8) {
            const len = Math.min(total, bytes.length);
            out.set(bytes.subarray(0, len));
            return out;
        }
        if (bpc === 16) {
            for (let i = 0; i < total && (i * 2) < bytes.length; i++) {
                out[i] = bytes[i * 2];
            }
            return out;
        }
        const rowBytes = Math.ceil((samplesPerRow * bpc) / 8);
        const mask = (1 << bpc) - 1;
        for (let y = 0; y < height; y++) {
            const rowStart = y * rowBytes;
            for (let s = 0; s < samplesPerRow; s++) {
                const bitIndex = s * bpc;
                const byteIdx = rowStart + (bitIndex >> 3);
                if (byteIdx >= bytes.length) continue;
                const shift = 8 - bpc - (bitIndex & 7);
                const v = (bytes[byteIdx] >> shift) & mask;
                out[y * samplesPerRow + s] = scaleTo255 ? Math.round((v * 255) / mask) : v;
            }
        }
        return out;
    }

    function decodeRawImageStreamToSamples(obj, context) {
        const dict = obj.dict;
        const width = getPdfNumber(dict, 'Width', 0);
        const height = getPdfNumber(dict, 'Height', 0);
        if (width <= 0 || height <= 0) return null;

        const imageMask = dict.lookup(PDFLib.PDFName.of('ImageMask'));
        const isImageMask = imageMask === PDFLib.PDFBool.True || (imageMask && typeof imageMask.asBoolean === 'function' && imageMask.asBoolean()) || String(imageMask) === 'true';
        const bpc = getPdfNumber(dict, 'BitsPerComponent', isImageMask ? 1 : 8);
        const filters = getPdfFilterNames(dict);
        const decoded = filters.length > 0 ? PDFLib.decodePDFRawStream(obj).decode() : obj.contents;

        let decodeParms = dict.lookup(PDFLib.PDFName.of('DecodeParms'));
        if (decodeParms instanceof PDFLib.PDFArray) {
            const flateIdx = filters.findIndex((fName) => fName === '/FlateDecode' || fName === '/Fl');
            let candidate = null;
            if (flateIdx >= 0 && flateIdx < decodeParms.size()) {
                candidate = decodeParms.lookup(flateIdx);
            }
            if (!(candidate instanceof PDFLib.PDFDict)) {
                candidate = null;
                for (let idx = 0; idx < decodeParms.size(); idx++) {
                    const entry = decodeParms.lookup(idx);
                    if (entry instanceof PDFLib.PDFDict) {
                        candidate = entry;
                        break;
                    }
                }
            }
            decodeParms = candidate;
        }
        decodeParms = (decodeParms instanceof PDFLib.PDFDict) ? decodeParms : null;
        const csInfo = resolveColorSpaceInfo(dict.get(PDFLib.PDFName.of('ColorSpace')), context, isImageMask);
        const predictor = decodeParms ? getPdfNumber(decodeParms, 'Predictor', 1) : 1;
        const columns = decodeParms ? getPdfNumber(decodeParms, 'Columns', width) : width;
        const colors = decodeParms ? getPdfNumber(decodeParms, 'Colors', csInfo.channels) : csInfo.channels;

        const pixelBytes = unapplyPdfPredictor(decoded, predictor, columns, colors, bpc);
        const isIndexed = csInfo.type === 'indexed';
        const samples = unpackPdfImageSamples(pixelBytes, width, height, csInfo.channels, bpc, !isIndexed);
        return { width, height, csInfo, samples };
    }

    function buildPngChunk(typeStr, data) {
        const len = data.length;
        const chunk = new Uint8Array(12 + len);
        const view = new DataView(chunk.buffer);
        view.setUint32(0, len, false);
        for (let i = 0; i < 4; i++) chunk[4 + i] = typeStr.charCodeAt(i);
        chunk.set(data, 8);
        let crc = 0xFFFFFFFF;
        for (let i = 4; i < 8 + len; i++) {
            crc ^= chunk[i];
            for (let b = 0; b < 8; b++) {
                crc = (crc & 1) ? (0xEDB88320 ^ (crc >>> 1)) : (crc >>> 1);
            }
        }
        view.setUint32(8 + len, (crc ^ 0xFFFFFFFF) >>> 0, false);
        return chunk;
    }

    function encodeRgbaToPngFallback(rgba, width, height) {
        const stride = width * 4 + 1;
        const raw = new Uint8Array(stride * height);
        for (let y = 0; y < height; y++) {
            raw[y * stride] = 0;
            raw.set(rgba.subarray(y * width * 4, (y + 1) * width * 4), y * stride + 1);
        }
        // Zlib header + stored blocks + Adler32
        const maxBlock = 65535;
        const numBlocks = Math.max(1, Math.ceil(raw.length / maxBlock));
        const zlibOut = new Uint8Array(2 + numBlocks * 5 + raw.length + 4);
        zlibOut[0] = 0x78;
        zlibOut[1] = 0x01;
        let zPos = 2;
        for (let offset = 0; offset < raw.length || (raw.length === 0 && offset === 0); offset += maxBlock) {
            const end = Math.min(raw.length, offset + maxBlock);
            const blockLen = end - offset;
            const isLast = end >= raw.length ? 1 : 0;
            zlibOut[zPos++] = isLast;
            zlibOut[zPos++] = blockLen & 0xFF;
            zlibOut[zPos++] = (blockLen >> 8) & 0xFF;
            const nlen = (~blockLen) & 0xFFFF;
            zlibOut[zPos++] = nlen & 0xFF;
            zlibOut[zPos++] = (nlen >> 8) & 0xFF;
            if (blockLen > 0) {
                zlibOut.set(raw.subarray(offset, end), zPos);
                zPos += blockLen;
            }
            if (raw.length === 0) break;
        }
        let s1 = 1;
        let s2 = 0;
        for (let i = 0; i < raw.length; i++) {
            s1 = (s1 + raw[i]) % 65521;
            s2 = (s2 + s1) % 65521;
        }
        const adler = ((s2 << 16) | s1) >>> 0;
        new DataView(zlibOut.buffer).setUint32(zPos, adler, false);

        const ihdr = new Uint8Array(13);
        const ihdrView = new DataView(ihdr.buffer);
        ihdrView.setUint32(0, width, false);
        ihdrView.setUint32(4, height, false);
        ihdr[8] = 8; // bit depth
        ihdr[9] = 6; // RGBA
        const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
        const cIhdr = buildPngChunk('IHDR', ihdr);
        const cIdat = buildPngChunk('IDAT', zlibOut);
        const cIend = buildPngChunk('IEND', new Uint8Array(0));
        const png = new Uint8Array(sig.length + cIhdr.length + cIdat.length + cIend.length);
        let p = 0;
        png.set(sig, p); p += sig.length;
        png.set(cIhdr, p); p += cIhdr.length;
        png.set(cIdat, p); p += cIdat.length;
        png.set(cIend, p);
        return png;
    }

    function encodeRgbaToPngUint8(rgba, width, height) {
        if (typeof document !== 'undefined' && document.createElement) {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (ctx && typeof ImageData !== 'undefined') {
                    ctx.putImageData(new ImageData(new Uint8ClampedArray(rgba), width, height), 0, 0);
                    const dataUrl = canvas.toDataURL('image/png');
                    if (dataUrl && dataUrl.startsWith('data:image/png;base64,')) {
                        return base64ToUint8(dataUrl);
                    }
                }
            } catch (_) {}
        }
        return encodeRgbaToPngFallback(rgba, width, height);
    }

    async function extractEmbeddedImagesFromPdf(arrayBuffer) {
        const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
        const context = pdfDoc.context;

        const smaskRefs = new Set();
        for (const [, obj] of context.enumerateIndirectObjects()) {
            if (obj instanceof PDFLib.PDFRawStream) {
                const subtype = obj.dict.get(PDFLib.PDFName.of('Subtype'));
                if (subtype && subtype.toString() === '/Image') {
                    const smaskRef = obj.dict.get(PDFLib.PDFName.of('SMask'));
                    if (smaskRef instanceof PDFLib.PDFRef) {
                        smaskRefs.add(smaskRef.toString());
                    }
                    const maskRef = obj.dict.get(PDFLib.PDFName.of('Mask'));
                    if (maskRef instanceof PDFLib.PDFRef) {
                        smaskRefs.add(maskRef.toString());
                    }
                }
            }
        }

        const extracted = [];
        for (const [ref, obj] of context.enumerateIndirectObjects()) {
            if (!(obj instanceof PDFLib.PDFRawStream)) continue;
            if (smaskRefs.has(ref.toString())) continue;
            const subtype = obj.dict.get(PDFLib.PDFName.of('Subtype'));
            if (!subtype || subtype.toString() !== '/Image' || !obj.contents) continue;

            const filters = getPdfFilterNames(obj.dict);
            if (filters.length === 1 && filters[0] === '/DCTDecode') {
                extracted.push({ ext: 'jpg', mime: 'image/jpeg', data: obj.contents });
                continue;
            }
            if (filters.includes('/JPXDecode') || filters.includes('/JBIG2Decode') || filters.includes('/CCITTFaxDecode') || filters.includes('/DCTDecode')) {
                continue;
            }

            try {
                const decodedImg = decodeRawImageStreamToSamples(obj, context);
                if (!decodedImg) continue;
                const { width, height, csInfo, samples } = decodedImg;
                const pixelCount = width * height;
                const rgba = new Uint8ClampedArray(pixelCount * 4);

                for (let p = 0; p < pixelCount; p++) {
                    let r = 0, g = 0, b = 0;
                    if (csInfo.type === 'gray') {
                        const v = samples[p] !== undefined ? samples[p] : 0;
                        r = v; g = v; b = v;
                    } else if (csInfo.type === 'cmyk') {
                        const o = p * 4;
                        const c = (samples[o] || 0) / 255;
                        const m = (samples[o + 1] || 0) / 255;
                        const y = (samples[o + 2] || 0) / 255;
                        const k = (samples[o + 3] || 0) / 255;
                        r = Math.round(255 * (1 - c) * (1 - k));
                        g = Math.round(255 * (1 - m) * (1 - k));
                        b = Math.round(255 * (1 - y) * (1 - k));
                    } else if (csInfo.type === 'indexed') {
                        const idx = samples[p] || 0;
                        const baseCh = csInfo.base.channels;
                        const palOff = idx * baseCh;
                        if (csInfo.base.type === 'gray') {
                            const v = csInfo.palette[palOff] || 0;
                            r = v; g = v; b = v;
                        } else if (csInfo.base.type === 'cmyk') {
                            const c = (csInfo.palette[palOff] || 0) / 255;
                            const m = (csInfo.palette[palOff + 1] || 0) / 255;
                            const y = (csInfo.palette[palOff + 2] || 0) / 255;
                            const k = (csInfo.palette[palOff + 3] || 0) / 255;
                            r = Math.round(255 * (1 - c) * (1 - k));
                            g = Math.round(255 * (1 - m) * (1 - k));
                            b = Math.round(255 * (1 - y) * (1 - k));
                        } else {
                            r = csInfo.palette[palOff] || 0;
                            g = csInfo.palette[palOff + 1] || 0;
                            b = csInfo.palette[palOff + 2] || 0;
                        }
                    } else {
                        const o = p * 3;
                        r = samples[o] || 0;
                        g = samples[o + 1] || 0;
                        b = samples[o + 2] || 0;
                    }
                    rgba[p * 4] = r;
                    rgba[p * 4 + 1] = g;
                    rgba[p * 4 + 2] = b;
                    rgba[p * 4 + 3] = 255;
                }

                const smaskStream = obj.dict.lookup(PDFLib.PDFName.of('SMask'));
                if (smaskStream instanceof PDFLib.PDFRawStream) {
                    try {
                        const alphaImg = decodeRawImageStreamToSamples(smaskStream, context);
                        if (alphaImg && alphaImg.width === width && alphaImg.height === height) {
                            for (let p = 0; p < pixelCount; p++) {
                                rgba[p * 4 + 3] = alphaImg.samples[p] !== undefined ? alphaImg.samples[p] : 255;
                            }
                        }
                    } catch (_) {}
                }

                const pngBytes = encodeRgbaToPngUint8(rgba, width, height);
                extracted.push({ ext: 'png', mime: 'image/png', data: pngBytes });
            } catch (_) {}
        }

        return extracted;
    }

    // 9. Fluxo Principal de Conversão (PDF / Imagens / Documentos)
    async function runConversion(isOptimizeOnly) {
        if (selectedFiles.length === 0) return;
        if (successScreenTimer) {
            clearTimeout(successScreenTimer);
            successScreenTimer = null;
        }

        const t = I18N[currentLang] || I18N['pt-BR'];
        const options = {
            pageSize: el.pageSizeSelect.value || 'auto',
            orientation: el.orientationSelect.value || 'auto',
            margin: el.marginSelect.value || 'default'
        };

        el.actions.classList.add('hidden');
        el.progressContainer.classList.remove('hidden');
        el.progressFill.style.width = '10%';

        generatedResults = [];

        try {
            // ROTA B: PDF para Imagens (Páginas Inteiras ou Imagens Embutidas)
            const pdfQueue = selectedFiles.filter((item) => getFileExtension(item && (item.name || (item.file && item.file.name)) || '') === 'pdf');
            if (!isOptimizeOnly && pdfQueue.length > 0 && selectedPdfAction !== 'optimize_merge') {
                let skippedNoImagesCount = 0;
                for (let i = 0; i < pdfQueue.length; i++) {
                    const rawItem = pdfQueue[i];
                    const file = (rawItem && rawItem.file) ? rawItem.file : rawItem;
                    const pct = Math.round(20 + ((i + 1) / pdfQueue.length) * 70);
                    el.progressFill.style.width = pct + '%';

                    const arrayBuffer = await readFileAsArrayBuffer(file);
                    const baseName = (file && file.name ? file.name : 'documento').replace(/\.[^.]+$/, '');
                    let base64 = '';
                    let outName = '';
                    let mimeType = '';

                    if (selectedPdfAction === 'to_page_images') {
                        el.progressText.textContent = t.progressPageToImages;
                        const imgFmt = (el.imageFormatSelect && el.imageFormatSelect.value === 'jpg') ? 'jpg' : 'png';
                        const imgMime = imgFmt === 'jpg' ? 'image/jpeg' : 'image/png';
                        const pdfB64 = uint8ToBase64(new Uint8Array(arrayBuffer));
                        let renderedPages = [];

                        if (window.AndroidBridge && typeof window.AndroidBridge.getPdfPageCount === 'function' && typeof window.AndroidBridge.renderPdfPageToImage === 'function') {
                            const pageCount = window.AndroidBridge.getPdfPageCount(pdfB64);
                            for (let pIdx = 0; pIdx < pageCount; pIdx++) {
                                const pageB64 = window.AndroidBridge.renderPdfPageToImage(pdfB64, pIdx, imgFmt, 150);
                                if (pageB64) {
                                    renderedPages.push({ page: pIdx + 1, b64: pageB64 });
                                }
                            }
                        } else if (window.AndroidBridge && typeof window.AndroidBridge.renderAllPdfPagesToPngBase64Json === 'function') {
                            const json = window.AndroidBridge.renderAllPdfPagesToPngBase64Json(pdfB64) || '[]';
                            const rawPages = JSON.parse(json);
                            for (let p = 0; p < rawPages.length; p++) {
                                const item = rawPages[p];
                                const convertedB64 = imgFmt === 'jpg' ? await pngBase64ToJpgBase64(item.b64) : item.b64;
                                renderedPages.push({ page: item.page, b64: convertedB64 });
                            }
                        } else if (window.AndroidBridge && typeof window.AndroidBridge.renderPdfPageToPngBase64 === 'function') {
                            const singleB64 = window.AndroidBridge.renderPdfPageToPngBase64(pdfB64) || '';
                            if (singleB64) {
                                const convertedB64 = imgFmt === 'jpg' ? await pngBase64ToJpgBase64(singleB64) : singleB64;
                                renderedPages = [{ page: 1, b64: convertedB64 }];
                            }
                        }

                        if (!renderedPages || renderedPages.length === 0) {
                            throw new Error(t.pdfRenderUnsupported);
                        }

                        if (renderedPages.length === 1) {
                            base64 = renderedPages[0].b64;
                            outName = baseName + '.' + imgFmt;
                            mimeType = imgMime;
                        } else {
                            const zip = new JSZip();
                            renderedPages.forEach(p => {
                                zip.file(`Pagina_${p.page}.${imgFmt}`, p.b64, { base64: true });
                            });
                            const zipU8 = await zip.generateAsync({ type: 'uint8array' });
                            base64 = uint8ToBase64(zipU8);
                            outName = baseName + '_Paginas.zip';
                            mimeType = 'application/zip';
                        }
                    } else if (selectedPdfAction === 'to_extracted_images') {
                        el.progressText.textContent = t.progressExtractImages;
                        const extracted = await extractEmbeddedImagesFromPdf(arrayBuffer);

                        if (extracted.length === 0) {
                            if (pdfQueue.length > 1) {
                                skippedNoImagesCount++;
                                continue;
                            }
                            throw new Error(t.noEmbeddedImages);
                        }

                        if (extracted.length === 1) {
                            base64 = uint8ToBase64(extracted[0].data);
                            outName = `${baseName}_Foto.${extracted[0].ext}`;
                            mimeType = extracted[0].mime;
                        } else {
                            const zip = new JSZip();
                            extracted.forEach((img, idx) => {
                                zip.file(`imagem_${idx + 1}.${img.ext}`, img.data);
                            });
                            const zipU8 = await zip.generateAsync({ type: 'uint8array' });
                            base64 = uint8ToBase64(zipU8);
                            outName = `${baseName}_Imagens.zip`;
                            mimeType = 'application/zip';
                        }
                    }

                    const savedPath = saveFileToDevice(base64, outName, mimeType);
                    generatedResults.push({
                        fileName: outName,
                        base64: base64,
                        size: Math.round(base64.length * 0.75),
                        savedPath: savedPath
                    });
                }

                if (selectedPdfAction === 'to_extracted_images' && generatedResults.length === 0) {
                    throw new Error(t.noEmbeddedImages);
                }

                el.progressFill.style.width = '100%';
                if (skippedNoImagesCount > 0) {
                    const skippedMsg = (t.skippedNoImagesBatchToast || '{count} PDF(s) sem imagens embutidas foram ignorados.')
                        .replace('{count}', String(skippedNoImagesCount));
                    showToast(skippedMsg);
                }
                successScreenTimer = setTimeout(() => {
                    successScreenTimer = null;
                    showSuccessScreen();
                }, 220);
                return;
            }

            el.progressText.textContent = t.converting;

            // ROTA C: Conversão Padrão para PDF (Merge ou Separado)
            if (selectedFiles.length === 1 || outputMode === 'merge') {
                const mergedPdf = await PDFLib.PDFDocument.create();
                mergedPdf.setCreator('UniConversor Studio v1.0.2');
                mergedPdf.setProducer('UniConversor Mobile');

                for (let i = 0; i < selectedFiles.length; i++) {
                    const pct = Math.round(15 + ((i / selectedFiles.length) * 70));
                    el.progressFill.style.width = pct + '%';
                    await convertSingleFileIntoPdfDoc(mergedPdf, selectedFiles[i], options);
                }

                el.progressFill.style.width = '92%';
                const pdfBytes = await mergedPdf.save({ useObjectStreams: true });
                const base64 = uint8ToBase64(pdfBytes);

                const baseName = selectedFiles[0].name.replace(/\.[^.]+$/, '');
                const outName = selectedFiles.length > 1
                    ? baseName + '-unificado-' + selectedFiles.length + '-arquivos.pdf'
                    : (isOptimizeOnly ? baseName + '-otimizado.pdf' : baseName + '.pdf');

                const savedPath = savePdfToDevice(base64, outName);
                generatedResults.push({
                    fileName: outName,
                    base64: base64,
                    size: pdfBytes.length,
                    savedPath: savedPath
                });
            } else {
                // Modo Separado (1 PDF para cada arquivo)
                for (let i = 0; i < selectedFiles.length; i++) {
                    const file = selectedFiles[i];
                    const pct = Math.round(10 + (((i + 0.5) / selectedFiles.length) * 85));
                    el.progressFill.style.width = pct + '%';

                    const singlePdf = await PDFLib.PDFDocument.create();
                    singlePdf.setCreator('UniConversor Studio v1.0.2');
                    singlePdf.setProducer('UniConversor Mobile');
                    await convertSingleFileIntoPdfDoc(singlePdf, file, options);

                    const pdfBytes = await singlePdf.save({ useObjectStreams: true });
                    const base64 = uint8ToBase64(pdfBytes);
                    const outName = file.name.replace(/\.[^.]+$/, '') + '.pdf';
                    const savedPath = savePdfToDevice(base64, outName);

                    generatedResults.push({
                        fileName: outName,
                        base64: base64,
                        size: pdfBytes.length,
                        savedPath: savedPath
                    });
                }
            }

            el.progressFill.style.width = '100%';
            successScreenTimer = setTimeout(() => {
                successScreenTimer = null;
                showSuccessScreen();
            }, 220);
        } catch (err) {
            console.error('Erro na conversão:', err);
            el.progressContainer.classList.add('hidden');
            el.actions.classList.remove('hidden');
            showToast('Erro ao processar arquivo: ' + (err && err.message ? err.message : String(err)));
        }
    }

    function showSuccessScreen() {
        const t = I18N[currentLang] || I18N['pt-BR'];
        el.progressContainer.classList.add('hidden');
        el.fileManager.classList.add('hidden');
        el.conversionOptions.classList.add('hidden');
        if (el.pdfTargetSelector) el.pdfTargetSelector.classList.add('hidden');
        if (el.imageSubOptions) el.imageSubOptions.classList.add('hidden');
        el.actions.classList.add('hidden');
        el.successMessage.classList.remove('hidden');

        if (generatedResults.length > 0) {
            const firstExt = getFileExtension(generatedResults[0].fileName).toUpperCase();
            if (firstExt !== 'PDF') {
                el.successTitle.textContent = (t.successDocTitle || t.successTitle).replace('{fmt}', firstExt);
                el.openPdfBtnText.textContent = t.openFileBtn || t.openPdf;
            } else {
                el.successTitle.textContent = t.successTitle;
                el.openPdfBtnText.textContent = t.openPdf;
            }
        }

        if (generatedResults.length === 1) {
            const res = generatedResults[0];
            el.successDetails.textContent = res.fileName + ' (' + formatBytes(res.size) + ')';
            el.generatedFilesList.classList.add('hidden');
        } else {
            const totalSize = generatedResults.reduce((acc, r) => acc + r.size, 0);
            el.successDetails.textContent = (t.filesGeneratedSummary || '{count} arquivos gerados ({size})')
                .replace('{count}', String(generatedResults.length))
                .replace('{size}', formatBytes(totalSize));
            el.generatedFilesList.innerHTML = '';
            el.generatedFilesList.classList.remove('hidden');

            generatedResults.forEach((res) => {
                const row = document.createElement('div');
                row.className = 'generated-file-row';

                const nameSpan = document.createElement('span');
                nameSpan.className = 'generated-file-name';
                nameSpan.textContent = res.fileName;

                const openBtn = document.createElement('button');
                openBtn.type = 'button';
                openBtn.className = 'btn-mini-open';
                openBtn.textContent = getFileExtension(res.fileName) === 'pdf' ? t.openPdf : (t.openFileBtn || t.openPdf);
                openBtn.addEventListener('click', () => openPdfOnDevice(res.base64, res.fileName));

                row.appendChild(nameSpan);
                row.appendChild(openBtn);
                el.generatedFilesList.appendChild(row);
            });
        }
    }

    // 10. Event Listeners e Inicialização
    function initEvents() {
        el.langSelect.addEventListener('change', (e) => {
            const lang = e.target.value;
            try { localStorage.setItem('uniconversor_mobile_lang', lang); } catch (_) {}
            applyLanguage(lang);
        });

        el.gitStarBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openExternalUrl('https://github.com/Caduzen/uniconversor');
        });

        document.querySelectorAll('#pdfTargetSelector .target-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('#pdfTargetSelector .target-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                const radio = card.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;
                    selectedPdfAction = radio.value;
                }
                updateMobileContextualPanels();
                updateConvertButtonLabel();
            });
        });

        const triggerFilePicker = () => el.mobileFileInput.click();
        el.selectFileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerFilePicker();
        });
        el.uploadArea.addEventListener('click', triggerFilePicker);
        el.addMoreFilesBtn.addEventListener('click', triggerFilePicker);

        el.mobileFileInput.addEventListener('change', (e) => {
            handleFilesSelected(e.target.files);
        });

        el.clearAllFilesBtn.addEventListener('click', () => {
            selectedFiles = [];
            updateQueueView();
        });

        el.modeMergeRadio.addEventListener('change', () => {
            if (el.modeMergeRadio.checked) {
                outputMode = 'merge';
                el.labelModeMerge.classList.add('active');
                el.labelModeSeparate.classList.remove('active');
                updateConvertButtonLabel();
            }
        });

        el.modeSeparateRadio.addEventListener('change', () => {
            if (el.modeSeparateRadio.checked) {
                outputMode = 'separate';
                el.labelModeSeparate.classList.add('active');
                el.labelModeMerge.classList.remove('active');
                updateConvertButtonLabel();
            }
        });

        el.convertBtn.addEventListener('click', () => runConversion(false));
        el.optimizeBtn.addEventListener('click', () => runConversion(true));

        el.openPdfBtn.addEventListener('click', () => {
            if (generatedResults.length > 0) {
                const first = generatedResults[0];
                openPdfOnDevice(first.base64, first.fileName);
            }
        });

        el.sharePdfBtn.addEventListener('click', () => {
            if (generatedResults.length > 0) {
                const first = generatedResults[0];
                sharePdfOnDevice(first.base64, first.fileName);
            }
        });

        el.newConversionBtn.addEventListener('click', () => {
            if (successScreenTimer) {
                clearTimeout(successScreenTimer);
                successScreenTimer = null;
            }
            selectedFiles = [];
            generatedResults = [];
            updateQueueView();
        });

        // Compartilhar / Salvar QR Code PIX no celular
        el.saveQrBtn.addEventListener('click', async () => {
            const t = I18N[currentLang] || I18N['pt-BR'];
            if (window.AndroidBridge && typeof window.AndroidBridge.shareAssetImage === 'function') {
                window.AndroidBridge.shareAssetImage('pix-qrcode.png');
                return;
            }
            if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iOSBridge) {
                window.webkit.messageHandlers.iOSBridge.postMessage({
                    action: 'shareAssetImage',
                    assetFileName: 'pix-qrcode.png'
                });
                return;
            }
            const link = document.createElement('a');
            link.href = 'pix-qrcode.png';
            link.download = 'pix-qrcode-uniconversor.png';
            document.body.appendChild(link);
            link.click();
            link.remove();
            showToast(t.qrSavedToast);
        });

        el.openBmcBtn.addEventListener('click', () => {
            openExternalUrl('https://buymeacoffee.com/cscarlinhos');
        });

        el.openKofiBtn.addEventListener('click', () => {
            openExternalUrl('https://ko-fi.com/cscarlinhos');
        });

        if (el.openAfdianBtn) {
            el.openAfdianBtn.addEventListener('click', () => {
                openExternalUrl('https://afdian.com/a/cscarlinhos');
            });
        }

        el.contactPartnershipBtn.addEventListener('click', () => {
            openExternalUrl('mailto:cscarlinhos@hotmail.com?subject=Parceria%20-%20UniConversor');
        });
    }

    // Inicializar
    initTheme();
    const initialLang = detectInitialLanguage();
    applyLanguage(initialLang);
    initEvents();
})();
