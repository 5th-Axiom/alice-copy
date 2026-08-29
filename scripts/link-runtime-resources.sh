#!/bin/zsh
set -euo pipefail

project_root="${0:A:h:h}"
source_root="$project_root/resources"
app_link="$project_root/app/resources"
electron_resources="$project_root/node_modules/electron/dist/Electron.app/Contents/Resources"

if [[ ! -d "$source_root" ]]; then
  print -u2 "Recovered Alice resources are missing: $source_root"
  exit 1
fi

if [[ -L "$app_link" ]]; then
  ln -sfn ../resources "$app_link"
elif [[ -e "$app_link" ]]; then
  print -u2 "Refusing to replace the existing non-symlink path: $app_link"
  exit 1
else
  ln -s ../resources "$app_link"
fi

if [[ ! -d "$electron_resources" ]]; then
  print -u2 "Electron resource directory is missing. Run npm install first."
  exit 1
fi

resource_names=(
  app-icons
  builtin-apps
  calendar
  character
  comic-templates
  home_scenes
  icons
  models
  office-scripts
  ref_sheets
  ripgrep
  styles
  voice
  icon.icns
)

for name in $resource_names; do
  source_path="$source_root/$name"
  runtime_path="$electron_resources/$name"
  if [[ ! -e "$source_path" ]]; then
    print -u2 "Recovered resource is missing: $source_path"
    exit 1
  fi
  if [[ -L "$runtime_path" ]]; then
    ln -sfn "$source_path" "$runtime_path"
  elif [[ -e "$runtime_path" ]]; then
    print -u2 "Preserving Electron's existing resource: $runtime_path"
  else
    ln -s "$source_path" "$runtime_path"
  fi
done
