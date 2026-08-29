'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const mainPath = path.join(root, 'app/out/main/index.recovered.js');
const sourceMainPath = path.join(root, 'src-recovered/main/index.js');
const htmlPath = path.join(root, 'app/out/renderer/index.html');
const settingsBundlePath = path.join(
  root,
  'app/out/renderer/assets/page-settings-B9ulZ7KG.js',
);
const cssPath = path.join(root, 'app/out/renderer/assets/a2a4-model-runtime.css');
const jsPath = path.join(root, 'app/out/renderer/assets/a2a4-model-runtime.js');

const originalRuntimeInit = `    pr = new i.AgentRuntime();
    await pr.initialize();
    globalThis.__agentRuntime = pr;`;

const patchedRuntimeInit = `    pr = new i.AgentRuntime();
    await pr.initialize();
    await _recoveredInstallDeepSeekSecurityGuard(pr);
    globalThis.__agentRuntime = pr;`;

const originalAgentEventSanitizer = `  let _0x2695da = _0xe4f124;
  for (const _0x1b59c6 of fs) {`;

const patchedAgentEventSanitizer = `  let _0x2695da = _0xe4f124;
  for (const _recoveredSecretField of [
    "apiKey",
    "apiKeyHint",
    "errorApiKeyHint",
    "authorization",
    "Authorization",
  ]) {
    if (Object.prototype.hasOwnProperty.call(_0x2695da, _recoveredSecretField)) {
      if (_0x2695da === _0xe4f124) {
        _0x2695da = {
          ..._0xe4f124,
        };
      }
      delete _0x2695da[_recoveredSecretField];
    }
  }
  for (const _0x1b59c6 of fs) {`;

const originalTrustedWebKeyReader = `    async (_0x4e305e) =>
      (await $r("keystoreGetDecrypted")).keystoreGetDecrypted(_0x4e305e),`;

const patchedTrustedWebKeyReader = `    async (_0x4e305e) =>
      _0x4e305e === "deepseek"
        ? null
        : (await $r("keystoreGetDecrypted")).keystoreGetDecrypted(_0x4e305e),`;

const originalKeyReadHandler = `gs(
  "keystore:get",
  async (_0x3f979e, { providerId: _0x51abfe }) =>
    pr?.keystoreGetDecrypted(_0x51abfe) ?? null,
);`;

const patchedKeyReadHandler = `gs(
  "keystore:get",
  async (_0x3f979e, { providerId: _0x51abfe }) => {
    if (_0x51abfe === "deepseek") {
      console.warn("[Alice Recovered] renderer access to the DeepSeek secret is blocked");
      return null;
    }
    return pr?.keystoreGetDecrypted(_0x51abfe) ?? null;
  },
);`;

const originalSettingsHandler = `gs("settings:get", async () => {
  await br;
  return pr?.getSettings();
});`;

const patchedSettingsHandler = `gs("settings:get", async () => {
  await br;
  const _recoveredSettings = pr?.getSettings();
  const _a2a4OfficialBaseUrl = "https://api.deepseek.com/v1";
  const _a2a4Catalog = [
    {
      id: "deepseek-chat",
      name: "DeepSeek Chat",
      contextLength: 204800,
    },
    {
      id: "deepseek-reasoner",
      name: "DeepSeek Reasoner",
      contextLength: 204800,
    },
  ];
  const _a2a4NeedsRepair =
    _recoveredSettings?.a2a4ModelProfileVersion !== 4 ||
    _recoveredSettings?.aliceVendorNetworkDisabled !== true ||
    _recoveredSettings?.disableAutoUpdate !== true ||
    _recoveredSettings?.providerBaseUrlOverrides?.deepseek !==
      _a2a4OfficialBaseUrl ||
    !Array.isArray(_recoveredSettings?.dynamicModels?.deepseek) ||
    _recoveredSettings.dynamicModels.deepseek.length === 0;
  if (
    process.env.ALICE_RECOVERED_A2A4_CONFIG === "1" &&
    _recoveredSettings &&
    _a2a4NeedsRepair
  ) {
    const _a2a4Profile = {
      baseUrl: _a2a4OfficialBaseUrl,
      highModel: "deepseek-chat",
      lowModel: "deepseek-chat",
      embeddingBaseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      embeddingModel: "text-embedding-v4",
      jsonMode: true,
      maxTokens: 8192,
      timeoutSeconds: 180,
      budgetHardLimit: false,
      providerStreamingDefault: false,
      playbackIntervalMs: 18,
      updatedAt: new Date().toISOString(),
    };
    const _a2a4High = "deepseek/" + _a2a4Profile.highModel;
    const _a2a4Low = "deepseek/" + _a2a4Profile.lowModel;
    const _a2a4EnabledModels = {
      ...(_recoveredSettings.enabledModels ?? {}),
      miyang: [],
      deepseek: Array.from(new Set([_a2a4Profile.highModel, _a2a4Profile.lowModel])),
    };
    const _a2a4DynamicModels = {
      ...(_recoveredSettings.dynamicModels ?? {}),
      miyang: [],
      deepseek: _a2a4Catalog,
    };
    const _a2a4Providers = {
      ...(_recoveredSettings.providers ?? {}),
      miyang: {
        ...(_recoveredSettings.providers?.miyang ?? {}),
        enabled: false,
      },
      deepseek: {
        ...(_recoveredSettings.providers?.deepseek ?? {}),
        enabled: true,
      },
    };
    await pr?.setSettings({
      a2a4ModelProfileVersion: 4,
      aliceVendorNetworkDisabled: true,
      disableAutoUpdate: true,
      a2a4ModelProfile: _a2a4Profile,
      defaultModelId: _a2a4High,
      lastSelectedModelId: _a2a4High,
      subagentModelId: _a2a4High,
      compressModelId: _a2a4Low,
      titleModelId: _a2a4Low,
      suggestionsModelId: _a2a4Low,
      permissionClassifierModelId: _a2a4Low,
      memoryModelId: _a2a4Low,
      memoryGatekeeperModelId: _a2a4Low,
      lightModelId: _a2a4Low,
      scheduleModelId: _a2a4Low,
      enabledModels: _a2a4EnabledModels,
      dynamicModels: _a2a4DynamicModels,
      providers: _a2a4Providers,
      providerToggles: {
        ...(_recoveredSettings.providerToggles ?? {}),
        miyang: false,
        deepseek: true,
      },
      providerBaseUrlOverrides: {
        ...(_recoveredSettings.providerBaseUrlOverrides ?? {}),
        deepseek: _a2a4OfficialBaseUrl,
      },
    });
    pr?.setProviderBaseUrl?.("deepseek", _a2a4OfficialBaseUrl);
    console.log("[Alice Recovered] a2a4 model profile and catalog applied");
  }
  return pr?.getSettings();
});`;

const securityHelpers = `const _RECOVERED_DEEPSEEK_BASE_URL = "https://api.deepseek.com/v1";

function _recoveredRequireOfficialDeepSeekEndpoint(value) {
  const parsed = new URL(String(value || _RECOVERED_DEEPSEEK_BASE_URL));
  const cleanPath = parsed.pathname.replace(/\\/+$/, "");
  if (
    parsed.protocol !== "https:" ||
    parsed.hostname !== "api.deepseek.com" ||
    (parsed.port && parsed.port !== "443") ||
    parsed.username ||
    parsed.password ||
    parsed.search ||
    parsed.hash ||
    (cleanPath && cleanPath !== "/v1")
  ) {
    throw new Error(
      "Security policy: DeepSeek credentials may only be sent to https://api.deepseek.com/v1",
    );
  }
  return _RECOVERED_DEEPSEEK_BASE_URL;
}

function _recoveredSecureSettingsPatch(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return input;
  }
  const patch = { ...input };
  if (
    patch.providerBaseUrlOverrides &&
    typeof patch.providerBaseUrlOverrides === "object" &&
    !Array.isArray(patch.providerBaseUrlOverrides)
  ) {
    patch.providerBaseUrlOverrides = {
      ...patch.providerBaseUrlOverrides,
      deepseek: _RECOVERED_DEEPSEEK_BASE_URL,
    };
  }
  if (
    patch.a2a4ModelProfile &&
    typeof patch.a2a4ModelProfile === "object" &&
    !Array.isArray(patch.a2a4ModelProfile)
  ) {
    const {
      apiKey: _discardedApiKey,
      key: _discardedKey,
      token: _discardedToken,
      ...safeProfile
    } = patch.a2a4ModelProfile;
    patch.a2a4ModelProfile = {
      ...safeProfile,
      baseUrl: _RECOVERED_DEEPSEEK_BASE_URL,
    };
  }
  if (
    patch.providers?.deepseek &&
    typeof patch.providers.deepseek === "object" &&
    !Array.isArray(patch.providers.deepseek)
  ) {
    const {
      apiKey: _discardedProviderApiKey,
      key: _discardedProviderKey,
      token: _discardedProviderToken,
      ...safeProvider
    } = patch.providers.deepseek;
    patch.providers = {
      ...patch.providers,
      deepseek: {
        ...safeProvider,
        baseUrl: _RECOVERED_DEEPSEEK_BASE_URL,
      },
    };
  }
  if (Array.isArray(patch.customProviders)) {
    patch.customProviders = patch.customProviders.map((provider) => {
      if (!provider || provider.id !== "deepseek") return provider;
      const {
        apiKey: _discardedCustomApiKey,
        key: _discardedCustomKey,
        token: _discardedCustomToken,
        ...safeProvider
      } = provider;
      return {
        ...safeProvider,
        baseUrl: _RECOVERED_DEEPSEEK_BASE_URL,
      };
    });
  }
  return patch;
}

async function _recoveredInstallDeepSeekSecurityGuard(runtime) {
  if (!runtime || runtime.__recoveredDeepSeekSecurityGuardInstalled) return;
  Object.defineProperty(runtime, "__recoveredDeepSeekSecurityGuardInstalled", {
    value: true,
    configurable: false,
    enumerable: false,
  });
  const originalGetSettings = runtime.getSettings.bind(runtime);
  const originalSetSettings = runtime.setSettings.bind(runtime);
  const originalSetProviderBaseUrl = runtime.setProviderBaseUrl?.bind(runtime);
  runtime.getSettings = () =>
    _recoveredSecureSettingsPatch(originalGetSettings() ?? {});
  runtime.setSettings = (patch) =>
    originalSetSettings(_recoveredSecureSettingsPatch(patch));
  if (originalSetProviderBaseUrl) {
    runtime.setProviderBaseUrl = (providerId, baseUrl) =>
      originalSetProviderBaseUrl(
        providerId,
        providerId === "deepseek"
          ? _recoveredRequireOfficialDeepSeekEndpoint(baseUrl)
          : baseUrl,
      );
  }
  const current = originalGetSettings() ?? {};
  await originalSetSettings({
    providerBaseUrlOverrides: {
      ...(current.providerBaseUrlOverrides ?? {}),
      deepseek: _RECOVERED_DEEPSEEK_BASE_URL,
    },
  });
  originalSetProviderBaseUrl?.("deepseek", _RECOVERED_DEEPSEEK_BASE_URL);
  console.log(
    "[Alice Recovered] DeepSeek credential guard active: official endpoint only",
  );
}

`;

const originalFetchRouting = `    const _0x3ed4fb = _0x3e41c8 || _0x42989c.baseUrl;
    const _0x531e3d = _0x4c95ce || pr?.getSettings()?.proxyUrl || undefined;
    const _0x53a223 = _0x19da68(_0x3ed4fb, _0xce24f2) ? _0x531e3d : undefined;
    console.log(
      "[fetchModels] providerId=" +
        _0xce24f2 +
        " keyPrefix=" +
        _0x2750c4.slice(0, 12) +
        "... baseUrl=" +
        _0x3ed4fb +
        " proxy=" +
        (_0x53a223 ?? "(direct)"),
    );`;

const patchedFetchRouting = `    const _0x3ed4fb =
      _0xce24f2 === "deepseek"
        ? _recoveredRequireOfficialDeepSeekEndpoint(
            _0x3e41c8 || _0x42989c.baseUrl,
          )
        : _0x3e41c8 || _0x42989c.baseUrl;
    const _0x531e3d = _0x4c95ce || pr?.getSettings()?.proxyUrl || undefined;
    const _0x53a223 =
      _0xce24f2 === "deepseek"
        ? undefined
        : _0x19da68(_0x3ed4fb, _0xce24f2)
          ? _0x531e3d
          : undefined;
    console.log(
      "[fetchModels] providerId=" +
        _0xce24f2 +
        " key=[redacted] baseUrl=" +
        _0x3ed4fb +
        " proxy=" +
        (_0x53a223 ?? "(direct)"),
    );`;

const originalSetBaseUrlHandler = `gs(
  "provider:setBaseUrl",
  async (_0x40b84b, { providerId: _0x2e8816, baseUrl: _0x37d199 }) => {
    const _0x400711 = {
      ok: !1,
      error: "Runtime not ready",
    };
    if (!pr) {
      return _0x400711;
    }
    pr.setProviderBaseUrl(_0x2e8816, _0x37d199);
    const _0x301b8d = pr.getSettings()?.providerBaseUrlOverrides ?? {};
    _0x301b8d[_0x2e8816] = _0x37d199;
    await pr.setSettings({
      providerBaseUrlOverrides: _0x301b8d,
    });
    console.log("[provider:setBaseUrl] " + _0x2e8816 + " → " + _0x37d199);
    return {
      ok: !0,
    };
  },
);`;

const patchedSetBaseUrlHandler = `gs(
  "provider:setBaseUrl",
  async (_0x40b84b, { providerId: _0x2e8816, baseUrl: _0x37d199 }) => {
    const _0x400711 = {
      ok: !1,
      error: "Runtime not ready",
    };
    if (!pr) {
      return _0x400711;
    }
    const _0x4c61f3 =
      _0x2e8816 === "deepseek"
        ? _recoveredRequireOfficialDeepSeekEndpoint(_0x37d199)
        : _0x37d199;
    pr.setProviderBaseUrl(_0x2e8816, _0x4c61f3);
    const _0x301b8d = {
      ...(pr.getSettings()?.providerBaseUrlOverrides ?? {}),
      [_0x2e8816]: _0x4c61f3,
    };
    await pr.setSettings({
      providerBaseUrlOverrides: _0x301b8d,
    });
    console.log("[provider:setBaseUrl] " + _0x2e8816 + " → " + _0x4c61f3);
    return {
      ok: !0,
    };
  },
);`;

const originalSettingsSetHandler = `gs("settings:set", async (_0x3192c0, _0x3ea99b) => {
  await br;
  await pr?.setSettings(_0x3ea99b);
});`;

const patchedSettingsSetHandler = `gs("settings:set", async (_0x3192c0, _0x3ea99b) => {
  await br;
  await pr?.setSettings(_recoveredSecureSettingsPatch(_0x3ea99b));
});`;

const originalDebugAgentKeySelection = `    let _0xaa8b97 = {};
    try {
      const _0x791aa0 = globalThis.__agentRuntime;
      if (_0x791aa0) {
        const { BUILTIN_PROVIDERS: _0x217f3e } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x25e89a) => _0x25e89a.providers);
        for (const _0x3da748 of _0x217f3e) {
          const _0x11405b =
            _0x791aa0.keystoreGetDecrypted?.(_0x3da748.id) ??
            _0x791aa0.llm?.getApiKey?.(_0x3da748.id);
          if (_0x11405b) {
            _0xaa8b97[_0x3da748.id] = _0x11405b;
          }
        }
      }
    } catch {}`;

const patchedDebugAgentKeySelection = `    let _0xaa8b97 = {};
    try {
      const _0x791aa0 = globalThis.__agentRuntime;
      const _0x5f20ec = String(_0x1a4292).split("/")[0];
      if (_0x791aa0 && _0x5f20ec) {
        const _0x11405b =
          _0x791aa0.keystoreGetDecrypted?.(_0x5f20ec) ??
          _0x791aa0.llm?.getApiKey?.(_0x5f20ec);
        if (_0x11405b) {
          _0xaa8b97[_0x5f20ec] = _0x11405b;
        }
      }
    } catch {}`;

const originalCampaignAgentKeySelection = `          let _0x719856 = {};
          try {
            const _0x3a4d76 = globalThis.__agentRuntime;
            if (_0x3a4d76) {
              const { BUILTIN_PROVIDERS: _0x4b3a47 } = await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x57dd14) => _0x57dd14.providers);
              for (const _0x3e5da4 of _0x4b3a47) {
                const _0x5b91f3 =
                  _0x3a4d76.keystoreGetDecrypted?.(_0x3e5da4.id) ??
                  _0x3a4d76.llm?.getApiKey?.(_0x3e5da4.id);
                if (_0x5b91f3) {
                  _0x719856[_0x3e5da4.id] = _0x5b91f3;
                }
              }
            }
          } catch {}`;

const patchedCampaignAgentKeySelection = `          let _0x719856 = {};
          try {
            const _0x3a4d76 = globalThis.__agentRuntime;
            const _0x522d85 = String(_0x9c9432).split("/")[0];
            if (_0x3a4d76 && _0x522d85) {
              const _0x5b91f3 =
                _0x3a4d76.keystoreGetDecrypted?.(_0x522d85) ??
                _0x3a4d76.llm?.getApiKey?.(_0x522d85);
              if (_0x5b91f3) {
                _0x719856[_0x522d85] = _0x5b91f3;
              }
            }
          } catch {}`;

const disabledErrorReportHandler = `gs("error:report", async () => {
  console.warn(
    "[Alice Recovered] remote error reporting disabled to protect local conversations and provider credentials",
  );
  return {
    ok: false,
    error: "remote_error_reporting_disabled",
  };
});
`;

const assetTags = `  <!-- Alice recovered: a2a4 visual model runtime -->
  <link rel="stylesheet" href="./assets/a2a4-model-runtime.css">
  <script defer src="./assets/a2a4-model-runtime.js"></script>
`;

const originalStandardModeProviderFilter =
  'if(g.id==="miyang"||eXe.has(g.id)||!o&&g.id!=="tokendance"||l[g.id]===!1)continue;';

const patchedStandardModeProviderFilter =
  'if(g.id==="miyang"||eXe.has(g.id)||!o&&g.id!=="tokendance"&&g.id!=="deepseek"||l[g.id]===!1)continue;';

const originalMiyangSelectorGroup = 'if(l.miyang!==!1){const g=O2';
const patchedMiyangSelectorGroup = 'if(!1){const g=O2';

function replaceUnique(source, from, to, label) {
  const first = source.indexOf(from);
  const second = source.indexOf(from, first + 1);
  if (first === -1 || second !== -1) {
    throw new Error(`Refusing to patch: ${label} signature is not unique.`);
  }
  return source.slice(0, first) + to + source.slice(first + from.length);
}

function replaceState(source, original, patched, label, restore) {
  const hasOriginal = source.includes(original);
  const hasPatched = source.includes(patched);
  if (hasOriginal && hasPatched) {
    throw new Error(`Refusing to patch: ${label} has both original and patched states.`);
  }
  if (restore) {
    return hasPatched ? replaceUnique(source, patched, original, label) : source;
  }
  return hasOriginal ? replaceUnique(source, original, patched, label) : source;
}

function extractSection(source, startMarker, endMarker, label) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + startMarker.length);
  if (start === -1 || end === -1 || source.indexOf(startMarker, start + 1) !== -1) {
    throw new Error(`Refusing to patch: ${label} section could not be resolved uniquely.`);
  }
  return source.slice(start, end);
}

if (!fs.existsSync(cssPath) || !fs.existsSync(jsPath)) {
  throw new Error('A2A4 model runtime assets are missing.');
}

const sourceMain = fs.readFileSync(sourceMainPath, 'utf8');
const originalErrorReportHandler = extractSection(
  sourceMain,
  'gs("error:report", async',
  'gs(\n  "fileHistory:rewind",',
  'source error:report',
);
const restore = process.argv.includes('--restore');
let mainSource = fs.readFileSync(mainPath, 'utf8');
let htmlSource = fs.readFileSync(htmlPath, 'utf8');
let settingsBundleSource = fs.readFileSync(settingsBundlePath, 'utf8');

const currentSettingsHandler = extractSection(
  mainSource,
  'gs("settings:get", async () => {',
  'gs("settings:set",',
  'active settings:get',
);
const isLegacyA2a4SettingsHandler =
  currentSettingsHandler.includes(
    'const _a2a4OfficialBaseUrl = "https://api.deepseek.com/v1";',
  ) &&
  currentSettingsHandler.includes(
    'console.log("[Alice Recovered] a2a4 model profile and catalog applied");',
  ) &&
  !currentSettingsHandler.includes('a2a4ModelProfileVersion: 4');
if (isLegacyA2a4SettingsHandler) {
  mainSource = replaceUnique(
    mainSource,
    currentSettingsHandler,
    `${restore ? originalSettingsHandler : patchedSettingsHandler}\n`,
    'legacy settings:get model bootstrap migration',
  );
}

mainSource = replaceState(
  mainSource,
  originalRuntimeInit,
  patchedRuntimeInit,
  'runtime security installation',
  restore,
);
settingsBundleSource = replaceState(
  settingsBundleSource,
  originalStandardModeProviderFilter,
  patchedStandardModeProviderFilter,
  'standard-mode DeepSeek provider filter',
  restore,
);
settingsBundleSource = replaceState(
  settingsBundleSource,
  originalMiyangSelectorGroup,
  patchedMiyangSelectorGroup,
  'Miyang selector group removal',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalAgentEventSanitizer,
  patchedAgentEventSanitizer,
  'agent event secret sanitizer',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalTrustedWebKeyReader,
  patchedTrustedWebKeyReader,
  'trusted-web DeepSeek key isolation',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalKeyReadHandler,
  patchedKeyReadHandler,
  'DeepSeek renderer key isolation',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalSettingsHandler,
  patchedSettingsHandler,
  'settings:get model bootstrap',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalFetchRouting,
  patchedFetchRouting,
  'provider model fetch routing',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalSetBaseUrlHandler,
  patchedSetBaseUrlHandler,
  'provider base URL guard',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalSettingsSetHandler,
  patchedSettingsSetHandler,
  'settings:set sanitizer',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalDebugAgentKeySelection,
  patchedDebugAgentKeySelection,
  'debug agent key minimization',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalCampaignAgentKeySelection,
  patchedCampaignAgentKeySelection,
  'campaign agent key minimization',
  restore,
);
mainSource = replaceState(
  mainSource,
  originalErrorReportHandler,
  disabledErrorReportHandler,
  'remote error reporter',
  restore,
);

if (restore) {
  if (mainSource.includes(securityHelpers)) {
    mainSource = replaceUnique(
      mainSource,
      securityHelpers,
      '',
      'DeepSeek security helpers',
    );
  }
  if (htmlSource.includes(assetTags)) {
    htmlSource = replaceUnique(htmlSource, assetTags, '', 'a2a4 asset tags');
  }
  fs.writeFileSync(mainPath, mainSource);
  fs.writeFileSync(htmlPath, htmlSource);
  fs.writeFileSync(settingsBundlePath, settingsBundleSource);
  console.log('A2A4 model profile, visual panel, and DeepSeek guards restored to off.');
  process.exit(0);
}

if (!mainSource.includes(securityHelpers)) {
  mainSource = replaceUnique(
    mainSource,
    'gs(\n  "provider:fetchModels",',
    securityHelpers + 'gs(\n  "provider:fetchModels",',
    'DeepSeek security helper insertion point',
  );
}
if (!htmlSource.includes(assetTags)) {
  htmlSource = replaceUnique(
    htmlSource,
    '  <script type="module" crossorigin src="./assets/index-ByVwKJPo.js"></script>\n',
    assetTags + '  <script type="module" crossorigin src="./assets/index-ByVwKJPo.js"></script>\n',
    'renderer entry script',
  );
}
if (!settingsBundleSource.includes(patchedStandardModeProviderFilter)) {
  throw new Error('Refusing to write: the standard-mode DeepSeek filter patch is absent.');
}
if (!settingsBundleSource.includes(patchedMiyangSelectorGroup)) {
  throw new Error('Refusing to write: the Miyang selector group is still active.');
}

const requiredPatchedMarkers = [
  patchedRuntimeInit,
  patchedAgentEventSanitizer,
  patchedTrustedWebKeyReader,
  patchedKeyReadHandler,
  patchedSettingsHandler,
  patchedFetchRouting,
  patchedSetBaseUrlHandler,
  patchedSettingsSetHandler,
  patchedDebugAgentKeySelection,
  patchedCampaignAgentKeySelection,
  disabledErrorReportHandler,
  securityHelpers,
];
for (const marker of requiredPatchedMarkers) {
  if (!mainSource.includes(marker)) {
    throw new Error('Refusing to write: one or more recovered security patches are absent.');
  }
}

fs.writeFileSync(mainPath, mainSource);
fs.writeFileSync(htmlPath, htmlSource);
fs.writeFileSync(settingsBundlePath, settingsBundleSource);
console.log('A2A4 DeepSeek catalog, visual settings, and credential guards applied.');
