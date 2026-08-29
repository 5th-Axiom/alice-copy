"use strict";
const e = require("electron");
const r = require("path");
require("crypto");
const n = require("fs");
const i = require("js-yaml");
const o = new Set(["zh", "en", "ko"]);
const t = new Set(["builtin_random", "ops_random", "fixed_asset"]);
const s = new Set(["artwork_only", "caption_left", "caption_right"]);
const a = new Set(["cover", "contain"]);
const d = new Set(["image/png", "image/jpeg", "image/webp"]);
function c(_0x4c1234, _0x440dee) {
  if (
    typeof _0x4c1234 != "object" ||
    _0x4c1234 === null ||
    Array.isArray(_0x4c1234) ||
    (Object.getPrototypeOf(_0x4c1234) !== Object.prototype &&
      Object.getPrototypeOf(_0x4c1234) !== null)
  ) {
    throw new Error(_0x440dee + " must be an object");
  }
  return _0x4c1234;
}
function p(_0x53edef, _0x26c913, _0x16efb7) {
  const _0x39bb97 = new Set(_0x26c913);
  const _0x5a3454 = Object.keys(_0x53edef).filter(
    (_0xeb0c6f) => !_0x39bb97.has(_0xeb0c6f),
  );
  if (_0x5a3454.length > 0) {
    throw new Error(
      _0x16efb7 + " contains unknown fields: " + _0x5a3454.join(","),
    );
  }
}
function l(_0x1d8aa0, _0x21cab7, _0x266dd5) {
  if (_0x266dd5 && _0x1d8aa0 === null) {
    return null;
  }
  if (
    typeof _0x1d8aa0 != "string" ||
    !/(?:Z|[+-]\d{2}:\d{2})$/.test(_0x1d8aa0) ||
    !Number.isFinite(Date.parse(_0x1d8aa0))
  ) {
    throw new Error(_0x21cab7 + " must be an ISO datetime with timezone");
  }
  return _0x1d8aa0;
}
function v(_0x41771f, _0x503b46, _0x41cd98) {
  if (typeof _0x41771f != "string" || !_0x503b46.has(_0x41771f)) {
    throw new Error(_0x41cd98 + " has an unsupported value");
  }
  return _0x41771f;
}
function u(
  _0x2dcd19,
  _0x3a2cae,
  _0x570eda = 0,
  _0x5bf034 = Number.MAX_SAFE_INTEGER,
) {
  if (
    !Number.isSafeInteger(_0x2dcd19) ||
    _0x2dcd19 < _0x570eda ||
    _0x2dcd19 > _0x5bf034
  ) {
    throw new Error(
      _0x3a2cae +
        " must be an integer between " +
        _0x570eda +
        " and " +
        _0x5bf034,
    );
  }
  return _0x2dcd19;
}
function k(_0x25f569, _0xd40669) {
  if (
    typeof _0x25f569 != "number" ||
    !Number.isFinite(_0x25f569) ||
    _0x25f569 < 0 ||
    _0x25f569 > 1
  ) {
    throw new Error(_0xd40669 + " must be between 0 and 1");
  }
  return _0x25f569;
}
function g(_0x5be3d1) {
  return "alice-file://local/" + encodeURIComponent(_0x5be3d1);
}
const R = process.env.ELECTRON_RENDERER_URL
  ? ""
  : r.join(__dirname, "../renderer").replace("app.asar", "app.asar.unpacked");
e.ipcRenderer.on(
  "main-process-log",
  (_0x436d1f, { level: _0x1647a4, msg: _0x2880db }) => {
    const _0x2e99de = "%c[Main]%c " + _0x2880db;
    const _0x173392 = ["color:#888;font-weight:bold", "color:inherit"];
    if (_0x1647a4 === "ERROR") {
      console.error(_0x2e99de, ..._0x173392);
    } else if (_0x1647a4 === "WARN") {
      console.warn(_0x2e99de, ..._0x173392);
    } else {
      console.log(_0x2e99de, ..._0x173392);
    }
  },
);
let m = null;
let h = [];
e.ipcRenderer.on("agent:stream", (_0x394165, _0x4cd761) => {
  if (m) {
    m(_0x4cd761);
  } else {
    if (h.length >= 10000) {
      console.warn(
        "[preload] _streamBuffer overflow (" +
          h.length +
          "), dropping oldest 1000 chunks",
      );
      h = h.slice(-9000);
    }
    h.push(_0x4cd761);
  }
});
e.ipcRenderer.on("agent:stream-batch", (_0x442799, _0x519ba4) => {
  if (m) {
    for (const _0x12636e of _0x519ba4) {
      m(_0x12636e);
    }
  } else {
    if (h.length + _0x519ba4.length >= 10000) {
      console.warn(
        "[preload] _streamBuffer overflow on batch (" +
          h.length +
          "+" +
          _0x519ba4.length +
          "), dropping oldest",
      );
      h = h.slice(-10000 + _0x519ba4.length + 1000);
    }
    h.push(..._0x519ba4);
  }
});
let y = null;
e.ipcRenderer.on("werewolf:stream", (_0x4dc046, _0x3e6937) => {
  y?.(_0x3e6937);
});
let f = null;
e.ipcRenderer.on("guandan:stream", (_0x279d77, _0x42ff6e) => {
  f?.(_0x42ff6e);
});
let S = null;
let w = null;
let P = null;
e.ipcRenderer.on("process:spawned", (_0xafca8b, _0x5d36d2) => {
  const _0x4ae4ea = {
    arvUY: function (_0x1cef72, _0x4a443d) {
      return _0x1cef72?.(_0x4a443d);
    },
  };
  _0x4ae4ea.arvUY(S, _0x5d36d2);
});
e.ipcRenderer.on("process:output", (_0x1ca788, _0x543565) => {
  const _0x3fd72c = {
    NFkyM: function (_0x4f1a9c, _0x4d161e) {
      return _0x4f1a9c?.(_0x4d161e);
    },
  };
  _0x3fd72c.NFkyM(w, _0x543565);
});
e.ipcRenderer.on("process:status", (_0x1d10c8, _0x5cf139) => {
  const _0x5fc0fe = {
    Zcmxb: function (_0x6443e, _0x131cef) {
      return _0x6443e?.(_0x131cef);
    },
  };
  _0x5fc0fe.Zcmxb(P, _0x5cf139);
});
let b = null;
let I = null;
let M = null;
e.ipcRenderer.on("console:started", (_0x515afa, _0x57fa73) => {
  b?.(_0x57fa73);
});
e.ipcRenderer.on("console:output", (_0x3ec090, _0x40e053) => {
  const _0x1d7d74 = {
    IByLX: function (_0x370f7c, _0x38aabd) {
      return _0x370f7c?.(_0x38aabd);
    },
  };
  _0x1d7d74.IByLX(I, _0x40e053);
});
e.ipcRenderer.on("console:finished", (_0x2b4a77, _0x20f8f6) => {
  const _0x4f15ee = {
    eTkwg: function (_0x545e2b, _0x4cc2a9) {
      return _0x545e2b?.(_0x4cc2a9);
    },
  };
  _0x4f15ee.eTkwg(M, _0x20f8f6);
});
let C = null;
let A = null;
e.ipcRenderer.on("console:user-output", (_0x32f558, _0x1d9b13) => {
  const _0x53df4d = {
    cyuCO: function (_0x230611, _0x560d18) {
      return _0x230611?.(_0x560d18);
    },
  };
  _0x53df4d.cyuCO(C, _0x1d9b13);
});
e.ipcRenderer.on("console:user-finished", (_0x4d7396, _0x18071f) => {
  const _0x6a44f1 = {
    KMrww: function (_0x3c75d3, _0x8b89f6) {
      return _0x3c75d3?.(_0x8b89f6);
    },
  };
  _0x6a44f1.KMrww(A, _0x18071f);
});
let L = null;
const T = [];
e.ipcRenderer.on("wechat:newMessage", (_0x16a82e, _0x5e3b68) => {
  if (L) {
    L(_0x5e3b68);
  } else {
    T.push(_0x5e3b68);
    console.log(
      "[preload] wechat:newMessage buffered (no listener), queue=" + T.length,
    );
  }
});
let D = null;
e.ipcRenderer.on("wechat:statusChanged", (_0x305c75, _0x482561) => {
  D?.(_0x482561);
});
let x = null;
e.ipcRenderer.on("agent:skillImprovement", (_0x248627, _0x112535) => {
  const _0x2db98b = {
    ZhtSg: function (_0x512224, _0x4873e4) {
      return _0x512224?.(_0x4873e4);
    },
  };
  _0x2db98b.ZhtSg(x, _0x112535);
});
let F = null;
e.ipcRenderer.on("coordinator:stream", (_0x3f0883, _0x111d3a) => {
  F?.(_0x111d3a);
});
let _ = null;
let B = !1;
const G = [];
function E() {
  if (!B && G.length !== 0 && _) {
    B = true;
    _(G.shift());
  }
}
e.ipcRenderer.on("permission:request", (_0x3e5ee9, _0x55acb2) => {
  const _0x420d60 = {
    ..._0x55acb2,
  };
  _0x420d60.riskLevel = _0x55acb2.risk?.risk ?? _0x55acb2.riskLevel;
  _0x420d60.riskReason = _0x55acb2.risk?.reason ?? _0x55acb2.riskReason;
  const _0x315340 = _0x420d60;
  G.push(_0x315340);
  E();
});
let U = null;
let N = !1;
const q = [];
function H() {
  if (!N && q.length !== 0 && U) {
    N = true;
    U(q.shift());
  }
}
e.ipcRenderer.on("askUser:request", (_0x5001a7, _0x84ef00) => {
  q.push(_0x84ef00);
  H();
});
let W = null;
e.ipcRenderer.on("askUser:timeout", (_0x2e613f, _0x35be82) => {
  N = !1;
  W?.(_0x35be82);
  H();
});
let j = null;
async function V(_0x36abda, ..._0x160ed1) {
  const _0x6d771c = await e.ipcRenderer.invoke(_0x36abda, ..._0x160ed1);
  if (_0x6d771c && typeof _0x6d771c == "object" && _0x6d771c.__ipc_error) {
    throw new Error(_0x6d771c.message || "IPC error");
  }
  return _0x6d771c;
}
e.ipcRenderer.on("voice:result", (_0x481b9b, _0x8d8f60) => {
  j?.(_0x8d8f60);
});
const O = (() => {
  const _0x5e7f0e = process.argv.find((_0x1c570) =>
    _0x1c570.startsWith("--instance-id="),
  );
  return (_0x5e7f0e && parseInt(_0x5e7f0e.split("=")[1], 10)) || 1;
})();
const $ = (function () {
  try {
    const { join: _0x399454 } = require("path");
    const { readFileSync: _0x2c9780, existsSync: _0x1fb5e0 } = require("fs");
    const { homedir: _0x1e5404 } = require("os");
    const _0x272d1a = !!process.env.ELECTRON_RENDERER_URL;
    const _0x52a634 = _0x399454(_0x1e5404(), ".alice-pointer.json");
    let _0x855e19 = _0x399454(_0x1e5404(), _0x272d1a ? ".alice-dev" : ".alice");
    if (_0x1fb5e0(_0x52a634)) {
      try {
        const _0x893ec3 = JSON.parse(_0x2c9780(_0x52a634, "utf-8"));
        if (
          _0x893ec3?.dataDir &&
          typeof _0x893ec3.dataDir == "string" &&
          _0x893ec3.dataDir.trim()
        ) {
          _0x855e19 = _0x893ec3.dataDir.trim();
        }
      } catch {}
    }
    return _0x855e19;
  } catch {
    const { join: _0x3c27f7 } = require("path");
    const { homedir: _0x390ba9 } = require("os");
    return _0x3c27f7(
      _0x390ba9(),
      process.env.ELECTRON_RENDERER_URL ? ".alice-dev" : ".alice",
    );
  }
})();
const K = (() => {
  try {
    const { join: _0x52e45d } = require("path");
    const { readFileSync: _0x46ae78, existsSync: _0x1b645a } = require("fs");
    const _0x13b630 = _0x52e45d($, "ui-prefs.json");
    if (!_0x1b645a(_0x13b630)) {
      return null;
    }
    const _0xa36ff9 = JSON.parse(_0x46ae78(_0x13b630, "utf-8"));
    const _0x303dd4 = _0xa36ff9?.uiLanguage;
    if (_0x303dd4 === "zh" || _0x303dd4 === "en" || _0x303dd4 === "ko") {
      return _0x303dd4;
    } else {
      return null;
    }
  } catch {
    return null;
  }
})();
let J = (function (_0x1648f7, _0x30b51c = console) {
  const _0x5d9906 = r.join(_0x1648f7, "startup-presentation");
  const _0x136586 = r.join(_0x5d9906, "current.yaml");
  if (!n.existsSync(_0x136586)) {
    return null;
  }
  try {
    const _0x23745e = n.statSync(_0x136586);
    if (!_0x23745e.isFile() || _0x23745e.size <= 0 || _0x23745e.size > 262144) {
      throw new Error("current.yaml size is invalid");
    }
    const _0x5a673c = n.readFileSync(_0x136586, "utf8");
    return (function (_0xd9205c, _0x24d972) {
      const _0x163d6c = c(_0xd9205c, "startup cache");
      p(_0x163d6c, ["schema_version", "current", "previous"], "startup cache");
      if (_0x163d6c.schema_version !== 1) {
        throw new Error("startup cache schema version is unsupported");
      }
      const _0x26a74f = c(_0x163d6c.current, "startup cache current");
      p(
        _0x26a74f,
        [
          "revision",
          "etag",
          "server_time",
          "requested_locale",
          "target_languages",
          "selection_mode",
          "fixed_asset_id",
          "valid_from",
          "valid_until",
          "assets",
        ],
        "startup cache current",
      );
      const _0xbf7d56 = v(_0x26a74f.requested_locale, o, "requested_locale");
      if (
        !Array.isArray(_0x26a74f.target_languages) ||
        _0x26a74f.target_languages.length === 0
      ) {
        throw new Error("target_languages must be a non-empty array");
      }
      const _0x1c0564 = [
        ...new Set(
          _0x26a74f.target_languages.map((_0x129c1d, _0x588ab9) =>
            v(_0x129c1d, o, "target_languages[" + _0x588ab9 + "]"),
          ),
        ),
      ];
      const _0x4ec1e2 = v(_0x26a74f.selection_mode, t, "selection_mode");
      if (!Array.isArray(_0x26a74f.assets) || _0x26a74f.assets.length > 50) {
        throw new Error("cached assets must be an array");
      }
      const _0x1c594c = [];
      const _0x518848 = [];
      _0x26a74f.assets.forEach((_0x58a948, _0x12fb8a) => {
        const _0x3fc0bd = "cached assets[" + _0x12fb8a + "]";
        const _0x19ae74 = c(_0x58a948, _0x3fc0bd);
        p(
          _0x19ae74,
          [
            "id",
            "local_object",
            "image_sha256",
            "image_mime",
            "image_bytes",
            "display_mode",
            "fit_mode",
            "focal_x",
            "focal_y",
            "captions",
          ],
          _0x3fc0bd,
        );
        if (
          typeof _0x19ae74.image_sha256 != "string" ||
          !/^[a-f0-9]{64}$/.test(_0x19ae74.image_sha256)
        ) {
          throw new Error(_0x3fc0bd + ".image_sha256 is invalid");
        }
        const _0x83c656 = v(_0x19ae74.image_mime, d, _0x3fc0bd + ".image_mime");
        const _0x4b526d = u(
          _0x19ae74.image_bytes,
          _0x3fc0bd + ".image_bytes",
          1,
          12582912,
        );
        const _0x218e3f = c(_0x19ae74.captions, _0x3fc0bd + ".captions");
        p(_0x218e3f, ["zh", "en", "ko"], _0x3fc0bd + ".captions");
        const _0x371853 = {};
        for (const _0x4bc2f5 of o) {
          const _0x38305e = _0x218e3f[_0x4bc2f5];
          if (
            !Array.isArray(_0x38305e) ||
            _0x38305e.length > 100 ||
            _0x38305e.some(
              (_0x4cc536) =>
                typeof _0x4cc536 != "string" || _0x4cc536.length > 500,
            )
          ) {
            throw new Error(
              _0x3fc0bd + ".captions." + _0x4bc2f5 + " is invalid",
            );
          }
          _0x371853[_0x4bc2f5] = [..._0x38305e];
        }
        const _0x1863be = (function (
          _0x3a16ee,
          _0x2545f9,
          _0x33799d,
          _0x36f7b0,
          _0x3b3db8,
        ) {
          const _0x1547e5 =
            "objects/" +
            _0x33799d +
            (function (_0x594374) {
              if (_0x594374 === "image/png") {
                return ".png";
              } else if (_0x594374 === "image/jpeg") {
                return ".jpg";
              } else {
                return ".webp";
              }
            })(_0x36f7b0);
          if (_0x2545f9 !== _0x1547e5) {
            throw new Error("local_object does not match image hash");
          }
          const _0x7e2f41 = r.resolve(_0x3a16ee, "objects");
          const _0xf5cf8a = r.resolve(_0x3a16ee, _0x1547e5);
          if (!_0xf5cf8a.startsWith("" + _0x7e2f41 + r.sep)) {
            throw new Error("local_object escapes objects directory");
          }
          if (!n.existsSync(_0xf5cf8a)) {
            throw new Error("cached image object is missing");
          }
          const _0x1c949d = n.lstatSync(_0xf5cf8a);
          if (
            !_0x1c949d.isFile() ||
            _0x1c949d.isSymbolicLink() ||
            _0x1c949d.size !== _0x3b3db8
          ) {
            throw new Error("cached image object is invalid");
          }
          return _0xf5cf8a;
        })(
          _0x24d972,
          _0x19ae74.local_object,
          _0x19ae74.image_sha256,
          _0x83c656,
          _0x4b526d,
        );
        const _0x19a3cf = {
          id: u(_0x19ae74.id, _0x3fc0bd + ".id", 1),
          local_object: _0x19ae74.local_object,
          image_sha256: _0x19ae74.image_sha256,
          image_mime: _0x83c656,
          image_bytes: _0x4b526d,
          display_mode: v(
            _0x19ae74.display_mode,
            s,
            _0x3fc0bd + ".display_mode",
          ),
          fit_mode: v(_0x19ae74.fit_mode, a, _0x3fc0bd + ".fit_mode"),
          focal_x: k(_0x19ae74.focal_x, _0x3fc0bd + ".focal_x"),
          focal_y: k(_0x19ae74.focal_y, _0x3fc0bd + ".focal_y"),
          captions: _0x371853,
        };
        _0x1c594c.push(_0x19a3cf);
        _0x518848.push({
          id: _0x19a3cf.id,
          localUrl: g(_0x1863be),
          sha256: _0x19a3cf.image_sha256,
          imageMime: _0x19a3cf.image_mime,
          imageBytes: _0x19a3cf.image_bytes,
          displayMode: _0x19a3cf.display_mode,
          fitMode: _0x19a3cf.fit_mode,
          focalX: _0x19a3cf.focal_x,
          focalY: _0x19a3cf.focal_y,
          captions: _0x19a3cf.captions,
        });
      });
      const _0x2a1676 =
        _0x26a74f.fixed_asset_id === null
          ? null
          : u(_0x26a74f.fixed_asset_id, "fixed_asset_id", 1);
      if (
        new Set(_0x1c594c.map((_0x3c5b1e) => _0x3c5b1e.id)).size !==
        _0x1c594c.length
      ) {
        throw new Error("cached asset IDs must be unique");
      }
      if (_0x4ec1e2 === "builtin_random" && _0x1c594c.length !== 0) {
        throw new Error("cached builtin_random must not include assets");
      }
      if (_0x4ec1e2 !== "fixed_asset" && _0x2a1676 !== null) {
        throw new Error("cached fixed_asset_id is only valid for fixed_asset");
      }
      if (_0x4ec1e2 === "ops_random" && _0x1c594c.length === 0) {
        throw new Error("cached ops_random requires assets");
      }
      if (
        _0x4ec1e2 === "fixed_asset" &&
        (_0x2a1676 !== null || _0x1c594c.length !== 1) &&
        !_0x1c594c.some((_0x3becad) => _0x3becad.id === _0x2a1676)
      ) {
        throw new Error("cached fixed_asset is unresolved");
      }
      let _0x55bb5e = null;
      if (_0x163d6c.previous !== null && _0x163d6c.previous !== undefined) {
        const _0x2b56ea = c(_0x163d6c.previous, "startup cache previous");
        p(_0x2b56ea, ["revision", "object_sha256"], "startup cache previous");
        if (
          !Array.isArray(_0x2b56ea.object_sha256) ||
          _0x2b56ea.object_sha256.some(
            (_0x38ad17) =>
              typeof _0x38ad17 != "string" || !/^[a-f0-9]{64}$/.test(_0x38ad17),
          )
        ) {
          throw new Error("previous.object_sha256 is invalid");
        }
        _0x55bb5e = {
          revision: u(_0x2b56ea.revision, "previous.revision"),
          object_sha256: [...new Set(_0x2b56ea.object_sha256)],
        };
      }
      if (
        _0x26a74f.etag !== null &&
        (typeof _0x26a74f.etag != "string" || _0x26a74f.etag.length > 256)
      ) {
        throw new Error("etag is invalid");
      }
      const _0x504679 = l(_0x26a74f.server_time, "server_time", !1);
      const _0x4af87c = l(_0x26a74f.valid_from, "valid_from", !0);
      const _0x45f72f = l(_0x26a74f.valid_until, "valid_until", !0);
      if (
        _0x4af87c !== null &&
        _0x45f72f !== null &&
        Date.parse(_0x4af87c) >= Date.parse(_0x45f72f)
      ) {
        throw new Error("cached valid_from must be earlier than valid_until");
      }
      if (
        _0x4ec1e2 !== "builtin_random" &&
        (!_0x1c0564.includes(_0xbf7d56) ||
          _0x1c594c.some(
            (_0x43b2d7) =>
              _0x43b2d7.display_mode !== "artwork_only" &&
              _0x43b2d7.captions[_0xbf7d56].every(
                (_0x39cfce) => _0x39cfce.trim().length === 0,
              ),
          ))
      ) {
        throw new Error(
          "cached locale or captions do not satisfy presentation",
        );
      }
      const _0x5a3be9 = {
        revision: u(_0x26a74f.revision, "revision"),
        etag: _0x26a74f.etag,
        server_time: _0x504679,
        requested_locale: _0xbf7d56,
        target_languages: _0x1c0564,
        selection_mode: _0x4ec1e2,
        fixed_asset_id: _0x2a1676,
        valid_from: _0x4af87c,
        valid_until: _0x45f72f,
        assets: _0x1c594c,
      };
      const _0x1d04cb = {
        schema_version: 1,
        current: _0x5a3be9,
        previous: _0x55bb5e,
      };
      const _0x2581d8 = {
        schemaVersion: 1,
        revision: _0x5a3be9.revision,
        etag: _0x5a3be9.etag,
        serverTime: _0x5a3be9.server_time,
        requestedLocale: _0x5a3be9.requested_locale,
        targetLanguages: _0x5a3be9.target_languages,
        selectionMode: _0x5a3be9.selection_mode,
        fixedAssetId: _0x5a3be9.fixed_asset_id,
        validFrom: _0x5a3be9.valid_from,
        validUntil: _0x5a3be9.valid_until,
        assets: _0x518848,
      };
      const _0x24d4ab = {
        document: _0x1d04cb,
        snapshot: _0x2581d8,
      };
      return _0x24d4ab;
    })(
      i.load(_0x5a673c, {
        schema: i.JSON_SCHEMA,
      }),
      _0x5d9906,
    ).snapshot;
  } catch (_0x4e4909) {
    _0x30b51c.warn(
      "[StartupPresentation] 本地缓存无效，使用预置组: " +
        (function (_0x416988, _0x1168df) {
          let _0xd95f8e =
            _0x416988 instanceof Error ? _0x416988.message : String(_0x416988);
          _0xd95f8e = _0xd95f8e.split("\n", 1)[0];
          if (_0x1168df) {
            _0xd95f8e = _0xd95f8e.split(_0x1168df).join("<alice-data>");
          }
          return _0xd95f8e.slice(0, 300);
        })(_0x4e4909, _0x1648f7),
    );
    return null;
  }
})($);
const z = new Set();
e.ipcRenderer.on("startup-presentation:updated", (_0x47c475, _0x4b6f67) => {
  J = _0x4b6f67;
  for (const _0x16d3de of z) {
    try {
      _0x16d3de(_0x4b6f67);
    } catch (_0x183752) {
      console.error(
        "[StartupPresentation] refresh listener failed:",
        _0x183752,
      );
    }
  }
});
const Q = {
  snapshot: J,
  uiLanguage: K,
  getCurrent: () => J,
  onRefresh: (_0xd83937) => {
    z.add(_0xd83937);
    return () => z.delete(_0xd83937);
  },
};
e.contextBridge.exposeInMainWorld("alice", {
  getFilePath: (_0x5cee64) => e.webUtils.getPathForFile(_0x5cee64),
  resourcesPath: R,
  nativeResourcesPath: process.env.ELECTRON_RENDERER_URL
    ? ""
    : process.resourcesPath,
  version: "0.5.44",
  instanceId: O,
  splashUiLanguage: K,
  startupPresentation: Q,
  homeDir: process.env.HOME ?? process.env.USERPROFILE ?? "",
  aliceDirName: process.env.ELECTRON_RENDERER_URL ? ".alice-dev" : ".alice",
  aliceDataDir: $,
  dynamicAvatarPath: (_0x43762a) => {
    const _0xe3834a = r.join($, "avatar", "avatar_" + _0x43762a + ".png");
    try {
      const { existsSync: _0x5e41de } = require("fs");
      if (_0x5e41de(_0xe3834a)) {
        return _0xe3834a;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  },
  dynamicUserAvatarPath: (_0x49360b) => {
    const _0x2bc042 = r.join($, "user-avatar", "user_" + _0x49360b + ".png");
    try {
      const { existsSync: _0x495429 } = require("fs");
      if (_0x495429(_0x2bc042)) {
        return _0x2bc042;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  },
  chat: (_0x1b1148, _0x4888ba, _0x3860e1, _0x8f5880) =>
    e.ipcRenderer.invoke("agent:chat", {
      sessionId: _0x1b1148,
      message: _0x4888ba,
      modelId: _0x3860e1,
      ..._0x8f5880,
    }),
  abort: (_0x305204) =>
    e.ipcRenderer.invoke("agent:abort", {
      sessionId: _0x305204,
    }),
  abortTask: (_0x3fa7e2) =>
    e.ipcRenderer.invoke("agent:abortTask", {
      taskId: _0x3fa7e2,
    }),
  listBackgroundTasks: (_0x16f4a7) =>
    e.ipcRenderer.invoke("agent:listBackgroundTasks", {
      sessionId: _0x16f4a7,
    }),
  onStream: (_0x1cdf40) => {
    m = _0x1cdf40;
    if (h.length > 0) {
      const _0x115228 = h;
      h = [];
      for (const _0x2942e3 of _0x115228) {
        _0x1cdf40(_0x2942e3);
      }
    }
    return () => {
      if (m === _0x1cdf40) {
        m = null;
      }
    };
  },
  onChannelOpenBind: (_0xaba894) => {
    const _0x4d21b6 = (_0x544991, _0x13749d) => _0xaba894(_0x13749d);
    e.ipcRenderer.on("channel:openBind", _0x4d21b6);
    return () => e.ipcRenderer.removeListener("channel:openBind", _0x4d21b6);
  },
  onWechatMessage: (_0x3ecbb0) => {
    L = _0x3ecbb0;
    if (T.length > 0) {
      const _0x2def76 = T.splice(0);
      console.log(
        "[preload] onWechatMessage: replaying " +
          _0x2def76.length +
          " buffered message(s)",
      );
      for (const _0x391adb of _0x2def76) {
        _0x3ecbb0(_0x391adb);
      }
    }
    return () => {
      if (L === _0x3ecbb0) {
        L = null;
      }
    };
  },
  onWechatStatusChanged: (_0x484af2) => {
    D = _0x484af2;
    return () => {
      if (D === _0x484af2) {
        D = null;
      }
    };
  },
  onReady: (_0x32b839) => {
    e.ipcRenderer.on("agent:ready", _0x32b839);
    return () => e.ipcRenderer.removeListener("agent:ready", _0x32b839);
  },
  miyangAuth: {
    getAuthState: () => e.ipcRenderer.invoke("miyang:getAuthState"),
    startLogin: (_0x31cb7e) =>
      e.ipcRenderer.invoke("miyang:startLogin", _0x31cb7e),
    syncBirthday: (_0xaf7d48, _0x36de88) =>
      e.ipcRenderer.invoke("miyang:syncBirthday", _0xaf7d48, _0x36de88),
    logout: (_0x18f854) => e.ipcRenderer.invoke("miyang:logout", _0x18f854),
    refreshToken: () => e.ipcRenderer.invoke("miyang:refreshToken"),
    preClearSync: () => e.ipcRenderer.invoke("miyang:preClearSync"),
    checkAccountSwitch: (_0x76c142) =>
      e.ipcRenderer.invoke("miyang:checkAccountSwitch", _0x76c142),
    confirmAccountSwitch: (_0x32378c) =>
      e.ipcRenderer.invoke("miyang:confirmAccountSwitch", _0x32378c),
    cancelAccountSwitch: () =>
      e.ipcRenderer.invoke("miyang:cancelAccountSwitch"),
    onAccountSwitchDetected: (_0x214be8) => {
      const _0x5369d0 = (_0x3cde00, _0x2df4cd) => _0x214be8(_0x2df4cd);
      e.ipcRenderer.on("miyang:accountSwitchDetected", _0x5369d0);
      return () =>
        e.ipcRenderer.removeListener("miyang:accountSwitchDetected", _0x5369d0);
    },
    onAuthStateChanged: (_0x2aaa88) => {
      const _0x4c2e47 = (_0x30c3c0, _0x4bea8c) => _0x2aaa88(_0x4bea8c);
      e.ipcRenderer.on("miyang:authStateChanged", _0x4c2e47);
      return () =>
        e.ipcRenderer.removeListener("miyang:authStateChanged", _0x4c2e47);
    },
    onLoginSuccess: (_0x36e1a6) => {
      const _0x4f7958 = (_0x1988c8, _0xb6d4ef) => _0x36e1a6(_0xb6d4ef);
      e.ipcRenderer.on("miyang:loginSuccess", _0x4f7958);
      return () =>
        e.ipcRenderer.removeListener("miyang:loginSuccess", _0x4f7958);
    },
    onFirstLoginGift: (_0x2915bb) => {
      const _0x9d927f = (_0x2065a5, _0x55d424) => _0x2915bb(_0x55d424);
      e.ipcRenderer.on("miyang:firstLoginGift", _0x9d927f);
      return () =>
        e.ipcRenderer.removeListener("miyang:firstLoginGift", _0x9d927f);
    },
    onLoginError: (_0x262db5) => {
      const _0x198774 = (_0x509d80, _0x542d9d) => _0x262db5(_0x542d9d);
      e.ipcRenderer.on("miyang:loginError", _0x198774);
      return () => e.ipcRenderer.removeListener("miyang:loginError", _0x198774);
    },
    getProviderStatus: () => e.ipcRenderer.invoke("miyang:getProviderStatus"),
    refreshBalance: () => e.ipcRenderer.invoke("miyang:refreshBalance"),
    refreshAutoKey: () => e.ipcRenderer.invoke("miyang:refreshAutoKey"),
    onProviderStatusChanged: (_0x3d473e) => {
      const _0x44a8d2 = (_0x304920, _0x28cc4c) => _0x3d473e(_0x28cc4c);
      e.ipcRenderer.on("miyang:providerStatusChanged", _0x44a8d2);
      return () =>
        e.ipcRenderer.removeListener("miyang:providerStatusChanged", _0x44a8d2);
    },
    onModelsNeedRefresh: (_0x569981) => {
      const _0x35d0a2 = () => _0x569981();
      e.ipcRenderer.on("miyang:modelsNeedRefresh", _0x35d0a2);
      return () =>
        e.ipcRenderer.removeListener("miyang:modelsNeedRefresh", _0x35d0a2);
    },
  },
  badges: {
    getState: () => e.ipcRenderer.invoke("badge:getState"),
    sync: () => e.ipcRenderer.invoke("badge:sync"),
    ack: (_0x4886ed) => e.ipcRenderer.invoke("badge:ack", _0x4886ed),
    onUpdated: (_0x5558d5) => {
      const _0x430acd = (_0x2af111, _0x22553a) => _0x5558d5(_0x22553a);
      e.ipcRenderer.on("badge:updated", _0x430acd);
      return () => e.ipcRenderer.removeListener("badge:updated", _0x430acd);
    },
    getDeviceState: () => e.ipcRenderer.invoke("badge:getDeviceState"),
    deviceAck: (_0x49f4bd) =>
      e.ipcRenderer.invoke("badge:deviceAck", _0x49f4bd),
    onDeviceUpdated: (_0x43c3fd) => {
      const _0x307b09 = (_0x47e10b, _0x107ca3) => _0x43c3fd(_0x107ca3);
      e.ipcRenderer.on("badge:deviceUpdated", _0x307b09);
      return () =>
        e.ipcRenderer.removeListener("badge:deviceUpdated", _0x307b09);
    },
  },
  benefit: {
    redeem: (_0x10e4d9) =>
      e.ipcRenderer.invoke("benefit:redeem", {
        code: _0x10e4d9,
      }),
    addOutfitToWardrobe: (_0x1a3763, _0x2bf5c5) =>
      e.ipcRenderer.invoke("benefit:addOutfitToWardrobe", {
        letterId: _0x1a3763,
        attachmentId: _0x2bf5c5,
      }),
    onOutfitGrantDelivered: (_0x3cf781) => {
      const _0x31272a = (_0x398f18, _0xb05a0f) => _0x3cf781(_0xb05a0f);
      e.ipcRenderer.on("outfit:grantDelivered", _0x31272a);
      return () =>
        e.ipcRenderer.removeListener("outfit:grantDelivered", _0x31272a);
    },
  },
  cloudSync: {
    listDevices: () => e.ipcRenderer.invoke("sync:listDevices"),
    designateGenerator: (_0x27c71b) =>
      e.ipcRenderer.invoke("sync:designateGenerator", _0x27c71b),
    pushMemory: (_0x10e1e6) =>
      e.ipcRenderer.invoke("sync:pushMemory", _0x10e1e6),
    pullAllMemory: () => e.ipcRenderer.invoke("sync:pullAllMemory"),
    getMemoryPreferences: () =>
      e.ipcRenderer.invoke("sync:getMemoryPreferences"),
    setMemorySyncEnabled: (_0x15b9f5) =>
      e.ipcRenderer.invoke("sync:setMemorySyncEnabled", _0x15b9f5),
    clearAccountMemory: () => e.ipcRenderer.invoke("sync:clearAccountMemory"),
    pushMoment: (_0x223095) =>
      e.ipcRenderer.invoke("sync:pushMoment", _0x223095),
    pushConfig: (_0x289499) =>
      e.ipcRenderer.invoke("sync:pushConfig", _0x289499),
    pullConfig: () => e.ipcRenderer.invoke("sync:pullConfig"),
    listBackups: () => e.ipcRenderer.invoke("sync:listBackups"),
    createBackupMeta: (_0x4c3dcb) =>
      e.ipcRenderer.invoke("sync:createBackupMeta", _0x4c3dcb),
    deleteBackup: (_0x3042b8) =>
      e.ipcRenderer.invoke("sync:deleteBackup", _0x3042b8),
    uploadImage: (_0x50e8a2, _0x537d6a) =>
      e.ipcRenderer.invoke("sync:uploadImage", {
        filePath: _0x50e8a2,
        filename: _0x537d6a,
      }),
    downloadImage: (_0x58d76d, _0x3d2da9) =>
      e.ipcRenderer.invoke("sync:downloadImage", {
        cosUrl: _0x58d76d,
        filename: _0x3d2da9,
      }),
    createCloudBackup: (_0x101c76) =>
      e.ipcRenderer.invoke("sync:createCloudBackup", _0x101c76),
    restoreCloudBackup: (_0x122ee3) =>
      e.ipcRenderer.invoke("sync:restoreCloudBackup", _0x122ee3),
    downloadBackup: (_0x1635a3) =>
      e.ipcRenderer.invoke("sync:downloadBackup", _0x1635a3),
    getStatus: () => e.ipcRenderer.invoke("sync:getStatus"),
    getStorageSummary: () => e.ipcRenderer.invoke("sync:getStorageSummary"),
    upgradeStorage: (_0x55e4a8) =>
      e.ipcRenderer.invoke("sync:upgradeStorage", _0x55e4a8),
    getStorageBalance: () => e.ipcRenderer.invoke("sync:getStorageBalance"),
    getPendingStorageReceipt: () =>
      e.ipcRenderer.invoke("sync:getPendingStorageReceipt"),
    retryPendingStorageUpgrade: () =>
      e.ipcRenderer.invoke("sync:retryPendingStorageUpgrade"),
    onBackupProgress: (_0x2b7b64) => {
      const _0x59358d = (_0x3c6e99, _0x318704) => _0x2b7b64(_0x318704);
      e.ipcRenderer.on("backup:progress", _0x59358d);
      return () => e.ipcRenderer.removeListener("backup:progress", _0x59358d);
    },
    onRestoreProgress: (_0x3daaeb) => {
      const _0x4ea5c0 = (_0x300735, _0x4b6bcb) => _0x3daaeb(_0x4b6bcb);
      e.ipcRenderer.on("backup:restoreProgress", _0x4ea5c0);
      return () =>
        e.ipcRenderer.removeListener("backup:restoreProgress", _0x4ea5c0);
    },
    notifyPageOpen: (_0x495898) =>
      e.ipcRenderer.invoke("sync:notifyPageOpen", _0x495898),
    getLeaseState: () => e.ipcRenderer.invoke("sync:getLeaseState"),
    onLeaseChange: (_0x45f5d6) => {
      const _0x208216 = (_0x24b62b, _0x53d7e8) => _0x45f5d6(_0x53d7e8);
      e.ipcRenderer.on("sync:leaseChanged", _0x208216);
      return () => e.ipcRenderer.removeListener("sync:leaseChanged", _0x208216);
    },
    onHeartbeat: (_0x842c22) => {
      const _0x48836a = (_0x2f730c, _0x2e0bc3) => _0x842c22(_0x2e0bc3);
      e.ipcRenderer.on("sync:heartbeat", _0x48836a);
      return () => e.ipcRenderer.removeListener("sync:heartbeat", _0x48836a);
    },
    onStatusUpdated: (_0x3f88ce) => {
      const _0x2eb6ec = (_0x482c83, _0x415a76) => _0x3f88ce(_0x415a76);
      e.ipcRenderer.on("sync:statusUpdated", _0x2eb6ec);
      return () =>
        e.ipcRenderer.removeListener("sync:statusUpdated", _0x2eb6ec);
    },
    onMemoryPreferencesChanged: (_0x975a02) => {
      const _0x2d1b11 = (_0xabe38, _0x2c44a1) => _0x975a02(_0x2c44a1);
      e.ipcRenderer.on("sync:memoryPreferencesChanged", _0x2d1b11);
      return () =>
        e.ipcRenderer.removeListener(
          "sync:memoryPreferencesChanged",
          _0x2d1b11,
        );
    },
    performLoginMerge: () => e.ipcRenderer.invoke("sync:performLoginMerge"),
    onMergeComplete: (_0x448cdf) => {
      const _0x778a2c = (_0x544b35, _0x5fc480) => _0x448cdf(_0x5fc480);
      e.ipcRenderer.on("sync:mergeComplete", _0x778a2c);
      return () =>
        e.ipcRenderer.removeListener("sync:mergeComplete", _0x778a2c);
    },
  },
  listSessions: () => e.ipcRenderer.invoke("session:list"),
  createSession: (_0xc1444c, _0x547259, _0x1ded58) =>
    e.ipcRenderer.invoke("session:create", {
      workdir: _0xc1444c,
      modelId: _0x547259,
      metadata: _0x1ded58,
    }),
  patchSessionMetadata: (_0x47f2cc, _0x23af13) =>
    e.ipcRenderer.invoke("session:patchMetadata", {
      sessionId: _0x47f2cc,
      patch: _0x23af13,
    }),
  acceptTarotConsent: () => e.ipcRenderer.invoke("tarot:acceptConsent"),
  deleteSession: (_0x4b6f1a) =>
    e.ipcRenderer.invoke("session:delete", {
      sessionId: _0x4b6f1a,
    }),
  archiveSession: (_0x1152da) =>
    e.ipcRenderer.invoke("session:archive", {
      sessionId: _0x1152da,
    }),
  unarchiveSession: (_0x60cfb9) =>
    e.ipcRenderer.invoke("session:unarchive", {
      sessionId: _0x60cfb9,
    }),
  pinSession: (_0x3cbc2d) =>
    e.ipcRenderer.invoke("session:pin", {
      sessionId: _0x3cbc2d,
    }),
  unpinSession: (_0x51deeb) =>
    e.ipcRenderer.invoke("session:unpin", {
      sessionId: _0x51deeb,
    }),
  listArchivedSessions: () => e.ipcRenderer.invoke("session:listArchived"),
  getSessionWorkspaceStats: (_0x52dab8 = !1) =>
    e.ipcRenderer.invoke("session:getWorkspaceStats", {
      forceRefresh: _0x52dab8,
    }),
  clearSessionWorkspace: (_0xecfca0) =>
    e.ipcRenderer.invoke("session:clearWorkspace", {
      sessionId: _0xecfca0,
    }),
  showSessionWorkspace: (_0x473955) =>
    e.ipcRenderer.invoke("session:showWorkspace", {
      sessionId: _0x473955,
    }),
  showUnlinkedWorkspace: (_0x2fccda) =>
    e.ipcRenderer.invoke("session:showUnlinkedWorkspace", {
      directoryName: _0x2fccda,
    }),
  deleteUnlinkedWorkspace: (_0x1b6aad) =>
    e.ipcRenderer.invoke("session:deleteUnlinkedWorkspace", {
      directoryName: _0x1b6aad,
    }),
  renameSession: (_0x244e1b, _0x3b32e7) =>
    e.ipcRenderer.invoke("session:rename", {
      sessionId: _0x244e1b,
      title: _0x3b32e7,
    }),
  setSessionModel: (_0xc54f8e, _0x404047) =>
    e.ipcRenderer.invoke("session:setModel", {
      sessionId: _0xc54f8e,
      modelId: _0x404047,
    }),
  resolveSessionWorkdir: (_0x2d820f) =>
    e.ipcRenderer.invoke("session:resolveWorkdir", {
      sessionId: _0x2d820f,
    }),
  getSessionDefaultWorkdir: (_0x2ae89b) =>
    e.ipcRenderer.invoke("session:defaultWorkdir", {
      sessionId: _0x2ae89b,
    }),
  getNovelProgress: (_0x4c3ea8) =>
    e.ipcRenderer.invoke("novel:getProgress", {
      workdir: _0x4c3ea8,
    }),
  setSessionWorkdir: (_0x1f4f2a, _0x100473) =>
    e.ipcRenderer.invoke("session:setWorkdir", {
      sessionId: _0x1f4f2a,
      workdir: _0x100473,
    }),
  forkSession: (_0x4729a2, _0x47be79, _0xceed47, _0x25be2f) =>
    e.ipcRenderer.invoke("session:fork", {
      sourceSessionId: _0x4729a2,
      title: _0x47be79,
      userMsgCount: _0xceed47,
      shareWorkspace: _0x25be2f,
    }),
  onForkProgress: (_0x4f9bbd) => {
    const _0x481a84 = (_0xb4eb08, _0xcd2416) => _0x4f9bbd(_0xcd2416);
    e.ipcRenderer.on("fork:progress", _0x481a84);
    return () => e.ipcRenderer.removeListener("fork:progress", _0x481a84);
  },
  createGroup: (_0x1d11cd, _0x47aa18) =>
    e.ipcRenderer.invoke("group:create", {
      name: _0x1d11cd,
      workdir: _0x47aa18,
    }),
  listGroups: () => e.ipcRenderer.invoke("group:list"),
  renameGroup: (_0x2a120c, _0x21bbad) =>
    e.ipcRenderer.invoke("group:rename", {
      groupId: _0x2a120c,
      name: _0x21bbad,
    }),
  regenerateGroupName: (_0x1a5060) =>
    e.ipcRenderer.invoke("group:regenerateName", {
      groupId: _0x1a5060,
    }),
  collapseGroup: (_0x3367db, _0x2fbac0) =>
    e.ipcRenderer.invoke("group:collapse", {
      groupId: _0x3367db,
      collapsed: _0x2fbac0,
    }),
  dissolveGroup: (_0x192068) =>
    e.ipcRenderer.invoke("group:dissolve", {
      groupId: _0x192068,
    }),
  addSessionToGroup: (_0x1ecde0, _0x1cdcef) =>
    e.ipcRenderer.invoke("group:addSession", {
      groupId: _0x1ecde0,
      sessionId: _0x1cdcef,
    }),
  removeSessionFromGroup: (_0xfd2a7a) =>
    e.ipcRenderer.invoke("group:removeSession", {
      sessionId: _0xfd2a7a,
    }),
  onGroupRenamed: (_0x50fd4c) => {
    const _0x55ae1a = (_0x2ef55c, _0xc83275) => _0x50fd4c(_0xc83275);
    e.ipcRenderer.on("group:renamed", _0x55ae1a);
    return () => e.ipcRenderer.removeListener("group:renamed", _0x55ae1a);
  },
  openPath: (_0xbdedd8) =>
    e.ipcRenderer.invoke("shell:openPath", {
      path: _0xbdedd8,
    }),
  windowMinimize: () => e.ipcRenderer.invoke("window:minimize"),
  windowMaximize: () => e.ipcRenderer.invoke("window:maximize"),
  windowClose: () => e.ipcRenderer.invoke("window:close"),
  windowIsMaximized: () => e.ipcRenderer.invoke("window:isMaximized"),
  codingGetRuns: (_0x246a47) =>
    e.ipcRenderer.invoke("coding:getRuns", {
      sessionId: _0x246a47,
    }),
  codingGetVerificationReport: (_0x26d8ce, _0x4d34cc) =>
    e.ipcRenderer.invoke("coding:getVerificationReport", {
      sessionId: _0x26d8ce,
      artifactId: _0x4d34cc,
    }),
  codingRerunVerification: (_0x1e9868, _0x51bb22) =>
    e.ipcRenderer.invoke("coding:rerunVerification", {
      sessionId: _0x1e9868,
      taskId: _0x51bb22,
    }),
  codingPause: (_0x8cf8b8, _0x3fa5dc) =>
    e.ipcRenderer.invoke("coding:pause", {
      sessionId: _0x8cf8b8,
      taskId: _0x3fa5dc,
    }),
  codingResume: (_0x36d7e3, _0x549378) =>
    e.ipcRenderer.invoke("coding:resume", {
      sessionId: _0x36d7e3,
      taskId: _0x549378,
    }),
  codingRollback: (_0x5bec09, _0x1575f5) =>
    e.ipcRenderer.invoke("coding:rollback", {
      sessionId: _0x5bec09,
      taskId: _0x1575f5,
    }),
  workspaceListDir: (_0x31d7b2, _0x3ff4fa) =>
    e.ipcRenderer.invoke("workspace:listDir", {
      sessionId: _0x31d7b2,
      relativePath: _0x3ff4fa,
    }),
  workspaceReadFile: (_0x4be901, _0xfbf87) =>
    e.ipcRenderer.invoke("workspace:readFile", {
      sessionId: _0x4be901,
      relativePath: _0xfbf87,
    }),
  workspaceReadFileBase64: (_0x1bead2, _0xbedb5c) =>
    e.ipcRenderer.invoke("workspace:readFileBase64", {
      sessionId: _0x1bead2,
      relativePath: _0xbedb5c,
    }),
  readLocalFileBase64: (_0x568852) =>
    e.ipcRenderer.invoke("fs:readFileBase64", {
      absPath: _0x568852,
    }),
  workspaceRevealInFinder: (_0x311f22, _0x5a67ec) =>
    e.ipcRenderer.invoke("workspace:revealInFinder", {
      sessionId: _0x311f22,
      relativePath: _0x5a67ec,
    }),
  workspaceDeleteFile: (_0x14a01c, _0x5568cc) =>
    e.ipcRenderer.invoke("workspace:deleteFile", {
      sessionId: _0x14a01c,
      relativePath: _0x5568cc,
    }),
  workspaceRename: (_0x59a274, _0x55fc6e, _0x375146) =>
    e.ipcRenderer.invoke("workspace:rename", {
      sessionId: _0x59a274,
      relativePath: _0x55fc6e,
      newName: _0x375146,
    }),
  workspaceCreateDir: (_0xaa837b, _0x215b53) =>
    e.ipcRenderer.invoke("workspace:createDir", {
      sessionId: _0xaa837b,
      relativePath: _0x215b53,
    }),
  workspaceCreateFile: (_0x779570, _0x3671ce) =>
    e.ipcRenderer.invoke("workspace:createFile", {
      sessionId: _0x779570,
      relativePath: _0x3671ce,
    }),
  workspaceGetAbsolutePath: (_0x578090, _0x46d200) =>
    e.ipcRenderer.invoke("workspace:getAbsolutePath", {
      sessionId: _0x578090,
      relativePath: _0x46d200,
    }),
  workspaceWriteFile: (_0x4f55a4, _0x438f6d, _0x1a423c, _0x594862, _0x8b12e6) =>
    e.ipcRenderer.invoke("workspace:writeFile", {
      sessionId: _0x4f55a4,
      relativePath: _0x438f6d,
      content: _0x1a423c,
      expectedMtimeMs: _0x594862,
      expectedSha256: _0x8b12e6,
    }),
  workspaceStatFile: (_0x501818, _0x2e328d) =>
    e.ipcRenderer.invoke("workspace:statFile", {
      sessionId: _0x501818,
      relativePath: _0x2e328d,
    }),
  workspaceImportForReview: (_0x31db5f, _0x4f40ed) =>
    e.ipcRenderer.invoke("workspace:importForReview", {
      sessionId: _0x31db5f,
      sourcePath: _0x4f40ed,
    }),
  workspaceExportDocx: (_0x11caff, _0x1316f7) =>
    e.ipcRenderer.invoke("workspace:exportDocx", {
      sessionId: _0x11caff,
      relativePath: _0x1316f7,
    }),
  editorReviewSaveState: (_0x41e2f3, _0x315f43) =>
    e.ipcRenderer.invoke("editorReview:saveState", {
      sessionId: _0x41e2f3,
      content: _0x315f43,
    }),
  editorReviewLoadState: (_0x300ec5) =>
    e.ipcRenderer.invoke("editorReview:loadState", {
      sessionId: _0x300ec5,
    }),
  getSession: (_0xf6691b) =>
    e.ipcRenderer.invoke("session:get", {
      sessionId: _0xf6691b,
    }),
  getSessionMessages: (_0x5bbb29, _0x57b46d, _0x107fa8) =>
    e.ipcRenderer.invoke("session:getMessages", {
      sessionId: _0x5bbb29,
      limit: _0x57b46d,
      offset: _0x107fa8,
    }),
  getSessionMessageCount: (_0x5b742a) =>
    e.ipcRenderer.invoke("session:getMessageCount", {
      sessionId: _0x5b742a,
    }),
  searchSessionIds: (_0x3892c5) =>
    e.ipcRenderer.invoke("session:searchSessionIds", {
      keyword: _0x3892c5,
    }),
  insertMessage: (_0x517e59, _0x3c94e3, _0xb7c490) =>
    e.ipcRenderer.invoke("session:insertMessage", {
      sessionId: _0x517e59,
      role: _0x3c94e3,
      content: _0xb7c490,
    }),
  insertMessageRaw: (_0xc37c73, _0x36d1b9, _0x4054bc, _0x432003, _0x14b459) =>
    e.ipcRenderer.invoke("session:insertMessageRaw", {
      sessionId: _0xc37c73,
      role: _0x36d1b9,
      content: _0x4054bc,
      tokens: _0x432003,
      metadata: _0x14b459,
    }),
  truncateMessagesFrom: (_0x2f82be, _0x51fa92, _0x4a35ff) =>
    e.ipcRenderer.invoke("session:truncateMessagesFrom", {
      sessionId: _0x2f82be,
      fromCreatedAt: _0x51fa92,
      fromId: _0x4a35ff,
    }),
  updateMessageContent: (_0x118609, _0xe44848, _0x8a154d) =>
    e.ipcRenderer.invoke("session:updateMessageContent", {
      messageId: _0x118609,
      content: _0xe44848,
      metadata: _0x8a154d,
    }),
  requestWechatQrCode: () => e.ipcRenderer.invoke("wechat:requestQrCode"),
  pollWechatQrStatus: (_0x5e3430) =>
    e.ipcRenderer.invoke("wechat:pollQrStatus", {
      qrcodeId: _0x5e3430,
    }),
  clearWechatQrSession: (_0x370e25) =>
    e.ipcRenderer.invoke("wechat:clearQrSession", {
      qrcodeId: _0x370e25,
    }),
  registerWechatBot: (_0x2c4f5f, _0x1ae420, _0x4c6513, _0x4ef60d) =>
    e.ipcRenderer.invoke("wechat:registerBot", {
      botId: _0x2c4f5f,
      sessionId: _0x1ae420,
      token: _0x4c6513,
      modelId: _0x4ef60d,
    }),
  unregisterWechatBot: (_0x3c214f) =>
    e.ipcRenderer.invoke("wechat:unregisterBot", {
      botId: _0x3c214f,
    }),
  verifyTelegramToken: (_0x44fe5a) =>
    e.ipcRenderer.invoke("telegram:verifyToken", {
      token: _0x44fe5a,
    }),
  registerTelegramBot: (_0x85aa0f, _0x186e8c, _0x31b642, _0x189026) =>
    e.ipcRenderer.invoke("telegram:registerBot", {
      botId: _0x85aa0f,
      sessionId: _0x186e8c,
      token: _0x31b642,
      modelId: _0x189026,
    }),
  unregisterTelegramBot: (_0x414b44) =>
    e.ipcRenderer.invoke("telegram:unregisterBot", {
      botId: _0x414b44,
    }),
  sendTelegramReply: (_0x36f635, _0x53ea0b, _0x3b4551) =>
    e.ipcRenderer.invoke("telegram:sendReply", {
      token: _0x36f635,
      chatId: _0x53ea0b,
      text: _0x3b4551,
    }),
  readFileAsBase64: (_0x33ee4a) =>
    e.ipcRenderer.invoke("util:readFileAsBase64", {
      filePath: _0x33ee4a,
    }),
  copyFeishuAvatar: () => e.ipcRenderer.invoke("feishu:copyAvatarToDownloads"),
  verifyFeishuApp: (_0x11d0ae, _0x4a556a) =>
    e.ipcRenderer.invoke("feishu:verifyApp", {
      appId: _0x11d0ae,
      appSecret: _0x4a556a,
    }),
  registerFeishuBot: (_0x4eecbe, _0x3c935c, _0x10a62d, _0x4a3f7c) =>
    e.ipcRenderer.invoke("feishu:registerBot", {
      appId: _0x4eecbe,
      appSecret: _0x3c935c,
      sessionId: _0x10a62d,
      modelId: _0x4a3f7c,
    }),
  unregisterFeishuBot: (_0xc7d802) =>
    e.ipcRenderer.invoke("feishu:unregisterBot", {
      appId: _0xc7d802,
    }),
  verifyEmailAccount: (_0x205a9a) =>
    e.ipcRenderer.invoke("email:verifyAccount", _0x205a9a),
  bindEmailAccount: (_0x2616b3) =>
    e.ipcRenderer.invoke("email:bindAccount", _0x2616b3),
  unbindEmailAccount: (_0x402bca) =>
    e.ipcRenderer.invoke("email:unbindAccount", _0x402bca),
  getEmailList: (_0x4e23be, _0x32c77f) =>
    e.ipcRenderer.invoke("email:getList", _0x4e23be, _0x32c77f),
  getEmailDetail: (_0x3a7a71, _0x10c581, _0x192ee7) =>
    e.ipcRenderer.invoke("email:getDetail", _0x3a7a71, _0x10c581, _0x192ee7),
  searchEmails: (_0x3a74e5, _0xa2a36d, _0xc757e2) =>
    e.ipcRenderer.invoke("email:search", _0x3a74e5, _0xa2a36d, _0xc757e2),
  markEmailRead: (_0x311419, _0x3af12c, _0x34bb72) =>
    e.ipcRenderer.invoke("email:markRead", _0x311419, _0x3af12c, _0x34bb72),
  deleteEmail: (_0x39faf1, _0x2ed527, _0x1d9fa5) =>
    e.ipcRenderer.invoke("email:delete", _0x39faf1, _0x2ed527, _0x1d9fa5),
  getEmailUnreadCount: (_0x14273f) =>
    e.ipcRenderer.invoke("email:getUnreadCount", _0x14273f),
  downloadEmailAttachment: (_0x52808a, _0x48e5a3, _0x4be8bf) =>
    e.ipcRenderer.invoke(
      "email:downloadAttachment",
      _0x52808a,
      _0x48e5a3,
      _0x4be8bf,
    ),
  getEmailFolders: (_0x1b11a1, _0x1f6128) =>
    e.ipcRenderer.invoke("email:getFolders", _0x1b11a1, !!_0x1f6128),
  getEmailFolderCounts: (_0x30b957, _0x2869bd) =>
    e.ipcRenderer.invoke("email:getFolderCounts", _0x30b957, _0x2869bd),
  exportEmailAsFile: (_0x4270d8, _0x5895e1, _0x1877dd) =>
    e.ipcRenderer.invoke("email:exportAsFile", _0x4270d8, _0x5895e1, _0x1877dd),
  getEmailPresets: () => e.ipcRenderer.invoke("email:getPresets"),
  onEmailNewMail: (_0x40704f) => {
    const _0x4b0d3e = (_0x2c7c56, _0x11f1af) => _0x40704f(_0x11f1af);
    e.ipcRenderer.on("email:newMail", _0x4b0d3e);
    return () => e.ipcRenderer.removeListener("email:newMail", _0x4b0d3e);
  },
  onEmailStatusChange: (_0xd285dd) => {
    const _0x23ea21 = (_0x33022b, _0x19026b) => _0xd285dd(_0x19026b);
    e.ipcRenderer.on("email:statusChange", _0x23ea21);
    return () => e.ipcRenderer.removeListener("email:statusChange", _0x23ea21);
  },
  onEmailListUpdated: (_0x3c45e0) => {
    const _0x33ce90 = (_0x2c959b, _0x5bfcc5) => _0x3c45e0(_0x5bfcc5);
    e.ipcRenderer.on("email:listUpdated", _0x33ce90);
    return () => e.ipcRenderer.removeListener("email:listUpdated", _0x33ce90);
  },
  onEmailFolderCountsUpdated: (_0x4dc7d4) => {
    const _0x224fe8 = (_0x6c8768, _0xf20418) => _0x4dc7d4(_0xf20418);
    e.ipcRenderer.on("email:folderCountsUpdated", _0x224fe8);
    return () =>
      e.ipcRenderer.removeListener("email:folderCountsUpdated", _0x224fe8);
  },
  worldDebug: (_0x202a52, _0x38b9cc) =>
    e.ipcRenderer.invoke("world:debug", {
      action: _0x202a52,
      params: _0x38b9cc,
    }),
  askPermission: (_0x31465b, _0x4171ed, _0x81a983) =>
    e.ipcRenderer.invoke("permission:ask", {
      tool: _0x31465b,
      description: _0x4171ed,
      command: _0x81a983,
    }),
  onPermissionRequest: (_0x166bb0) => {
    _ = _0x166bb0;
    E();
    return () => {
      _ = null;
    };
  },
  respondPermission: (_0x156e64, _0x98bb65) => {
    const _0x3c7254 = {
      id: _0x156e64,
      allowed: _0x98bb65,
    };
    e.ipcRenderer.send("permission:respond", _0x3c7254);
    B = !1;
    E();
  },
  respondPermissionAlways: (_0x3e6c0f, _0x4bbcc2) => {
    const _0x4f33c4 = {
      id: _0x3e6c0f,
      allowed: !0,
    };
    e.ipcRenderer.send("permission:respond", _0x4f33c4);
    e.ipcRenderer.invoke("settings:addPermissionRule", {
      tool: _0x4bbcc2,
      action: "allow",
    });
    B = !1;
    E();
  },
  respondDirectoryAccess: (_0x296c3b, _0x1763ec, _0x30d261 = !1) => {
    const _0x164dee = {
      id: _0x296c3b,
      allowed: _0x1763ec,
      persist: _0x30d261,
    };
    e.ipcRenderer.send("permission:respondDirectory", _0x164dee);
    B = !1;
    E();
  },
  onAskUserRequest: (_0xf3a440) => {
    U = _0xf3a440;
    H();
    return () => {
      U = null;
    };
  },
  respondAskUser: (_0x11aa22, _0x5d2f38) => {
    const _0x582b1d = {
      id: _0x11aa22,
      answers: _0x5d2f38,
    };
    e.ipcRenderer.send("askUser:respond", _0x582b1d);
    N = !1;
    H();
  },
  onAskUserTimeout: (_0x40562b) => {
    W = _0x40562b;
    return () => {
      W = null;
    };
  },
  setKey: (_0x313cd7, _0x1ba2c0) =>
    e.ipcRenderer.invoke("keystore:set", {
      providerId: _0x313cd7,
      key: _0x1ba2c0,
    }),
  getKey: (_0x140510) =>
    e.ipcRenderer.invoke("keystore:get", {
      providerId: _0x140510,
    }),
  hasKey: (_0x3d8552) =>
    e.ipcRenderer.invoke("keystore:has", {
      providerId: _0x3d8552,
    }),
  deleteKey: (_0x1c1f13) =>
    e.ipcRenderer.invoke("keystore:delete", {
      providerId: _0x1c1f13,
    }),
  wereadOpenAndFetchKey: () => e.ipcRenderer.invoke("weread:openAndFetchKey"),
  wereadTestKey: (_0x4be65a) =>
    e.ipcRenderer.invoke("weread:testKey", {
      apiKey: _0x4be65a,
    }),
  wereadGetShelf: () => e.ipcRenderer.invoke("weread:getShelf"),
  wereadGetNotebooks: () => e.ipcRenderer.invoke("weread:getNotebooks"),
  wereadGetBookmarks: (_0x3a8fa3) =>
    e.ipcRenderer.invoke("weread:getBookmarks", {
      bookId: _0x3a8fa3,
    }),
  wereadGetReadData: (_0x4d06d2) =>
    e.ipcRenderer.invoke("weread:getReadData", {
      period: _0x4d06d2,
    }),
  wereadGetBestBookmarks: (_0x56bcb7, _0x6c5016) =>
    e.ipcRenderer.invoke("weread:getBestBookmarks", {
      bookId: _0x56bcb7,
      bookTitle: _0x6c5016,
    }),
  wereadGetPublicReviews: (_0x2580bf, _0x1dbb36, _0x2036ec) =>
    e.ipcRenderer.invoke("weread:getPublicReviews", {
      bookId: _0x2580bf,
      listType: _0x1dbb36,
      bookTitle: _0x2036ec,
    }),
  wereadGenerateNote: (_0x2ef296, _0x2fc473, _0x320552, _0x4684f1) =>
    e.ipcRenderer.invoke("weread:generateNote", {
      bookTitle: _0x2ef296,
      text: _0x2fc473,
      source: _0x320552,
      authorName: _0x4684f1,
    }),
  wereadExportAllNotes: () => e.ipcRenderer.invoke("weread:exportAllNotes"),
  wereadSearchBooks: (_0x13cb64) =>
    e.ipcRenderer.invoke("weread:searchBooks", {
      keyword: _0x13cb64,
    }),
  addBookToAlice: (_0x20a94e, _0x4a63e1) =>
    e.ipcRenderer.invoke("reading:addBookToAlice", {
      title: _0x20a94e,
      reason: _0x4a63e1,
    }),
  onWereadExportProgress: (_0x40f9ff) => {
    const _0x2e5e54 = (_0x43953e, _0x27aac9) => _0x40f9ff(_0x27aac9);
    e.ipcRenderer.on("weread:exportProgress", _0x2e5e54);
    return () =>
      e.ipcRenderer.removeListener("weread:exportProgress", _0x2e5e54);
  },
  fetchMiyangModelCatalog: (_0x5bfa6a) =>
    e.ipcRenderer.invoke("provider:fetchMiyangModelCatalog", {
      proxyUrl: _0x5bfa6a,
    }),
  fetchTokendanceRecommendationCatalog: (_0x15c49b) =>
    e.ipcRenderer.invoke("provider:fetchTokendanceRecommendationCatalog", {
      etag: _0x15c49b,
    }),
  fetchProviderModels: (_0x1cb64c, _0x1d6a5e, _0x54a9bb, _0x149838) =>
    e.ipcRenderer.invoke("provider:fetchModels", {
      providerId: _0x1cb64c,
      proxyUrl: _0x1d6a5e,
      baseUrlOverride: _0x54a9bb,
      inlineApiKey: _0x149838?.apiKey,
      inlineBaseUrl: _0x149838?.baseUrl,
      inlineApiType: _0x149838?.apiType,
    }),
  checkCustomProviderCapabilities: (_0x4ed7b5, _0x5a2487) =>
    e.ipcRenderer.invoke("provider:checkCapabilities", {
      providerId: _0x4ed7b5,
      proxyUrl: _0x5a2487,
    }),
  setProviderBaseUrl: (_0x1b8f4a, _0x38083f) =>
    e.ipcRenderer.invoke("provider:setBaseUrl", {
      providerId: _0x1b8f4a,
      baseUrl: _0x38083f,
    }),
  getProviderBalance: (_0x215d0a) =>
    e.ipcRenderer.invoke("provider:getBalance", {
      providerId: _0x215d0a,
    }),
  testProxy: (_0x2400b0) =>
    e.ipcRenderer.invoke("proxy:test", {
      proxyUrl: _0x2400b0,
    }),
  getSettings: () => e.ipcRenderer.invoke("settings:get"),
  setSettings: (_0x138497) => e.ipcRenderer.invoke("settings:set", _0x138497),
  mutateCustomProvider: (_0x3d3026) =>
    e.ipcRenderer.invoke("settings:mutateCustomProvider", _0x3d3026),
  extendMaxIterations: (_0x448bf4, _0x21c152) =>
    e.ipcRenderer.invoke("session:extendMaxIterations", _0x448bf4, _0x21c152),
  setVibrancy: (_0x69b749) => e.ipcRenderer.invoke("vibrancy:set", _0x69b749),
  setZoomFactor: (_0x1a1592) => e.ipcRenderer.invoke("zoom:set", _0x1a1592),
  getPreventSleep: () => e.ipcRenderer.invoke("preventSleep:get"),
  setPreventSleep: (_0x23de5a) =>
    e.ipcRenderer.invoke("preventSleep:set", _0x23de5a),
  setPreventLidSleep: (_0x1c78d7) =>
    e.ipcRenderer.invoke("preventLidSleep:set", _0x1c78d7),
  setPreventSleepDuration: (_0x3f7738) =>
    e.ipcRenderer.invoke("preventSleep:setDuration", _0x3f7738),
  onPreventSleepChanged: (_0x30e373) => {
    const _0xf62727 = (_0x483cbf, _0x2087d8) => _0x30e373(_0x2087d8);
    e.ipcRenderer.on("preventSleep:changed", _0xf62727);
    return () =>
      e.ipcRenderer.removeListener("preventSleep:changed", _0xf62727);
  },
  onPreventLidSleepChanged: (_0x34cb0b) => {
    const _0x2230db = (_0x260c85, _0x401415) => _0x34cb0b(_0x401415);
    e.ipcRenderer.on("preventLidSleep:changed", _0x2230db);
    return () =>
      e.ipcRenderer.removeListener("preventLidSleep:changed", _0x2230db);
  },
  onPreventLidSleepExpired: (_0x181bdf) => {
    const _0x370a01 = () => _0x181bdf();
    e.ipcRenderer.on("preventLidSleep:expired", _0x370a01);
    return () =>
      e.ipcRenderer.removeListener("preventLidSleep:expired", _0x370a01);
  },
  getAliceMd: (_0x53ad18) =>
    e.ipcRenderer.invoke("memory:getAliceMd", {
      workdir: _0x53ad18,
    }),
  setAliceMd: (_0x242f94, _0x4c3dd6) =>
    e.ipcRenderer.invoke("memory:setAliceMd", {
      workdir: _0x242f94,
      content: _0x4c3dd6,
    }),
  getSessionMemories: () => e.ipcRenderer.invoke("memory:getSessions"),
  vectorSearch: (_0x5eaa3f, _0x44ec60, _0x546183) =>
    e.ipcRenderer.invoke("memory:vectorSearch", {
      query: _0x5eaa3f,
      topK: _0x44ec60,
      sessionId: _0x546183,
    }),
  readUserMemory: (_0x314091) =>
    e.ipcRenderer.invoke("userMemory:read", {
      type: _0x314091,
    }),
  updateUserMemory: (_0x5162e2, _0x29a99c) =>
    e.ipcRenderer.invoke("userMemory:update", {
      type: _0x5162e2,
      content: _0x29a99c,
    }),
  clearUserMemory: (_0x4b082d) =>
    e.ipcRenderer.invoke("userMemory:clear", {
      type: _0x4b082d,
    }),
  listUserMemoryVersions: (_0x14825e) =>
    e.ipcRenderer.invoke("userMemory:listVersions", {
      type: _0x14825e,
    }),
  restoreUserMemoryVersion: (_0x3414d1, _0x7b79dc) =>
    e.ipcRenderer.invoke("userMemory:restoreVersion", {
      type: _0x3414d1,
      versionFilename: _0x7b79dc,
    }),
  listMemoryEntries: (_0x30ca66) =>
    e.ipcRenderer.invoke("userMemoryV2:list", {
      type: _0x30ca66,
    }),
  smartAddMemory: (_0x201418, _0x50f05a) =>
    e.ipcRenderer.invoke("userMemoryV2:smartAdd", {
      type: _0x201418,
      content: _0x50f05a,
    }),
  updateMemoryEntry: (_0x347a9c, _0x2cc672) =>
    e.ipcRenderer.invoke("userMemoryV2:update", {
      id: _0x347a9c,
      content: _0x2cc672,
    }),
  archiveMemoryEntry: (_0x5482d6) =>
    e.ipcRenderer.invoke("userMemoryV2:archive", {
      id: _0x5482d6,
    }),
  searchMemoryEntries: (_0x3b58f4, _0x1c61c2, _0x510884) =>
    e.ipcRenderer.invoke("userMemoryV2:search", {
      query: _0x3b58f4,
      type: _0x1c61c2,
      topK: _0x510884,
    }),
  getMemoryStats: () => e.ipcRenderer.invoke("userMemoryV2:stats"),
  reorganizeMemory: () => e.ipcRenderer.invoke("userMemoryV2:reorganize"),
  onReorganizeProgress: (_0x13ccb9) => {
    const _0x2de9bb = (_0x72e6cc, _0x2a80f8) => _0x13ccb9(_0x2a80f8.msg);
    e.ipcRenderer.on("userMemoryV2:reorganize:progress", _0x2de9bb);
    return () =>
      e.ipcRenderer.removeListener(
        "userMemoryV2:reorganize:progress",
        _0x2de9bb,
      );
  },
  extractMemoryFromHistory: () =>
    e.ipcRenderer.invoke("userMemoryV2:extractFromHistory"),
  onExtractFromHistoryProgress: (_0x3cc314) => {
    const _0x4cd334 = (_0x5453f8, _0x148cf8) => _0x3cc314(_0x148cf8.msg);
    e.ipcRenderer.on("userMemoryV2:extractFromHistory:progress", _0x4cd334);
    return () =>
      e.ipcRenderer.removeListener(
        "userMemoryV2:extractFromHistory:progress",
        _0x4cd334,
      );
  },
  listMemorySnapshots: () => e.ipcRenderer.invoke("userMemoryV2:listSnapshots"),
  restoreMemorySnapshot: (_0x434b76) =>
    e.ipcRenderer.invoke("userMemoryV2:restoreSnapshot", {
      filename: _0x434b76,
    }),
  getProfileAll: () => e.ipcRenderer.invoke("userProfile:getAll"),
  getProfileFieldDefs: () => e.ipcRenderer.invoke("userProfile:getFieldDefs"),
  getProfileFilledFields: () =>
    e.ipcRenderer.invoke("userProfile:getFilledFields"),
  getProfileValue: (_0x27ae68) =>
    e.ipcRenderer.invoke("userProfile:get", {
      key: _0x27ae68,
    }),
  getProfileBatch: (_0x21e644) =>
    e.ipcRenderer.invoke("userProfile:getBatch", {
      keys: _0x21e644,
    }),
  setProfileValue: (_0x51df2e, _0x4595d5) =>
    e.ipcRenderer.invoke("userProfile:set", {
      key: _0x51df2e,
      value: _0x4595d5,
    }),
  respondFaceReading: (_0xfaea9a) =>
    e.ipcRenderer.invoke("faceReading:respond", _0xfaea9a),
  removeProfileValue: (_0x4b9569) =>
    e.ipcRenderer.invoke("userProfile:remove", {
      key: _0x4b9569,
    }),
  addProfileCustomField: (_0x5d8ecf, _0x77a3f7, _0x41b3ed) =>
    e.ipcRenderer.invoke("userProfile:addCustomField", {
      key: _0x5d8ecf,
      label: _0x77a3f7,
      value: _0x41b3ed,
    }),
  triggerProfileDistill: () =>
    e.ipcRenderer.invoke("userProfile:triggerDistill"),
  clearProfile: () => e.ipcRenderer.invoke("userProfile:clearAll"),
  getMemorySyncStatus: () => e.ipcRenderer.invoke("memorySync:getStatus"),
  enableMemorySyncNew: () => V("memorySync:enableNew"),
  resumeMemorySync: () => V("memorySync:resume"),
  enableMemorySyncWithToken: (_0x233b2e) =>
    V("memorySync:enableWithToken", _0x233b2e),
  disableMemorySync: () => e.ipcRenderer.invoke("memorySync:disable"),
  disableAndClearMemorySync: () =>
    e.ipcRenderer.invoke("memorySync:disableAndClear"),
  memorySyncNow: () => V("memorySync:syncNow"),
  memorySyncGetDevices: () => e.ipcRenderer.invoke("memorySync:getDevices"),
  switchMemorySyncToken: (_0x5b6d41) => V("memorySync:switchToken", _0x5b6d41),
  regenerateMemorySyncToken: () => V("memorySync:regenerateToken"),
  getAliceEmotionEntries: () => e.ipcRenderer.invoke("aliceEmotion:getAll"),
  getAliceEmotionSummary: () => e.ipcRenderer.invoke("aliceEmotion:getSummary"),
  refreshAliceEmotionSummary: () =>
    e.ipcRenderer.invoke("aliceEmotion:refreshSummary"),
  getAliceEmotionStats: () => e.ipcRenderer.invoke("aliceEmotion:getStats"),
  listSkills: (_0x524d16) =>
    e.ipcRenderer.invoke("skills:list", {
      workdir: _0x524d16,
    }),
  createSkill: (_0xff64ac) => e.ipcRenderer.invoke("skills:create", _0xff64ac),
  updateSkill: (_0x21cf5c) => e.ipcRenderer.invoke("skills:update", _0x21cf5c),
  deleteSkill: (_0x4606b4) =>
    e.ipcRenderer.invoke("skills:delete", {
      filePath: _0x4606b4,
    }),
  importSkillPackage: () => e.ipcRenderer.invoke("skills:importPackage"),
  applySkillImprovement: (_0xf36b4b, _0x42d4dc) =>
    e.ipcRenderer.invoke("skills:applyImprovement", {
      skillFilePath: _0xf36b4b,
      updates: _0x42d4dc,
    }),
  listSkillVersions: (_0x3aac85) =>
    e.ipcRenderer.invoke("skills:listVersions", {
      skillFilePath: _0x3aac85,
    }),
  restoreSkillVersion: (_0x5e6026, _0x40236b) =>
    e.ipcRenderer.invoke("skills:restoreVersion", {
      skillFilePath: _0x5e6026,
      versionFilename: _0x40236b,
    }),
  onSkillImprovement: (_0x57ca20) => {
    x = _0x57ca20;
    return () => {
      if (x === _0x57ca20) {
        x = null;
      }
    };
  },
  getSpans: (_0xbd5941) =>
    e.ipcRenderer.invoke("otel:getSpans", {
      limit: _0xbd5941,
    }),
  getMetrics: () => e.ipcRenderer.invoke("otel:getMetrics"),
  getPersistedSpans: (_0x3e13d3) =>
    e.ipcRenderer.invoke("otel:getPersistedSpans", {
      limit: _0x3e13d3,
    }),
  getStartupProfile: () => e.ipcRenderer.invoke("otel:getStartupProfile"),
  clearMetrics: () => e.ipcRenderer.invoke("otel:clearMetrics"),
  getSystemStatus: () => V("system:status"),
  isAdmin: () => e.ipcRenderer.invoke("system:isAdmin"),
  relaunchAsAdmin: () => e.ipcRenderer.invoke("system:relaunchAsAdmin"),
  openDir: () => e.ipcRenderer.invoke("dialog:openDir"),
  openFile: (_0x27f984) =>
    e.ipcRenderer.invoke("dialog:openFile", {
      mode: _0x27f984,
    }),
  convertHeic: (_0x578990) =>
    e.ipcRenderer.invoke("file:convertHeic", _0x578990),
  readFile: (_0x16fbda) =>
    e.ipcRenderer.invoke("file:read", {
      filePath: _0x16fbda,
    }),
  parseDocument: (_0x52e31a) =>
    e.ipcRenderer.invoke("file:parseDocument", {
      filePath: _0x52e31a,
    }),
  fetchUrl: (_0x1e3711, _0xe328f4) =>
    e.ipcRenderer.invoke("url:fetch", {
      url: _0x1e3711,
      sessionId: _0xe328f4,
    }),
  archiveFileToReferences: (_0x4118bf) =>
    e.ipcRenderer.invoke("file:archiveToReferences", _0x4118bf),
  getRoleInfo: (_0x3751b8) =>
    e.ipcRenderer.invoke("agent:getRoleInfo", {
      roleId: _0x3751b8,
    }),
  listRoles: () => e.ipcRenderer.invoke("agent:listRoles"),
  getTasks: (_0xbbf61c) =>
    e.ipcRenderer.invoke("tasks:list", {
      sessionId: _0xbbf61c,
    }),
  generateTitle: (_0x285aac, _0x3aada5, _0x11be64) =>
    e.ipcRenderer.invoke("session:generateTitle", {
      sessionId: _0x285aac,
      userMessage: _0x3aada5,
      force: _0x11be64,
    }),
  readSubagentResult: (_0x10a5c5) =>
    e.ipcRenderer.invoke("session:readSubagentResult", {
      subagentId: _0x10a5c5,
    }),
  saveSubagentMessages: (_0x2ae266, _0x4c28e6) =>
    e.ipcRenderer.invoke("session:saveSubagentMessages", {
      subagentId: _0x2ae266,
      messages: _0x4c28e6,
    }),
  loadSubagentMessages: (_0x375c63) =>
    e.ipcRenderer.invoke("session:loadSubagentMessages", {
      subagentId: _0x375c63,
    }),
  updateTaskToolResult: (_0x10c577, _0x135097, _0xcb5bc0) =>
    e.ipcRenderer.invoke("session:updateTaskToolResult", {
      sessionId: _0x10c577,
      taskId: _0x135097,
      result: _0xcb5bc0,
    }),
  generateSuggestions: (_0x1d679c) =>
    e.ipcRenderer.invoke("suggestions:generate", {
      workdir: _0x1d679c,
    }),
  runCoordinator: (_0x591672, _0x499495) =>
    e.ipcRenderer.invoke("coordinator:run", {
      tasks: _0x591672,
      requestId: _0x499495,
    }),
  abortCoordinator: (_0x59a0bf) =>
    e.ipcRenderer.invoke("coordinator:abort", {
      requestId: _0x59a0bf,
    }),
  onCoordinatorStream: (_0x2cd65d) => {
    F = _0x2cd65d;
    return () => {
      if (F === _0x2cd65d) {
        F = null;
      }
    };
  },
  runSwarm: (_0x34a37c, _0x23494b) =>
    e.ipcRenderer.invoke("swarm:run", {
      tasks: _0x34a37c,
      timeoutMs: _0x23494b,
    }),
  submitSwarm: (_0x536765) =>
    e.ipcRenderer.invoke("swarm:submit", {
      prompts: _0x536765,
    }),
  getSwarmStatus: (_0x139db5) =>
    e.ipcRenderer.invoke("swarm:status", {
      taskIds: _0x139db5,
    }),
  getMCPStatus: () => e.ipcRenderer.invoke("mcp:status"),
  listLMStudioModels: () => e.ipcRenderer.invoke("lmstudio:listModels"),
  clearVectorMemory: () => e.ipcRenderer.invoke("data:clearVectorMemory"),
  clearAllSessions: () => e.ipcRenderer.invoke("data:clearAllSessions"),
  clearAliceMd: () => e.ipcRenderer.invoke("data:clearAliceMd"),
  demoReset: () => e.ipcRenderer.invoke("data:demoReset"),
  exportMessageZip: (_0x32ace1) =>
    e.ipcRenderer.invoke("message:exportZip", _0x32ace1),
  createBackup: () => e.ipcRenderer.invoke("backup:create"),
  listBackups: () => e.ipcRenderer.invoke("backup:list"),
  getBackupStorageStats: (_0x53e492 = !1) =>
    e.ipcRenderer.invoke("backup:getStorageStats", {
      forceRefresh: _0x53e492,
    }),
  deleteBackup: (_0x588c41) =>
    e.ipcRenderer.invoke("backup:delete", {
      fileName: _0x588c41,
    }),
  restoreBackup: (_0x39b26f, _0x342095) =>
    e.ipcRenderer.invoke("backup:restore", {
      fileName: _0x39b26f,
      password: _0x342095,
    }),
  showBackupInFinder: (_0x130006) =>
    e.ipcRenderer.invoke("backup:showInFinder", {
      fileName: _0x130006,
    }),
  decryptBackupToTemp: (_0x49fb53) =>
    e.ipcRenderer.invoke("backup:decryptToTemp", {
      fileName: _0x49fb53,
    }),
  getAutoBackupSettings: () => e.ipcRenderer.invoke("backup:getAutoSettings"),
  setAutoBackupSettings: (_0xf9f175, _0x3e4cbe) =>
    e.ipcRenderer.invoke("backup:setAutoSettings", {
      enabled: _0xf9f175,
      keepCount: _0x3e4cbe,
    }),
  onAutoBackupDone: (_0x1f16ab) => {
    e.ipcRenderer.on("backup:auto-done", (_0x322275, _0xcf1bb2) =>
      _0x1f16ab(_0xcf1bb2),
    );
  },
  nukeAliceDir: () => e.ipcRenderer.invoke("data:nukeAliceDir"),
  getDataDir: () => e.ipcRenderer.invoke("data:getDataDir"),
  selectNewDataDir: () => e.ipcRenderer.invoke("data:selectNewDataDir"),
  migrateDataDir: (_0x2521b7) =>
    e.ipcRenderer.invoke("data:migrateDataDir", {
      targetDir: _0x2521b7,
    }),
  resetDataDir: () => e.ipcRenderer.invoke("data:resetDataDir"),
  getDiagnostics: () => e.ipcRenderer.invoke("data:getDiagnostics"),
  diagnoseDataDirHealth: (_0x249ab1) =>
    e.ipcRenderer.invoke("data:diagnoseHealth", {
      candidatePaths: _0x249ab1,
    }),
  setDataDirManually: (_0x1357bf, _0xf34a97) =>
    e.ipcRenderer.invoke("data:setDataDirManually", {
      targetDir: _0x1357bf,
      force: _0xf34a97,
    }),
  exportMigrationPack: (_0x3d2af3) =>
    e.ipcRenderer.invoke("data:exportMigrationPack", {
      targetKey: _0x3d2af3,
    }),
  importMigrationPack: (_0x3924fa) =>
    e.ipcRenderer.invoke("data:importMigrationPack", {
      filePath: _0x3924fa,
    }),
  selectMigrationPackFile: () =>
    e.ipcRenderer.invoke("data:selectMigrationPackFile"),
  mergeFromOldDb: (_0x23f824) =>
    e.ipcRenderer.invoke("data:mergeFromOldDb", {
      sourceDbPath: _0x23f824,
    }),
  selectDbFile: () => e.ipcRenderer.invoke("data:selectDbFile"),
  restartApp: () => e.ipcRenderer.invoke("data:restartApp"),
  getLogs: () => e.ipcRenderer.invoke("logs:list"),
  clearLogs: () => e.ipcRenderer.invoke("logs:clear"),
  clearStorageLogs: () => e.ipcRenderer.invoke("storage:clearLogs"),
  listLogFiles: () => e.ipcRenderer.invoke("filelog:listFiles"),
  readLogFile: (_0x2a9f22, _0x255c9b) =>
    e.ipcRenderer.invoke("filelog:readFile", {
      fileName: _0x2a9f22,
      tailLines: _0x255c9b,
    }),
  openLogDir: () => e.ipcRenderer.invoke("filelog:openDir"),
  exportLogFiles: () => e.ipcRenderer.invoke("filelog:export"),
  queryLLMLogs: (_0x46a28b) => e.ipcRenderer.invoke("llmlog:query", _0x46a28b),
  getLLMLogStats: () => e.ipcRenderer.invoke("llmlog:stats"),
  getSessionUsage: (_0x41ece8) =>
    e.ipcRenderer.invoke("llmlog:sessionUsage", _0x41ece8),
  clearLLMLogs: () => e.ipcRenderer.invoke("llmlog:clear"),
  exportLLMLogs: (_0x2b519e) =>
    e.ipcRenderer.invoke("llmlog:export", _0x2b519e),
  exportSingleLLMLog: (_0x30afe9) =>
    e.ipcRenderer.invoke("llmlog:exportSingle", _0x30afe9),
  getLLMLogDistinctCallers: () =>
    e.ipcRenderer.invoke("llmlog:distinctCallers"),
  getLLMLogDistinctModels: () => e.ipcRenderer.invoke("llmlog:distinctModels"),
  getLLMLogSubagentSessions: (_0x59596f) =>
    e.ipcRenderer.invoke("llmlog:subagentSessions", _0x59596f),
  onLLMCallEvent: (_0x2d4efb) => {
    const _0x3b78ca = (_0x3a9f04, _0x5843b6) => _0x2d4efb(_0x5843b6);
    e.ipcRenderer.on("llmlog:call_event", _0x3b78ca);
    return () => e.ipcRenderer.removeListener("llmlog:call_event", _0x3b78ca);
  },
  showNotification: (_0x309f9f, _0x24698b) =>
    e.ipcRenderer.invoke("notification:show", {
      title: _0x309f9f,
      body: _0x24698b,
    }),
  getWellbeingReminderStatus: () =>
    e.ipcRenderer.invoke("wellbeing:getReminderStatus"),
  respondWellbeingReminder: (_0xc812fe) =>
    e.ipcRenderer.invoke("wellbeing:respondReminder", _0xc812fe),
  onWellbeingReminderDue: (_0x23472d) => {
    const _0x13bbb2 = (_0x2a0075, _0x22447e) => _0x23472d(_0x22447e);
    e.ipcRenderer.on("wellbeing:reminderDue", _0x13bbb2);
    return () =>
      e.ipcRenderer.removeListener("wellbeing:reminderDue", _0x13bbb2);
  },
  getSycophancyReminderStatus: () =>
    e.ipcRenderer.invoke("sycophancyReminder:getStatus"),
  respondSycophancyReminder: (_0x57c5db) =>
    e.ipcRenderer.invoke("sycophancyReminder:respond", {
      action: _0x57c5db,
    }),
  openExternal: (_0x213ba5, _0x4ac2e0) =>
    e.ipcRenderer.invoke("shell:openExternal", {
      url: _0x213ba5,
      preferSystemBrowser: !0 === _0x4ac2e0?.preferSystemBrowser,
    }),
  openInPopup: (_0x238e87) =>
    e.ipcRenderer.invoke("shell:openInPopup", {
      url: _0x238e87,
    }),
  openTrustedWebAction: (_0x17deca) =>
    e.ipcRenderer.invoke("trustedWeb:open", _0x17deca),
  consentGet: () => e.ipcRenderer.invoke("consent:get"),
  consentSet: (_0x370440) => e.ipcRenderer.invoke("consent:set", _0x370440),
  consentHasAcked: () => e.ipcRenderer.invoke("consent:hasAcked"),
  fetchText: (_0x36411f) =>
    e.ipcRenderer.invoke("net:fetchText", {
      url: _0x36411f,
    }),
  testSearchBackend: (_0x44467e, _0x5e9bcb) =>
    e.ipcRenderer.invoke("search:test", {
      backendId: _0x44467e,
      key: _0x5e9bcb,
    }),
  testTTS: (_0xdab2db, _0x6fdfcf, _0x5ee873) =>
    e.ipcRenderer.invoke("tts:test", {
      provider: _0xdab2db,
      voiceId: _0x6fdfcf,
      apiKey: _0x5ee873,
    }),
  speakTTS: (_0x49a86a, _0x3712ba, _0x27b8fc) =>
    e.ipcRenderer.invoke("tts:speak", {
      voiceId: _0x49a86a,
      text: _0x3712ba,
      apiKey: _0x27b8fc,
    }),
  synthesizeTTS: (_0x48a6fc, _0x59bcf1, _0x39bbf8) =>
    e.ipcRenderer.invoke("tts:synthesize", {
      text: _0x48a6fc,
      provider: _0x59bcf1,
      voiceId: _0x39bbf8,
    }),
  saveTTSAudio: (_0x4163f7, _0x591228) =>
    e.ipcRenderer.invoke("tts:save", {
      audioBase64: _0x4163f7,
      format: _0x591228,
    }),
  voiceStart: (_0x137541) =>
    e.ipcRenderer.invoke("voice:start", {
      language: _0x137541,
    }),
  voiceStop: () => e.ipcRenderer.invoke("voice:stop"),
  onVoiceResult: (_0x3c8675) => {
    j = _0x3c8675;
    return () => {
      if (j === _0x3c8675) {
        j = null;
      }
    };
  },
  onNavigate: (_0x1674a9) => {
    const _0x11f54b = (_0x5c950c, _0x544fca) => _0x1674a9(_0x544fca);
    e.ipcRenderer.on("navigate", _0x11f54b);
    return () => e.ipcRenderer.removeListener("navigate", _0x11f54b);
  },
  onNewSession: (_0x550362) => {
    e.ipcRenderer.on("new-session", _0x550362);
    return () => e.ipcRenderer.removeListener("new-session", _0x550362);
  },
  onCloseActiveTab: (_0x3355e0) => {
    e.ipcRenderer.on("ide:closeActiveTab", _0x3355e0);
    return () => e.ipcRenderer.removeListener("ide:closeActiveTab", _0x3355e0);
  },
  onLockScreen: (_0x330a15) => {
    e.ipcRenderer.on("security:lockScreen", _0x330a15);
    return () => e.ipcRenderer.removeListener("security:lockScreen", _0x330a15);
  },
  onReadingNoteGenDone: (_0x5b1ac8) => {
    const _0x582f20 = (_0x1c196b, _0x1b8312) => _0x5b1ac8(_0x1b8312);
    e.ipcRenderer.on("reading:noteGenDone", _0x582f20);
    return () => e.ipcRenderer.removeListener("reading:noteGenDone", _0x582f20);
  },
  onReadingNoteGenFailed: (_0x3a8a7c) => {
    const _0x1d8dbd = (_0x24e5f6, _0x3df765) => _0x3a8a7c(_0x3df765);
    e.ipcRenderer.on("reading:noteGenFailed", _0x1d8dbd);
    return () =>
      e.ipcRenderer.removeListener("reading:noteGenFailed", _0x1d8dbd);
  },
  getHotkeys: () => e.ipcRenderer.invoke("hotkey:get"),
  setHotkeys: (_0x13425f) => e.ipcRenderer.invoke("hotkey:set", _0x13425f),
  resetHotkeys: () => e.ipcRenderer.invoke("hotkey:reset"),
  onSessionTitleUpdated: (_0x5b910e) => {
    const _0x1b2c83 = (_0x3b8488, _0x598693) => _0x5b910e(_0x598693);
    e.ipcRenderer.on("session:titleUpdated", _0x1b2c83);
    return () =>
      e.ipcRenderer.removeListener("session:titleUpdated", _0x1b2c83);
  },
  onSessionPreviewUpdated: (_0x24424a) => {
    const _0x4055c5 = (_0x5e7898, _0x4fe466) => _0x24424a(_0x4fe466);
    e.ipcRenderer.on("session:previewUpdated", _0x4055c5);
    return () =>
      e.ipcRenderer.removeListener("session:previewUpdated", _0x4055c5);
  },
  onSessionCreated: (_0x13763a) => {
    const _0x109ed6 = (_0x206fb7, _0x274153) => _0x13763a(_0x274153);
    e.ipcRenderer.on("session:created", _0x109ed6);
    return () => e.ipcRenderer.removeListener("session:created", _0x109ed6);
  },
  checkForUpdates: () => e.ipcRenderer.invoke("updater:check"),
  installUpdate: () => e.ipcRenderer.send("updater:install"),
  installHotfix: () => e.ipcRenderer.send("updater:installHotfix"),
  checkForHotfix: () => e.ipcRenderer.invoke("updater:checkHotfix"),
  onUpdaterStatus: (_0x5338c4) => {
    const _0x40948c = (_0x3b3284, _0x1993be) => _0x5338c4(_0x1993be);
    e.ipcRenderer.on("updater:status", _0x40948c);
    return () => e.ipcRenderer.removeListener("updater:status", _0x40948c);
  },
  syncPageViews: (_0x4d8fda) => e.ipcRenderer.send("pageViews:sync", _0x4d8fda),
  trackEvent: (_0x50c43a, _0x142105) =>
    e.ipcRenderer.send("events:track", {
      name: _0x50c43a,
      props: _0x142105,
    }),
  adminCheckIn: () => e.ipcRenderer.invoke("admin:checkIn"),
  onAdminCheckInResult: (_0x5d8868) => {
    const _0x1780a8 = (_0x52a43d, _0x3ef916) => _0x5d8868(_0x3ef916);
    e.ipcRenderer.on("admin:checkInResult", _0x1780a8);
    return () => e.ipcRenderer.removeListener("admin:checkInResult", _0x1780a8);
  },
  getPythonStatus: () => e.ipcRenderer.invoke("python:getStatus"),
  downloadPython: () => e.ipcRenderer.invoke("python:download"),
  onPythonStatus: (_0x46d164) => {
    const _0x55b5b1 = (_0x504390, _0x3f72f7) => _0x46d164(_0x3f72f7);
    e.ipcRenderer.on("python:status", _0x55b5b1);
    return () => e.ipcRenderer.removeListener("python:status", _0x55b5b1);
  },
  getClipProxyStatus: () => e.ipcRenderer.invoke("cliproxy:getStatus"),
  downloadClipProxy: () => e.ipcRenderer.invoke("cliproxy:download"),
  getClipProxyAccounts: () => e.ipcRenderer.invoke("cliproxy:getAccounts"),
  clipProxyStartOAuth: (_0x5af64a) =>
    e.ipcRenderer.invoke("cliproxy:startOAuth", {
      provider: _0x5af64a,
    }),
  clipProxyDisconnect: (_0x1e2b1a) =>
    e.ipcRenderer.invoke("cliproxy:disconnect", {
      provider: _0x1e2b1a,
    }),
  onClipProxyStatus: (_0x3d808f) => {
    const _0x40512c = (_0x4574ef, _0x1d08c4) => _0x3d808f(_0x1d08c4);
    e.ipcRenderer.on("cliproxy:status", _0x40512c);
    return () => e.ipcRenderer.removeListener("cliproxy:status", _0x40512c);
  },
  onClipProxyAccounts: (_0x1dab6d) => {
    const _0x1e2f3a = (_0x26607e, _0x5b54e3) => _0x1dab6d(_0x5b54e3);
    e.ipcRenderer.on("cliproxy:accounts", _0x1e2f3a);
    return () => e.ipcRenderer.removeListener("cliproxy:accounts", _0x1e2f3a);
  },
  onClipProxyOAuthResult: (_0x3a7eec) => {
    const _0x2f5526 = (_0x5741db, _0x1def57) => _0x3a7eec(_0x1def57);
    e.ipcRenderer.on("cliproxy:oauthResult", _0x2f5526);
    return () =>
      e.ipcRenderer.removeListener("cliproxy:oauthResult", _0x2f5526);
  },
  saveImageToDownloads: (_0x35972a, _0x5c7fdb, _0x1f4665) =>
    e.ipcRenderer.invoke(
      "image:saveToDownloads",
      _0x1f4665
        ? {
            srcPath: _0x35972a,
            filename: _0x5c7fdb,
          }
        : {
            base64: _0x35972a,
            filename: _0x5c7fdb,
          },
    ),
  showImageSaveDialog: (_0x1c282c, _0x2e019e, _0x1e1077) =>
    e.ipcRenderer.invoke(
      "image:showSaveDialog",
      _0x1e1077
        ? {
            srcPath: _0x1c282c,
            filename: _0x2e019e,
          }
        : {
            base64: _0x1c282c,
            filename: _0x2e019e,
          },
    ),
  memoryComicAction: (_0x1ca191) =>
    e.ipcRenderer.invoke("memoryComic:action", _0x1ca191),
  memoryComicExportPdf: (_0x5c5681) =>
    e.ipcRenderer.invoke("memoryComic:exportPdf", _0x5c5681),
  memoryComicShare: (_0x4fde99) =>
    e.ipcRenderer.invoke("memoryComic:share", _0x4fde99),
  ackIdeaNotification: (_0x2cacff) =>
    e.ipcRenderer.invoke("idea:ack", {
      ideaUuid: _0x2cacff,
    }),
  reportPopupEvent: (_0x41c9c9, _0x23db70) =>
    e.ipcRenderer.invoke("popup:event", {
      popupId: _0x41c9c9,
      eventType: _0x23db70,
    }),
  opsGetPending: () => e.ipcRenderer.invoke("ops:getPending"),
  opsExecAction: (_0x161d77) =>
    e.ipcRenderer.invoke("ops:execAction", _0x161d77),
  opsReportEvent: (_0x44aba9) =>
    e.ipcRenderer.invoke("ops:reportEvent", _0x44aba9),
  scanFiles: () => e.ipcRenderer.invoke("files:scan"),
  showFileInFinder: (_0x425828) =>
    e.ipcRenderer.invoke("files:showInFinder", {
      filePath: _0x425828,
    }),
  openCachedFile: (_0x22d375) =>
    e.ipcRenderer.invoke("files:openFile", {
      filePath: _0x22d375,
    }),
  deleteCachedFile: (_0x4fe565) =>
    e.ipcRenderer.invoke("files:delete", {
      filePath: _0x4fe565,
    }),
  readFileBase64: (_0xc6b165) =>
    e.ipcRenderer.invoke("files:readBase64", {
      filePath: _0xc6b165,
    }),
  photosGetIndex: () => e.ipcRenderer.invoke("photos:getIndex"),
  photosSetTopic: (_0x1b309c, _0x116b83) =>
    e.ipcRenderer.invoke("photos:setTopic", {
      hash: _0x1b309c,
      topic: _0x116b83,
    }),
  photosRegister: () => e.ipcRenderer.invoke("photos:register"),
  getHotUpdateConfig: () => e.ipcRenderer.invoke("hotUpdate:getConfig"),
  securityHasKey: () => e.ipcRenderer.invoke("security:hasKey"),
  securitySetup: (_0x4a14cf, _0x12448a) =>
    e.ipcRenderer.invoke("security:setup", {
      masterKey: _0x4a14cf,
      isPassword: _0x12448a,
    }),
  securityUnlock: (_0x5dacea, _0x1d503a) =>
    e.ipcRenderer.invoke("security:unlock", {
      masterKey: _0x5dacea,
      isPassword: _0x1d503a,
    }),
  securityAutoUnlock: () => e.ipcRenderer.invoke("security:autoUnlock"),
  securityLock: () => e.ipcRenderer.invoke("security:lock"),
  securityIsUnlocked: () => e.ipcRenderer.invoke("security:isUnlocked"),
  securityExportKey: () => e.ipcRenderer.invoke("security:exportKey"),
  securityGetKeyMeta: () => e.ipcRenderer.invoke("security:getKeyMeta"),
  securityMigrate: () => e.ipcRenderer.invoke("security:migrate"),
  securityIsMigrated: () => e.ipcRenderer.invoke("security:isMigrated"),
  securityIsPasswordBased: () =>
    e.ipcRenderer.invoke("security:isPasswordBased"),
  securityUpgradeToPassword: (_0x493494) =>
    e.ipcRenderer.invoke("security:upgradeToPassword", {
      newPassword: _0x493494,
    }),
  securitySetPasswordHint: (_0xc534fb) =>
    e.ipcRenderer.invoke("security:setPasswordHint", {
      hint: _0xc534fb,
    }),
  securityGetPasswordHint: () =>
    e.ipcRenderer.invoke("security:getPasswordHint"),
  appRelaunch: () => e.ipcRenderer.invoke("app:relaunch"),
  securitySetPin: (_0x5d64e6) =>
    e.ipcRenderer.invoke("security:setPin", {
      pin: _0x5d64e6,
    }),
  securityVerifyPin: (_0x115287) =>
    e.ipcRenderer.invoke("security:verifyPin", {
      pin: _0x115287,
    }),
  securityHasPin: () => e.ipcRenderer.invoke("security:hasPin"),
  securityClearPin: () => e.ipcRenderer.invoke("security:clearPin"),
  calendarQuery: (_0x26a79e, _0x204017) =>
    e.ipcRenderer.invoke("calendar:query", {
      start: _0x26a79e,
      end: _0x204017,
    }),
  calendarAdd: (_0x7986e) => e.ipcRenderer.invoke("calendar:add", _0x7986e),
  calendarMove: (_0x42c00c, _0x3f3f95, _0xa0d937) =>
    e.ipcRenderer.invoke("calendar:move", {
      uid: _0x42c00c,
      newStart: _0x3f3f95,
      newEnd: _0xa0d937,
    }),
  calendarUpdate: (_0x30ad43) =>
    e.ipcRenderer.invoke("calendar:update", _0x30ad43),
  aiComplete: (_0x33e2f4) =>
    e.ipcRenderer.invoke("ai:complete", {
      prompt: _0x33e2f4,
    }),
  todoList: (_0x25f68c) => e.ipcRenderer.invoke("todo:list", _0x25f68c),
  todoAllTags: () => e.ipcRenderer.invoke("todo:allTags"),
  todoCreate: (_0x55fc6) => e.ipcRenderer.invoke("todo:create", _0x55fc6),
  todoUpdate: (_0x391858, _0x54b265) =>
    e.ipcRenderer.invoke("todo:update", {
      id: _0x391858,
      patch: _0x54b265,
    }),
  todoComplete: (_0x38e425) =>
    e.ipcRenderer.invoke("todo:complete", {
      id: _0x38e425,
    }),
  todoReopen: (_0x487360) =>
    e.ipcRenderer.invoke("todo:reopen", {
      id: _0x487360,
    }),
  todoDelete: (_0x3095ff) =>
    e.ipcRenderer.invoke("todo:delete", {
      id: _0x3095ff,
    }),
  todoAddSubtask: (_0x48bf13, _0x18286f) =>
    e.ipcRenderer.invoke("todo:addSubtask", {
      todoId: _0x48bf13,
      title: _0x18286f,
    }),
  todoToggleSubtask: (_0x34a42a, _0x329e49) =>
    e.ipcRenderer.invoke("todo:toggleSubtask", {
      subtaskId: _0x34a42a,
      done: _0x329e49,
    }),
  todoDeleteSubtask: (_0x4d9d8a) =>
    e.ipcRenderer.invoke("todo:deleteSubtask", {
      subtaskId: _0x4d9d8a,
    }),
  todoEnrich: (_0x47e90f) =>
    e.ipcRenderer.invoke("todo:enrich", {
      id: _0x47e90f,
    }),
  todoGet: (_0x37ef75) =>
    e.ipcRenderer.invoke("todo:get", {
      id: _0x37ef75,
    }),
  onTodoEnrichField: (_0x2da7b8) => {
    const _0x563663 = (_0x1155cc, _0x5a0268) => _0x2da7b8(_0x5a0268);
    e.ipcRenderer.on("todo:enrichField", _0x563663);
    return () => e.ipcRenderer.removeListener("todo:enrichField", _0x563663);
  },
  calendarDelete: (_0x5bf823) =>
    e.ipcRenderer.invoke("calendar:delete", {
      uid: _0x5bf823,
    }),
  calendarListCalendars: () => e.ipcRenderer.invoke("calendar:listCalendars"),
  calendarCheckPermission: () =>
    e.ipcRenderer.invoke("calendar:checkPermission"),
  calendarEnsureAliceCalendar: () =>
    e.ipcRenderer.invoke("calendar:ensureAliceCalendar"),
  calendarIcalList: () => e.ipcRenderer.invoke("calendar:ical:list"),
  calendarIcalAdd: (_0x138feb, _0x544887) =>
    e.ipcRenderer.invoke("calendar:ical:add", {
      url: _0x138feb,
      name: _0x544887,
    }),
  calendarIcalRemove: (_0x45e1d2) =>
    e.ipcRenderer.invoke("calendar:ical:remove", {
      id: _0x45e1d2,
    }),
  calendarIcalRefresh: (_0x4e6b4c) =>
    e.ipcRenderer.invoke("calendar:ical:refresh", {
      id: _0x4e6b4c,
    }),
  calendarIcalTest: (_0x1cc998) =>
    e.ipcRenderer.invoke("calendar:ical:test", {
      url: _0x1cc998,
    }),
  getInstanceId: () => e.ipcRenderer.invoke("alice:getInstanceId"),
  getDeviceId: () => e.ipcRenderer.invoke("alice:getDeviceId"),
  openDevTools: () => e.ipcRenderer.invoke("window:openDevTools"),
  resolveImageUrl: (_0x3a7939) =>
    e.ipcRenderer.invoke("image:resolve", _0x3a7939),
  pagesList: () => e.ipcRenderer.invoke("pages:list"),
  pagesGet: (_0xda8bc3) =>
    e.ipcRenderer.invoke("pages:get", {
      slug: _0xda8bc3,
    }),
  pagesGetRenderedHtml: (_0x3bfebe) =>
    e.ipcRenderer.invoke("pages:getRenderedHtml", {
      slug: _0x3bfebe,
    }),
  pagesStorageWriteAll: (_0x2b384e, _0x5750fc) =>
    e.ipcRenderer.invoke("pages:storageWriteAll", {
      slug: _0x2b384e,
      data: _0x5750fc,
    }),
  pagesDelete: (_0x514552) =>
    e.ipcRenderer.invoke("pages:delete", {
      slug: _0x514552,
    }),
  pagesGetPreloadPath: () => e.ipcRenderer.invoke("pages:getPreloadPath"),
  pagesOpenInWindow: (_0xe65882, _0x4ee094, _0x511dec) =>
    e.ipcRenderer.invoke("pages:openInWindow", {
      slug: _0xe65882,
      title: _0x4ee094,
      html: _0x511dec,
    }),
  onPageSendToAlice: (_0x1150f7) => {
    const _0x164e4 = (_0x497a70, _0x2cc82b) => _0x1150f7(_0x2cc82b);
    e.ipcRenderer.on("pages:sendToAliceRequest", _0x164e4);
    return () =>
      e.ipcRenderer.removeListener("pages:sendToAliceRequest", _0x164e4);
  },
  builtinAppReadFile: (_0xe35da7) =>
    e.ipcRenderer.invoke("builtinApp:readFile", {
      path: _0xe35da7,
    }),
  builtinAppListDir: (_0x59fc76) =>
    e.ipcRenderer.invoke("builtinApp:listDir", {
      path: _0x59fc76,
    }),
  builtinAppSelectDir: () => e.ipcRenderer.invoke("builtinApp:selectDir"),
  personaGetConfig: () => e.ipcRenderer.invoke("persona:getConfig"),
  personaGetCssVariables: () => e.ipcRenderer.invoke("persona:getCssVariables"),
  personaGetFieldDefs: () => e.ipcRenderer.invoke("persona:getFieldDefs"),
  personaSetConfig: (_0x12e897) =>
    e.ipcRenderer.invoke("persona:setConfig", {
      patch: _0x12e897,
    }),
  personaReset: () => e.ipcRenderer.invoke("persona:reset"),
  userStylesGetCssText: () => e.ipcRenderer.invoke("userStyles:getCssText"),
  userStylesGetVars: () => e.ipcRenderer.invoke("userStyles:getVars"),
  userStylesWrite: (_0x3147e2, _0x3289c9) =>
    e.ipcRenderer.invoke("userStyles:write", {
      vars: _0x3147e2,
      mode: _0x3289c9,
    }),
  userStylesReset: () => e.ipcRenderer.invoke("userStyles:reset"),
  personaGetSystemPrompt: () => e.ipcRenderer.invoke("persona:getSystemPrompt"),
  personaSetSystemPrompt: (_0x1ea25c) =>
    e.ipcRenderer.invoke("persona:setSystemPrompt", {
      content: _0x1ea25c,
    }),
  personaClearSystemPrompt: () =>
    e.ipcRenderer.invoke("persona:clearSystemPrompt"),
  personaListPromptVersions: () =>
    e.ipcRenderer.invoke("persona:listPromptVersions"),
  personaReadPromptVersion: (_0x5ee9fc) =>
    e.ipcRenderer.invoke("persona:readPromptVersion", {
      name: _0x5ee9fc,
    }),
  onPersonaChanged: (_0x3e8497) => {
    const _0x4039ab = (_0x9bd919, _0x16a3e0) => _0x3e8497(_0x16a3e0);
    e.ipcRenderer.on("persona:changed", _0x4039ab);
    return () => e.ipcRenderer.removeListener("persona:changed", _0x4039ab);
  },
  onUserStylesChanged: (_0xa4a36c) => {
    const _0xe15a10 = (_0x399f2d, _0xcd4f58) => _0xa4a36c(_0xcd4f58);
    e.ipcRenderer.on("userStyles:changed", _0xe15a10);
    return () => e.ipcRenderer.removeListener("userStyles:changed", _0xe15a10);
  },
  onThemeChanged: (_0x38bf7e) => {
    const _0x4bc700 = (_0x11d392, _0x2a1725) => _0x38bf7e(_0x2a1725);
    e.ipcRenderer.on("settings:themeChanged", _0x4bc700);
    return () =>
      e.ipcRenderer.removeListener("settings:themeChanged", _0x4bc700);
  },
  onCustomThemeCSSChanged: (_0x53e4b9) => {
    const _0x1b38e4 = (_0x32dd71, _0xfc95d3) => _0x53e4b9(_0xfc95d3);
    e.ipcRenderer.on("customTheme:changed", _0x1b38e4);
    return () => e.ipcRenderer.removeListener("customTheme:changed", _0x1b38e4);
  },
  customThemeGetPath: () => e.ipcRenderer.invoke("customTheme:getPath"),
  customThemeGetCss: () => e.ipcRenderer.invoke("customTheme:getCss"),
  customThemeSetCss: (_0x41764c) =>
    e.ipcRenderer.invoke("customTheme:setCss", _0x41764c),
  widgetsList: () => e.ipcRenderer.invoke("widgets:list"),
  widgetsSlots: () => e.ipcRenderer.invoke("widgets:slots"),
  widgetsListSlotBindings: () =>
    e.ipcRenderer.invoke("widgets:listSlotBindings"),
  widgetsGetSlotBinding: (_0x21473d) =>
    e.ipcRenderer.invoke("widgets:getSlotBinding", _0x21473d),
  widgetsGet: (_0x344dce) =>
    e.ipcRenderer.invoke("widgets:get", {
      slug: _0x344dce,
    }),
  widgetsGetFiles: (_0x2b5ede) =>
    e.ipcRenderer.invoke("widgets:getFiles", {
      slug: _0x2b5ede,
    }),
  widgetsGetRenderedHtml: (_0x34c618) =>
    e.ipcRenderer.invoke("widgets:getRenderedHtml", {
      slug: _0x34c618,
    }),
  widgetsStorageRead: (_0x4ec87e) =>
    e.ipcRenderer.invoke("widgets:storageRead", {
      slug: _0x4ec87e,
    }),
  widgetsStorageWrite: (_0x3fd060, _0x368111) =>
    e.ipcRenderer.invoke("widgets:storageWrite", {
      slug: _0x3fd060,
      data: _0x368111,
    }),
  widgetsBindSlot: (_0x2f0bad, _0x26b516) =>
    e.ipcRenderer.invoke("widgets:bindSlot", {
      slot: _0x2f0bad,
      slug: _0x26b516,
    }),
  widgetsAddToSlot: (_0x2a044f, _0x263805) =>
    e.ipcRenderer.invoke("widgets:addToSlot", {
      slot: _0x2a044f,
      slug: _0x263805,
    }),
  widgetsRemoveFromSlot: (_0x164a01, _0x54eafd) =>
    e.ipcRenderer.invoke("widgets:removeFromSlot", {
      slot: _0x164a01,
      slug: _0x54eafd,
    }),
  widgetsSetSlotActive: (_0x2bfb2d, _0x4cee5e, _0x25c21d) =>
    e.ipcRenderer.invoke("widgets:setSlotActive", {
      slot: _0x2bfb2d,
      index: _0x4cee5e,
      mode: _0x25c21d,
    }),
  widgetsDelete: (_0xc5da88) =>
    e.ipcRenderer.invoke("widgets:delete", {
      slug: _0xc5da88,
    }),
  codegenAllowlist: () => e.ipcRenderer.invoke("codegen:allowlist"),
  codegenAvailableModels: () =>
    e.ipcRenderer.invoke("codegen:availableCodegenModels"),
  codegenGetPreferences: () => e.ipcRenderer.invoke("codegen:getPreferences"),
  codegenSetPriorities: (_0x2613b7) =>
    e.ipcRenderer.invoke("codegen:setPriorities", {
      priorities: _0x2613b7,
    }),
  imagegenAvailableModels: () =>
    e.ipcRenderer.invoke("imagegen:availableModels"),
  imagegenHasUsableModel: () => e.ipcRenderer.invoke("imagegen:hasUsableModel"),
  imagegenGetPreferences: () => e.ipcRenderer.invoke("imagegen:getPreferences"),
  imagegenSetPriorities: (_0x241398) =>
    e.ipcRenderer.invoke("imagegen:setPriorities", {
      priorities: _0x241398,
    }),
  evolutionListProposals: () => e.ipcRenderer.invoke("evolution:listProposals"),
  evolutionSetProposalState: (_0xb2055a, _0x3d574d) =>
    e.ipcRenderer.invoke("evolution:setProposalState", {
      key: _0xb2055a,
      state: _0x3d574d,
    }),
  evolutionGetPrefs: () => e.ipcRenderer.invoke("evolution:getPrefs"),
  evolutionSetPrefs: (_0x34fcb0) =>
    e.ipcRenderer.invoke("evolution:setPrefs", {
      prefs: _0x34fcb0,
    }),
  evolutionListUndo: () => e.ipcRenderer.invoke("evolution:listUndo"),
  evolutionUndo: (_0x20b7ad) =>
    e.ipcRenderer.invoke("evolution:undo", {
      id: _0x20b7ad,
    }),
  evolutionClear: () => e.ipcRenderer.invoke("evolution:clear"),
  evolutionGetFirstRun: () => e.ipcRenderer.invoke("evolution:getFirstRun"),
  scheduleList: () => e.ipcRenderer.invoke("schedule:list"),
  scheduleGetQueue: (_0x1aa5e9, _0x1d0761) =>
    e.ipcRenderer.invoke("schedule:getQueue", {
      taskId: _0x1aa5e9,
      limit: _0x1d0761,
    }),
  scheduleGetHistory: (_0x5403e9, _0x5f562a) =>
    e.ipcRenderer.invoke("schedule:getHistory", {
      taskId: _0x5403e9,
      limit: _0x5f562a,
    }),
  schedulePause: (_0x1f9bd9) =>
    e.ipcRenderer.invoke("schedule:pause", {
      taskId: _0x1f9bd9,
    }),
  scheduleResume: (_0x3446f5) =>
    e.ipcRenderer.invoke("schedule:resume", {
      taskId: _0x3446f5,
    }),
  scheduleCancel: (_0x4d6e49) =>
    e.ipcRenderer.invoke("schedule:cancel", {
      taskId: _0x4d6e49,
    }),
  scheduleDelete: (_0x4e1155) =>
    e.ipcRenderer.invoke("schedule:delete", {
      taskId: _0x4e1155,
    }),
  scheduleUpdatePrompt: (_0x475f41, _0x13956f) =>
    e.ipcRenderer.invoke("schedule:updatePrompt", {
      taskId: _0x475f41,
      prompt: _0x13956f,
    }),
  scheduleTriggerNow: (_0x8b3240) =>
    e.ipcRenderer.invoke("schedule:triggerNow", {
      taskId: _0x8b3240,
    }),
  scheduleSkipExecution: (_0x3cadd5) =>
    e.ipcRenderer.invoke("schedule:skipExecution", {
      execId: _0x3cadd5,
    }),
  scheduleRestoreExecution: (_0x230029) =>
    e.ipcRenderer.invoke("schedule:restoreExecution", {
      execId: _0x230029,
    }),
  scheduleClearFailed: (_0x5e4b3b) =>
    e.ipcRenderer.invoke("schedule:clearFailed", {
      taskId: _0x5e4b3b,
    }),
  wikiInit: () => e.ipcRenderer.invoke("wiki:init"),
  wikiTree: () => e.ipcRenderer.invoke("wiki:tree"),
  wikiReadFile: (_0xdd08ce) =>
    e.ipcRenderer.invoke("wiki:readFile", {
      filePath: _0xdd08ce,
    }),
  wikiReadAssetBase64: (_0x28e01f) =>
    e.ipcRenderer.invoke("wiki:readAssetBase64", {
      filePath: _0x28e01f,
    }),
  wikiExport: () => e.ipcRenderer.invoke("wiki:export"),
  wikiStats: () => e.ipcRenderer.invoke("wiki:stats"),
  wikiSearch: (_0x5755de) =>
    e.ipcRenderer.invoke("wiki:search", {
      query: _0x5755de,
    }),
  wikiDeleteFile: (_0x32dda2) =>
    e.ipcRenderer.invoke("wiki:deleteFile", {
      filePath: _0x32dda2,
    }),
  wikiOpenInBrowser: (_0x5e567e) =>
    e.ipcRenderer.invoke("wiki:openInBrowser", {
      filePath: _0x5e567e,
    }),
  wikiRevealSource: (_0x1fd94a) =>
    e.ipcRenderer.invoke("wiki:revealSource", {
      filePath: _0x1fd94a,
    }),
  wikiCaptureHtml: (_0x531564, _0x28c34a, _0x26cac5) =>
    e.ipcRenderer.invoke("capture:html", {
      html: _0x531564,
      width: _0x28c34a,
      viewportHeight: _0x26cac5,
    }),
  wikiOpenWindow: (_0xf7e91) =>
    e.ipcRenderer.invoke("wiki:openWindow", {
      filePath: _0xf7e91,
    }),
  appOpenWindow: (_0x25f064, _0x291e1d) =>
    e.ipcRenderer.invoke("app:openWindow", {
      route: _0x25f064,
      title: _0x291e1d,
    }),
  getStandaloneMode: () => {
    const _0x35a12b = process.argv;
    const _0xfd1fb = (_0x2a8cff) => {
      const _0x5bb9bb = _0x35a12b.find((_0x2aac4a) =>
        _0x2aac4a.startsWith(_0x2a8cff),
      );
      if (_0x5bb9bb) {
        return _0x5bb9bb.slice(_0x2a8cff.length);
      } else {
        return null;
      }
    };
    const _0x1d1660 = _0xfd1fb("--standalone=");
    const _0x16b3a6 = _0xfd1fb("--wiki-file=");
    const _0xef0951 = _0xfd1fb("--route=");
    return {
      mode: _0x1d1660,
      file: _0x16b3a6 ? decodeURIComponent(_0x16b3a6) : null,
      route: _0xef0951 ? decodeURIComponent(_0xef0951) : null,
    };
  },
  tokenSubsidyStatus: () => e.ipcRenderer.invoke("tokenSubsidy:status"),
  tokenSubsidyApply: (_0x106d51, _0x21e4cf) =>
    e.ipcRenderer.invoke("tokenSubsidy:apply", {
      tokendanceUserId: _0x106d51,
      userName: _0x21e4cf,
    }),
  pocketGetBalance: () => e.ipcRenderer.invoke("pocket:getBalance"),
  pocketAddIncome: (_0x436b19, _0x517d71) =>
    e.ipcRenderer.invoke("pocket:addIncome", {
      amount: _0x436b19,
      description: _0x517d71,
    }),
  pocketGetTransactions: (_0x40d435, _0x1059f3) =>
    e.ipcRenderer.invoke("pocket:getTransactions", {
      limit: _0x40d435,
      offset: _0x1059f3,
    }),
  pocketGetStats: () => e.ipcRenderer.invoke("pocket:getStats"),
  pocketGetWardrobeItems: () => e.ipcRenderer.invoke("pocket:getWardrobeItems"),
  pocketRunMomentsRecovery: () =>
    e.ipcRenderer.invoke("pocket:runMomentsRecovery"),
  pocketRegenWardrobeImage: (_0x32f02c) =>
    e.ipcRenderer.invoke("pocket:regenWardrobeImage", {
      itemId: _0x32f02c,
    }),
  worldGetBelongings: () => e.ipcRenderer.invoke("world:getBelongings"),
  worldRetireFact: (_0x5e5687, _0x160724) =>
    e.ipcRenderer.invoke("world:debug", {
      action: "retireFact",
      params: {
        id: _0x5e5687,
        reason: _0x160724,
      },
    }),
  pocketGetMoments: (_0x2d251d, _0xc2fb6f) =>
    e.ipcRenderer.invoke("pocket:getMoments", {
      limit: _0x2d251d,
      offset: _0xc2fb6f,
    }),
  pocketGetMomentsVisibility: () =>
    e.ipcRenderer.invoke("pocket:getMomentsVisibility"),
  pocketLikeMoment: (_0xe38a02) =>
    e.ipcRenderer.invoke("pocket:likeMoment", {
      momentId: _0xe38a02,
    }),
  pocketAddMomentComment: (_0xff9a94, _0x46a2d2, _0x1307a8) =>
    e.ipcRenderer.invoke("pocket:addMomentComment", {
      momentId: _0xff9a94,
      text: _0x46a2d2,
      replyToCommentId: _0x1307a8,
    }),
  pocketDeleteMoment: (_0x2c39d1) =>
    e.ipcRenderer.invoke("pocket:deleteMoment", {
      momentId: _0x2c39d1,
    }),
  readAvatarHistory: () => e.ipcRenderer.invoke("avatar:getHistory"),
  activateAvatar: (_0x2fd1cc) =>
    e.ipcRenderer.invoke("avatar:activate", {
      id: _0x2fd1cc,
    }),
  resetAvatarIcon: () => e.ipcRenderer.invoke("avatar:resetToDefault"),
  pocketSetWearing: (_0x102fae) =>
    e.ipcRenderer.invoke("pocket:setWearing", {
      itemId: _0x102fae,
    }),
  userPostPickPhoto: () => e.ipcRenderer.invoke("userPost:pickPhoto"),
  userPostSubmit: (_0x2f35f7, _0x452a46) =>
    e.ipcRenderer.invoke("userPost:submit", {
      photoPath: _0x2f35f7,
      text: _0x452a46,
    }),
  userPostRetryDraft: (_0x58b2e3) =>
    e.ipcRenderer.invoke("userPost:retryDraft", {
      draftId: _0x58b2e3,
    }),
  userPostResubmitDraft: (_0x14c8a4, _0xe04d41, _0xa195e0) =>
    e.ipcRenderer.invoke("userPost:resubmitDraft", {
      draftId: _0x14c8a4,
      text: _0xe04d41,
      photoPath: _0xa195e0,
    }),
  userPostDeleteDraft: (_0x10146b) =>
    e.ipcRenderer.invoke("userPost:deleteDraft", {
      draftId: _0x10146b,
    }),
  userPostListDrafts: () => e.ipcRenderer.invoke("userPost:listDrafts"),
  userPostGetQuota: () => e.ipcRenderer.invoke("userPost:getQuota"),
  userPostSuggestCaptions: (_0x4381c7) =>
    e.ipcRenderer.invoke("userPost:suggestCaptions", {
      photoPath: _0x4381c7,
    }),
  userPostCanSuggestCaptions: () =>
    e.ipcRenderer.invoke("userPost:canSuggestCaptions"),
  userPostGetOriginalPhoto: (_0x19d1a9) =>
    e.ipcRenderer.invoke("userPost:getOriginalPhoto", {
      momentId: _0x19d1a9,
    }),
  onUserPostDraftsChanged: (_0x455d75) => {
    const _0x426f41 = () => _0x455d75();
    e.ipcRenderer.on("userPost:draftsChanged", _0x426f41);
    return () =>
      e.ipcRenderer.removeListener("userPost:draftsChanged", _0x426f41);
  },
  pocketTriggerSpend: () => e.ipcRenderer.invoke("pocket:triggerSpend"),
  pocketDebugSpend: (_0x22a1a0, _0x28127c, _0x479c0d) =>
    e.ipcRenderer.invoke("pocket:debugSpend", {
      category: _0x22a1a0,
      mood: _0x28127c,
      description: _0x479c0d,
    }),
  pocketDebugSetMood: (_0x3e96ff) =>
    e.ipcRenderer.invoke("pocket:debugSetMood", {
      mood: _0x3e96ff,
    }),
  pocketGetUpcomingEvents: (_0x54876a) =>
    e.ipcRenderer.invoke("pocket:getUpcomingEvents", {
      days: _0x54876a,
    }),
  pocketRefillEvents: () => e.ipcRenderer.invoke("pocket:refillEvents"),
  pocketUserRequest: (_0x47bbbd) =>
    e.ipcRenderer.invoke("pocket:userRequest", {
      request: _0x47bbbd,
    }),
  personaGetDebugSnapshot: () =>
    e.ipcRenderer.invoke("persona:getDebugSnapshot"),
  personaTriggerDailyRefresh: () =>
    e.ipcRenderer.invoke("persona:triggerDailyRefresh"),
  personaRegenerateDayScript: () =>
    e.ipcRenderer.invoke("persona:regenerateDayScript"),
  personaRegenerateFutureDayScripts: (_0x380011) =>
    e.ipcRenderer.invoke("persona:regenerateFutureDayScripts", {
      days: _0x380011,
    }),
  personaTriggerWeeklyRefresh: () =>
    e.ipcRenderer.invoke("persona:triggerWeeklyRefresh"),
  pocketGetScheduledScenarios: () =>
    e.ipcRenderer.invoke("pocket:getScheduledScenarios"),
  pocketGetCoverImage: () => e.ipcRenderer.invoke("pocket:getCoverImage"),
  pocketRegenerateCover: () => e.ipcRenderer.invoke("pocket:regenerateCover"),
  pocketGetCoverHistory: () => e.ipcRenderer.invoke("pocket:getCoverHistory"),
  pocketUpdateAvatarFromMoment: () =>
    e.ipcRenderer.invoke("pocket:updateAvatarFromMoment"),
  onAvatarUpdated: (_0x6e511a) => {
    e.ipcRenderer.on("avatar:updated", _0x6e511a);
    return () => e.ipcRenderer.removeListener("avatar:updated", _0x6e511a);
  },
  userAvatar: {
    pickAndSet: () => e.ipcRenderer.invoke("userAvatar:pickAndSet"),
    setFromFile: (_0x279b75) =>
      e.ipcRenderer.invoke("userAvatar:setFromFile", {
        path: _0x279b75,
      }),
    getPath: (_0x2f067a) =>
      e.ipcRenderer.invoke("userAvatar:getPath", {
        size: _0x2f067a,
      }),
    ensureFromMiyang: () => e.ipcRenderer.invoke("userAvatar:ensureFromMiyang"),
    clear: () => e.ipcRenderer.invoke("userAvatar:clear"),
  },
  onUserAvatarUpdated: (_0x48a649) => {
    e.ipcRenderer.on("userAvatar:updated", _0x48a649);
    return () => e.ipcRenderer.removeListener("userAvatar:updated", _0x48a649);
  },
  onCoverUpdated: (_0x5b8f03) => {
    const _0xaec94f = (_0x16188d, _0x688f67) => _0x5b8f03(_0x688f67);
    e.ipcRenderer.on("cover:updated", _0xaec94f);
    return () => e.ipcRenderer.removeListener("cover:updated", _0xaec94f);
  },
  onMomentsVisibilityChanged: (_0x48cde7) => {
    const _0x45342a = (_0x2eb875, _0x3efefc) => _0x48cde7(_0x3efefc);
    e.ipcRenderer.on("pocket:visibilityChanged", _0x45342a);
    return () =>
      e.ipcRenderer.removeListener("pocket:visibilityChanged", _0x45342a);
  },
  onPocketWardrobeChanged: (_0x3037a7) => {
    const _0x2b781f = () => _0x3037a7();
    e.ipcRenderer.on("pocket:wardrobeChanged", _0x2b781f);
    return () =>
      e.ipcRenderer.removeListener("pocket:wardrobeChanged", _0x2b781f);
  },
  onMomentsUpdated: (_0x168741) => {
    const _0x3c1253 = () => _0x168741();
    e.ipcRenderer.on("moments:updated", _0x3c1253);
    return () => e.ipcRenderer.removeListener("moments:updated", _0x3c1253);
  },
  pocketSetMomentsVisibility: (_0x562001) =>
    e.ipcRenderer.invoke("pocket:setMomentsVisibility", {
      days: _0x562001,
    }),
  momentsGetConfig: () => e.ipcRenderer.invoke("moments:getConfig"),
  momentsSetConfig: (_0x416d7d) =>
    e.ipcRenderer.invoke("moments:setConfig", _0x416d7d),
  personaClearAll: () => e.ipcRenderer.invoke("persona:clearAll"),
  personaTriggerBrowse: () => e.ipcRenderer.invoke("persona:triggerBrowse"),
  personaPickNewInterest: (_0x23404b) =>
    e.ipcRenderer.invoke("persona:pickNewInterest", {
      type: _0x23404b,
    }),
  personaFinishInterest: (_0x59d8b4) =>
    e.ipcRenderer.invoke("persona:finishInterest", {
      interestId: _0x59d8b4,
    }),
  readingGetBooks: () => e.ipcRenderer.invoke("reading:getBooks"),
  readingGetNotes: (_0x501479) =>
    e.ipcRenderer.invoke("reading:getNotes", _0x501479 ?? {}),
  readingGetNote: (_0x32b57c) =>
    e.ipcRenderer.invoke("reading:getNote", {
      noteId: _0x32b57c,
    }),
  readingGetStats: () => e.ipcRenderer.invoke("reading:getStats"),
  readingForceGenerateNote: (_0x5497e9) =>
    e.ipcRenderer.invoke("reading:forceGenerateNote", {
      interestId: _0x5497e9,
    }),
  readingMarkNotesRead: (_0x5c7e3f) =>
    e.ipcRenderer.invoke("reading:markNotesRead", _0x5c7e3f),
  readingGetUnreadCounts: () => e.ipcRenderer.invoke("reading:getUnreadCounts"),
  readingManualGenerateNote: (_0x45b283) =>
    e.ipcRenderer.invoke("reading:manualGenerateNote", _0x45b283),
  readingDeleteNote: (_0x2e01d5) =>
    e.ipcRenderer.invoke("reading:deleteNote", {
      noteId: _0x2e01d5,
    }),
  appGenerateIcon: (_0x5aee58, _0x3a53fd) =>
    e.ipcRenderer.invoke("app:generateIcon", {
      slug: _0x5aee58,
      prompt: _0x3a53fd,
    }),
  readingGenerateCover: (_0x3755b9) =>
    e.ipcRenderer.invoke("reading:generateCover", {
      interestId: _0x3755b9,
    }),
  readingDeleteCover: (_0x32a04f) =>
    e.ipcRenderer.invoke("reading:deleteCover", {
      interestId: _0x32a04f,
    }),
  readingRefreshQuotes: (_0x3186f6) =>
    e.ipcRenderer.invoke("reading:refreshQuotes", {
      interestId: _0x3186f6,
    }),
  readingGetBookDebugInfo: (_0xc9f5d9, _0x3a486d) =>
    e.ipcRenderer.invoke("reading:getBookDebugInfo", {
      interestId: _0xc9f5d9,
      wereadBookId: _0x3a486d,
    }),
  readingReactPlusOne: (_0x459685) =>
    e.ipcRenderer.invoke("reading:reactPlusOne", _0x459685),
  thoughtsReactPlusOne: (_0x40528a) =>
    e.ipcRenderer.invoke("thoughts:reactPlusOne", _0x40528a),
  thoughtsGetHighlights: (_0x5f6194) =>
    e.ipcRenderer.invoke("thoughts:getHighlights", {
      thoughtIds: _0x5f6194,
    }),
  thoughtsRemoveHighlight: (_0x249ac4) =>
    e.ipcRenderer.invoke("thoughts:removeHighlight", _0x249ac4),
  readingGetHighlights: (_0x2f4c8c) =>
    e.ipcRenderer.invoke("reading:getHighlights", {
      noteIds: _0x2f4c8c,
    }),
  readingRemoveHighlight: (_0x4a5729) =>
    e.ipcRenderer.invoke("reading:removeHighlight", _0x4a5729),
  readingAddBlur: (_0x4cde82) =>
    e.ipcRenderer.invoke("reading:addBlur", _0x4cde82),
  readingGetBlurs: (_0x3e1dca) =>
    e.ipcRenderer.invoke("reading:getBlurs", {
      noteIds: _0x3e1dca,
    }),
  readingRemoveBlur: (_0x15b49a) =>
    e.ipcRenderer.invoke("reading:removeBlur", _0x15b49a),
  thoughtsAddBlur: (_0x459ac1) =>
    e.ipcRenderer.invoke("thoughts:addBlur", _0x459ac1),
  thoughtsGetBlurs: (_0x1ed76e) =>
    e.ipcRenderer.invoke("thoughts:getBlurs", {
      thoughtIds: _0x1ed76e,
    }),
  thoughtsRemoveBlur: (_0x19de3a) =>
    e.ipcRenderer.invoke("thoughts:removeBlur", _0x19de3a),
  journalAddBlur: (_0x90fadb) =>
    e.ipcRenderer.invoke("journal:addBlur", _0x90fadb),
  journalGetBlurs: (_0x3be816) =>
    e.ipcRenderer.invoke("journal:getBlurs", {
      journalIds: _0x3be816,
    }),
  journalRemoveBlur: (_0x3d77a0) =>
    e.ipcRenderer.invoke("journal:removeBlur", _0x3d77a0),
  messageAddBlur: (_0x859d7) =>
    e.ipcRenderer.invoke("messages:addBlur", _0x859d7),
  messageGetBlurs: (_0x58dffe) =>
    e.ipcRenderer.invoke("messages:getBlurs", {
      messageIds: _0x58dffe,
    }),
  messageRemoveBlur: (_0x427b3a) =>
    e.ipcRenderer.invoke("messages:removeBlur", _0x427b3a),
  personaGetAliceState: () => e.ipcRenderer.invoke("persona:getAliceState"),
  personaGetStateSummary: () => e.ipcRenderer.invoke("persona:getStateSummary"),
  personaGetResidenceInfo: () =>
    e.ipcRenderer.invoke("persona:getResidenceInfo"),
  personaRefreshStateSummary: () =>
    e.ipcRenderer.invoke("persona:refreshStateSummary"),
  personaGetLocationDebug: () =>
    e.ipcRenderer.invoke("persona:getLocationDebug"),
  personaForceDeleteTrip: (_0x56aa40) =>
    e.ipcRenderer.invoke("persona:forceDeleteTrip", {
      tripId: _0x56aa40,
    }),
  personaForceCancelAllTrips: () =>
    e.ipcRenderer.invoke("persona:forceCancelAllTrips"),
  personaGenerateTravelJournal: (_0x48f38b, _0x254ad2, _0x5e8cf1) =>
    e.ipcRenderer.invoke("persona:debugGenerateTravelJournal", {
      tripId: _0x48f38b,
      date: _0x254ad2,
      force: _0x5e8cf1,
    }),
  travelHasCompletedTrips: () =>
    e.ipcRenderer.invoke("travel:hasCompletedTrips"),
  travelGetUnreadJournalCount: () =>
    e.ipcRenderer.invoke("travel:getUnreadJournalCount"),
  travelGetUnreadJournalCountByTrip: () =>
    e.ipcRenderer.invoke("travel:getUnreadJournalCountByTrip"),
  travelMarkTripJournalsRead: (_0x808161) =>
    e.ipcRenderer.invoke("travel:markTripJournalsRead", {
      tripId: _0x808161,
    }),
  travelMarkJournalRead: (_0x10ba13) =>
    e.ipcRenderer.invoke("travel:markJournalRead", {
      journalId: _0x10ba13,
    }),
  onTravelJournalReady: (_0xc47ce1) => {
    const _0x8dce9 = (_0x4f1825, _0x242b63) => _0xc47ce1(_0x242b63);
    e.ipcRenderer.on("travel:journalReady", _0x8dce9);
    return () => {
      e.ipcRenderer.removeListener("travel:journalReady", _0x8dce9);
    };
  },
  travelGetCompletedTrips: () =>
    e.ipcRenderer.invoke("travel:getCompletedTrips"),
  travelGetActiveTrip: () => e.ipcRenderer.invoke("travel:getActiveTrip"),
  travelGetTimelineTrips: () => e.ipcRenderer.invoke("travel:getTimelineTrips"),
  travelGetTripPhotos: (_0x43e142) =>
    e.ipcRenderer.invoke("travel:getTripPhotos", {
      tripId: _0x43e142,
    }),
  travelGetJournalsByTrip: (_0x163fe1) =>
    e.ipcRenderer.invoke("travel:getJournalsByTrip", {
      tripId: _0x163fe1,
    }),
  travelReadJournalContent: (_0x405327, _0x70b476) =>
    e.ipcRenderer.invoke("travel:readJournalContent", {
      path: _0x405327,
      type: _0x70b476,
    }),
  travelShareToGallery: (_0x398268, _0x5da315) =>
    e.ipcRenderer.invoke("travel:shareToGallery", {
      base64: _0x398268,
      title: _0x5da315,
    }),
  travelBackfillTripIds: () => e.ipcRenderer.invoke("travel:backfillTripIds"),
  travelBackfillJournals: () => e.ipcRenderer.invoke("travel:backfillJournals"),
  travelShareJournal: (_0xe4eda0) =>
    e.ipcRenderer.invoke("travel:shareJournal", _0xe4eda0),
  travelRevokeJournal: (_0x47f5d5, _0x14d607) =>
    e.ipcRenderer.invoke("travel:revokeJournal", {
      shareId: _0x47f5d5,
      journalId: _0x14d607,
    }),
  travelGetJournalCount: () => e.ipcRenderer.invoke("travel:getJournalCount"),
  travelPrivacyScan: (_0x16a450) =>
    e.ipcRenderer.invoke("travel:privacyScan", {
      cosHtmlKey: _0x16a450,
    }),
  travelReuploadRedacted: (_0x3db1bc) =>
    e.ipcRenderer.invoke("travel:reuploadRedacted", _0x3db1bc),
  personaGetRecentEvents: (_0x5d2a95) =>
    e.ipcRenderer.invoke("persona:getRecentEvents", {
      limit: _0x5d2a95 ?? 20,
    }),
  personaGetEventsByDate: (_0xecce78) =>
    e.ipcRenderer.invoke("persona:getEventsByDate", {
      dateStr: _0xecce78,
    }),
  personaGetUnreadLetters: () =>
    e.ipcRenderer.invoke("persona:getUnreadLetters"),
  personaGetRecentLetters: (_0x53fa4a) =>
    e.ipcRenderer.invoke("persona:getRecentLetters", {
      limit: _0x53fa4a ?? 20,
    }),
  personaGetLettersPage: (_0x33b592, _0x16ae3f) =>
    e.ipcRenderer.invoke("persona:getLettersPage", {
      limit: _0x33b592 ?? 20,
      offset: _0x16ae3f ?? 0,
    }),
  personaMarkLetterRead: (_0x30f96c) =>
    e.ipcRenderer.invoke("persona:markLetterRead", {
      id: _0x30f96c,
    }),
  personaGetThoughts: (_0x59eefb) =>
    e.ipcRenderer.invoke("persona:getThoughts", _0x59eefb),
  personaMarkThoughtRead: (_0xe40631) =>
    e.ipcRenderer.invoke("persona:markThoughtRead", {
      id: _0xe40631,
    }),
  personaGetUnreadThoughtCount: () =>
    e.ipcRenderer.invoke("persona:getUnreadThoughtCount"),
  personaForceGenerateThoughts: () =>
    e.ipcRenderer.invoke("persona:forceGenerateThoughts"),
  personaLookAround: (_0x5db060) =>
    e.ipcRenderer.invoke("persona:lookAround", _0x5db060),
  personaSubmitThoughtFeedback: (_0x1fcc51) =>
    e.ipcRenderer.invoke("persona:submitThoughtFeedback", _0x1fcc51),
  thoughtsDelete: (_0xa8a180) =>
    e.ipcRenderer.invoke("thoughts:delete", _0xa8a180),
  personaFixLetterNickname: (_0xe1c6cb) =>
    e.ipcRenderer.invoke("persona:fixLetterNickname", {
      id: _0xe1c6cb,
    }),
  personaGetRecentMessages: () =>
    e.ipcRenderer.invoke("persona:getRecentMessages"),
  personaGetUnreadMessageCount: () =>
    e.ipcRenderer.invoke("persona:getUnreadMessageCount"),
  personaMarkAllMessagesRead: () =>
    e.ipcRenderer.invoke("persona:markAllMessagesRead"),
  personaMarkMessageReplied: (_0x284132) =>
    e.ipcRenderer.invoke("persona:markMessageReplied", {
      id: _0x284132,
    }),
  personaReplyToLetter: (_0x51e942, _0x2bb027) =>
    e.ipcRenderer.invoke("persona:replyToLetter", {
      letterId: _0x51e942,
      replyBody: _0x2bb027,
    }),
  personaDeleteLetter: (_0x3dce51) =>
    e.ipcRenderer.invoke("persona:deleteLetter", {
      letterId: _0x3dce51,
    }),
  personaDebugTriggerLetter: () =>
    e.ipcRenderer.invoke("persona:debugTriggerLetter"),
  personaDebugTriggerLetterAgent: (_0x50d8b9) =>
    e.ipcRenderer.invoke(
      "persona:debugTriggerLetterAgent",
      _0x50d8b9
        ? {
            giftType: _0x50d8b9,
          }
        : undefined,
    ),
  personaDebugTriggerMessage: () =>
    e.ipcRenderer.invoke("persona:debugTriggerMessage"),
  mailboxGetAttachments: (_0x15bcff) =>
    e.ipcRenderer.invoke("mailbox:getAttachments", {
      letterId: _0x15bcff,
    }),
  mailboxCollectToAppSpace: (_0x350773, _0xa0ebed) =>
    e.ipcRenderer.invoke("mailbox:collectToAppSpace", {
      letterId: _0x350773,
      attachmentId: _0xa0ebed,
    }),
  mailboxHasMailbox: (_0x38776e) =>
    e.ipcRenderer.invoke("mailbox:hasMailbox", {
      letterId: _0x38776e,
    }),
  personaGetTodayActionLogs: () =>
    e.ipcRenderer.invoke("persona:getTodayActionLogs"),
  personaGetRecentActionLogs: (_0x4a5d32) =>
    e.ipcRenderer.invoke("persona:getRecentActionLogs", {
      limit: _0x4a5d32 ?? 30,
    }),
  personaGetActionLogsByDate: (_0x3e6922) =>
    e.ipcRenderer.invoke("persona:getActionLogsByDate", {
      date: _0x3e6922,
    }),
  personaGetRecentPlannerSessions: (_0x246230) =>
    e.ipcRenderer.invoke("persona:getRecentPlannerSessions", {
      limit: _0x246230 ?? 10,
    }),
  personaGetPlannerSessionsByDate: (_0x28b40e) =>
    e.ipcRenderer.invoke("persona:getPlannerSessionsByDate", {
      date: _0x28b40e,
    }),
  personaGetAliceTodos: () => e.ipcRenderer.invoke("persona:getAliceTodos"),
  personaGetAllPrompts: () => e.ipcRenderer.invoke("persona:getAllPrompts"),
  personaPromptUpdateEntry: (_0x3680a2, _0x5729a9, _0x20974c) =>
    e.ipcRenderer.invoke("persona:prompt:updateEntry", {
      key: _0x3680a2,
      lang: _0x5729a9,
      content: _0x20974c,
    }),
  personaPromptSaveFile: (_0x16bdcf) =>
    e.ipcRenderer.invoke("persona:prompt:saveFile", {
      file: _0x16bdcf,
    }),
  personaPromptReload: () => e.ipcRenderer.invoke("persona:prompt:reload"),
  personaDebugRunPlanner: (_0x42bffd) =>
    e.ipcRenderer.invoke("persona:debugRunPlanner", {
      description: _0x42bffd,
    }),
  gallerySubmitItem: (_0x34cd52) =>
    e.ipcRenderer.invoke("gallery:submitItem", _0x34cd52),
  galleryUploadImage: (_0x593b25) =>
    e.ipcRenderer.invoke("gallery:uploadImage", {
      filePath: _0x593b25,
    }),
  gallerySubmitComment: (_0x2250d6, _0x499e0b, _0x23798b) =>
    e.ipcRenderer.invoke("gallery:submitComment", {
      uuid: _0x2250d6,
      content: _0x499e0b,
      aliceName: _0x23798b,
    }),
  galleryGetDeviceInfo: () => e.ipcRenderer.invoke("gallery:getDeviceInfo"),
  onGalleryCommentRequest: (_0x5b6bb7) => {
    const _0x31f1e3 = (_0x5d6935, _0x214f8e) => _0x5b6bb7(_0x214f8e);
    e.ipcRenderer.on("gallery:commentRequest", _0x31f1e3);
    return () =>
      e.ipcRenderer.removeListener("gallery:commentRequest", _0x31f1e3);
  },
  onGalleryShareRequest: (_0x298acd) => {
    const _0x244839 = () => _0x298acd();
    e.ipcRenderer.on("gallery:shareRequest", _0x244839);
    return () =>
      e.ipcRenderer.removeListener("gallery:shareRequest", _0x244839);
  },
  onJournalViewRequest: (_0x924f20) => {
    const _0x2d2e3a = (_0x2be0dc, _0x2652bf) => _0x924f20(_0x2652bf);
    e.ipcRenderer.on("journal:viewRequest", _0x2d2e3a);
    return () => e.ipcRenderer.removeListener("journal:viewRequest", _0x2d2e3a);
  },
  onExplainRequest: (_0xdd4d6b) => {
    const _0x4b8a04 = (_0x15e66e, _0x16ebb0) => _0xdd4d6b(_0x16ebb0);
    e.ipcRenderer.on("explain:request", _0x4b8a04);
    return () => e.ipcRenderer.removeListener("explain:request", _0x4b8a04);
  },
  onQuitConfirm: (_0x3873a5) => {
    const _0x18fa7d = () => _0x3873a5();
    e.ipcRenderer.on("app:quit-confirm", _0x18fa7d);
    return () => e.ipcRenderer.removeListener("app:quit-confirm", _0x18fa7d);
  },
  onQuitCancel: (_0x9d50f7) => {
    const _0x5500ef = () => _0x9d50f7();
    e.ipcRenderer.on("app:quit-cancel", _0x5500ef);
    return () => e.ipcRenderer.removeListener("app:quit-cancel", _0x5500ef);
  },
  onQuitConfirmed: (_0x3ce73c) => {
    const _0x3cb6b5 = () => _0x3ce73c();
    e.ipcRenderer.on("app:quit-confirmed", _0x3cb6b5);
    return () => e.ipcRenderer.removeListener("app:quit-confirmed", _0x3cb6b5);
  },
  confirmQuit: () => e.ipcRenderer.invoke("app:confirm-quit"),
  cancelQuit: () => e.ipcRenderer.invoke("app:cancel-quit"),
  captureRect: (_0x400e02) => e.ipcRenderer.invoke("capture:rect", _0x400e02),
  captureSave: (_0x5ddb8, _0x4b9832) =>
    e.ipcRenderer.invoke("capture:save", {
      dataUrl: _0x5ddb8,
      fileName: _0x4b9832,
    }),
  fileHistoryRewind: (_0x4dfd7a, _0x152980) =>
    e.ipcRenderer.invoke("fileHistory:rewind", {
      sessionId: _0x4dfd7a,
      messageId: _0x152980,
    }),
  fileHistoryGetDiffStats: (_0x91e81b, _0x625098) =>
    e.ipcRenderer.invoke("fileHistory:getDiffStats", {
      sessionId: _0x91e81b,
      messageId: _0x625098,
    }),
  fileHistoryListSnapshots: (_0x1128e1) =>
    e.ipcRenderer.invoke("fileHistory:listSnapshots", {
      sessionId: _0x1128e1,
    }),
  fileHistoryHasChanges: (_0x267153, _0x1b8647) =>
    e.ipcRenderer.invoke("fileHistory:hasChanges", {
      sessionId: _0x267153,
      messageId: _0x1b8647,
    }),
  fileHistoryTruncateSnapshotsAfter: (_0x1506c3, _0x203dc7) =>
    e.ipcRenderer.invoke("fileHistory:truncateSnapshotsAfter", {
      sessionId: _0x1506c3,
      messageId: _0x203dc7,
    }),
  processList: (_0x7a10c1) =>
    e.ipcRenderer.invoke("process:list", {
      sessionId: _0x7a10c1,
    }),
  processOutput: (_0x193845, _0x346f55) =>
    e.ipcRenderer.invoke("process:output", {
      taskId: _0x193845,
      lines: _0x346f55,
    }),
  processKill: (_0x5de96d) =>
    e.ipcRenderer.invoke("process:kill", {
      taskId: _0x5de96d,
    }),
  onProcessSpawned: (_0x22d131) => {
    S = _0x22d131;
    return () => {
      if (S === _0x22d131) {
        S = null;
      }
    };
  },
  onProcessOutput: (_0x1ce0d4) => {
    w = _0x1ce0d4;
    return () => {
      if (w === _0x1ce0d4) {
        w = null;
      }
    };
  },
  onProcessStatus: (_0x2597b5) => {
    P = _0x2597b5;
    return () => {
      if (P === _0x2597b5) {
        P = null;
      }
    };
  },
  onConsoleStarted: (_0x18e159) => {
    b = _0x18e159;
    return () => {
      if (b === _0x18e159) {
        b = null;
      }
    };
  },
  onConsoleOutput: (_0x410a9f) => {
    I = _0x410a9f;
    return () => {
      if (I === _0x410a9f) {
        I = null;
      }
    };
  },
  onConsoleFinished: (_0x4d3c74) => {
    M = _0x4d3c74;
    return () => {
      if (M === _0x4d3c74) {
        M = null;
      }
    };
  },
  onConsoleUserOutput: (_0x3d0321) => {
    C = _0x3d0321;
    return () => {
      if (C === _0x3d0321) {
        C = null;
      }
    };
  },
  onConsoleUserFinished: (_0x116459) => {
    A = _0x116459;
    return () => {
      if (A === _0x116459) {
        A = null;
      }
    };
  },
  consoleExec: (_0x1d3d31, _0x308407, _0x57bc41, _0x323504) =>
    e.ipcRenderer.invoke("console:exec", {
      sessionId: _0x1d3d31,
      terminalId: _0x308407,
      command: _0x57bc41,
      cwd: _0x323504,
    }),
  consoleKill: (_0x3b373c) =>
    e.ipcRenderer.invoke("console:kill", {
      terminalId: _0x3b373c,
    }),
  copyDemoStory: (_0x118faa) =>
    e.ipcRenderer.invoke("demo:copyStory", {
      workdir: _0x118faa,
    }),
  errorReport: (_0x16b249) =>
    e.ipcRenderer.invoke("error:report", {
      sessionId: _0x16b249,
    }),
  openListTokens: () => e.ipcRenderer.invoke("open:listTokens"),
  openCreateToken: (_0x3ee59f, _0x43991e) =>
    e.ipcRenderer.invoke("open:createToken", {
      name: _0x3ee59f,
      permissions: _0x43991e,
    }),
  openDeleteToken: (_0x294e2d) =>
    e.ipcRenderer.invoke("open:deleteToken", {
      id: _0x294e2d,
    }),
  openToggleToken: (_0x207420) =>
    e.ipcRenderer.invoke("open:toggleToken", {
      id: _0x207420,
    }),
  openUpdateTokenPermissions: (_0x321d44, _0x514413) =>
    e.ipcRenderer.invoke("open:updateTokenPermissions", {
      id: _0x321d44,
      permissions: _0x514413,
    }),
  openGetServerStatus: () => e.ipcRenderer.invoke("open:getServerStatus"),
  openCopyConfig: (_0x23087a) =>
    e.ipcRenderer.invoke("open:copyConfig", {
      id: _0x23087a,
    }),
  openAddToCursor: (_0x4b64a6) =>
    e.ipcRenderer.invoke("open:addToCursor", {
      id: _0x4b64a6,
    }),
  openCopyOpenClawConfig: (_0x4056d3) =>
    e.ipcRenderer.invoke("open:copyOpenClawConfig", {
      id: _0x4056d3,
    }),
  openInstallCli: () => e.ipcRenderer.invoke("open:installCli"),
  openUninstallCli: () => e.ipcRenderer.invoke("open:uninstallCli"),
  openGetCliStatus: () => e.ipcRenderer.invoke("open:getCliStatus"),
  webhookList: () => e.ipcRenderer.invoke("webhook:list"),
  webhookCreate: (_0x201e6b) =>
    e.ipcRenderer.invoke("webhook:create", {
      input: _0x201e6b,
    }),
  webhookUpdate: (_0x576ba8, _0x5a2d8a) =>
    e.ipcRenderer.invoke("webhook:update", {
      id: _0x576ba8,
      input: _0x5a2d8a,
    }),
  webhookDelete: (_0x45f389) =>
    e.ipcRenderer.invoke("webhook:delete", {
      id: _0x45f389,
    }),
  webhookToggle: (_0x2dd733) =>
    e.ipcRenderer.invoke("webhook:toggle", {
      id: _0x2dd733,
    }),
  webhookTest: (_0x1a0ab2, _0x42e581) =>
    e.ipcRenderer.invoke("webhook:test", {
      id: _0x1a0ab2,
      eventType: _0x42e581,
    }),
  installerCleanup: {
    scan: () => e.ipcRenderer.invoke("installer:scan"),
    delete: (_0x3d1666) => e.ipcRenderer.invoke("installer:delete", _0x3d1666),
  },
  werewolf: {
    getRoles: () => e.ipcRenderer.invoke("werewolf:getRoles"),
    availableModels: () => e.ipcRenderer.invoke("werewolf:availableModels"),
    getModelPrefs: () => e.ipcRenderer.invoke("werewolf:getModelPrefs"),
    setModelPrefs: (_0x1163b2) =>
      e.ipcRenderer.invoke("werewolf:setModelPrefs", {
        priorities: _0x1163b2,
      }),
    getProfileMeta: () => e.ipcRenderer.invoke("werewolf:getProfileMeta"),
    clearProfile: () => e.ipcRenderer.invoke("werewolf:clearProfile"),
    listMatches: () => e.ipcRenderer.invoke("werewolf:listMatches"),
    getMatch: (_0x1b8d04) =>
      e.ipcRenderer.invoke("werewolf:getMatch", {
        gameId: _0x1b8d04,
      }),
    getActive: () => e.ipcRenderer.invoke("werewolf:getActive"),
    newGame: (_0x37a264) => e.ipcRenderer.invoke("werewolf:newGame", _0x37a264),
    advance: () => e.ipcRenderer.invoke("werewolf:advance"),
    submitAction: (_0x43d208) =>
      e.ipcRenderer.invoke("werewolf:submitAction", _0x43d208),
    resume: (_0x3c5aea) =>
      e.ipcRenderer.invoke("werewolf:resume", {
        newModelId: _0x3c5aea,
      }),
    spectate: (_0x21da85) =>
      e.ipcRenderer.invoke("werewolf:spectate", {
        fastForward: _0x21da85,
      }),
    pauseExit: () => e.ipcRenderer.invoke("werewolf:pauseExit"),
    exit: () => e.ipcRenderer.invoke("werewolf:exit"),
    debugSnapshot: () => e.ipcRenderer.invoke("werewolf:debugSnapshot"),
    onStream: (_0x3f556f) => {
      y = _0x3f556f;
      return () => {
        y = null;
      };
    },
  },
  guandan: {
    getRoles: () => e.ipcRenderer.invoke("guandan:getRoles"),
    availableModels: () => e.ipcRenderer.invoke("guandan:availableModels"),
    getModelPrefs: () => e.ipcRenderer.invoke("guandan:getModelPrefs"),
    setModelPrefs: (_0x4451ef) =>
      e.ipcRenderer.invoke("guandan:setModelPrefs", {
        priorities: _0x4451ef,
      }),
    getActive: () => e.ipcRenderer.invoke("guandan:getActive"),
    newGame: (_0x23ded1) => e.ipcRenderer.invoke("guandan:newGame", _0x23ded1),
    advance: () => e.ipcRenderer.invoke("guandan:advance"),
    submitAction: (_0x9c6169) =>
      e.ipcRenderer.invoke("guandan:submitAction", _0x9c6169),
    exit: () => e.ipcRenderer.invoke("guandan:exit"),
    pauseExit: () => e.ipcRenderer.invoke("guandan:pauseExit"),
    resume: () => e.ipcRenderer.invoke("guandan:resume"),
    getLegalMoves: () => e.ipcRenderer.invoke("guandan:getLegalMoves"),
    getMatch: (_0x583cb2) =>
      e.ipcRenderer.invoke("guandan:getMatch", _0x583cb2),
    listMatches: () => e.ipcRenderer.invoke("guandan:listMatches"),
    debugSnapshot: () => e.ipcRenderer.invoke("guandan:debugSnapshot"),
    forceSkip: () => e.ipcRenderer.invoke("guandan:forceSkip"),
    onStream: (_0x263e25) => {
      f = _0x263e25;
      return () => {
        f = null;
      };
    },
  },
});
