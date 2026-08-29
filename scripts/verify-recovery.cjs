'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const activeVendorRoots = ['app/out', 'src-recovered', 'resources'];
const activeVendorTextExtensions = new Set([
  '.css',
  '.html',
  '.js',
  '.json',
  '.mjs',
  '.cjs',
  '.plist',
  '.yaml',
  '.yml',
]);
const vendorGuardFiles = new Set([
  'app/out/main/vendor-worker-network-guard.cjs',
  'app/out/renderer/assets/vendor-network-guard.js',
]);

function collectActiveVendorNetworkTargets() {
  const targets = [];
  const visit = (absolute) => {
    const stat = fs.statSync(absolute);
    if (stat.isDirectory()) {
      for (const name of fs.readdirSync(absolute)) visit(path.join(absolute, name));
      return;
    }
    const relative = path.relative(root, absolute);
    if (
      activeVendorTextExtensions.has(path.extname(relative).toLowerCase()) &&
      !vendorGuardFiles.has(relative)
    ) {
      targets.push(relative);
    }
  };
  for (const relative of activeVendorRoots) visit(path.join(root, relative));
  return targets.sort();
}

const required = [
  'app/package.alice-original.json',
  'app/main-recovered.cjs',
  'app/out/main/index.js',
  'app/out/main/index.recovered.js',
  'app/out/main/agent-worker.js',
  'app/out/main/vendor-worker-network-guard.cjs',
  'app/out/main/localEmbedding-worker.js',
  'app/out/main/chunks/taH-CJ6-.js',
  'app/out/preload/index.cjs',
  'app/out/renderer/index.html',
  'app/out/renderer/assets/index-ByVwKJPo.js',
  'app/out/renderer/assets/a2a4-model-runtime.css',
  'app/out/renderer/assets/a2a4-model-runtime.js',
  'app/out/renderer/assets/vendor-network-guard.js',
  'app/node_modules/better-sqlite3/build/Release/better_sqlite3.node',
  'app/node_modules/sharp/build/Release/sharp-darwin-arm64v8.node',
  'src-recovered/main/index.js',
  'src-recovered/preload/index.cjs',
  'src-recovered/renderer/index.js',
  'src-recovered/workers/agent-worker.js',
  'src-recovered/workers/local-embedding-worker.js',
  'resources/builtin-apps',
  'resources/calendar/cal-query-darwin',
  'resources/calendar/cal-write-darwin',
  'resources/models/bge-small-zh',
  'resources/ripgrep',
  'resources/voice',
  'vendor-release/renderer-assets/page-settings-B9ulZ7KG.js',
  'vendor-release/renderer-assets/index-ByVwKJPo.js',
  'scripts/patch-a2a4-model-config.cjs',
  'scripts/patch-vendor-network.cjs',
  'scripts/patch-login-gate.cjs',
];

const missing = required.filter((relative) => !fs.existsSync(path.join(root, relative)));
if (missing.length > 0) {
  console.error('Recovery verification failed. Missing files:');
  for (const file of missing) console.error(`- ${file}`);
  process.exit(1);
}

const original = JSON.parse(
  fs.readFileSync(path.join(root, 'app/package.alice-original.json'), 'utf8'),
);
const recovered = JSON.parse(fs.readFileSync(path.join(root, 'app/package.json'), 'utf8'));

if (original.version !== '0.5.44' || recovered.main !== 'main-recovered.cjs') {
  console.error('Recovery verification failed: unexpected package metadata.');
  process.exit(1);
}

const exactReleaseFiles = new Map([
  ['app/out/preload/index.cjs', '5e6b564adce4f9ac292c9f7dabc698eead3b5ac6065c263171101ec93e45fbc7'],
  ['vendor-release/renderer-assets/index-ByVwKJPo.js', '27f3f23b177660eba025f3099b626bed28b3dbfea4df953ba7c89c5388a32462'],
  ['app/out/main/localEmbedding-worker.js', '363252d3830c30d71946059d435e80aaee75477903083952db8d5cebf3ba49a9'],
  ['vendor-release/renderer-assets/page-settings-B9ulZ7KG.js', '76a4e4ddfce963b14b607820df05edca9953339b13c5b6523248be729f78abbe'],
]);

for (const [relative, expected] of exactReleaseFiles) {
  const bytes = fs.readFileSync(path.join(root, relative));
  const actual = crypto.createHash('sha256').update(bytes).digest('hex');
  if (actual !== expected) {
    console.error(`Recovery verification failed: release hash mismatch for ${relative}`);
    process.exit(1);
  }
}

const patchedSettingsBundle = fs.readFileSync(
  path.join(root, 'app/out/renderer/assets/page-settings-B9ulZ7KG.js'),
  'utf8',
);
if (!patchedSettingsBundle.includes('async function NW0(){return!0}function d1(){')) {
  console.error('Recovery verification failed: the recovered login-gate bypass is absent.');
  process.exit(1);
}
if (
  !patchedSettingsBundle.includes(
    'if(g.id==="miyang"||eXe.has(g.id)||!o&&g.id!=="tokendance"&&g.id!=="deepseek"||l[g.id]===!1)continue;',
  )
) {
  console.error(
    'Recovery verification failed: DeepSeek is still hidden from the standard-mode selector.',
  );
  process.exit(1);
}
if (
  !patchedSettingsBundle.includes('if(!1){const g=O2') ||
  patchedSettingsBundle.includes('if(l.miyang!==!1){const g=O2')
) {
  console.error(
    'Recovery verification failed: the Miyang titlebar selector group is still active.',
  );
  process.exit(1);
}

const patchedRendererBundle = fs.readFileSync(
  path.join(root, 'app/out/renderer/assets/index-ByVwKJPo.js'),
  'utf8',
);
if (
  !patchedRendererBundle.includes(
    'if(ge.includes("@@MIYANG_NOT_LOGGED_IN@@"))return null;const De=',
  ) ||
  !patchedRendererBundle.includes(
    'e.detail?.acknowledge?.(),e.detail?.complete?.(!0)',
  ) ||
  patchedRendererBundle.includes('return n?l.jsx(Pve,{initialStatus:n.status')
) {
  console.error(
    'Recovery verification failed: a renderer login card or compliance modal gate is active.',
  );
  process.exit(1);
}

const releaseSettingsBundle = fs.readFileSync(
  path.join(root, 'vendor-release/renderer-assets/page-settings-B9ulZ7KG.js'),
  'utf8',
);
const releaseRendererBundle = fs.readFileSync(
  path.join(root, 'vendor-release/renderer-assets/index-ByVwKJPo.js'),
  'utf8',
);
const sharedGateCallCount = (releaseRendererBundle.match(/\bob\(\)/g) || []).length;
if (
  !releaseSettingsBundle.includes('NW0 as cA') ||
  !releaseRendererBundle.includes('cA as ob') ||
  sharedGateCallCount !== 5
) {
  console.error(
    'Recovery verification failed: the five shared renderer compliance-gate entry points changed.',
  );
  process.exit(1);
}

const recoveredMain = fs.readFileSync(
  path.join(root, 'app/out/main/index.recovered.js'),
  'utf8',
);
const recoveredBootstrap = fs.readFileSync(
  path.join(root, 'app/main-recovered.cjs'),
  'utf8',
);
const vendorNetworkGuard = fs.readFileSync(
  path.join(root, 'app/out/renderer/assets/vendor-network-guard.js'),
  'utf8',
);
const vendorWorkerNetworkGuard = fs.readFileSync(
  path.join(root, 'app/out/main/vendor-worker-network-guard.cjs'),
  'utf8',
);
const activeAgentWorker = fs.readFileSync(
  path.join(root, 'app/out/main/agent-worker.js'),
  'utf8',
);
const activeVendorNetworkTargets = collectActiveVendorNetworkTargets();
for (const relative of activeVendorNetworkTargets) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  if (/(?:^|[./@])miyang\.(?:cn|ai)(?:\b|$)/i.test(source)) {
    console.error(
      `Recovery verification failed: an Alice/Miyang vendor endpoint remains active in ${relative}`,
    );
    process.exit(1);
  }
}
if (
  !recoveredBootstrap.includes('VENDOR_API_DISABLED_CODE') ||
  !recoveredBootstrap.includes('recoveredInstallNodeRequestGuard') ||
  !recoveredBootstrap.includes('recoveredInstallUndiciGuards') ||
  !recoveredBootstrap.includes('onBeforeRequest') ||
  !vendorNetworkGuard.includes('XMLHttpRequest.prototype.open') ||
  !vendorNetworkGuard.includes('navigator.sendBeacon') ||
  !vendorNetworkGuard.includes('__aliceVendorNetworkGuard') ||
  !vendorWorkerNetworkGuard.includes('guardRequestModule') ||
  !vendorWorkerNetworkGuard.includes('guardUndici') ||
  !activeAgentWorker.startsWith(
    `'use strict';require("./vendor-worker-network-guard.cjs");`,
  )
) {
  console.error(
    'Recovery verification failed: the main or renderer legacy-vendor firewall is absent.',
  );
  process.exit(1);
}
if (
  !recoveredMain.includes('[Chat] recovered client: login compliance gate bypass active') ||
  recoveredMain.includes('error: "compliance_gate_blocked"')
) {
  console.error('Recovery verification failed: the agent chat login gate is still active.');
  process.exit(1);
}
if (
  !recoveredMain.includes('ALICE_RECOVERED_A2A4_CONFIG') ||
  !recoveredMain.includes('a2a4ModelProfileVersion: 4') ||
  !recoveredMain.includes('defaultModelId: _a2a4High') ||
  !recoveredMain.includes('dynamicModels: _a2a4DynamicModels') ||
  !recoveredMain.includes('miyang: false')
) {
  console.error(
    'Recovery verification failed: the a2a4 model profile or dynamic catalog bootstrap is absent.',
  );
  process.exit(1);
}
if (
  !recoveredMain.includes('_recoveredInstallDeepSeekSecurityGuard(pr)') ||
  !recoveredMain.includes(
    'DeepSeek credentials may only be sent to https://api.deepseek.com/v1',
  ) ||
  !recoveredMain.includes('key=[redacted]') ||
  !recoveredMain.includes('renderer access to the DeepSeek secret is blocked') ||
  !recoveredMain.includes('_0x4e305e === "deepseek"') ||
  !recoveredMain.includes('delete _0x2695da[_recoveredSecretField]') ||
  !recoveredMain.includes('const _0x5f20ec = String(_0x1a4292).split("/")[0]') ||
  !recoveredMain.includes('const _0x522d85 = String(_0x9c9432).split("/")[0]') ||
  !recoveredMain.includes('remote error reporting disabled') ||
  !recoveredMain.includes(
    'pr?.setSettings(_recoveredSecureSettingsPatch(_0x3ea99b))',
  ) ||
  recoveredMain.includes(' keyPrefix=') ||
  recoveredMain.includes('api_key_hint:') ||
  recoveredMain.includes('/api/error-report')
) {
  console.error(
    'Recovery verification failed: a DeepSeek credential or remote-reporting guard is absent.',
  );
  process.exit(1);
}

const a2a4Runtime = fs.readFileSync(
  path.join(root, 'app/out/renderer/assets/a2a4-model-runtime.js'),
  'utf8',
);
if (
  !a2a4Runtime.includes('const PROFILE_VERSION = 4') ||
  !a2a4Runtime.includes('dynamicModels[PROVIDER_ID]') ||
  !a2a4Runtime.includes('officialDeepSeekBaseUrl') ||
  !a2a4Runtime.includes('const { apiKey: _discardedApiKey, ...safeProfile }') ||
  a2a4Runtime.includes('inlineApiKey:') ||
  a2a4Runtime.includes('a2a4ModelProfile: { ...profile')
) {
  console.error(
    'Recovery verification failed: the visual model runtime can omit the catalog or persist an inline key.',
  );
  process.exit(1);
}

const rendererHtml = fs.readFileSync(
  path.join(root, 'app/out/renderer/index.html'),
  'utf8',
);
if (
  !rendererHtml.includes('./assets/a2a4-model-runtime.css') ||
  !rendererHtml.includes('./assets/a2a4-model-runtime.js') ||
  !rendererHtml.includes('./assets/vendor-network-guard.js')
) {
  console.error('Recovery verification failed: the visual model runtime is not mounted.');
  process.exit(1);
}

console.log(`Alice package: ${original.version}`);
console.log('Electron ABI target: 35.7.5 / Node modules ABI 133');
console.log('Main, preload, renderer, workers, and native modules: present');
console.log('Recovered source views and external runtime resources: present');
console.log('Critical release preload/renderer hashes: exact; Agent Worker guard: active');
console.log(
  'Recovered-client shared renderer gates (5 entry points), fallback modal, in-chat card, and agent-chat gate: bypassed',
);
console.log('DeepSeek in the standard-mode titlebar selector: visible; Miyang group: removed');
console.log('A2A4 DeepSeek model profile, dynamic catalog, and visual settings panel: present');
console.log(
  'DeepSeek secret isolation, least-key selection, official-endpoint lock, redacted logs, and disabled remote error reports: active',
);
console.log(
  'Legacy Alice/Miyang endpoints: removed from active files; main/renderer/Agent Worker network firewall and friendly fallback: active',
);
