(() => {
  'use strict';

  const CODE = 'ALICE_VENDOR_API_DISABLED';
  const MESSAGE =
    '该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。';
  const ROOTS = Object.freeze([
    'miyang.cn',
    'miyang.ai',
    'vendor-disabled.invalid',
  ]);
  let lastNoticeAt = 0;

  function targetUrl(input) {
    if (typeof input === 'string') return input;
    if (input instanceof URL) return input.toString();
    if (input && typeof input.url === 'string') return input.url;
    return String(input || '');
  }

  function isBlocked(input) {
    const raw = targetUrl(input);
    if (/[@.]miyang\.ai(?:\b|$)/i.test(raw)) return true;
    try {
      const hostname = new URL(raw, window.location.href).hostname
        .toLowerCase()
        .replace(/\.$/, '');
      return ROOTS.some(
        (root) => hostname === root || hostname.endsWith(`.${root}`),
      );
    } catch {
      return false;
    }
  }

  function blockedHost(input) {
    try {
      return new URL(targetUrl(input), window.location.href).hostname;
    } catch {
      return 'Alice vendor service';
    }
  }

  function showNotice(input) {
    console.warn(`[Alice Recovered] blocked legacy vendor request: ${blockedHost(input)}`);
    const now = Date.now();
    if (now - lastNoticeAt < 3000) return;
    lastNoticeAt = now;
    const render = () => {
      document.getElementById('alice-vendor-api-disabled-notice')?.remove();
      const notice = document.createElement('div');
      notice.id = 'alice-vendor-api-disabled-notice';
      notice.setAttribute('role', 'status');
      notice.textContent = MESSAGE;
      Object.assign(notice.style, {
        position: 'fixed',
        left: '50%',
        bottom: '28px',
        zIndex: '2147483647',
        maxWidth: '560px',
        transform: 'translateX(-50%)',
        padding: '12px 16px',
        border: '1px solid rgba(185, 141, 82, 0.35)',
        borderRadius: '12px',
        background: 'rgba(250, 248, 242, 0.97)',
        color: '#5f4b35',
        boxShadow: '0 12px 36px rgba(47, 38, 29, 0.16)',
        font: '13px/1.5 -apple-system, BlinkMacSystemFont, sans-serif',
        textAlign: 'center',
        pointerEvents: 'none',
      });
      document.body.appendChild(notice);
      window.setTimeout(() => notice.remove(), 6000);
    };
    if (document.body) render();
    else window.addEventListener('DOMContentLoaded', render, { once: true });
  }

  function disabledError(input) {
    const error = new Error(MESSAGE);
    error.code = CODE;
    error.hostname = blockedHost(input);
    return error;
  }

  function disabledResponse(input) {
    showNotice(input);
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

  const nativeFetch = window.fetch.bind(window);
  window.fetch = (input, init) =>
    isBlocked(input)
      ? Promise.resolve(disabledResponse(input))
      : nativeFetch(input, init);

  const nativeXhrOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function guardedOpen(method, url, ...args) {
    if (isBlocked(url)) {
      showNotice(url);
      throw disabledError(url);
    }
    return nativeXhrOpen.call(this, method, url, ...args);
  };

  if (typeof window.WebSocket === 'function') {
    const NativeWebSocket = window.WebSocket;
    function GuardedWebSocket(url, protocols) {
      if (isBlocked(url)) {
        showNotice(url);
        throw disabledError(url);
      }
      return protocols === undefined
        ? new NativeWebSocket(url)
        : new NativeWebSocket(url, protocols);
    }
    Object.setPrototypeOf(GuardedWebSocket, NativeWebSocket);
    GuardedWebSocket.prototype = NativeWebSocket.prototype;
    window.WebSocket = GuardedWebSocket;
  }

  if (typeof window.EventSource === 'function') {
    const NativeEventSource = window.EventSource;
    function GuardedEventSource(url, options) {
      if (isBlocked(url)) {
        showNotice(url);
        throw disabledError(url);
      }
      return new NativeEventSource(url, options);
    }
    Object.setPrototypeOf(GuardedEventSource, NativeEventSource);
    GuardedEventSource.prototype = NativeEventSource.prototype;
    window.EventSource = GuardedEventSource;
  }

  if (typeof navigator.sendBeacon === 'function') {
    const nativeSendBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = (url, data) => {
      if (isBlocked(url)) {
        showNotice(url);
        return false;
      }
      return nativeSendBeacon(url, data);
    };
  }

  const nativeWindowOpen = window.open.bind(window);
  window.open = (url, ...args) => {
    if (isBlocked(url)) {
      showNotice(url);
      return null;
    }
    return nativeWindowOpen(url, ...args);
  };

  const patchBridge = () => {
    const bridge = window.alice;
    const original = bridge?.openExternal;
    if (typeof original !== 'function' || original.__aliceVendorGuarded) return;
    const guarded = (url, ...args) => {
      if (isBlocked(url)) {
        showNotice(url);
        return Promise.resolve({
          ok: false,
          reason: 'vendor_api_disabled',
          code: CODE,
          message: MESSAGE,
        });
      }
      return original.call(bridge, url, ...args);
    };
    Object.defineProperty(guarded, '__aliceVendorGuarded', { value: true });
    try {
      bridge.openExternal = guarded;
    } catch {}
  };
  patchBridge();
  window.addEventListener('DOMContentLoaded', patchBridge, { once: true });

  Object.defineProperty(window, '__aliceVendorNetworkGuard', {
    configurable: false,
    enumerable: false,
    writable: false,
    value: Object.freeze({ code: CODE, message: MESSAGE, isBlocked }),
  });
})();
