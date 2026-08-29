"use strict";

const e = require("worker_threads");
const t = require("path");
const r = require("fs");
function o(_0x5e5edc) {
  const _0x152e14 = {
    [Symbol.toStringTag]: {
      value: "Module",
    },
  };
  const _0x37e4c1 = Object.create(null, _0x152e14);
  if (_0x5e5edc) {
    for (const _0x39f66e in _0x5e5edc) {
      if (_0x39f66e !== "default") {
        const _0x1b47d7 = Object.getOwnPropertyDescriptor(_0x5e5edc, _0x39f66e);
        Object.defineProperty(
          _0x37e4c1,
          _0x39f66e,
          _0x1b47d7.get
            ? _0x1b47d7
            : {
                enumerable: !0,
                get: () => _0x5e5edc[_0x39f66e],
              },
        );
      }
    }
  }
  _0x37e4c1.default = _0x5e5edc;
  return Object.freeze(_0x37e4c1);
}
let a = null;
e.parentPort.on("message", async (_0x22305d) => {
  if (_0x22305d.type === "embed") {
    const _0xfe0614 = {
      type: "result",
      id: _0x22305d.id,
      error: "not ready",
    };
    if (!a) {
      e.parentPort.postMessage(_0xfe0614);
      return;
    }
    try {
      const _0x57eb72 = await a(_0x22305d.text.slice(0, 512), {
        pooling: "mean",
        normalize: !0,
      });
      e.parentPort.postMessage({
        type: "result",
        id: _0x22305d.id,
        embedding: Array.from(_0x57eb72.data),
      });
    } catch (_0x1f9ef3) {
      e.parentPort.postMessage({
        type: "result",
        id: _0x22305d.id,
        error: _0x1f9ef3?.message || String(_0x1f9ef3),
      });
    }
  }
});
(async function () {
  const { pipeline: _0x438eeb, env: _0x2e522d } = await Promise.resolve().then(
    () => o(require("@xenova/transformers")),
  );
  const _0x3fd6f3 = e.workerData.modelDir;
  if (!r.existsSync(_0x3fd6f3)) {
    throw new Error("模型目录不存在: " + _0x3fd6f3);
  }
  _0x2e522d.localModelPath = t.join(_0x3fd6f3, "..");
  _0x2e522d.allowRemoteModels = !1;
  _0x2e522d.allowLocalModels = !0;
  const _0x40b8ec = Date.now();
  a = await _0x438eeb("feature-extraction", "bge-small-zh", {
    quantized: !0,
    revision: "main",
  });
  e.parentPort.postMessage({
    type: "ready",
    loadTimeMs: Date.now() - _0x40b8ec,
  });
})().catch((_0x302850) => {
  e.parentPort.postMessage({
    type: "error",
    error: _0x302850?.message || String(_0x302850),
  });
});
