'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const activeRoots = ['app/out', 'src-recovered', 'resources'];
const activeTextExtensions = new Set([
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
const guardFiles = new Set([
  'app/out/main/vendor-worker-network-guard.cjs',
  'app/out/renderer/assets/vendor-network-guard.js',
]);
const disabledHost = 'vendor-disabled.invalid';
const forbiddenVendorDomain = /(?:^|[./@])miyang\.(?:cn|ai)(?:\b|$)/i;
const guardTag = `  <!-- Alice recovered: legacy vendor network guard -->
  <script src="./assets/vendor-network-guard.js"></script>
`;

function replaceAll(source, from, to) {
  return source.split(from).join(to);
}

function collectActiveTargets() {
  const targets = [];
  const visit = (absolute) => {
    const stat = fs.statSync(absolute);
    if (stat.isDirectory()) {
      for (const name of fs.readdirSync(absolute)) visit(path.join(absolute, name));
      return;
    }
    const relative = path.relative(root, absolute);
    if (
      activeTextExtensions.has(path.extname(relative).toLowerCase()) &&
      !guardFiles.has(relative)
    ) {
      targets.push(relative);
    }
  };
  for (const relative of activeRoots) {
    const absolute = path.join(root, relative);
    if (!fs.existsSync(absolute)) {
      throw new Error(`Vendor network scan root is missing: ${relative}`);
    }
    visit(absolute);
  }
  return targets.sort();
}

const activeTargets = collectActiveTargets();

for (const relative of activeTargets) {
  const target = path.join(root, relative);
  if (!fs.existsSync(target)) {
    throw new Error(`Vendor network patch target is missing: ${relative}`);
  }
  let source = fs.readFileSync(target, 'utf8');
  for (const hostname of [
    'dl.alice.miyang.cn',
    'alice.miyang.cn',
    'account.miyang.cn',
    'api.miyang.cn',
    'miyang.cn',
    'miyang.ai',
  ]) {
    source = replaceAll(source, hostname, disabledHost);
  }
  if (source !== fs.readFileSync(target, 'utf8')) fs.writeFileSync(target, source);
}

const agentWorkerPath = path.join(root, 'app/out/main/agent-worker.js');
const workerGuardPrefix =
  `'use strict';require("./vendor-worker-network-guard.cjs");`;
let agentWorkerSource = fs.readFileSync(agentWorkerPath, 'utf8');
if (!agentWorkerSource.startsWith(workerGuardPrefix)) {
  if (!agentWorkerSource.startsWith(`'use strict';`)) {
    throw new Error('Agent Worker network-guard insertion point is missing.');
  }
  agentWorkerSource = workerGuardPrefix + agentWorkerSource.slice(`'use strict';`.length);
  fs.writeFileSync(agentWorkerPath, agentWorkerSource);
}

const mainTargets = [
  path.join(root, 'app/out/main/index.recovered.js'),
  path.join(root, 'src-recovered/main/index.js'),
];
for (const target of mainTargets) {
  let source = fs.readFileSync(target, 'utf8');
  if (!source.includes('ALICE_VENDOR_NETWORK_DISABLED')) {
    source = replaceAll(
      source,
      'async function Qr() {\n  try {',
      `async function Qr() {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") return null;
  try {`,
    );
    source = replaceAll(
      source,
      'async function rs() {\n  const _0x493fa4 = Date.now();',
      `async function rs() {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") return true;
  const _0x493fa4 = Date.now();`,
    );
    source = replaceAll(
      source,
      'gs("updater:check", async () => {\n  if (process.env.ELECTRON_RENDERER_URL) {',
      `gs("updater:check", async () => {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") {
    return {
      type: "error",
      message: "该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。",
    };
  }
  if (process.env.ELECTRON_RENDERER_URL) {`,
    );
    source = replaceAll(
      source,
      'gs("admin:checkIn", async () => {\n  Xr = 0;',
      `gs("admin:checkIn", async () => {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") {
    return {
      ok: false,
      reason: "vendor_api_disabled",
      message: "该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。",
    };
  }
  Xr = 0;`,
    );
  }
  fs.writeFileSync(target, source);
}

const htmlPath = path.join(root, 'app/out/renderer/index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
if (!html.includes(guardTag)) {
  const marker = '  <!-- Alice recovered: a2a4 visual model runtime -->\n';
  if (!html.includes(marker)) {
    throw new Error('Renderer network-guard insertion point is missing.');
  }
  html = html.replace(marker, guardTag + marker);
  fs.writeFileSync(htmlPath, html);
}

for (const relative of activeTargets) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  if (forbiddenVendorDomain.test(source)) {
    throw new Error(`Legacy Alice vendor domain remains active in ${relative}`);
  }
}
if (!fs.readFileSync(agentWorkerPath, 'utf8').startsWith(workerGuardPrefix)) {
  throw new Error('Agent Worker legacy-vendor network guard is absent.');
}

console.log(
  'Legacy Alice/Miyang API endpoints disabled; main, renderer, and Agent Worker network guards active.',
);
