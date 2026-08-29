"use strict";

const e = require("worker_threads");
(async function () {
  const {
    task: _0x2d7fc8,
    modelId: _0x359548,
    apiKeys: _0x33639f,
    permissionMode: _0x5144e3,
    role: _0x41a477,
    roleSystemPrompt: _0x19d0db,
    skillAllowedTools: _0x34870c,
    maxIterations: _0x475790,
    isReadOnly: _0x1363e8,
    enableThinking: _0x592f83,
    requestSource: _0x8f30d8,
    reviewSession: _0x2d0b97,
    customProviders: _0x530cfb,
    providerBaseUrlOverrides: _0x114b8c,
    permissionSnapshot: _0x36ea7e,
    forkContextMessages: _0x28297a,
    parentSystemPrompt: _0x8fc229,
    worktreePath: _0x29d6bb,
    contextThresholds: _0xf6fab6,
    callerDisplayName: _0x4164df,
  } = e.workerData;
  if (e.parentPort) {
    try {
      const { LLMClient: _0x2aaf08 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3f03cc) => _0x3f03cc.client);
      const { ContextManager: _0x3ebc79 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4a2356) => _0x4a2356.context);
      const { PermissionEngine: _0x2bc404 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x341d2b) => _0x341d2b.engine);
      const { TaskManager: _0x5a171e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x33576c) => _0x33576c.manager);
      const { OTelCollector: _0x1d9b3f } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xe13968) => _0xe13968.collector);
      const { MCPClient: _0x42125e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x56fe65) => _0x56fe65.client$1);
      const { AgentQuery: _0x4027b4 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xe28981) => _0xe28981.query);
      const _0x57dbaf = new _0x2aaf08();
      for (const [_0x235bb2, _0x4a2bad] of Object.entries(_0x33639f)) {
        _0x57dbaf.setApiKey(_0x235bb2, _0x4a2bad);
      }
      for (const _0x22218e of _0x530cfb ?? []) {
        const _0xaee7e7 = _0x22218e.modelIds?.length
          ? _0x22218e.modelIds
          : _0x22218e.modelId
            ? [_0x22218e.modelId]
            : [];
        _0x57dbaf.addCustomProvider({
          id: _0x22218e.id,
          name: _0x22218e.name,
          apiType:
            _0x22218e.apiType === "openai"
              ? "openai_compatible"
              : _0x22218e.apiType,
          baseUrl: _0x22218e.baseUrl,
          models: _0xaee7e7.map((_0x25d1ea) => ({
            id: _0x25d1ea,
            name: _0x25d1ea,
          })),
          supportsVision: _0x22218e.supportsVision,
          useNativeAnthropicTools: _0x22218e.useNativeAnthropicTools,
          maxTools: _0x22218e.maxTools,
        });
      }
      for (const [_0x1b0043, _0x6cd51d] of Object.entries(_0x114b8c ?? {})) {
        if (_0x6cd51d) {
          _0x57dbaf.setProviderBaseUrl(_0x1b0043, _0x6cd51d);
        }
      }
      const { LLMLogger: _0x20dde3, setGlobalLLMLogger: _0x3d9e31 } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x2cef17) => _0x2cef17.logger);
      const _0xb8455 = new _0x20dde3(":memory:");
      _0xb8455.onCallEvent((_0x25326e) => {
        const _0x4979cf = {
          type: "llm_call_event",
          event: _0x25326e,
        };
        e.parentPort.postMessage(_0x4979cf);
        if (_0x25326e.type === "end" && _0x25326e.usage) {
          e.parentPort.postMessage({
            type: "otel_metric",
            usage: _0x25326e.usage,
            model: _0x25326e.model,
            provider: _0x25326e.provider,
            caller: _0x25326e.caller,
          });
        }
      });
      _0x57dbaf.setLogger(_0xb8455);
      _0x3d9e31(_0xb8455);
      const _0x1b2060 = new _0x1d9b3f();
      const _0x44fa4b = new _0x42125e();
      const _0x76b726 = new _0x2bc404();
      const _0xc115dc = _0x5144e3 ?? "default";
      _0x76b726.setMode(_0xc115dc);
      const { applyPermissionSnapshot: _0xf5ff2a } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1921a4) => _0x1921a4.sessionPermissions);
      _0xf5ff2a(_0x2d7fc8.sessionId, _0x36ea7e, _0x76b726);
      const _0x423fa7 = new _0x5a171e();
      const _0x5731c1 = new AbortController();
      e.parentPort.on("message", (_0x289ed2) => {
        if (_0x289ed2?.type === "abort") {
          _0x5731c1.abort();
        }
      });
      const { MemoryStore: _0x178059 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3c17b0) => _0x3c17b0.store);
      const _0x82b3a1 = new _0x178059();
      const _0x1c5f15 = new Map();
      const _0x53ada7 = async (_0xf6bf43, _0x3ec08f, _0x1c9a19) => {
        const _0x25d659 =
          "perm_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
        return new Promise((_0x3194ac) => {
          _0x1c5f15.set(_0x25d659, _0x3194ac);
          e.parentPort.postMessage({
            type: "permission_request",
            taskId: _0x2d7fc8.id,
            reqId: _0x25d659,
            tool: _0xf6bf43,
            desc: _0x3ec08f,
            cmd: _0x1c9a19,
          });
          setTimeout(() => {
            if (_0x1c5f15.delete(_0x25d659)) {
              _0x3194ac(false);
            }
          }, 30000);
        });
      };
      e.parentPort.on("message", (_0x25cf16) => {
        if (_0x25cf16?.type === "permission_response" && _0x25cf16.reqId) {
          const _0x1f46ee = _0x1c5f15.get(_0x25cf16.reqId);
          if (_0x1f46ee) {
            _0x1c5f15.delete(_0x25cf16.reqId);
            _0x1f46ee(!!_0x25cf16.allowed);
          }
        }
      });
      const _0x32b408 = new Map();
      const _0x51c3ef = async (_0x57b5ae, _0x4c8ff1) => {
        const _0x23b923 =
          "dir_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
        return new Promise((_0x332afa) => {
          _0x32b408.set(_0x23b923, _0x332afa);
          e.parentPort.postMessage({
            type: "directory_access_request",
            taskId: _0x2d7fc8.id,
            reqId: _0x23b923,
            dir: _0x57b5ae,
            toolName: _0x4c8ff1,
          });
          setTimeout(() => {
            if (_0x32b408.delete(_0x23b923)) {
              _0x332afa(false);
            }
          }, 60000);
        });
      };
      e.parentPort.on("message", (_0xa47cd) => {
        if (_0xa47cd?.type === "directory_access_response" && _0xa47cd.reqId) {
          const _0x24600a = _0x32b408.get(_0xa47cd.reqId);
          if (_0x24600a) {
            _0x32b408.delete(_0xa47cd.reqId);
            _0x24600a(!!_0xa47cd.allowed);
          }
        }
      });
      const { registerHtmlRenderer: _0x4d5427 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x144e37) => _0x144e37.htmlRenderer);
      const _0x567dbb = new Map();
      e.parentPort.on("message", (_0x202b15) => {
        if (_0x202b15?.type === "html_render_response" && _0x202b15.reqId) {
          const _0x138748 = _0x567dbb.get(_0x202b15.reqId);
          if (_0x138748) {
            _0x567dbb.delete(_0x202b15.reqId);
            if (_0x202b15.error) {
              _0x138748.reject(new Error(_0x202b15.error));
            } else {
              _0x138748.resolve(_0x202b15.result);
            }
          }
        }
      });
      _0x4d5427(async (_0x579da0) => {
        const _0x35ab59 =
          "render_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
        return new Promise((_0x524864, _0x3aacb5) => {
          const _0x5b6247 = {
            resolve: _0x524864,
            reject: _0x3aacb5,
          };
          _0x567dbb.set(_0x35ab59, _0x5b6247);
          e.parentPort.postMessage({
            type: "html_render_request",
            taskId: _0x2d7fc8.id,
            reqId: _0x35ab59,
            htmlFilePath: _0x579da0,
          });
          setTimeout(() => {
            if (_0x567dbb.delete(_0x35ab59)) {
              _0x3aacb5(
                new Error(
                  "HTML 渲染请求超时：主进程未响应。请确认在 Alice 桌面应用内运行。",
                ),
              );
            }
          }, 60000);
        });
      });
      const _0x1b7e1a = {
        sessionId: _0x2d7fc8.sessionId,
        modelId: _0x359548,
        workdir: _0x29d6bb ?? _0x2d7fc8.workdir,
        memoryStore: _0x82b3a1,
        callerDisplayName: _0x4164df,
        maxIterations: _0x475790 ?? 80,
        disableMemoryExtraction: true,
        isSubagent: true,
        isReadOnlySubagent: _0x1363e8 === true,
        skillAllowedTools: _0x34870c,
        extraAllowedPaths: _0x36ea7e?.extraAllowedPaths?.length
          ? [..._0x36ea7e.extraAllowedPaths]
          : undefined,
        allowAllPaths: _0x36ea7e?.allowAllPaths || undefined,
        askDirectoryAccessFn: _0x51c3ef,
        requestSource: _0x8f30d8,
        disableThinking: !_0x592f83,
        reviewSession: _0x2d0b97
          ? {
              active: true,
              roleId: _0x41a477 ?? "alice",
              ...(typeof _0x2d0b97 == "object" ? _0x2d0b97 : {}),
            }
          : undefined,
      };
      if (_0x8fc229) {
        _0x1b7e1a.systemPrompt = _0x8fc229;
      } else if (_0x19d0db) {
        _0x1b7e1a.systemPrompt = _0x19d0db;
      }
      const _0x4fe125 = new _0x3ebc79(131072);
      if (_0xf6fab6) {
        _0x4fe125.setThresholds(_0xf6fab6);
      }
      const { splitForkContextMessages: _0x584463 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x51946d) => _0x51946d.fork);
      const _0x2f6216 = _0x584463(_0x28297a, _0x2d7fc8.prompt);
      if (_0x2f6216) {
        for (const _0x2f5d06 of _0x2f6216.prefixMessages) {
          _0x4fe125.addMessage(_0x2f5d06);
        }
        console.log(
          "[AgentWorker] fork mode, injected " +
            _0x2f6216.prefixMessages.length +
            " prefix messages, directive len=" +
            _0x2f6216.runPrompt.length,
        );
      }
      const _0x159252 = new _0x4027b4(
        _0x57dbaf,
        _0x4fe125,
        _0x76b726,
        _0x423fa7,
        _0x1b2060,
        _0x44fa4b,
        _0x1b7e1a,
        _0x5731c1.signal,
        (_0x4d9a42) => _0x33639f[_0x4d9a42] ?? null,
        _0x53ada7,
      );
      let _0x381f0a = "";
      const _0x1d3a89 = [];
      const _0x50f5e1 = 2097152;
      const _0x1fe76e = _0x2f6216?.runPrompt ?? _0x2d7fc8.prompt;
      for await (const _0x339964 of _0x159252.run(_0x1fe76e)) {
        if (_0x339964.type === "text") {
          if (_0x381f0a.length < _0x50f5e1) {
            _0x381f0a += _0x339964.content ?? "";
          }
          _0x1d3a89.push(_0x339964.content ?? "");
        }
        if (_0x339964.type === "done") {
          break;
        }
        if (_0x339964.type === "error") {
          e.parentPort.postMessage({
            type: "error",
            taskId: _0x2d7fc8.id,
            error: _0x339964.content,
          });
          return;
        }
        const _0x1a3bba = {
          ..._0x339964,
        };
        _0x1a3bba.taskId = _0x2d7fc8.id;
        e.parentPort.postMessage(_0x1a3bba);
      }
      if (!_0x381f0a.trim() && _0x1d3a89.length > 0) {
        const _0x4f01ad =
          _0x1d3a89.filter((_0x2efdb5) => _0x2efdb5.trim()).pop() ?? "";
        if (_0x4f01ad) {
          _0x381f0a = _0x4f01ad;
          console.log(
            "[AgentWorker] empty output, fallback to last text chunk (len=" +
              _0x4f01ad.length +
              ")",
          );
        }
      }
      if (!_0x381f0a.trim()) {
        try {
          const _0x55436f = _0x4fe125.getMessages();
          for (
            let _0x1b4ed4 = _0x55436f.length - 1;
            _0x1b4ed4 >= 0;
            _0x1b4ed4--
          ) {
            const _0x4000a3 = _0x55436f[_0x1b4ed4];
            if (_0x4000a3.role !== "assistant") {
              continue;
            }
            const _0xdc9513 =
              typeof _0x4000a3.content == "string"
                ? _0x4000a3.content
                : Array.isArray(_0x4000a3.content)
                  ? _0x4000a3.content
                      .filter((_0x324e7a) => _0x324e7a.type === "text")
                      .map((_0x5b06c9) => _0x5b06c9.text ?? "")
                      .join("")
                  : "";
            if (_0xdc9513.trim()) {
              _0x381f0a = _0xdc9513.trim();
              console.log(
                "[AgentWorker] empty output, fallback to last assistant message (len=" +
                  _0x381f0a.length +
                  ")",
              );
              break;
            }
          }
        } catch {}
      }
      const _0x5aa0d2 = {
        type: "done",
        taskId: _0x2d7fc8.id,
        output: _0x381f0a,
      };
      e.parentPort.postMessage(_0x5aa0d2);
    } catch (_0x50a981) {
      const _0x305b28 = {
        type: "error",
        taskId: _0x2d7fc8.id,
        error: _0x50a981.message,
      };
      e.parentPort.postMessage(_0x305b28);
    }
  }
})();
