'use strict';

const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { URL } = require('node:url');
const electron = require('electron');

const VENDOR_API_DISABLED_CODE = 'ALICE_VENDOR_API_DISABLED';
const VENDOR_API_DISABLED_MESSAGE =
  '该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。';
const blockedVendorRoots = Object.freeze([
  'miyang.cn',
  'miyang.ai',
  'vendor-disabled.invalid',
]);

process.env.ALICE_VENDOR_NETWORK_DISABLED = '1';

function recoveredRequestTarget(input, defaultProtocol = 'https:') {
  if (typeof input === 'string') return input;
  if (input instanceof URL) return input.toString();
  if (input && typeof input.url === 'string') return input.url;
  if (input && typeof input === 'object') {
    const protocol = input.protocol || defaultProtocol;
    const hostname = input.hostname || input.host;
    if (hostname) return `${protocol}//${hostname}${input.path || '/'}`;
  }
  return String(input || '');
}

function recoveredIsBlockedVendorTarget(input, defaultProtocol) {
  const raw = recoveredRequestTarget(input, defaultProtocol);
  if (/[@.]miyang\.ai(?:\b|$)/i.test(raw)) return true;
  try {
    const hostname = new URL(raw).hostname.toLowerCase().replace(/\.$/, '');
    return blockedVendorRoots.some(
      (root) => hostname === root || hostname.endsWith(`.${root}`),
    );
  } catch {
    return false;
  }
}

function recoveredBlockedTargetLabel(input, defaultProtocol) {
  try {
    return new URL(recoveredRequestTarget(input, defaultProtocol)).hostname;
  } catch {
    return 'Alice vendor service';
  }
}

function recoveredVendorDisabledError(input, defaultProtocol) {
  const error = new Error(VENDOR_API_DISABLED_MESSAGE);
  error.code = VENDOR_API_DISABLED_CODE;
  error.hostname = recoveredBlockedTargetLabel(input, defaultProtocol);
  return error;
}

function recoveredVendorDisabledResponse(input, defaultProtocol) {
  console.warn(
    `[Alice Recovered] blocked legacy vendor request: ${recoveredBlockedTargetLabel(input, defaultProtocol)}`,
  );
  return new Response(
    JSON.stringify({
      ok: false,
      error: VENDOR_API_DISABLED_MESSAGE,
      reason: 'vendor_api_disabled',
      code: VENDOR_API_DISABLED_CODE,
      message: VENDOR_API_DISABLED_MESSAGE,
    }),
    {
      status: 451,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    },
  );
}

function recoveredInstallFetchGuard(target, property) {
  const original = target?.[property];
  if (typeof original !== 'function' || original.__aliceVendorGuarded) return;
  const guarded = function recoveredGuardedFetch(input, ...args) {
    if (recoveredIsBlockedVendorTarget(input)) {
      return Promise.resolve(recoveredVendorDisabledResponse(input));
    }
    return original.call(this, input, ...args);
  };
  Object.defineProperty(guarded, '__aliceVendorGuarded', { value: true });
  try {
    Object.defineProperty(target, property, {
      configurable: true,
      enumerable: true,
      writable: true,
      value: guarded,
    });
  } catch {
    try {
      target[property] = guarded;
    } catch {}
  }
}

function recoveredInstallNodeRequestGuard(module, defaultProtocol) {
  for (const property of ['request', 'get']) {
    const original = module[property];
    if (typeof original !== 'function' || original.__aliceVendorGuarded) continue;
    const guarded = function recoveredGuardedRequest(input, ...args) {
      if (recoveredIsBlockedVendorTarget(input, defaultProtocol)) {
        console.warn(
          `[Alice Recovered] blocked legacy vendor request: ${recoveredBlockedTargetLabel(input, defaultProtocol)}`,
        );
        throw recoveredVendorDisabledError(input, defaultProtocol);
      }
      return original.call(this, input, ...args);
    };
    Object.defineProperty(guarded, '__aliceVendorGuarded', { value: true });
    module[property] = guarded;
  }
}

function recoveredInstallUndiciGuards() {
  try {
    const undici = require('undici');
    for (const property of ['fetch', 'request', 'stream', 'pipeline', 'connect']) {
      const original = undici[property];
      if (typeof original !== 'function' || original.__aliceVendorGuarded) continue;
      const guarded = function recoveredGuardedUndici(input, ...args) {
        if (recoveredIsBlockedVendorTarget(input)) {
          console.warn(
            `[Alice Recovered] blocked legacy vendor request: ${recoveredBlockedTargetLabel(input)}`,
          );
          if (property === 'fetch') {
            return Promise.resolve(recoveredVendorDisabledResponse(input));
          }
          return Promise.reject(recoveredVendorDisabledError(input));
        }
        return original.call(this, input, ...args);
      };
      Object.defineProperty(guarded, '__aliceVendorGuarded', { value: true });
      try {
        undici[property] = guarded;
      } catch {}
    }
  } catch {}
}

function recoveredInstallElectronGuards() {
  recoveredInstallFetchGuard(electron.net, 'fetch');

  const originalOpenExternal = electron.shell?.openExternal;
  if (
    typeof originalOpenExternal === 'function' &&
    !originalOpenExternal.__aliceVendorGuarded
  ) {
    const guardedOpenExternal = function recoveredGuardedOpenExternal(url, ...args) {
      if (recoveredIsBlockedVendorTarget(url)) {
        console.warn(
          `[Alice Recovered] blocked legacy vendor navigation: ${recoveredBlockedTargetLabel(url)}`,
        );
        return Promise.reject(recoveredVendorDisabledError(url));
      }
      return originalOpenExternal.call(this, url, ...args);
    };
    Object.defineProperty(guardedOpenExternal, '__aliceVendorGuarded', {
      value: true,
    });
    try {
      electron.shell.openExternal = guardedOpenExternal;
    } catch {}
  }

  const guardedSessions = new WeakSet();
  const installSessionGuard = (targetSession) => {
    if (!targetSession || guardedSessions.has(targetSession)) return;
    guardedSessions.add(targetSession);
    targetSession.webRequest.onBeforeRequest(
      {
        urls: [
          '*://miyang.cn/*',
          '*://*.miyang.cn/*',
          '*://miyang.ai/*',
          '*://*.miyang.ai/*',
          '*://vendor-disabled.invalid/*',
          '*://*.vendor-disabled.invalid/*',
        ],
      },
      (details, callback) => {
        console.warn(
          `[Alice Recovered] blocked legacy vendor web request: ${recoveredBlockedTargetLabel(details.url)}`,
        );
        callback({ cancel: true });
      },
    );
  };

  electron.app.on('web-contents-created', (_event, contents) => {
    installSessionGuard(contents.session);
    contents.on('will-navigate', (event, url) => {
      if (recoveredIsBlockedVendorTarget(url)) {
        event.preventDefault();
        console.warn(
          `[Alice Recovered] blocked legacy vendor navigation: ${recoveredBlockedTargetLabel(url)}`,
        );
      }
    });
  });
  electron.app.whenReady().then(() => installSessionGuard(electron.session.defaultSession));
}

recoveredInstallFetchGuard(globalThis, 'fetch');
recoveredInstallNodeRequestGuard(http, 'http:');
recoveredInstallNodeRequestGuard(https, 'https:');
recoveredInstallUndiciGuards();
recoveredInstallElectronGuards();

// Alice stores its authoritative local state beneath os.homedir()/.alice.
// A recovered development build must not contend with the installed client,
// so the default launcher supplies a project-local synthetic home directory.
const recoveredHome = process.env.ALICE_RECOVERED_DATA_DIR;
const useExistingProfile = process.env.ALICE_RECOVERED_USE_EXISTING_PROFILE === '1';
const diagnosticsEnabled = process.env.ALICE_RECOVERED_DIAGNOSTICS === '1';

console.log('[Alice Recovered] bootstrap', {
  appDir: __dirname,
  isolated: Boolean(recoveredHome && !useExistingProfile),
});

if (recoveredHome && !useExistingProfile) {
  const absoluteHome = path.resolve(recoveredHome);
  fs.mkdirSync(absoluteHome, { recursive: true });
  Object.defineProperty(os, 'homedir', {
    configurable: true,
    enumerable: true,
    value: () => absoluteHome,
  });
}

if (diagnosticsEnabled) {
  const { app } = electron;
  app.on('web-contents-created', (_event, contents) => {
    contents.on('did-start-loading', () => {
      console.log('[Alice Recovered][renderer] did-start-loading', contents.getURL());
    });
    contents.on('did-finish-load', () => {
      console.log('[Alice Recovered][renderer] did-finish-load', contents.getURL());
    });
    contents.on('did-fail-load', (_loadEvent, code, description, url, isMainFrame) => {
      console.error('[Alice Recovered][renderer] did-fail-load', {
        code,
        description,
        url,
        isMainFrame,
      });
    });
    contents.on('preload-error', (_preloadEvent, preloadPath, error) => {
      console.error('[Alice Recovered][renderer] preload-error', preloadPath, error);
    });
  });
}

console.log('[Alice Recovered] loading recovered main process');
require('./out/main/index.recovered.js');
