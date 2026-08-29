'use strict';

const http = require('node:http');
const https = require('node:https');
const { URL } = require('node:url');

const CODE = 'ALICE_VENDOR_API_DISABLED';
const MESSAGE =
  '该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。';
const BLOCKED_ROOTS = Object.freeze([
  'miyang.cn',
  'miyang.ai',
  'vendor-disabled.invalid',
]);

process.env.ALICE_VENDOR_NETWORK_DISABLED = '1';

function requestTarget(input, defaultProtocol = 'https:') {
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

function isBlocked(input, defaultProtocol) {
  try {
    const hostname = new URL(requestTarget(input, defaultProtocol))
      .hostname
      .toLowerCase()
      .replace(/\.$/, '');
    return BLOCKED_ROOTS.some(
      (root) => hostname === root || hostname.endsWith(`.${root}`),
    );
  } catch {
    return false;
  }
}

function blockedHostname(input, defaultProtocol) {
  try {
    return new URL(requestTarget(input, defaultProtocol)).hostname;
  } catch {
    return 'Alice vendor service';
  }
}

function disabledError(input, defaultProtocol) {
  const error = new Error(MESSAGE);
  error.code = CODE;
  error.hostname = blockedHostname(input, defaultProtocol);
  return error;
}

function disabledResponse(input, defaultProtocol) {
  console.warn(
    `[Alice Recovered] blocked legacy vendor request: ${blockedHostname(input, defaultProtocol)}`,
  );
  return new Response(
    JSON.stringify({
      ok: false,
      error: MESSAGE,
      reason: 'vendor_api_disabled',
      code: CODE,
      message: MESSAGE,
    }),
    {
      status: 451,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    },
  );
}

function guardFetch(target, property) {
  const original = target?.[property];
  if (typeof original !== 'function' || original.__aliceVendorGuarded) return;
  const guarded = function guardedVendorFetch(input, ...args) {
    if (isBlocked(input)) return Promise.resolve(disabledResponse(input));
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

function guardRequestModule(module, defaultProtocol) {
  for (const property of ['request', 'get']) {
    const original = module[property];
    if (typeof original !== 'function' || original.__aliceVendorGuarded) continue;
    const guarded = function guardedVendorRequest(input, ...args) {
      if (isBlocked(input, defaultProtocol)) {
        console.warn(
          `[Alice Recovered] blocked legacy vendor request: ${blockedHostname(input, defaultProtocol)}`,
        );
        throw disabledError(input, defaultProtocol);
      }
      return original.call(this, input, ...args);
    };
    Object.defineProperty(guarded, '__aliceVendorGuarded', { value: true });
    module[property] = guarded;
  }
}

function guardUndici() {
  try {
    const undici = require('undici');
    for (const property of ['fetch', 'request', 'stream', 'pipeline', 'connect']) {
      const original = undici[property];
      if (typeof original !== 'function' || original.__aliceVendorGuarded) continue;
      const guarded = function guardedVendorUndici(input, ...args) {
        if (isBlocked(input)) {
          console.warn(
            `[Alice Recovered] blocked legacy vendor request: ${blockedHostname(input)}`,
          );
          if (property === 'fetch') {
            return Promise.resolve(disabledResponse(input));
          }
          return Promise.reject(disabledError(input));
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

guardFetch(globalThis, 'fetch');
guardRequestModule(http, 'http:');
guardRequestModule(https, 'https:');
guardUndici();

module.exports = { CODE, MESSAGE, isBlocked };
