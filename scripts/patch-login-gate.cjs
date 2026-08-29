'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const settingsReleasePath = path.join(
  root,
  'vendor-release/renderer-assets/page-settings-B9ulZ7KG.js',
);
const settingsRuntimePath = path.join(
  root,
  'app/out/renderer/assets/page-settings-B9ulZ7KG.js',
);
const rendererReleasePath = path.join(
  root,
  'vendor-release/renderer-assets/index-ByVwKJPo.js',
);
const rendererRuntimePath = path.join(
  root,
  'app/out/renderer/assets/index-ByVwKJPo.js',
);
const recoveredMainPath = path.join(root, 'app/out/main/index.recovered.js');
const expectedSettingsReleaseHash =
  '76a4e4ddfce963b14b607820df05edca9953339b13c5b6523248be729f78abbe';
const expectedRendererReleaseHash =
  '27f3f23b177660eba025f3099b626bed28b3dbfea4df953ba7c89c5388a32462';
const functionStart = 'async function NW0(){';
const nextFunction = 'function d1(){';
const bypassFunction = 'async function NW0(){return!0}';
const loginCardErrorStart =
  'if(n.role==="error"){const ge=typeof n.content=="string"?n.content:String(n.content??""),De=';
const bypassedLoginCardErrorStart =
  'if(n.role==="error"){const ge=typeof n.content=="string"?n.content:String(n.content??"");if(ge.includes("@@MIYANG_NOT_LOGGED_IN@@"))return null;const De=';
const complianceModalStart = 'function pmt(){';
const nextRendererFunction = 'function xmt(';
const bypassComplianceModal =
  'function pmt(){return b.useEffect(()=>{const n=e=>{e.detail?.acknowledge?.(),e.detail?.complete?.(!0)};return window.addEventListener("alice:showComplianceGate",n),()=>window.removeEventListener("alice:showComplianceGate",n)},[]),null}';
const originalMainGate = `    try {
      const { getComplianceGateStatus: _0x12161e } = await Promise.resolve()
        .then(() => require("./chunks/OYf0NcKY.js"))
        .then((_0x4001a7) => _0x4001a7.miyangAuth);
      const _0x52dc40 = await _0x12161e();
      if (_0x52dc40 !== "pass") {
        console.warn("[Chat] compliance gate blocked chat: " + _0x52dc40);
        return {
          error: "compliance_gate_blocked",
          gateStatus: _0x52dc40,
        };
      }
    } catch (_0x263e2b) {
      console.error(
        "[Chat] compliance gate check failed (allowing through):",
        _0x263e2b,
      );
    }
`;
const bypassMainGate = `    console.log(
      "[Chat] recovered client: login compliance gate bypass active",
    );
`;

function replaceUnique(source, from, to, label) {
  const first = source.indexOf(from);
  const second = source.indexOf(from, first + 1);
  if (first === -1 || second !== -1) {
    throw new Error(`Refusing to patch: ${label} signature is not unique.`);
  }
  return source.slice(0, first) + to + source.slice(first + from.length);
}

function replaceUniqueSection(source, startSignature, endSignature, replacement, label) {
  const start = source.indexOf(startSignature);
  const second = source.indexOf(startSignature, start + 1);
  const end = source.indexOf(endSignature, start);
  if (start === -1 || second !== -1 || end === -1) {
    throw new Error(`Refusing to patch: ${label} section is not unique.`);
  }
  return source.slice(0, start) + replacement + source.slice(end);
}

function assertReleaseHash(filePath, expectedHash, label) {
  const bytes = fs.readFileSync(filePath);
  const actualHash = crypto.createHash('sha256').update(bytes).digest('hex');
  if (actualHash !== expectedHash) {
    throw new Error(`Refusing to patch: the preserved Alice ${label} hash changed.`);
  }
  return bytes;
}

const settingsReleaseBytes = assertReleaseHash(
  settingsReleasePath,
  expectedSettingsReleaseHash,
  'settings bundle',
);
const rendererReleaseBytes = assertReleaseHash(
  rendererReleasePath,
  expectedRendererReleaseHash,
  'renderer bundle',
);

if (process.argv.includes('--restore')) {
  fs.copyFileSync(settingsReleasePath, settingsRuntimePath);
  fs.copyFileSync(rendererReleasePath, rendererRuntimePath);
  const mainSource = fs.readFileSync(recoveredMainPath, 'utf8');
  if (mainSource.includes(bypassMainGate)) {
    fs.writeFileSync(
      recoveredMainPath,
      replaceUnique(
        mainSource,
        bypassMainGate,
        originalMainGate,
        'recovered main-process login gate',
      ),
    );
  }
  console.log(
    'Alice renderer, compliance modal, message login card, and main-process login gates restored to the release behavior.',
  );
  process.exit(0);
}

const settingsReleaseSource = settingsReleaseBytes.toString('utf8');
const start = settingsReleaseSource.indexOf(functionStart);
const end = settingsReleaseSource.indexOf(nextFunction, start);
if (
  start === -1 ||
  end === -1 ||
  settingsReleaseSource.indexOf(functionStart, start + 1) !== -1
) {
  throw new Error('Refusing to patch: the Alice login-gate signature is not unique.');
}

const patchedSettingsSource =
  settingsReleaseSource.slice(0, start) +
  bypassFunction +
  settingsReleaseSource.slice(end);
if (!patchedSettingsSource.includes(`${bypassFunction}${nextFunction}`)) {
  throw new Error('Alice login-gate patch validation failed.');
}

const currentSettingsSource = fs.existsSync(settingsRuntimePath)
  ? fs.readFileSync(settingsRuntimePath, 'utf8')
  : '';
if (currentSettingsSource !== patchedSettingsSource) {
  fs.writeFileSync(settingsRuntimePath, patchedSettingsSource);
  console.log('Alice login and birthday gate bypass applied to the recovered renderer.');
}

const rendererReleaseSource = rendererReleaseBytes.toString('utf8');
let patchedRendererSource = replaceUnique(
  rendererReleaseSource,
  loginCardErrorStart,
  bypassedLoginCardErrorStart,
  'renderer message login card',
);
patchedRendererSource = replaceUniqueSection(
  patchedRendererSource,
  complianceModalStart,
  nextRendererFunction,
  bypassComplianceModal,
  'renderer compliance modal listener',
);
if (
  !patchedRendererSource.includes(bypassedLoginCardErrorStart) ||
  !patchedRendererSource.includes(`${bypassComplianceModal}${nextRendererFunction}`)
) {
  throw new Error('Alice renderer login-gate patch validation failed.');
}

const currentRendererSource = fs.existsSync(rendererRuntimePath)
  ? fs.readFileSync(rendererRuntimePath, 'utf8')
  : '';
if (currentRendererSource !== patchedRendererSource) {
  fs.writeFileSync(rendererRuntimePath, patchedRendererSource);
  console.log(
    'Alice message login card and fallback compliance modal bypass applied to recovered chat.',
  );
}

const currentMainSource = fs.readFileSync(recoveredMainPath, 'utf8');
if (!currentMainSource.includes(bypassMainGate)) {
  fs.writeFileSync(
    recoveredMainPath,
    replaceUnique(
      currentMainSource,
      originalMainGate,
      bypassMainGate,
      'recovered main-process login gate',
    ),
  );
  console.log('Alice login compliance gate bypass applied to agent chat.');
}
