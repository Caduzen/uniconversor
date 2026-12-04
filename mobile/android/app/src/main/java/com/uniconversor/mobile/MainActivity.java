package com.uniconversor.mobile;

import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.pdf.PdfRenderer;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.ParcelFileDescriptor;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URI;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {

    private static final int FILE_CHOOSER_REQUEST_CODE = 1001;
    private static final int MAX_RENDER_DIMENSION = 2480;
    private static final int DEFAULT_RENDER_DPI = 150;
    private static final String QR_ASSET_ALLOWLIST = "pix-qrcode.png";
    private static final String QR_EXPORT_FILENAME = "pix-qrcode-uniconversor.png";
    private static final Set<String> ALLOWED_EXTERNAL_HOSTS = new HashSet<>(Arrays.asList(
            "github.com",
            "www.github.com",
            "buymeacoffee.com",
            "www.buymeacoffee.com",
            "ko-fi.com",
            "www.ko-fi.com",
            "afdian.com",
            "www.afdian.com"
    ));

    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window window = getWindow();
        if (window != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS);
            window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            int carbonDark = Color.parseColor("#121214");
            window.setStatusBarColor(carbonDark);
            window.setNavigationBarColor(carbonDark);
        }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#121214"));
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request != null && request.getUrl() != null) {
                    String url = request.getUrl().toString();
                    if (isAllowedLocalAssetUrl(url)) {
                        return false;
                    }
                    openSafeExternalIntent(url);
                    return true;
                }
                return false;
            }

            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (isAllowedLocalAssetUrl(url)) {
                    return false;
                }
                openSafeExternalIntent(url);
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(
                    WebView webView,
                    ValueCallback<Uri[]> filePathCallback,
                    FileChooserParams fileChooserParams
            ) {
                if (MainActivity.this.filePathCallback != null) {
                    MainActivity.this.filePathCallback.onReceiveValue(null);
                }
                MainActivity.this.filePathCallback = filePathCallback;

                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);

                try {
                    startActivityForResult(
                            Intent.createChooser(intent, "Selecionar Arquivos"),
                            FILE_CHOOSER_REQUEST_CODE
                    );
                } catch (Exception e) {
                    MainActivity.this.filePathCallback = null;
                    return false;
                }
                return true;
            }
        });

        webView.loadUrl("file:///android_asset/www/index.html");
    }

    private boolean isAllowedLocalAssetUrl(String url) {
        if (url == null) return false;
        String trimmed = url.trim();
        if (!trimmed.startsWith("file:///android_asset/")) {
            return false;
        }
        if (trimmed.contains("\\") || trimmed.toLowerCase(Locale.ROOT).contains("%2e")) {
            return false;
        }
        try {
            URI parsed = URI.create(trimmed).normalize();
            if (!"file".equalsIgnoreCase(parsed.getScheme())) return false;
            if (parsed.getHost() != null && !parsed.getHost().isEmpty()) return false;
            String normalizedPath = parsed.getPath();
            if (normalizedPath == null) return false;
            return normalizedPath.equals("/android_asset/www")
                    || normalizedPath.startsWith("/android_asset/www/");
        } catch (Exception e) {
            return false;
        }
    }

    private void openSafeExternalIntent(String url) {
        if (url == null || url.trim().isEmpty()) return;
        try {
            String trimmedUrl = url.trim();
            Uri uri = Uri.parse(trimmedUrl);
            String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.ROOT) : "";
            if ("https".equals(scheme)) {
                String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.ROOT) : "";
                if (ALLOWED_EXTERNAL_HOSTS.contains(host)) {
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                }
            } else if ("mailto".equals(scheme)) {
                if (uri.getFragment() != null || trimmedUrl.indexOf('#') >= 0) {
                    return;
                }
                String ssp = uri.getSchemeSpecificPart() != null ? uri.getSchemeSpecificPart().toLowerCase(Locale.ROOT) : "";
                final int qIdx = ssp.indexOf('?');
                final String recipient = (qIdx >= 0 ? ssp.substring(0, qIdx) : ssp).trim();
                if (recipient.contains(",") || recipient.contains(";") || !"cscarlinhos@hotmail.com".equals(recipient)) {
                    return;
                }
                Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == FILE_CHOOSER_REQUEST_CODE) {
            if (filePathCallback == null) return;
            Uri[] results = null;
            if (resultCode == Activity.RESULT_OK && data != null) {
                ClipData clipData = data.getClipData();
                if (clipData != null && clipData.getItemCount() > 0) {
                    int count = clipData.getItemCount();
                    results = new Uri[count];
                    for (int i = 0; i < count; i++) {
                        results[i] = clipData.getItemAt(i).getUri();
                    }
                } else if (data.getData() != null) {
                    results = new Uri[]{data.getData()};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    private String sanitizeFileName(String rawName, String defaultExt) {
        if (rawName == null || rawName.trim().isEmpty()) {
            return "documento" + defaultExt;
        }
        String clean = new File(rawName).getName().replaceAll("[\\\\/:*?\"<>|]", "_");
        if (clean.isEmpty() || ".".equals(clean) || "..".equals(clean)) {
            clean = "documento";
        }
        if (defaultExt != null && !defaultExt.isEmpty() && !clean.toLowerCase(Locale.ROOT).endsWith(defaultExt)) {
            clean = clean + defaultExt;
        }
        return clean;
    }

    private File writeToSharedCache(byte[] bytes, String safeName) throws Exception {
        File cacheDir = new File(getCacheDir(), "shared_pdfs");
        if (!cacheDir.exists()) {
            cacheDir.mkdirs();
        }
        File outFile = new File(cacheDir, safeName);
        try (FileOutputStream fos = new FileOutputStream(outFile)) {
            fos.write(bytes);
            fos.flush();
        }
        return outFile;
    }

    private Bitmap renderPageBitmap(PdfRenderer.Page page, int dpi) {
        int safeDpi = dpi > 0 ? Math.max(72, Math.min(dpi, 300)) : DEFAULT_RENDER_DPI;
        double scale = safeDpi / 72.0;
        int width = Math.max(1, (int) Math.round(page.getWidth() * scale));
        int height = Math.max(1, (int) Math.round(page.getHeight() * scale));

        if (width > MAX_RENDER_DIMENSION || height > MAX_RENDER_DIMENSION) {
            double ratio = Math.min((double) MAX_RENDER_DIMENSION / width, (double) MAX_RENDER_DIMENSION / height);
            width = Math.max(1, (int) Math.round(width * ratio));
            height = Math.max(1, (int) Math.round(height * ratio));
        }

        Bitmap bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888);
        bitmap.eraseColor(Color.WHITE);
        page.render(bitmap, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
        return bitmap;
    }

    public class AndroidBridge {

        private String saveBytesToDownloadsOrCache(byte[] bytes, String safeName, String mimeType) {
            boolean cacheWritten = false;
            try {
                writeToSharedCache(bytes, safeName);
                cacheWritten = true;

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, (mimeType != null && !mimeType.isEmpty()) ? mimeType : "application/octet-stream");
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);

                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) {
                        return "Cache/" + safeName;
                    }
                    try (OutputStream os = resolver.openOutputStream(uri)) {
                        if (os == null) {
                            return "Cache/" + safeName;
                        }
                        os.write(bytes);
                        os.flush();
                    }
                    return "Downloads/" + safeName;
                }

                File downloadsDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                if (!downloadsDir.exists()) {
                    downloadsDir.mkdirs();
                }
                File dest = new File(downloadsDir, safeName);
                try (FileOutputStream fos = new FileOutputStream(dest)) {
                    fos.write(bytes);
                    fos.flush();
                }
                return "Downloads/" + safeName;
            } catch (Exception e) {
                if (cacheWritten) {
                    return "Cache/" + safeName;
                }
                return "ERROR:Não foi possível salvar o arquivo.";
            }
        }

        @JavascriptInterface
        public String savePdfToDownloads(String base64Data, String rawFileName) {
            try {
                byte[] pdfBytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = sanitizeFileName(rawFileName, ".pdf");
                return saveBytesToDownloadsOrCache(pdfBytes, safeName, "application/pdf");
            } catch (Exception e) {
                return "ERROR:Dados de PDF inválidos.";
            }
        }

        @JavascriptInterface
        public String saveFileToDownloads(String base64Data, String rawFileName, String mimeType) {
            try {
                byte[] fileBytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = sanitizeFileName(rawFileName, "");
                if ("documento".equals(safeName) && (rawFileName == null || rawFileName.trim().isEmpty())) {
                    safeName = "arquivo_convertido";
                }
                String effectiveMime = (mimeType != null && !mimeType.isEmpty()) ? mimeType : resolveMimeType(safeName);
                return saveBytesToDownloadsOrCache(fileBytes, safeName, effectiveMime);
            } catch (Exception e) {
                return "ERROR:Não foi possível salvar o arquivo.";
            }
        }

        private String resolveMimeType(String fileName) {
            if (fileName == null) return "application/octet-stream";
            String lower = fileName.toLowerCase(Locale.ROOT);
            if (lower.endsWith(".pdf")) return "application/pdf";
            if (lower.endsWith(".zip")) return "application/zip";
            if (lower.endsWith(".png")) return "image/png";
            if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
            if (lower.endsWith(".webp")) return "image/webp";
            if (lower.endsWith(".gif")) return "image/gif";
            if (lower.endsWith(".svg")) return "image/svg+xml";
            if (lower.endsWith(".bmp")) return "image/bmp";
            if (lower.endsWith(".ico")) return "image/x-icon";
            if (lower.endsWith(".docx")) return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            if (lower.endsWith(".xlsx")) return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            if (lower.endsWith(".pptx")) return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
            if (lower.endsWith(".txt")) return "text/plain";
            return "application/octet-stream";
        }

        private String sanitizeAnyFileName(String rawName) {
            if (rawName == null || rawName.trim().isEmpty()) {
                return "arquivo.pdf";
            }
            String clean = new File(rawName).getName().replaceAll("[\\\\/:*?\"<>|]", "_");
            if (clean.isEmpty() || ".".equals(clean) || "..".equals(clean)) {
                clean = "arquivo.pdf";
            } else if (!clean.contains(".")) {
                clean = clean + ".pdf";
            }
            return clean;
        }

        @JavascriptInterface
        public int getPdfPageCount(String base64Pdf) {
            File tempPdf = null;
            ParcelFileDescriptor pfd = null;
            PdfRenderer renderer = null;
            try {
                byte[] pdfBytes = Base64.decode(base64Pdf, Base64.DEFAULT);
                tempPdf = File.createTempFile("count_pages_", ".pdf", getCacheDir());
                try (FileOutputStream fos = new FileOutputStream(tempPdf)) {
                    fos.write(pdfBytes);
                    fos.flush();
                }
                pfd = ParcelFileDescriptor.open(tempPdf, ParcelFileDescriptor.MODE_READ_ONLY);
                renderer = new PdfRenderer(pfd);
                return renderer.getPageCount();
            } catch (Exception ignored) {
                return 0;
            } finally {
                try { if (renderer != null) renderer.close(); } catch (Exception ignored) {}
                try { if (pfd != null) pfd.close(); } catch (Exception ignored) {}
                try { if (tempPdf != null && tempPdf.exists()) tempPdf.delete(); } catch (Exception ignored) {}
            }
        }

        @JavascriptInterface
        public String renderPdfPageToImage(String base64Pdf, int pageIndex, String format, int dpi) {
            File tempPdf = null;
            ParcelFileDescriptor pfd = null;
            PdfRenderer renderer = null;
            PdfRenderer.Page page = null;
            try {
                byte[] pdfBytes = Base64.decode(base64Pdf, Base64.DEFAULT);
                tempPdf = File.createTempFile("render_page_idx_", ".pdf", getCacheDir());
                try (FileOutputStream fos = new FileOutputStream(tempPdf)) {
                    fos.write(pdfBytes);
                    fos.flush();
                }
                pfd = ParcelFileDescriptor.open(tempPdf, ParcelFileDescriptor.MODE_READ_ONLY);
                renderer = new PdfRenderer(pfd);
                int count = renderer.getPageCount();
                if (pageIndex >= 0 && pageIndex < count) {
                    page = renderer.openPage(pageIndex);
                    Bitmap bitmap = renderPageBitmap(page, dpi);
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    boolean isJpg = "jpg".equalsIgnoreCase(format) || "jpeg".equalsIgnoreCase(format);
                    if (isJpg) {
                        bitmap.compress(Bitmap.CompressFormat.JPEG, 92, baos);
                    } else {
                        bitmap.compress(Bitmap.CompressFormat.PNG, 95, baos);
                    }
                    bitmap.recycle();
                    return Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP);
                }
            } catch (Exception ignored) {
            } finally {
                try { if (page != null) page.close(); } catch (Exception ignored) {}
                try { if (renderer != null) renderer.close(); } catch (Exception ignored) {}
                try { if (pfd != null) pfd.close(); } catch (Exception ignored) {}
                try { if (tempPdf != null && tempPdf.exists()) tempPdf.delete(); } catch (Exception ignored) {}
            }
            return "";
        }

        @JavascriptInterface
        public String renderPdfPageToPngBase64(String base64Pdf) {
            return renderPdfPageToImage(base64Pdf, 0, "png", DEFAULT_RENDER_DPI);
        }

        @JavascriptInterface
        public String renderAllPdfPagesToPngBase64Json(String base64Pdf) {
            File tempPdf = null;
            ParcelFileDescriptor pfd = null;
            PdfRenderer renderer = null;
            try {
                byte[] pdfBytes = Base64.decode(base64Pdf, Base64.DEFAULT);
                tempPdf = File.createTempFile("render_all_pages_", ".pdf", getCacheDir());
                try (FileOutputStream fos = new FileOutputStream(tempPdf)) {
                    fos.write(pdfBytes);
                    fos.flush();
                }
                pfd = ParcelFileDescriptor.open(tempPdf, ParcelFileDescriptor.MODE_READ_ONLY);
                renderer = new PdfRenderer(pfd);
                int count = renderer.getPageCount();
                JSONArray arr = new JSONArray();
                for (int i = 0; i < count; i++) {
                    PdfRenderer.Page page = null;
                    try {
                        page = renderer.openPage(i);
                        Bitmap bitmap = renderPageBitmap(page, DEFAULT_RENDER_DPI);
                        ByteArrayOutputStream baos = new ByteArrayOutputStream();
                        bitmap.compress(Bitmap.CompressFormat.PNG, 95, baos);
                        bitmap.recycle();
                        JSONObject obj = new JSONObject();
                        obj.put("page", i + 1);
                        obj.put("b64", Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP));
                        arr.put(obj);
                    } finally {
                        if (page != null) {
                            try { page.close(); } catch (Exception ignored) {}
                        }
                    }
                }
                return arr.toString();
            } catch (Exception ignored) {
            } finally {
                try { if (renderer != null) renderer.close(); } catch (Exception ignored) {}
                try { if (pfd != null) pfd.close(); } catch (Exception ignored) {}
                try { if (tempPdf != null && tempPdf.exists()) tempPdf.delete(); } catch (Exception ignored) {}
            }
            return "[]";
        }

        @JavascriptInterface
        public void openPdfFile(String base64Data, String rawFileName) {
            try {
                byte[] fileBytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = sanitizeAnyFileName(rawFileName);
                String mime = resolveMimeType(safeName);
                File cached = writeToSharedCache(fileBytes, safeName);

                Uri contentUri = Uri.parse("content://" + PdfFileProvider.AUTHORITY + "/pdfs/" + Uri.encode(cached.getName()));
                Intent viewIntent = new Intent(Intent.ACTION_VIEW);
                viewIntent.setDataAndType(contentUri, mime);
                viewIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);

                startActivity(Intent.createChooser(viewIntent, "Abrir Arquivo"));
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Salvo na pasta Downloads", Toast.LENGTH_SHORT).show());
            }
        }

        @JavascriptInterface
        public void sharePdfFile(String base64Data, String rawFileName) {
            try {
                byte[] fileBytes = Base64.decode(base64Data, Base64.DEFAULT);
                String safeName = sanitizeAnyFileName(rawFileName);
                String mime = resolveMimeType(safeName);
                File cached = writeToSharedCache(fileBytes, safeName);

                Uri contentUri = Uri.parse("content://" + PdfFileProvider.AUTHORITY + "/pdfs/" + Uri.encode(cached.getName()));
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(mime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                startActivity(Intent.createChooser(shareIntent, "Compartilhar Arquivo"));
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Não foi possível compartilhar o arquivo", Toast.LENGTH_SHORT).show());
            }
        }

        @JavascriptInterface
        public void shareAssetImage(String assetFileName) {
            try {
                String safeAsset = assetFileName != null ? new File(assetFileName).getName() : "";
                if (!QR_ASSET_ALLOWLIST.equals(safeAsset)) {
                    return;
                }
                File cacheDir = new File(getCacheDir(), "shared_pdfs");
                if (!cacheDir.exists()) {
                    cacheDir.mkdirs();
                }
                File outImg = new File(cacheDir, QR_EXPORT_FILENAME);
                try (InputStream is = getAssets().open("www/" + safeAsset);
                     FileOutputStream fos = new FileOutputStream(outImg)) {
                    byte[] buf = new byte[8192];
                    int read;
                    while ((read = is.read(buf)) != -1) {
                        fos.write(buf, 0, read);
                    }
                    fos.flush();
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    try {
                        ContentValues values = new ContentValues();
                        values.put(MediaStore.Downloads.DISPLAY_NAME, QR_EXPORT_FILENAME);
                        values.put(MediaStore.Downloads.MIME_TYPE, "image/png");
                        values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                        Uri dlUri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                        if (dlUri != null) {
                            try (InputStream is2 = getAssets().open("www/" + safeAsset);
                                 OutputStream os = getContentResolver().openOutputStream(dlUri)) {
                                if (os != null) {
                                    byte[] buf = new byte[8192];
                                    int r;
                                    while ((r = is2.read(buf)) != -1) {
                                        os.write(buf, 0, r);
                                    }
                                    os.flush();
                                }
                            }
                        }
                    } catch (Exception ignored) {
                    }
                }

                Uri contentUri = Uri.parse("content://" + PdfFileProvider.AUTHORITY + "/pdfs/" + Uri.encode(outImg.getName()));
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType("image/png");
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(shareIntent, "Salvar / Compartilhar QR Code PIX"));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void openExternalUrl(String url) {
            openSafeExternalIntent(url);
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
