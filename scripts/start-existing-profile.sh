#!/bin/zsh
set -euo pipefail

project_root="${0:A:h:h}"
electron_bin="$project_root/node_modules/.bin/electron"
chromium_data="$project_root/.runtime/existing-profile-electron-data"

if [[ ! -x "$electron_bin" ]]; then
  print -u2 "Electron runtime is missing. Run: cd $project_root && npm install"
  exit 1
fi

if pgrep -f '/Applications/Alice.app/Contents/MacOS/Alice' >/dev/null; then
  print -u2 "The installed Alice client is running. Quit it before opening the same ~/.alice profile."
  exit 2
fi

mkdir -p "$chromium_data"
node "$project_root/scripts/patch-vendor-network.cjs"
node "$project_root/scripts/patch-login-gate.cjs"
node "$project_root/scripts/patch-a2a4-model-config.cjs"
"$project_root/scripts/link-runtime-resources.sh"

ALICE_RECOVERED_A2A4_CONFIG=1 \
ALICE_VENDOR_NETWORK_DISABLED=1 \
ALICE_RECOVERED_USE_EXISTING_PROFILE=1 \
  "$electron_bin" \
  "$project_root/app" \
  --user-data-dir="$chromium_data" \
  "$@"
