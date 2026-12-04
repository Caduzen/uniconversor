# UniConversor Mobile v1.0.2 — Android (`.apk`) & iOS

Versão mobile oficial do **UniConversor**, projetada em tema escuro neutro (`#121214`), com alvos de toque mínimos de `44×44px`, tipografia legível (`>= 12px`) e motor de conversão **100% offline** (zero envio de arquivos para servidores externos).

## Estrutura de Diretórios (`mobile/`)

```text
mobile/
├── README.md                          # Documentação geral do projeto Mobile
├── UniConversor-v1.0.2-Android.apk    # Instalador APK Android compilado, alinhado e assinado (v1/v2/v3)
├── build-apk.js                       # Script automatizado de compilação e assinatura do APK
├── build-apk.ps1                      # Atalho PowerShell para compilar o APK no Windows
├── www/                               # Core Web Mobile compartilhado (Android & iOS)
│   ├── index.html                     # Interface Mobile ergonômica (telas de 360px a 430px+)
│   ├── styles.css                     # Folha de estilos principal (tema escuro e claro)
│   ├── app.js                         # Conversor offline multi-formato, reordenação tátil e 9 idiomas
│   ├── pix-qrcode.png                 # QR Code PIX oficial para apoio solidário
│   └── lib/                           # Bibliotecas empacotadas para funcionamento 100% offline
│       ├── pdf-lib.min.js             # Geração, mesclagem e extração nativa de PDF
│       ├── xlsx.full.min.js           # Leitura de planilhas Excel (.xlsx, .xls, .ods, .csv)
│       ├── jszip.min.js               # Descompactação estrutural de slides (.pptx) e documentos (.odt/.odp)
│       └── mammoth.browser.min.js     # Extração estruturada de documentos Word (.docx)
├── android/                           # Projeto Nativo Android (Java + Android SDK)
│   ├── build.gradle                   # Configuração Gradle raiz
│   ├── settings.gradle                # Definição do módulo :app (UniConversorMobile)
│   ├── gradle.properties              # Propriedades JVM e AndroidX
│   ├── release-signing.jks            # Keystore RSA local (fora do Git) para assinatura do APK
│   └── app/
│       ├── build.gradle               # Configuração Android (com.uniconversor.mobile, minSdk 24 / targetSdk 35)
│       ├── proguard-rules.pro         # Regras de preservação da ponte @JavascriptInterface
│       ├── build/outputs/apk/release/ # Saída oficial do APK compilado
│       └── src/main/
│           ├── AndroidManifest.xml    # Manifesto seguro e declaração do PdfFileProvider
│           ├── java/com/uniconversor/mobile/
│           │   ├── MainActivity.java      # WebView seguro, seletor múltiplo de arquivos e AndroidBridge
│           │   └── PdfFileProvider.java   # ContentProvider seguro (content://) para abrir e compartilhar arquivos
│           ├── res/                   # Ícones mipmap (mdpi a xxxhdpi), strings e tema escuro nativo
│           └── assets/www/            # Ativos sincronizados automaticamente no build
└── ios/                               # Projeto Nativo iOS (Swift + WKWebView)
    ├── README-iOS.md                  # Guia de compilação no macOS / Xcode
    ├── project.yml                    # Especificação XcodeGen (com.uniconversor.mobile)
    └── UniConversor/
        ├── Info.plist                 # Permissões de documentos e configurações do bundle iOS
        ├── AppDelegate.swift          # Ciclo de vida do app iOS
        ├── ViewController.swift       # WKWebView + WKScriptMessageHandler (iOSBridge)
        ├── Assets.xcassets/           # Ícones oficiais AppIcon para iPhone/iPad
        └── www/                       # Ativos sincronizados automaticamente
```

## Escopo Offline Suportado no Mobile

- **Documentos e Imagens para PDF:** `.docx`, `.rtf`, `.odt`, `.xlsx`, `.xls`, `.ods`, `.csv`, `.pptx`, `.odp`, `.txt`, `.note`, `.log`, `.md`, `.html`, `.htm`, `.json`, `.xml`, `.sql`, `.js`, `.py`, `.css`, `.png`, `.jpg`, `.jpeg`, `.jfif`, `.webp`, `.svg`, `.bmp`, `.gif`, `.ico`, `.pdf`.
- **Operações em PDF:** Juntar múltiplos arquivos, reordenar, otimizar/compactar tamanho, converter páginas inteiras para PNG ou JPG (150 DPI via `PdfRenderer` nativo no Android) e extrair imagens embutidas.

## Como Recompilar o APK Após Alterações

Defina a variável de ambiente `UNICONVERSOR_KS_PASS` (e opcionalmente `UNICONVERSOR_KS_ALIAS`) antes de assinar o APK:

```powershell
# Apenas sincronizar mobile/www para Android e iOS
node mobile/build-apk.js --sync-only

# Validar compilação de recursos e classes Java sem assinar
node mobile/build-apk.js --compile-only

# Gerar APK completo e assinado
$env:UNICONVERSOR_KS_PASS = "sua-senha-keystore"
node mobile/build-apk.js
```

## Segurança e Privacidade Aplicadas

- **CSP Estrita:** Scripts e estilos restritos à origem própria (`'self'`), bloqueando execução inline.
- **100% Offline e Privado:** Nenhuma permissão de internet (`android.permission.INTERNET`) é solicitada no manifesto.
- **Compartilhamento Seguro (`PdfFileProvider`):** Abre e compartilha arquivos usando `content://` URIs com permissão temporária (`FLAG_GRANT_READ_URI_PERMISSION`) e validação canônica de caminho.
