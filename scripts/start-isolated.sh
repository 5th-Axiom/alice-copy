#!/bin/zsh
set -euo pipefail

project_root="${0:A:h:h}"
electron_bin="$project_root/node_modules/.bin/electron"
runtime_root="$project_root/.runtime"
alice_home="$runtime_root/alice-home"
chromium_data="$runtime_root/electron-user-data"

if [[ ! -x "$electron_bin" ]]; then
  print -u2 "Electron runtime is missing. Run: cd $project_root && npm install"
  exit 1
fi

mkdir -p "$alice_home" "$chromium_data"
node "$project_root/scripts/patch-vendor-network.cjs"
node "$project_root/scripts/patch-login-gate.cjs"
node "$project_root/scripts/patch-a2a4-model-config.cjs"
"$project_root/scripts/link-runtime-resources.sh"

ALICE_RECOVERED_A2A4_CONFIG=1 \
ALICE_VENDOR_NETWORK_DISABLED=1 \
ALICE_RECOVERED_DATA_DIR="$alice_home" \
  "$electron_bin" \
  "$project_root/app" \
  --user-data-dir="$chromium_data" \
  "$@"
