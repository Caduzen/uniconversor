# UniConversor v1.0.2 — Conversor Universal de Alta Fidelidade (PC & Mobile)

[![Baixar Instalador Windows (.exe)](https://img.shields.io/badge/Download-Windows%20Setup%20(.exe)-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/Caduzen/uniconversor/releases/download/v1.0.2/UniConversor.Setup.1.0.2.exe)
[![Ver Todas as Versões](https://img.shields.io/badge/Releases-v1.0.2-238636?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Caduzen/uniconversor/releases/latest)
[![GitHub stars](https://img.shields.io/github/stars/Caduzen/uniconversor?style=social)](https://github.com/Caduzen/uniconversor)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Platform: Windows | macOS | Linux | Android](https://img.shields.io/badge/Platform-Windows%20%7C%20Android%20%7C%20macOS%20%7C%20Linux-teal.svg)](#-compatibilidade-multiplataforma)
[![Afdian](https://img.shields.io/badge/Apoiar-Afdian-946CE6?style=flat-square)](https://afdian.com/a/cscarlinhos)

> 📥 **Download Direto para Windows:**  
> 👉 **[Clique aqui para Baixar o Instalador Oficial (`UniConversor Setup 1.0.2.exe`)](https://github.com/Caduzen/uniconversor/releases/download/v1.0.2/UniConversor.Setup.1.0.2.exe)**  
> *(Também disponível na barra lateral direita do repositório na seção **Releases**)*

Aplicação desktop e mobile profissional multiplataforma (Electron & Android) para converter documentos **Word, Notas, Markdown, Planilhas Excel/CSV, Apresentações PowerPoint, HTML, Código-Fonte, Imagens, Vídeos e Áudio** preservando **100% da formatação e fidelidade originais**.

Software livre e de código aberto distribuído gratuitamente sob a licença **GNU GPL v3.0**.

---

## 🌟 Recursos Principais do Lançamento Oficial v1.0.2

- **Suporte a Múltiplos Arquivos em Lote**:
  - Selecione de 1 a dezenas de arquivos simultaneamente.
  - **Modo 1: Juntar em 1 PDF só (Merge)** — Unifica todos os documentos em um único PDF na ordem que você escolher.
  - **Modo 2: Manter arquivos separados (Batch)** — Converte cada arquivo para o seu respectivo PDF na pasta de saída.
- **Reordenação Tátil Interativa (Estilo App Mobile Android)**:
  - Arraste os cards para cima ou para baixo para definir visualmente a sequência exata das páginas no PDF unificado, com botões de acessibilidade alternativos (`▲` e `▼`).
- **Suporte Global em 9 Idiomas Nativos**:
  - Português (Brasil / Portugal), Inglês, Espanhol, Francês, Alemão, Russo, Chinês Simplificado e Japonês.
  - Detecção automática da linguagem do sistema com seletor persistente.
- **Conversores Multi-Tier com Alta Disponibilidade**:
  - **Word / ODT / RTF (`.docx`, `.rtf`, `.odt`)**: Preserva cabeçalhos, rodapés, tabelas, fontes e paginação.
  - **Planilhas (`.xlsx`, `.xls`, `.ods`, `.csv`)**: Tabelas com células mescladas, cores, bordas e quebras automáticas.
  - **Slides (`.pptx`, `.odp`)**: Renderização 16:9 de apresentação com textos e vetores.
  - **Notas & Texto (`.txt`, `.note`, `.log`)**: Detecção inteligente de charset (UTF-8, UTF-16, Latin-1) e preservação exata de espaços, recuos e tabulações.
  - **Markdown (`.md`)**: Suporte completo a títulos, checklists, tabelas e coloração sintática de código.
  - **Código-Fonte & Web (`.html`, `.json`, `.xml`, `.sql`, `.js`, `.py`, `.css`)**: Numeração de linhas, tipografia monoespaçada e realce visual.
  - **Imagens & Vetores (`.png`, `.jpg`, `.webp`, `.svg`, `.bmp`)**: Resolução nítida e proporção 1:1 sem distorção.

---

## 💻 Compatibilidade Multiplataforma

O UniConversor foi arquitetado com padrões web e motores universais integrados para rodar de forma idêntica e consistente nos três principais sistemas operacionais e dispositivos móveis:

| Sistema Operacional | Suporte | Formatos Gerados | Notas de Instalação |
| :--- | :--- | :--- | :--- |
| **Windows 10 / 11** | ✅ Nativo (100%) | Instalador assistido `.exe` (NSIS) | Detecta idioma e oferece reparo/atualização limpa |
| **Android (APK)** | ✅ Nativo (100%) | Pacote `.apk` autônomo offline | Totalmente funcional sem internet |
| **macOS (Intel & Apple Silicon)** | ✅ Nativo (100%) | Imagem de disco `.dmg` e `.zip` | Totalmente compatível com arquiteturas x64 e arm64 |
| **Linux (Ubuntu, Debian, Fedora, Arch)** | ✅ Nativo (100%) | Pacotes `.AppImage` e `.deb` | Independente de dependências externas |

*Nota:* Em ambientes sem Microsoft Office (como Linux e macOS), os motores integrados Chromium, SheetJS, docx-preview e JSZip executam a renderização de documentos, planilhas e apresentações com total autonomia. Se o LibreOffice estiver instalado na máquina, ele é detectado automaticamente para conversões ainda mais profundas.

---

## 🎯 Como Executar Localmente

```bash
# 1. Clonar o repositório
git clone https://github.com/Caduzen/uniconversor.git
cd uniconversor

# 2. Instalar dependências
npm install

# 3. Iniciar a aplicação
npm start

# 4. Executar bateria de testes (36/36 testes)
npm test
```

---

## 📦 Gerar Instaladores Oficiais

```bash
# Windows (.exe com assistente NSIS personalizado)
npm run build:win

# Linux (.AppImage e .deb)
npm run build:linux

# macOS (.dmg)
npm run build:mac
```

---

## 🛡️ Aviso de Segurança & Instalação Limpa (Windows SmartScreen / Antivírus)

### 🇧🇷 Em Português:
> **Aviso sobre aviso de tela azul / autorização do Windows:**  
> Por ser um software independente, distribuído de forma **100% gratuita** e de código aberto, o executável de instalação (`.exe`) não possui um certificado digital comercial corporativo da Microsoft (cujo custo anual é de centenas de dólares para empresas).  
> 
> Por este motivo, ao executar o instalador pela primeira vez, o Windows Defender SmartScreen pode exibir um aviso de proteção (*"O Windows protegeu o seu computador - Aplicativo não reconhecido"*).
> 
> - **Zero Vírus, Trojans ou Códigos Maliciosos:** O sistema é totalmente limpo, transparente e seguro.
> - **Código Aberto e Auditável:** Todo o código-fonte está disponível neste repositório para conferência e testes por qualquer programador, pesquisador ou usuário, sob os termos da licença GNU GPL v3.0.
> - **Como prosseguir na instalação:** Basta clicar em **"Mais informações"** e, em seguida, clicar no botão **"Executar assim mesmo"**.

---

### 🇺🇸 In English:
> **Notice regarding Windows SmartScreen / System Warnings:**  
> As an independent, **100% free**, and open project distributed without an expensive corporate Code Signing certificate from Microsoft (which costs hundreds of dollars per year), Windows Defender SmartScreen or other operating systems may display an authorization prompt (*"Windows protected your PC - Unknown Publisher"*).
> 
> - **100% Clean & Safe:** The installer and binary contain **zero viruses, trojans, backdoors, spyware, or malicious components**.
> - **Auditable Source Code:** All source files, build scripts, and test suites are openly available in this repository for verification and security audit by anyone under the GNU GPL v3.0 license.
> - **How to proceed with installation:** Simply click **"More info"** and then select **"Run anyway"**.

---

## 💖 Apoie o Projeto

Se o UniConversor ajuda no seu dia a dia, considere apoiar o desenvolvimento contínuo:

- **Afdian (爱发电):** [https://afdian.com/a/cscarlinhos](https://afdian.com/a/cscarlinhos)
- **Buy Me a Coffee:** [https://www.buymeacoffee.com/cscarlinhos](https://www.buymeacoffee.com/cscarlinhos)
- **Ko-fi:** [https://ko-fi.com/cscarlinhos](https://ko-fi.com/cscarlinhos)

---

## ⚖️ Licença de Uso (GNU GPL v3.0)

Este projeto é software livre distribuído sob a **[GNU General Public License v3.0 (GPLv3)](LICENSE)**.

- **Liberdades:** Você pode usar, estudar, modificar e redistribuir o software livremente, desde que trabalhos derivados e distribuições mantenham a mesma licença **GNU GPL v3.0** e disponibilizem o código-fonte correspondente.
- **Sem Garantias:** Este programa é distribuído na esperança de que seja útil, mas SEM NENHUMA GARANTIA, conforme descrito no texto oficial da [LICENSE](LICENSE).
- **Contato e Parcerias:** `cscarlinhos@hotmail.com`
