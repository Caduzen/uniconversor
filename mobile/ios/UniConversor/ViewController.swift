import UIKit
import WebKit

class ViewController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate {

    private var webView: WKWebView!
    private static let allowedSchemes: Set<String> = ["https", "mailto"]
    private static let allowedHosts: Set<String> = [
        "github.com",
        "www.github.com",
        "buymeacoffee.com",
        "www.buymeacoffee.com",
        "ko-fi.com",
        "www.ko-fi.com",
        "afdian.com",
        "www.afdian.com"
    ]

    override var preferredStatusBarStyle: UIStatusBarStyle {
        return .lightContent
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 18/255, green: 18/255, blue: 20/255, alpha: 1.0)

        let config = WKWebViewConfiguration()
        let contentController = WKUserContentController()
        contentController.add(self, name: "iOSBridge")
        config.userContentController = contentController

        webView = WKWebView(frame: .zero, configuration: config)
        webView.translatesAutoresizingMaskIntoConstraints = false
        webView.isOpaque = false
        webView.backgroundColor = UIColor(red: 18/255, green: 18/255, blue: 20/255, alpha: 1.0)
        webView.scrollView.backgroundColor = UIColor(red: 18/255, green: 18/255, blue: 20/255, alpha: 1.0)
        webView.navigationDelegate = self

        view.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])

        if let indexURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") {
            webView.loadFileURL(indexURL, allowingReadAccessTo: indexURL.deletingLastPathComponent())
        }
    }

    private func isAllowedExternalURL(_ url: URL) -> Bool {
        guard let scheme = url.scheme?.lowercased(), Self.allowedSchemes.contains(scheme) else {
            return false
        }
        if scheme == "mailto" {
            let abs = url.absoluteString.lowercased()
            guard abs.hasPrefix("mailto:") else { return false }
            let afterScheme = abs.dropFirst("mailto:".count)
            let recipient = String(afterScheme.split(separator: "?", maxSplits: 1, omittingEmptySubsequences: false).first ?? "").trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
            return recipient == "cscarlinhos@hotmail.com"
        }
        guard let host = url.host?.lowercased() else {
            return false
        }
        return Self.allowedHosts.contains(host)
    }

    private func openSafeExternalURL(_ url: URL) {
        guard isAllowedExternalURL(url) else { return }
        UIApplication.shared.open(url, options: [:], completionHandler: nil)
    }

    func webView(
        _ webView: WKWebView,
        decidePolicyFor navigationAction: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.cancel)
            return
        }

        if url.isFileURL {
            if let wwwURL = Bundle.main.resourceURL?.appendingPathComponent("www").standardizedFileURL {
                let targetPath = url.standardizedFileURL.path
                let wwwPath = wwwURL.path.hasSuffix("/") ? wwwURL.path : wwwURL.path + "/"
                if targetPath == wwwURL.path || targetPath.hasPrefix(wwwPath) {
                    decisionHandler(.allow)
                    return
                }
            }
            decisionHandler(.cancel)
            return
        }

        openSafeExternalURL(url)
        decisionHandler(.cancel)
    }

    private func sanitizedFileName(_ rawName: String, fallback: String) -> String {
        let base = URL(fileURLWithPath: rawName).lastPathComponent
        let invalidChars = CharacterSet(charactersIn: "\\/:*?\"<>|\0")
        let cleaned = base.components(separatedBy: invalidChars).joined(separator: "_").trimmingCharacters(in: .whitespacesAndNewlines)
        if cleaned.isEmpty || cleaned == "." || cleaned == ".." {
            return fallback
        }
        return cleaned
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "iOSBridge",
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else {
            return
        }

        if action == "openUrl", let urlStr = body["url"] as? String, let url = URL(string: urlStr) {
            openSafeExternalURL(url)
            return
        }

        if action == "shareAssetImage",
           let rawAsset = body["assetFileName"] as? String {
            let safeAsset = sanitizedFileName(rawAsset, fallback: "")
            guard safeAsset == "pix-qrcode.png",
                  let assetURL = Bundle.main.url(forResource: "pix-qrcode", withExtension: "png", subdirectory: "www") else {
                return
            }
            do {
                let data = try Data(contentsOf: assetURL)
                let exportURL = FileManager.default.temporaryDirectory.appendingPathComponent("pix-qrcode-uniconversor.png")
                try data.write(to: exportURL, options: .atomic)
                let activityVC = UIActivityViewController(activityItems: [exportURL], applicationActivities: nil)
                if let popover = activityVC.popoverPresentationController {
                    popover.sourceView = self.view
                    popover.sourceRect = CGRect(x: self.view.bounds.midX, y: self.view.bounds.midY, width: 0, height: 0)
                }
                self.present(activityVC, animated: true, completion: nil)
            } catch {
                print("Erro ao compartilhar QR Code no iOS.")
            }
            return
        }

        if (action == "savePdf" || action == "saveFile" || action == "openPdf" || action == "sharePdf"),
           let base64 = body["base64"] as? String,
           let rawName = body["fileName"] as? String,
           let fileData = Data(base64Encoded: base64) {

            let fallback = (action == "savePdf") ? "documento.pdf" : "arquivo_convertido"
            let safeName = sanitizedFileName(rawName, fallback: fallback)
            let docsDir = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!
            let targetURL = docsDir.appendingPathComponent(safeName)

            do {
                try fileData.write(to: targetURL, options: .atomic)
                if action == "openPdf" || action == "sharePdf" {
                    let activityVC = UIActivityViewController(activityItems: [targetURL], applicationActivities: nil)
                    if let popover = activityVC.popoverPresentationController {
                        popover.sourceView = self.view
                        popover.sourceRect = CGRect(x: self.view.bounds.midX, y: self.view.bounds.midY, width: 0, height: 0)
                    }
                    self.present(activityVC, animated: true, completion: nil)
                }
            } catch {
                print("Erro ao gravar arquivo no iOS.")
            }
        }
    }
}
