# UniConversor Mobile — Estrutura iOS (`mobile/ios/`)

Esta pasta contém a estrutura nativa em **Swift + WKWebView** para compilação do aplicativo no **iOS / iPadOS (iOS 15.0+)** (`com.uniconversor.mobile` v1.0.2).

## Como Gerar o Projeto Xcode (em um Mac)

1. Instale o utilitário gratuito **XcodeGen** via Homebrew (opcional, para gerar o `.xcodeproj` automaticamente):
   ```bash
   brew install xcodegen
   cd mobile/ios
   xcodegen generate
   ```
2. Abra o arquivo gerado `UniConversor.xcodeproj` no **Xcode**.
3. Em **Signing & Capabilities**, selecione sua conta Apple ID (gratuita para testes pessoais ou Apple Developer Program).
4. Conecte seu iPhone via cabo ou selecione um simulador e clique em **Run (⌘R)**.

## Arquitetura da Ponte Nativa (`iOSBridge`)

O `ViewController.swift` registra o handler `window.webkit.messageHandlers.iOSBridge`, que recebe do `app.js`:
- `savePdf` / `saveFile`: grava o arquivo gerado no diretório `Documents` do app (acessível pelo app **Arquivos / Files** do iPhone).
- `openPdf` / `sharePdf`: abre o `UIActivityViewController` nativo do iOS para visualizar no Livros/Arquivos, enviar por AirDrop, WhatsApp, Mail ou salvar no iCloud Drive.
- `shareAssetImage`: compartilha o QR Code PIX (`pix-qrcode-uniconversor.png`) via `UIActivityViewController`.
- `openUrl`: abre links externos permitidos (GitHub, Buy Me a Coffee, Ko-fi, Afdian, e-mail de parceria) no Safari com validação de esquema e domínio.
