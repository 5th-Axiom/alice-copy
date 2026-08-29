# Recovery record

## Provenance

- Installed application: `/Applications/Alice.app`
- Application version: `0.5.44`
- Bundle identifier: `com.miyang.alice`
- Packaged Electron: `35.7.5`
- Packaged Node: `22.16.0`
- Native modules ABI: `133`
- Original ASAR SHA-256 from `Info.plist`:
  `12df8b5692fffe96fc4fa3832d6e4e62aa1beadd9c012f42126e537ef061bfcb`
- Declared source repository: `https://github.com/itshen/Alice.git`
  (not publicly accessible at recovery time)
- Declared package license: MIT

## Runtime architecture recovered from the package

```text
React renderer
  -> preload IPC bridge
  -> Electron main / AgentRuntime
  -> AgentQuery iterative model loop
  -> PermissionEngine
  -> built-in tools, MCP tools, workers, services
  -> SQLite / JSON / local files under .alice
```

The application includes model routing, streamed chat, context compaction,
tool execution, permission checks, subagents, MCP, scheduled tasks, memory,
calendar, files, coding workflows, office-document tooling, images, mail and
channel integrations, observability, and local persistence.

## Source fidelity

`app/` is the executable truth: it is the ASAR extraction overlaid with
`app.asar.unpacked`, so native modules and unpacked renderer assets resolve at
the same relative paths as the installed client.

`src-recovered/` is intended for reading and gradual replacement. The
deobfuscated main-process view is copied to `app/out/main/index.recovered.js`
and is the development entry point. The original obfuscated main bootstrap
does not complete reliably when executed unpacked by generic Electron, so only
that entry is substituted. Runtime preload, renderer and worker entry bundles
were restored byte-for-byte from the ASAR after readable expansion proved too
slow or changed execution behavior. Their readable counterparts remain under
`src-recovered/`.

`resources/` contains the Alice-specific files shipped outside the ASAR. The
launcher maps them into both `app/resources` and Electron's `resourcesPath`,
because the packaged code uses both lookup styles.

## Runtime verification

- Main process, AgentRuntime, IPC handlers, MCP/tool services: initialized
- Renderer: `did-finish-load`, first frame rendered
- Preload bridge: settings and runtime IPC exercised by the renderer
- Local BGE embedding worker: model loaded and warmup inference completed
- Built-in applications and system tray: discovered from restored resources
- Calendar EventKit helper: discovered and queried successfully

Conversation/model tool-loop verification requires a provider configured by
the user. Credentials were intentionally not copied from the installed client.

## Recovered-client login gate

The recovered launcher applies a narrow renderer patch to the pre-send
compliance function `NW0()`, making it return `true` without opening the Miyang
login/birthday modal. The exact release bundle is preserved under
`vendor-release/renderer-assets/`, its hash is verified before every patch,
and `npm run restore:login-gate` restores the original behavior. Account-backed
features still perform their own authentication and are not spoofed.

## Known non-recoverable information

- Original TypeScript and React source layout
- Original symbol names removed by minification/obfuscation
- Comments, tests, CI, commit history, and unpublished build scripts
- Remote service implementation behind Miyang-hosted APIs
- Provider credentials and user data, which are deliberately excluded

Those limits do not prevent running the packaged client locally, but they do
prevent honestly claiming byte-for-byte restoration of the unpublished
authoring repository.

The recovered client still talks to the production endpoints embedded in the
Alice release. Production server behavior, account entitlements, signing-only
macOS capabilities and the updater are outside this source recovery.
