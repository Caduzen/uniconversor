const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const { runHygieneAndDocsTests } = require('./hygiene-docs.spec');

const ROOT_DIR = path.resolve(__dirname, '..', '..');

function parseArgs(argv) {
  const flags = new Set(argv.slice(2));
  const json = flags.has('--json');
  const hasFilter = flags.has('--desktop') || flags.has('--mobile') || flags.has('--hygiene');
  return {
    json,
    desktop: !hasFilter || flags.has('--desktop'),
    mobile: !hasFilter || flags.has('--mobile'),
    hygiene: !hasFilter || flags.has('--hygiene')
  };
}

function runElectronDriver(electronBin, scriptRelPath, tmpRoot, reportPath, extraEnv = {}, timeoutMs = 180000) {
  return new Promise((resolve) => {
    const childEnv = { ...process.env, ...extraEnv };
    delete childEnv.ELECTRON_RUN_AS_NODE;
    childEnv.UNICONVERSOR_E2E_TMP = tmpRoot;
    childEnv.UNICONVERSOR_E2E_REPORT = reportPath;
    childEnv.UNICONVERSOR_NODE_BIN = process.execPath;

    const scriptPath = path.join(ROOT_DIR, scriptRelPath);
    const proc = spawn(electronBin, [scriptPath], {
      cwd: ROOT_DIR,
      env: childEnv,
      stdio: ['ignore', 'pipe', 'pipe']
    });

    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    const finish = (res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(res);
    };

    const timer = setTimeout(() => {
      timedOut = true;
      try { proc.kill('SIGKILL'); } catch (_) {}
      setTimeout(() => {
        finish({
          ok: false,
          code: -1,
          timedOut: true,
          results: [{
            id: path.basename(scriptRelPath, '.js').toUpperCase(),
            tier: 'T1',
            name: `Electron driver ${scriptRelPath}`,
            status: 'FAIL',
            durationMs: timeoutMs,
            error: `Driver timed out after ${timeoutMs}ms`
          }]
        });
      }, 200);
    }, timeoutMs);

    proc.stdout.on('data', (d) => {
      stdout += d.toString();
      if (stdout.length > 16000) stdout = stdout.slice(-8000);
    });
    proc.stderr.on('data', (d) => {
      stderr += d.toString();
      if (stderr.length > 16000) stderr = stderr.slice(-8000);
    });

    proc.on('exit', (code) => {
      setTimeout(() => {
        if (fs.existsSync(reportPath)) {
          try {
            const parsed = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
            if (Array.isArray(parsed.results)) {
              return finish({ ok: true, code, results: parsed.results, timedOut });
            }
          } catch (_) {}
        }
        finish({
          ok: false,
          code,
          timedOut,
          results: [{
            id: path.basename(scriptRelPath, '.js').toUpperCase(),
            tier: 'T1',
            name: `Electron driver ${scriptRelPath}`,
            status: 'FAIL',
            durationMs: 0,
            error: timedOut
              ? `Driver timed out after ${timeoutMs}ms`
              : `Driver exited (code=${code}) without report. stderr=${stderr.slice(-400)}`
          }]
        });
      }, 150);
    });

    proc.on('error', (err) => {
      finish({
        ok: false,
        code: -1,
        timedOut: false,
        results: [{
          id: path.basename(scriptRelPath, '.js').toUpperCase(),
          tier: 'T1',
          name: `Electron driver ${scriptRelPath}`,
          status: 'FAIL',
          durationMs: 0,
          error: err && err.message ? err.message : String(err)
        }]
      });
    });
  });
}

function printSummary(allResults) {
  const tiers = ['T1', 'T2', 'T3', 'T4'];
  console.log('\n============================================================');
  console.log('UniConversor Opaque-Box E2E Report (Tiers 1 - 4)');
  console.log('============================================================');

  for (const tier of tiers) {
    const items = allResults.filter(r => r.tier === tier);
    if (items.length === 0) continue;
    const passed = items.filter(r => r.status === 'PASS').length;
    console.log(`\n[${tier}] ${passed}/${items.length} PASS`);
    for (const r of items) {
      const icon = r.status === 'PASS' ? 'PASS' : 'FAIL';
      const dur = typeof r.durationMs === 'number' ? ` (${r.durationMs}ms)` : '';
      console.log(`  ${icon}  ${r.id} - ${r.name}${dur}`);
      if (r.status === 'FAIL' && r.error) {
        console.log(`        Reason: ${r.error}`);
      }
    }
  }

  const total = allResults.length;
  const totalPass = allResults.filter(r => r.status === 'PASS').length;
  const totalFail = total - totalPass;
  console.log('\n------------------------------------------------------------');
  console.log(`TOTAL: ${totalPass}/${total} PASS, ${totalFail} FAIL`);
  console.log('------------------------------------------------------------\n');
}

async function removeTmpRootWithRetry(tmpRoot) {
  await new Promise(r => setTimeout(r, 800));
  let lastErr = null;
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      fs.rmSync(tmpRoot, { recursive: true, force: true, maxRetries: 2, retryDelay: 100 });
    } catch (err) {
      lastErr = err;
    }
    if (!fs.existsSync(tmpRoot)) {
      return { ok: true };
    }
    await new Promise(r => setTimeout(r, 400));
  }
  return {
    ok: !fs.existsSync(tmpRoot),
    error: lastErr ? (lastErr.message || String(lastErr)) : 'Directory still exists after retries'
  };
}

async function main() {
  const opts = parseArgs(process.argv);
  const electronBin = require('electron');
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'uniconversor-e2e-'));
  const allResults = [];

  try {
    if (opts.hygiene) {
      const hygResults = await runHygieneAndDocsTests();
      allResults.push(...hygResults);
    }

    if (opts.desktop) {
      const secReport = path.join(tmpRoot, 'security-report.json');
      const secRes = await runElectronDriver(
        electronBin,
        'testes/e2e/security-window.electron.js',
        tmpRoot,
        secReport,
        {},
        30000
      );
      allResults.push(...secRes.results);

      const deskReport = path.join(tmpRoot, 'desktop-report.json');
      const deskRes = await runElectronDriver(
        electronBin,
        'testes/e2e/desktop-driver.electron.js',
        tmpRoot,
        deskReport,
        { ELECTRON_RUN_TESTS: '1' },
        240000
      );
      allResults.push(...deskRes.results);
    }

    if (opts.mobile) {
      const mobReport = path.join(tmpRoot, 'mobile-report.json');
      const mobRes = await runElectronDriver(
        electronBin,
        'testes/e2e/mobile-driver.electron.js',
        tmpRoot,
        mobReport,
        {},
        180000
      );
      allResults.push(...mobRes.results);
    }
  } finally {
    const cleanupRes = await removeTmpRootWithRetry(tmpRoot);
    if (!cleanupRes.ok) {
      const msg = `Temp cleanup leaked ${path.basename(tmpRoot)}: ${cleanupRes.error}`;
      console.error(`[WARN] ${msg}`);
      allResults.push({
        id: 'E2E-CLEANUP',
        tier: 'T4',
        name: 'Temp directory cleanup verification',
        status: 'FAIL',
        durationMs: 0,
        error: msg
      });
    }
  }

  if (opts.json) {
    console.log(JSON.stringify({
      summary: {
        total: allResults.length,
        passed: allResults.filter(r => r.status === 'PASS').length,
        failed: allResults.filter(r => r.status === 'FAIL').length
      },
      results: allResults
    }, null, 2));
  } else {
    printSummary(allResults);
  }

  const anyFailed = allResults.some(r => r.status !== 'PASS');
  process.exit(anyFailed ? 1 : 0);
}

main().catch((err) => {
  console.error('Fatal E2E runner error:', err);
  process.exit(1);
});
