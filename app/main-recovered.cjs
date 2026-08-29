'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Alice stores its authoritative local state beneath os.homedir()/.alice.
// A recovered development build must not contend with the installed client,
// so the default launcher supplies a project-local synthetic home directory.
const recoveredHome = process.env.ALICE_RECOVERED_DATA_DIR;
const useExistingProfile = process.env.ALICE_RECOVERED_USE_EXISTING_PROFILE === '1';
const diagnosticsEnabled = process.env.ALICE_RECOVERED_DIAGNOSTICS === '1';

console.log('[Alice Recovered] bootstrap', {
  appDir: __dirname,
  isolated: Boolean(recoveredHome && !useExistingProfile),
});

if (recoveredHome && !useExistingProfile) {
  const absoluteHome = path.resolve(recoveredHome);
  fs.mkdirSync(absoluteHome, { recursive: true });
  Object.defineProperty(os, 'homedir', {
    configurable: true,
    enumerable: true,
    value: () => absoluteHome,
  });
}

if (diagnosticsEnabled) {
  const { app } = require('electron');
  app.on('web-contents-created', (_event, contents) => {
    contents.on('did-start-loading', () => {
      console.log('[Alice Recovered][renderer] did-start-loading', contents.getURL());
    });
    contents.on('did-finish-load', () => {
      console.log('[Alice Recovered][renderer] did-finish-load', contents.getURL());
    });
    contents.on('did-fail-load', (_loadEvent, code, description, url, isMainFrame) => {
      console.error('[Alice Recovered][renderer] did-fail-load', {
        code,
        description,
        url,
        isMainFrame,
      });
    });
    contents.on('preload-error', (_preloadEvent, preloadPath, error) => {
      console.error('[Alice Recovered][renderer] preload-error', preloadPath, error);
    });
  });
}

console.log('[Alice Recovered] loading recovered main process');
require('./out/main/index.recovered.js');
