const fs = require('fs');
const path = require('path');
const { app, BrowserWindow } = require('electron');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const TMP_ROOT = process.env.UNICONVERSOR_E2E_TMP || require('os').tmpdir();
const REPORT_PATH = process.env.UNICONVERSOR_E2E_REPORT;

app.setPath('userData', path.join(TMP_ROOT, 'sec-userData'));

BrowserWindow.prototype.show = function () {};
BrowserWindow.prototype.focus = function () {};

const results = [];

function record(id, name, ok, detailOrErr) {
  results.push({
    id,
    tier: 'T2',
    name,
    status: ok ? 'PASS' : 'FAIL',
    durationMs: 0,
    ...(ok ? { details: detailOrErr || '' } : { error: detailOrErr || 'Failed' })
  });
}

let createdWin = null;
let capturedWebPreferences = null;

app.on('browser-window-created', (_event, win) => {
  if (!createdWin) {
    createdWin = win;
    try {
      if (typeof win.webContents.getLastWebPreferences === 'function') {
        capturedWebPreferences = win.webContents.getLastWebPreferences();
      }
    } catch (_) {}
  }
});

async function runSecurityChecks(win) {
  try {
    await new Promise((resolve) => {
      if (!win.webContents.isLoading()) return resolve();
      win.webContents.once('did-finish-load', resolve);
      setTimeout(resolve, 6000);
    });

    const prefs = capturedWebPreferences ||
      (typeof win.webContents.getLastWebPreferences === 'function' ? win.webContents.getLastWebPreferences() : null);

    const sandboxOk = !!(prefs && prefs.sandbox === true);
    const contextIsoOk = !!(prefs && prefs.contextIsolation === true);
    const nodeIntOk = !!(prefs && prefs.nodeIntegration === false);

    const runtimeCheck = await win.webContents.executeJavaScript(`
      (() => {
        const metaCsp = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
        return {
          hasRequire: typeof window.require !== 'undefined',
          hasProcess: typeof window.process !== 'undefined',
          hasElectronApi: typeof window.electronAPI === 'object' && window.electronAPI !== null,
          cspContent: metaCsp ? metaCsp.getAttribute('content') : ''
        };
      })()
    `);

    const issues = [];
    if (!sandboxOk) issues.push(`sandbox=${prefs ? prefs.sandbox : 'unknown'} (expected true)`);
    if (!contextIsoOk) issues.push(`contextIsolation=${prefs ? prefs.contextIsolation : 'unknown'} (expected true)`);
    if (!nodeIntOk) issues.push(`nodeIntegration=${prefs ? prefs.nodeIntegration : 'unknown'} (expected false)`);
    if (runtimeCheck.hasRequire || runtimeCheck.hasProcess) issues.push('Node globals leaked into renderer');
    if (!runtimeCheck.hasElectronApi) issues.push('window.electronAPI missing');
    if (!runtimeCheck.cspContent || !runtimeCheck.cspContent.includes("default-src")) {
      issues.push('index.html missing Content-Security-Policy meta tag');
    }

    let externalNavBlocked = false;
    await new Promise((resolve) => {
      let settled = false;
      const done = (blocked) => {
        if (!settled) {
          settled = true;
          externalNavBlocked = blocked;
          resolve();
        }
      };
      win.webContents.once('did-fail-load', () => done(true));
      win.webContents.once('did-navigate', (_e, url) => {
        if (url && url.startsWith('https://example.invalid')) {
          done(false);
        }
      });
      win.webContents.loadURL('https://example.invalid/').catch(() => done(true));
      setTimeout(() => {
        const cur = win.webContents.getURL();
        done(!cur.startsWith('https://example.invalid'));
      }, 1500);
    });
    if (!externalNavBlocked) {
      issues.push('will-navigate did not block external URL navigation');
    }

    const willNavigateListeners = win.webContents.listenerCount('will-navigate');
    if (willNavigateListeners < 1) {
      issues.push('No will-navigate guard attached on mainWindow.webContents');
    }

    let windowOpenDenied = true;
    await win.webContents.loadFile(path.join(ROOT_DIR, 'index.html'));
    const childCreatedPromise = new Promise((resolve) => {
      const onCreated = (_e, childWin) => {
        windowOpenDenied = false;
        try { childWin.destroy(); } catch (_) {}
        resolve();
      };
      app.once('browser-window-created', onCreated);
      setTimeout(() => {
        app.removeListener('browser-window-created', onCreated);
        resolve();
      }, 700);
    });
    await win.webContents.executeJavaScript(`(() => { try { window.open('https://example.invalid', '_blank'); } catch (_) {} })()`);
    await childCreatedPromise;

    if (!windowOpenDenied) {
      issues.push('setWindowOpenHandler did not deny window.open');
    }

    if (issues.length > 0) {
      record('D-SEC-01', 'Desktop mainWindow hardening (sandbox, CSP, navigation & window.open)', false, issues.join('; '));
    } else {
      record('D-SEC-01', 'Desktop mainWindow hardening (sandbox, CSP, navigation & window.open)', true, 'sandbox=true, contextIsolation=true, nodeIntegration=false, CSP present, navigation & window.open blocked');
    }
  } catch (err) {
    record('D-SEC-01', 'Desktop mainWindow hardening (sandbox, CSP, navigation & window.open)', false, err && err.message ? err.message : String(err));
  } finally {
    if (REPORT_PATH) {
      fs.writeFileSync(REPORT_PATH, JSON.stringify({ results }, null, 2), 'utf8');
    }
    try {
      for (const w of BrowserWindow.getAllWindows()) {
        if (!w.isDestroyed()) w.destroy();
      }
    } catch (_) {}
    app.exit(0);
  }
}

require(path.join(ROOT_DIR, 'main.js'));

app.whenReady().then(() => {
  const waitStart = Date.now();
  const poll = () => {
    const win = createdWin || BrowserWindow.getAllWindows()[0];
    if (win) {
      runSecurityChecks(win);
      return;
    }
    if (Date.now() - waitStart > 8000) {
      record('D-SEC-01', 'Desktop mainWindow hardening (sandbox, CSP, navigation & window.open)', false, 'mainWindow was not created within 8s');
      if (REPORT_PATH) fs.writeFileSync(REPORT_PATH, JSON.stringify({ results }, null, 2), 'utf8');
      app.exit(0);
      return;
    }
    setTimeout(poll, 50);
  };
  poll();
});
