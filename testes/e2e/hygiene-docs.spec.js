const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..', '..');

const LEGACY_NAME = ['PDF ', 'Con', 'verter'].join('');
const LEGACY_PKG_PART = ['pdf', 'con', 'verter'].join('');
const LEGACY_PKG = ['com.', LEGACY_PKG_PART, '.mobile'].join('');
const LEGACY_PKG_PREFIX = ['com.', LEGACY_PKG_PART].join('');
const LEGACY_SLASH_PKG = ['com', LEGACY_PKG_PART, 'mobile'].join('/');
const LEGACY_PASS = [LEGACY_PKG_PART, '123'].join('');
const USER_HANDLE_PART = ['cs', 'car'].join('');
const PERSONAL_PATH_WIN = ['C:', 'Users', USER_HANDLE_PART].join('\\');
const PERSONAL_PATH_FWD = ['C:', 'Users', USER_HANDLE_PART].join('/');
const ALIPAY_LATIN = ['Ali', 'pay'].join('');
const ALIPAY_CJK = ['\u652f\u4ed8', '\u5b9d'].join('');

const VENDORED_LIB_FILES = new Set([
  'lib/pdf.min.mjs',
  'lib/pdf.worker.min.mjs',
  'lib/pdf.min.js',
  'lib/pdf.worker.min.js'
]);

const FORBIDDEN_PATTERNS = [
  { label: 'AI-brand-1', regex: new RegExp(['Anti', 'gravity'].join(''), 'i') },
  { label: 'AI-brand-2', regex: new RegExp(['Pony', 'tail'].join(''), 'i') },
  { label: 'Scanner-1', regex: new RegExp(['Sem', 'grep'].join(''), 'i') },
  { label: 'Scanner-2', regex: new RegExp(['\\bGa', 'rak\\b'].join(''), 'i') },
  { label: 'Scanner-3', regex: new RegExp(['Deep', 'Team'].join(''), 'i') },
  { label: 'Scanner-4', regex: new RegExp(['Prompt', 'foo'].join(''), 'i') },
  { label: 'Scanner-5', regex: new RegExp(['OWASP ', 'ZAP'].join(''), 'i') },
  { label: 'AI-jargon', regex: new RegExp(['Estética ', 'Artificial', ' de IA'].join(''), 'i') },
  { label: 'Local-path-win', regex: new RegExp(PERSONAL_PATH_WIN.replace(/\\/g, '\\\\'), 'i') },
  { label: 'Local-path-fwd', regex: new RegExp(PERSONAL_PATH_FWD, 'i') },
  { label: 'Legacy-name', regex: new RegExp(LEGACY_NAME, 'i') },
  { label: 'Legacy-pkg', regex: new RegExp(LEGACY_PKG_PREFIX.replace(/\./g, '\\.'), 'i') }
];

function extractMethodBody(src, sigRegex) {
  const m = sigRegex.exec(src);
  if (!m) return null;
  const openIdx = src.indexOf('{', m.index);
  if (openIdx === -1) return null;
  let depth = 0;
  let quote = null;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === '\\') {
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return src.slice(openIdx, i + 1);
      }
    }
  }
  return null;
}

function readTextIfExists(relPath) {
  const full = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, 'utf8');
}

async function runCase(id, tier, name, fn) {
  const started = Date.now();
  try {
    const details = await fn();
    return { id, tier, name, status: 'PASS', durationMs: Date.now() - started, details: details || '' };
  } catch (err) {
    return { id, tier, name, status: 'FAIL', durationMs: Date.now() - started, error: err && err.message ? err.message : String(err) };
  }
}

async function runHygieneAndDocsTests() {
  const results = [];

  results.push(await runCase('T1-MOB-01', 'T1', 'Mobile package ID and version 1.0.2 consistency', () => {
    const issues = [];
    const gradle = readTextIfExists('mobile/android/app/build.gradle');
    if (!gradle) {
      issues.push('Missing mobile/android/app/build.gradle');
    } else {
      if (!/namespace\s+['"]com\.uniconversor\.mobile['"]/.test(gradle)) issues.push('build.gradle namespace not com.uniconversor.mobile');
      if (!/applicationId\s+['"]com\.uniconversor\.mobile['"]/.test(gradle)) issues.push('build.gradle applicationId not com.uniconversor.mobile');
      if (!/versionCode\s+3\b/.test(gradle)) issues.push('build.gradle versionCode not 3');
      if (!/versionName\s+['"]1\.0\.2['"]/.test(gradle)) issues.push('build.gradle versionName not 1.0.2');
    }

    const manifest = readTextIfExists('mobile/android/app/src/main/AndroidManifest.xml');
    if (!manifest) {
      issues.push('Missing AndroidManifest.xml');
    } else {
      if (manifest.includes(LEGACY_PKG)) issues.push('AndroidManifest.xml still contains legacy package');
      if (!manifest.includes('com.uniconversor.mobile.provider')) issues.push('AndroidManifest.xml missing com.uniconversor.mobile.provider');
      if (!/android:versionCode="3"/.test(manifest)) issues.push('AndroidManifest.xml versionCode != 3');
      if (!/android:versionName="1\.0\.2"/.test(manifest)) issues.push('AndroidManifest.xml versionName != 1.0.2');
      if (/android\.permission\.INTERNET/.test(manifest)) issues.push('AndroidManifest.xml declares INTERNET permission');
      if (!/android:allowBackup="false"/.test(manifest)) issues.push('AndroidManifest.xml allowBackup != false');
      if (!/android:usesCleartextTraffic="false"/.test(manifest)) issues.push('AndroidManifest.xml usesCleartextTraffic != false');
      if (!/android:exported="false"/.test(manifest)) issues.push('AndroidManifest.xml FileProvider exported != false');
    }

    const proguard = readTextIfExists('mobile/android/app/proguard-rules.pro');
    if (!proguard || !proguard.includes('com.uniconversor.mobile.**')) {
      issues.push('proguard-rules.pro does not keep com.uniconversor.mobile.**');
    }

    const javaMain = readTextIfExists('mobile/android/app/src/main/java/com/uniconversor/mobile/MainActivity.java');
    const javaProv = readTextIfExists('mobile/android/app/src/main/java/com/uniconversor/mobile/PdfFileProvider.java');
    if (!javaMain || !/^package\s+com\.uniconversor\.mobile;/m.test(javaMain)) {
      issues.push('MainActivity.java missing under com/uniconversor/mobile or wrong package');
    }
    if (!javaProv || !/^package\s+com\.uniconversor\.mobile;/m.test(javaProv)) {
      issues.push('PdfFileProvider.java missing under com/uniconversor/mobile or wrong package');
    }

    const yml = readTextIfExists('mobile/ios/project.yml');
    if (!yml || !yml.includes('com.uniconversor.mobile') || !yml.includes('1.0.2')) {
      issues.push('mobile/ios/project.yml missing com.uniconversor.mobile or 1.0.2');
    }

    const plist = readTextIfExists('mobile/ios/UniConversor/Info.plist');
    if (!plist || !plist.includes('1.0.2') || plist.includes(LEGACY_NAME)) {
      issues.push('mobile/ios/UniConversor/Info.plist missing or outdated');
    }

    const buildApk = readTextIfExists('mobile/build-apk.js');
    if (!buildApk || buildApk.includes(LEGACY_SLASH_PKG) || !buildApk.includes('com/uniconversor/mobile')) {
      issues.push('mobile/build-apk.js not migrated to com/uniconversor/mobile');
    }

    if (issues.length > 0) throw new Error(issues.join('; '));
    return 'All Android/iOS package IDs and versions aligned to com.uniconversor.mobile v1.0.2 (3)';
  }));

  results.push(await runCase('T1-MOB-02', 'T1', 'Mobile native bridge security & MIME contracts', () => {
    const issues = [];
    const javaMain = readTextIfExists('mobile/android/app/src/main/java/com/uniconversor/mobile/MainActivity.java') ||
      readTextIfExists(`mobile/android/app/src/main/java/${LEGACY_SLASH_PKG}/MainActivity.java`);
    const javaProv = readTextIfExists('mobile/android/app/src/main/java/com/uniconversor/mobile/PdfFileProvider.java') ||
      readTextIfExists(`mobile/android/app/src/main/java/${LEGACY_SLASH_PKG}/PdfFileProvider.java`);

    if (!javaMain || !javaMain.includes('application/zip')) {
      issues.push('MainActivity.java missing application/zip MIME mapping');
    }
    if (!javaProv || !javaProv.includes('application/zip')) {
      issues.push('PdfFileProvider.java missing application/zip MIME mapping');
    }
    if (javaMain) {
      const saveBody = extractMethodBody(javaMain, /saveFileToDownloads\s*\([^)]*\)\s*\{/);
      if (!saveBody) {
        issues.push('MainActivity.saveFileToDownloads method not found');
      } else {
        if (/catch\s*\([^)]*\)\s*\{[^}]*return\s+"Downloads\/"\s*\+\s*rawFileName/.test(saveBody)) {
          issues.push('MainActivity.saveFileToDownloads swallows exceptions and returns fake Downloads path');
        }
        if (!saveBody.includes('ERROR:') && !javaMain.includes('ERROR:')) {
          issues.push('MainActivity.saveFileToDownloads missing explicit ERROR: prefix on failure');
        }
      }
    }

    const swift = readTextIfExists('mobile/ios/UniConversor/ViewController.swift') ||
      readTextIfExists(`mobile/ios/${['PDF', 'Con', 'verter'].join('')}/ViewController.swift`);
    if (!swift) {
      issues.push('ViewController.swift not found');
    } else {
      if (!swift.includes('saveFile')) issues.push('ViewController.swift missing saveFile handler');
      if (!/decidePolicyFor[\s\S]*?decisionHandler\(\.cancel\)/.test(swift)) {
        issues.push('ViewController.swift missing WKNavigationDelegate decidePolicyFor cancel guard');
      }
      const openUrlBlock = swift.match(/action\s*==\s*"openUrl"[\s\S]{0,250}/);
      if (!openUrlBlock || !/openSafeExternalURL|isAllowedExternalURL/.test(openUrlBlock[0])) {
        issues.push('ViewController.swift openUrl action does not route through openSafeExternalURL');
      }
      const allowFn = extractMethodBody(swift, /func\s+isAllowedExternalURL\s*\([^)]*\)\s*->\s*Bool\s*\{/);
      const hasSchemes = /allowedSchemes[\s\S]*?"https"[\s\S]*?"mailto"|allowedSchemes[\s\S]*?"mailto"[\s\S]*?"https"/.test(swift) ||
        (allowFn && /"https"/.test(allowFn) && /"mailto"/.test(allowFn));
      if (!hasSchemes || !allowFn || !/allowedHosts/.test(allowFn)) {
        issues.push('ViewController.swift missing scheme/host allowlist inside isAllowedExternalURL');
      }
      const safeOpenFn = extractMethodBody(swift, /func\s+openSafeExternalURL\s*\([^)]*\)\s*\{/);
      const openMatches = swift.match(/UIApplication\.shared\.open\s*\(/g) || [];
      if (!safeOpenFn || !/guard\s+isAllowedExternalURL/.test(safeOpenFn) || openMatches.length !== 1 || !safeOpenFn.includes('UIApplication.shared.open(')) {
        issues.push('ViewController.swift has unguarded UIApplication.shared.open call');
      }
    }

    if (issues.length > 0) throw new Error(issues.join('; '));
    return 'Android ZIP MIME + non-silent error handling + iOS saveFile/URL/navigation guards verified';
  }));

  results.push(await runCase('T1-MOB-03', 'T1', 'mobile/build-apk.js UNICONVERSOR_KS_PASS fail-closed', () => {
    const buildApkPath = path.join(ROOT_DIR, 'mobile', 'build-apk.js');
    const src = fs.readFileSync(buildApkPath, 'utf8');
    if (src.includes(LEGACY_PASS)) {
      throw new Error('mobile/build-apk.js still contains hardcoded keystore password');
    }
    if (!src.includes('UNICONVERSOR_KS_PASS')) {
      throw new Error('mobile/build-apk.js does not read UNICONVERSOR_KS_PASS');
    }

    const envUnset = { ...process.env };
    delete envUnset.UNICONVERSOR_KS_PASS;
    const res1 = spawnSync(process.execPath, [buildApkPath], { cwd: ROOT_DIR, env: envUnset, encoding: 'utf8', timeout: 8000 });
    const out1 = `${res1.stdout || ''}\n${res1.stderr || ''}`;
    if (res1.status === 0 || !out1.includes('UNICONVERSOR_KS_PASS')) {
      throw new Error(`Expected non-zero exit mentioning UNICONVERSOR_KS_PASS when unset (status=${res1.status}): ${out1.slice(0, 200)}`);
    }

    const envBlank = { ...process.env, UNICONVERSOR_KS_PASS: '   ' };
    const res2 = spawnSync(process.execPath, [buildApkPath], { cwd: ROOT_DIR, env: envBlank, encoding: 'utf8', timeout: 8000 });
    const out2 = `${res2.stdout || ''}\n${res2.stderr || ''}`;
    if (res2.status === 0 || !out2.includes('UNICONVERSOR_KS_PASS')) {
      throw new Error(`Expected non-zero exit mentioning UNICONVERSOR_KS_PASS when whitespace (status=${res2.status}): ${out2.slice(0, 200)}`);
    }

    return 'build-apk.js fails closed when UNICONVERSOR_KS_PASS is unset or blank';
  }));

  results.push(await runCase('T1-DOC-01', 'T1', 'CATALOGO.md & README.md Afdian, Alipay removal and hygiene', () => {
    const issues = [];
    const cat = readTextIfExists('CATALOGO.md');
    const readme = readTextIfExists('README.md');
    if (!cat) throw new Error('Missing CATALOGO.md');
    if (!readme) throw new Error('Missing README.md');

    if (!cat.includes('https://afdian.com/a/cscarlinhos')) {
      issues.push('CATALOGO.md missing https://afdian.com/a/cscarlinhos');
    }
    if (new RegExp(ALIPAY_LATIN, 'i').test(cat) || cat.includes(ALIPAY_CJK)) {
      issues.push('CATALOGO.md still mentions Alipay');
    }
    if (!cat.includes('1.0.2')) {
      issues.push('CATALOGO.md missing v1.0.2');
    }

    for (const [docName, content] of [['CATALOGO.md', cat], ['README.md', readme]]) {
      for (const p of FORBIDDEN_PATTERNS) {
        if (p.regex.test(content)) {
          issues.push(`${docName} matched ${p.label}`);
        }
      }
    }

    if (issues.length > 0) throw new Error(issues.join('; '));
    return 'CATALOGO.md and README.md clean with active Afdian URL and zero Alipay/local-path/scanner hits';
  }));

  results.push(await runCase('T1-HYG-01', 'T1', 'git ls-files tracked binary/artifact hygiene', () => {
    const raw = execFileSync('git', ['ls-files'], { cwd: ROOT_DIR, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
    const files = raw.split(/\r?\n/).filter(Boolean);
    const bad = [];
    for (const f of files) {
      if (f.endsWith('.jks') || f.endsWith('.apk')) bad.push(f);
      else if (f.startsWith('testes/saida-pdf/')) bad.push(f);
      else if (f === 'testes/resultado-testes.json') bad.push(f);
      else if (f.startsWith('mobile/android/app/src/main/assets/www/')) bad.push(f);
      else if (/^mobile\/ios\/[^/]+\/www\//.test(f)) bad.push(f);
      else if (f === 'pagina-de-testes.html' || f === 'generate-icons.js' || f === 'docs/CATALOGO-ATUALIZACOES.md') bad.push(f);
    }

    const gitignore = readTextIfExists('.gitignore') || '';
    const missingIgnore = [];
    for (const rule of ['.jks', '.apk', 'testes/saida-pdf', 'testes/resultado-testes.json']) {
      if (!gitignore.includes(rule)) missingIgnore.push(rule);
    }

    if (bad.length > 0 || missingIgnore.length > 0) {
      const parts = [];
      if (bad.length > 0) parts.push(`Tracked forbidden artifacts (${bad.length}): ${bad.slice(0, 8).join(', ')}`);
      if (missingIgnore.length > 0) parts.push(`.gitignore missing: ${missingIgnore.join(', ')}`);
      throw new Error(parts.join(' | '));
    }
    return `Verified ${files.length} tracked files contain zero binary/generated/obsolete artifacts`;
  }));

  results.push(await runCase('T1-HYG-02', 'T1', 'git ls-files forbidden terms scan (dynamic patterns)', () => {
    const raw = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      maxBuffer: 8 * 1024 * 1024
    });
    const files = raw.split(/\r?\n/).filter(Boolean);
    const binaryExts = new Set([
      '.png', '.jpg', '.jpeg', '.ico', '.icns', '.bmp', '.gif', '.webp',
      '.pdf', '.docx', '.doc', '.xlsx', '.xls', '.pptx', '.ppt', '.odt', '.ods', '.odp',
      '.zip', '.apk', '.jks', '.mp4', '.mp3', '.wav', '.woff', '.woff2', '.ttf'
    ]);
    const hits = [];

    for (const rel of files) {
      const normRel = rel.replace(/\\/g, '/');
      const ext = path.extname(normRel).toLowerCase();
      if (binaryExts.has(ext)) continue;
      if (normRel.startsWith('mobile/www/lib/') || VENDORED_LIB_FILES.has(normRel)) continue;
      const full = path.join(ROOT_DIR, normRel);
      if (!fs.existsSync(full)) continue;
      const stat = fs.statSync(full);
      if (!stat.isFile() || stat.size > 2 * 1024 * 1024) continue;
      const text = fs.readFileSync(full, 'utf8');
      for (const pat of FORBIDDEN_PATTERNS) {
        if (pat.regex.test(text)) {
          hits.push(`${normRel} [${pat.label}]`);
        }
      }
    }

    if (hits.length > 0) {
      throw new Error(`Forbidden matches (${hits.length}): ${hits.slice(0, 12).join(', ')}`);
    }
    return `Scanned ${files.length} repo files (tracked + untracked non-ignored) with 0 forbidden matches`;
  }));

  return results;
}

module.exports = { runHygieneAndDocsTests, FORBIDDEN_PATTERNS };
