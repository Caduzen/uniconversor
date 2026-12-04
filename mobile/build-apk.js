/**
 * Script Oficial de Build Android (APK) — UniConversor Mobile v1.0.2
 *
 * Flags suportadas:
 *   --sync-only     Apenas sincroniza mobile/www/ para Android assets/www e iOS UniConversor/www
 *   --compile-only  Sincroniza www e verifica compilação de recursos (aapt2) e Java (javac) sem assinar APK
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const JSZip = require('jszip');

const MOBILE_DIR = __dirname;
const WWW_SRC = path.join(MOBILE_DIR, 'www');
const ANDROID_DIR = path.join(MOBILE_DIR, 'android');
const APP_MAIN = path.join(ANDROID_DIR, 'app', 'src', 'main');
const ANDROID_ASSETS_WWW = path.join(APP_MAIN, 'assets', 'www');
const IOS_WWW = path.join(MOBILE_DIR, 'ios', 'UniConversor', 'www');
const BUILD_DIR = path.join(ANDROID_DIR, 'app', 'build');
const INTERMEDIATES = path.join(BUILD_DIR, 'intermediates');
const OUTPUT_APK_DIR = path.join(BUILD_DIR, 'outputs', 'apk', 'release');

function copyDirRecursive(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            copyDirRecursive(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

function syncWwwAssets() {
    if (fs.existsSync(ANDROID_ASSETS_WWW)) {
        fs.rmSync(ANDROID_ASSETS_WWW, { recursive: true, force: true });
    }
    if (fs.existsSync(IOS_WWW)) {
        fs.rmSync(IOS_WWW, { recursive: true, force: true });
    }
    copyDirRecursive(WWW_SRC, ANDROID_ASSETS_WWW);
    copyDirRecursive(WWW_SRC, IOS_WWW);
}

function findAndroidSdk() {
    const candidates = [
        process.env.ANDROID_HOME,
        process.env.ANDROID_SDK_ROOT,
        path.join(os.homedir(), 'AppData', 'Local', 'Android', 'Sdk'),
        'C:\\Android\\Sdk'
    ].filter(Boolean);

    for (const c of candidates) {
        if (fs.existsSync(c)) return c;
    }
    throw new Error('Android SDK não encontrado. Verifique ANDROID_HOME.');
}

function findJavaHome() {
    if (process.env.JAVA_HOME && fs.existsSync(process.env.JAVA_HOME)) {
        return process.env.JAVA_HOME;
    }
    const javaBase = 'C:\\Program Files\\Java';
    if (fs.existsSync(javaBase)) {
        const dirs = fs.readdirSync(javaBase).filter(d => d.startsWith('jdk'));
        if (dirs.length > 0) return path.join(javaBase, dirs[0]);
    }
    throw new Error('JDK não encontrado. Verifique JAVA_HOME.');
}

async function addDirectoryToZip(zip, baseDir, currentDir, prefixInZip) {
    for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
        const fullPath = path.join(currentDir, entry.name);
        const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
        const zipPath = prefixInZip ? `${prefixInZip}/${relPath}` : relPath;
        if (entry.isDirectory()) {
            await addDirectoryToZip(zip, baseDir, fullPath, prefixInZip);
        } else {
            const data = fs.readFileSync(fullPath);
            zip.file(zipPath, data, { compression: 'DEFLATE' });
        }
    }
}

async function buildApk() {
    const args = new Set(process.argv.slice(2));
    const syncOnly = args.has('--sync-only');
    const compileOnly = args.has('--compile-only');

    if (!syncOnly && !compileOnly) {
        const ksPass = process.env.UNICONVERSOR_KS_PASS;
        if (!ksPass || !ksPass.trim()) {
            console.error('Erro: variável de ambiente UNICONVERSOR_KS_PASS não definida. Defina UNICONVERSOR_KS_PASS antes de gerar o APK assinado.');
            process.exit(1);
        }
    }

    console.log('[1/7] Sincronizando mobile/www/ para Android e iOS');
    syncWwwAssets();
    if (syncOnly) {
        console.log('Sincronização concluída (--sync-only).');
        return;
    }

    const sdkDir = findAndroidSdk();
    const javaHome = findJavaHome();
    const isWin = process.platform === 'win32';

    const buildToolsVersions = fs.readdirSync(path.join(sdkDir, 'build-tools')).sort();
    const preferredBt = buildToolsVersions.find(v => v.startsWith('35.')) ||
                        buildToolsVersions.find(v => v.startsWith('34.')) ||
                        buildToolsVersions[buildToolsVersions.length - 1];
    const btDir = path.join(sdkDir, 'build-tools', preferredBt);

    const platforms = fs.readdirSync(path.join(sdkDir, 'platforms')).sort();
    const preferredPlat = platforms.find(p => p === 'android-35') ||
                          platforms.find(p => p === 'android-34') ||
                          platforms[platforms.length - 1];
    const androidJar = path.join(sdkDir, 'platforms', preferredPlat, 'android.jar');

    const aapt2 = path.join(btDir, isWin ? 'aapt2.exe' : 'aapt2');
    const d8Jar = path.join(btDir, 'lib', 'd8.jar');
    const zipalign = path.join(btDir, isWin ? 'zipalign.exe' : 'zipalign');
    const apksignerJar = path.join(btDir, 'lib', 'apksigner.jar');
    const javaExe = path.join(javaHome, 'bin', isWin ? 'java.exe' : 'java');
    const javac = path.join(javaHome, 'bin', isWin ? 'javac.exe' : 'javac');
    const keytool = path.join(javaHome, 'bin', isWin ? 'keytool.exe' : 'keytool');

    console.log(`SDK: ${sdkDir} | Build-Tools: ${preferredBt} | Platform: ${preferredPlat}`);

    if (fs.existsSync(INTERMEDIATES)) {
        fs.rmSync(INTERMEDIATES, { recursive: true, force: true });
    }
    fs.mkdirSync(INTERMEDIATES, { recursive: true });
    fs.mkdirSync(OUTPUT_APK_DIR, { recursive: true });

    console.log('[2/7] Compilando recursos Android com aapt2');
    const compiledResZip = path.join(INTERMEDIATES, 'compiled_res.zip');
    execFileSync(aapt2, [
        'compile',
        '--dir', path.join(APP_MAIN, 'res'),
        '-o', compiledResZip
    ], { stdio: 'inherit' });

    const baseApk = path.join(INTERMEDIATES, 'base_res.apk');
    const rJavaDir = path.join(INTERMEDIATES, 'r_java');
    fs.mkdirSync(rJavaDir, { recursive: true });

    execFileSync(aapt2, [
        'link',
        '-I', androidJar,
        '--manifest', path.join(APP_MAIN, 'AndroidManifest.xml'),
        '--java', rJavaDir,
        '-o', baseApk,
        compiledResZip
    ], { stdio: 'inherit' });

    console.log('[3/7] Compilando classes Java (MainActivity + PdfFileProvider + R)');
    const classesDir = path.join(INTERMEDIATES, 'classes');
    fs.mkdirSync(classesDir, { recursive: true });

    // Pacote Android: com/uniconversor/mobile
    const javaFiles = [
        path.join(rJavaDir, 'com', 'uniconversor', 'mobile', 'R.java'),
        path.join(APP_MAIN, 'java', 'com', 'uniconversor', 'mobile', 'PdfFileProvider.java'),
        path.join(APP_MAIN, 'java', 'com', 'uniconversor', 'mobile', 'MainActivity.java')
    ];

    execFileSync(javac, [
        '--release', '11',
        '-encoding', 'UTF-8',
        '-classpath', androidJar,
        '-d', classesDir,
        ...javaFiles
    ], { stdio: 'inherit' });

    if (compileOnly) {
        console.log('Compilação de recursos e Java concluída (--compile-only).');
        return;
    }

    console.log('[4/7] Convertendo bytecode Java para Dalvik DEX (classes.dex) via d8');
    const classFiles = [];
    function collectClasses(dir) {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = path.join(dir, e.name);
            if (e.isDirectory()) collectClasses(p);
            else if (e.name.endsWith('.class')) classFiles.push(p);
        }
    }
    collectClasses(classesDir);

    execFileSync(javaExe, [
        '-Xmx1024M',
        '-cp', d8Jar,
        'com.android.tools.r8.D8',
        '--lib', androidJar,
        '--min-api', '24',
        '--output', INTERMEDIATES,
        ...classFiles
    ], { stdio: 'inherit' });

    console.log('[5/7] Empacotando classes.dex e assets/www no APK');
    const apkBuf = fs.readFileSync(baseApk);
    const apkZip = await JSZip.loadAsync(apkBuf);

    const dexBytes = fs.readFileSync(path.join(INTERMEDIATES, 'classes.dex'));
    apkZip.file('classes.dex', dexBytes, { compression: 'DEFLATE' });

    await addDirectoryToZip(apkZip, path.join(APP_MAIN, 'assets'), path.join(APP_MAIN, 'assets'), 'assets');

    if (apkZip.files['resources.arsc']) {
        const arscBytes = await apkZip.files['resources.arsc'].async('nodebuffer');
        apkZip.file('resources.arsc', arscBytes, { compression: 'STORE' });
    }

    const unalignedApk = path.join(INTERMEDIATES, 'unaligned.apk');
    const zippedBuffer = await apkZip.generateAsync({ type: 'nodebuffer' });
    fs.writeFileSync(unalignedApk, zippedBuffer);

    console.log('[6/7] Alinhando APK em 4 bytes (zipalign)');
    const alignedApk = path.join(INTERMEDIATES, 'aligned.apk');
    execFileSync(zipalign, ['-f', '-p', '4', unalignedApk, alignedApk], { stdio: 'inherit' });

    console.log('[7/7] Assinando APK (v1 + v2 + v3) com apksigner');
    const ksAlias = (process.env.UNICONVERSOR_KS_ALIAS && process.env.UNICONVERSOR_KS_ALIAS.trim()) || 'uniconversor';
    const keystorePath = path.join(ANDROID_DIR, 'release-signing.jks');
    if (!fs.existsSync(keystorePath)) {
        execFileSync(keytool, [
            '-genkeypair',
            '-v',
            '-keystore', keystorePath,
            '-alias', ksAlias,
            '-keyalg', 'RSA',
            '-keysize', '2048',
            '-validity', '10000',
            '-storepass:env', 'UNICONVERSOR_KS_PASS',
            '-keypass:env', 'UNICONVERSOR_KS_PASS',
            '-dname', 'CN=UniConversor Studio, OU=Mobile, O=Caduzen, L=BR, S=BR, C=BR'
        ], { stdio: 'inherit' });
    }

    for (const entry of fs.readdirSync(OUTPUT_APK_DIR)) {
        if (entry.startsWith('PDF-Converter-') && entry.endsWith('.apk')) {
            fs.rmSync(path.join(OUTPUT_APK_DIR, entry), { force: true });
        }
    }

    const finalApkRelease = path.join(OUTPUT_APK_DIR, 'UniConversor-v1.0.2-Android.apk');
    execFileSync(javaExe, [
        '-Xmx1024M',
        '-jar', apksignerJar,
        'sign',
        '--ks', keystorePath,
        '--ks-key-alias', ksAlias,
        '--ks-pass', 'env:UNICONVERSOR_KS_PASS',
        '--key-pass', 'env:UNICONVERSOR_KS_PASS',
        '--v1-signing-enabled', 'true',
        '--v2-signing-enabled', 'true',
        '--v3-signing-enabled', 'true',
        '--out', finalApkRelease,
        alignedApk
    ], { stdio: 'inherit' });

    const rootMobileApk = path.join(MOBILE_DIR, 'UniConversor-v1.0.2-Android.apk');
    fs.copyFileSync(finalApkRelease, rootMobileApk);

    const desktopApk = path.join(os.homedir(), 'Desktop', 'UniConversor-v1.0.2-Android.apk');
    if (fs.existsSync(path.dirname(desktopApk))) {
        fs.copyFileSync(finalApkRelease, desktopApk);
    }

    const stats = fs.statSync(rootMobileApk);
    console.log('\nAPK OFICIAL GERADO E ASSINADO COM SUCESSO!');
    console.log(`Tamanho: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`Raiz Mobile: ${rootMobileApk}`);
    console.log(`Build Release: ${finalApkRelease}`);
}

buildApk().catch(err => {
    const safeMsg = err && err.message ? err.message : 'Erro desconhecido no build do APK';
    console.error('Falha no build do APK:', safeMsg);
    process.exit(1);
});
