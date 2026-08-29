(() => {
  "use strict";

  const PANEL_ID = "a2a4-model-runtime";
  const PROFILE_VERSION = 4;
  const PROVIDER_ID = "deepseek";
  const OFFICIAL_BASE_URL = "https://api.deepseek.com/v1";
  const DEFAULTS = Object.freeze({
    baseUrl: OFFICIAL_BASE_URL,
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
  });
  const ROLE_FIELDS = Object.freeze({
    "主对话": ["defaultModelId", "high"],
    "子 Agent": ["subagentModelId", "high"],
    "上下文压缩": ["compressModelId", "low"],
    "标题生成": ["titleModelId", "low"],
    "建议生成": ["suggestionsModelId", "low"],
    "权限分类": ["permissionClassifierModelId", "low"],
    "记忆整理": ["memoryModelId", "low"],
    "记忆门控": ["memoryGatekeeperModelId", "low"],
    "轻量任务": ["lightModelId", "low"],
    "日程任务": ["scheduleModelId", "low"],
  });

  let mounted = null;
  let latestSettings = null;
  let keyConfigured = false;
  let busy = false;

  const escapeHtml = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const profileFromSettings = (settings) => ({
    ...DEFAULTS,
    ...(settings?.a2a4ModelProfile ?? {}),
  });

  const fullModelId = (model) => `${PROVIDER_ID}/${String(model).trim()}`;

  function officialDeepSeekBaseUrl(value) {
    const parsed = new URL(String(value || OFFICIAL_BASE_URL));
    const path = parsed.pathname.replace(/\/+$/, "");
    if (
      parsed.protocol !== "https:" ||
      parsed.hostname !== "api.deepseek.com" ||
      (parsed.port && parsed.port !== "443") ||
      parsed.username ||
      parsed.password ||
      parsed.search ||
      parsed.hash ||
      (path && path !== "/v1")
    ) {
      throw new Error("安全限制：DeepSeek Key 只允许发送到 https://api.deepseek.com/v1");
    }
    return OFFICIAL_BASE_URL;
  }

  function localModelCatalog(profile, fetchedModels = []) {
    const byId = new Map();
    for (const model of fetchedModels) {
      const id = String(model?.id ?? "").trim();
      if (!id) continue;
      byId.set(id, {
        id,
        name: String(model?.name || id),
        contextLength: model?.contextLength,
        supportsVision: model?.supportsVision,
      });
    }
    for (const id of [profile.highModel, profile.lowModel]) {
      if (!byId.has(id)) {
        byId.set(id, {
          id,
          name: id === "deepseek-chat" ? "DeepSeek Chat" : id,
          contextLength: 204800,
        });
      }
    }
    return [...byId.values()];
  }

  function findModelSettingsStack() {
    const heading = [...document.querySelectorAll("h1,h2,h3,h4")].find((node) =>
      ["模型服务", "Model Services", "모델 서비스"].some((text) =>
        node.textContent?.includes(text),
      ),
    );
    return heading?.closest("section")?.parentElement ?? null;
  }

  function statusMarkup() {
    const state = keyConfigured ? "已连接配置" : "待填写 Key";
    const tone = keyConfigured
      ? "text-alice-success bg-alice-success/10"
      : "text-alice-warning bg-alice-warning/10";
    return `<span id="a2a4-runtime-chip" class="a2a4-runtime-status ${tone}">
      <span class="a2a4-runtime-status-dot"></span>${state}
    </span>`;
  }

  function roleMarkup(profile) {
    return Object.entries(ROLE_FIELDS)
      .map(([label, [, tier]]) => {
        const model = tier === "high" ? profile.highModel : profile.lowModel;
        return `<div class="a2a4-runtime-role bg-alice-surface text-alice-text">
          <span>${escapeHtml(label)}</span>
          <code class="text-alice-muted">${escapeHtml(model)}</code>
        </div>`;
      })
      .join("");
  }

  function panelMarkup(profile) {
    return `<div class="mb-3 px-1">
      <h3 class="text-[15px] font-semibold tracking-tight text-alice-text">A2A4 模型运行时</h3>
      <p class="mt-1 text-xs leading-relaxed text-alice-muted">把 a2a4 的模型路由映射到当前 Alice，并清楚呈现模型与工具的职责边界</p>
    </div>
    <div class="a2a4-runtime-card rounded-2xl bg-alice-card border border-alice-border/30 p-5 shadow-sm text-alice-text">
      <div class="a2a4-runtime-head">
        <div class="a2a4-runtime-title">
          <span class="a2a4-runtime-mark bg-alice-accent/10 text-alice-accent" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M4 17h16M14 7l3-3m-3 3 3 3M10 17l-3-3m3 3-3 3"/></svg>
          </span>
          <div>
            <p class="text-sm font-medium text-alice-text">DeepSeek 双档路由</p>
            <p class="mt-0.5 text-xs text-alice-muted">密钥只存本机钥匙库 · 仅允许直连 DeepSeek 官方 API</p>
          </div>
        </div>
        ${statusMarkup()}
      </div>

      <div class="a2a4-runtime-flow mt-4" aria-label="模型与工具调用链">
        <div class="a2a4-runtime-stage bg-alice-surface border border-alice-border">
          <strong class="text-xs text-alice-text">Agent 请求</strong>
          <span class="mt-1 text-[11px] text-alice-muted">上下文 + 可用工具</span>
        </div>
        <div class="a2a4-runtime-arrow text-alice-muted" aria-hidden="true">→</div>
        <div class="a2a4-runtime-stage bg-alice-accent/10 border border-alice-accent/20">
          <strong class="text-xs text-alice-text">DeepSeek Chat</strong>
          <span class="mt-1 text-[11px] text-alice-muted">推理、选工具、填写参数</span>
        </div>
        <div class="a2a4-runtime-arrow text-alice-muted" aria-hidden="true">→</div>
        <div class="a2a4-runtime-stage bg-alice-surface border border-alice-border">
          <strong class="text-xs text-alice-text">Alice Runtime</strong>
          <span class="mt-1 text-[11px] text-alice-muted">权限、执行、状态、续轮</span>
        </div>
      </div>

      <form id="a2a4-runtime-form" class="mt-5" autocomplete="off">
        <div class="a2a4-runtime-grid">
          <label class="a2a4-runtime-field a2a4-runtime-field-wide">
            <span class="a2a4-runtime-label text-alice-muted">OpenAI Compatible Endpoint</span>
            <input id="a2a4-base-url" class="a2a4-runtime-input bg-alice-bg border border-alice-border text-alice-text" type="url" spellcheck="false" value="${escapeHtml(OFFICIAL_BASE_URL)}" readonly aria-readonly="true" title="安全锁定：DeepSeek Key 仅发送到官方 API" />
          </label>
          <label class="a2a4-runtime-field">
            <span class="a2a4-runtime-label text-alice-muted">High model · 主对话</span>
            <input id="a2a4-high-model" class="a2a4-runtime-input bg-alice-bg border border-alice-border text-alice-text" spellcheck="false" value="${escapeHtml(profile.highModel)}" />
          </label>
          <label class="a2a4-runtime-field">
            <span class="a2a4-runtime-label text-alice-muted">Low model · 后台任务</span>
            <input id="a2a4-low-model" class="a2a4-runtime-input bg-alice-bg border border-alice-border text-alice-text" spellcheck="false" value="${escapeHtml(profile.lowModel)}" />
          </label>
          <label class="a2a4-runtime-field a2a4-runtime-field-wide">
            <span class="a2a4-runtime-label text-alice-muted">DeepSeek API Key</span>
            <span class="a2a4-runtime-secret">
              <input id="a2a4-api-key" class="a2a4-runtime-input bg-alice-bg border border-alice-border text-alice-text" type="password" placeholder="${keyConfigured ? "已保存在 Alice 本机钥匙库；留空则不更换" : "sk-…"}" autocomplete="new-password" spellcheck="false" />
              <span id="a2a4-secret-state" class="a2a4-runtime-secret-state ${keyConfigured ? "text-alice-success" : "text-alice-muted"}">${keyConfigured ? "本机已保存" : "尚未保存"}</span>
            </span>
          </label>
        </div>

        <div class="a2a4-runtime-reference mt-4 bg-alice-border/40">
          <div class="bg-alice-surface">
            <strong class="text-[11px] text-alice-text">结构化输出</strong>
            <span class="mt-1 text-[10px] text-alice-muted">JSON mode · 开启</span>
          </div>
          <div class="bg-alice-surface">
            <strong class="text-[11px] text-alice-text">输出 / 超时</strong>
            <span class="mt-1 text-[10px] text-alice-muted">8,192 tokens · 180s</span>
          </div>
          <div class="bg-alice-surface">
            <strong class="text-[11px] text-alice-text">A2A4 流式策略</strong>
            <span class="mt-1 text-[10px] text-alice-muted">Provider 默认关 · 18ms 播放</span>
          </div>
        </div>

        <div class="a2a4-runtime-actions mt-4">
          <button id="a2a4-save" class="a2a4-runtime-button bg-alice-accent text-white hover:bg-alice-accent/90" type="submit">保存并应用</button>
          <button id="a2a4-test" class="a2a4-runtime-button bg-alice-surface text-alice-text border border-alice-border hover:bg-alice-hover" type="button">验证连接</button>
          <button id="a2a4-reset" class="a2a4-runtime-button text-alice-muted hover:text-alice-text hover:bg-alice-hover" type="button">恢复 a2a4 当前值</button>
        </div>
        <div id="a2a4-runtime-message" class="a2a4-runtime-status-line mt-3 text-alice-muted" role="status" aria-live="polite">配置已映射；填写 Key 后即可实际调用。</div>
      </form>

      <details class="mt-4 border-alice-border/40">
        <summary class="text-alice-text"><span>Agent 角色映射</span><span class="text-alice-muted">10 个角色 · 高低档自动分流</span></summary>
        <div id="a2a4-role-list" class="a2a4-runtime-role-list">${roleMarkup(profile)}</div>
      </details>

      <div class="a2a4-runtime-summary mt-4 gap-2 rounded-xl bg-alice-surface px-3 py-2.5 text-[11px] text-alice-muted">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/></svg>
        <span>Embedding 参考：DashScope / ${escapeHtml(profile.embeddingModel)}；当前保留 Alice 本地向量索引，不自动迁移第二套凭据。</span>
      </div>
    </div>`;
  }

  function setMessage(message, tone = "muted", loading = false) {
    const target = mounted?.querySelector("#a2a4-runtime-message");
    if (!target) return;
    const tones = {
      muted: "text-alice-muted",
      success: "text-alice-success",
      error: "text-alice-danger",
      warning: "text-alice-warning",
    };
    target.className = `a2a4-runtime-status-line mt-3 ${tones[tone] ?? tones.muted}`;
    target.replaceChildren();
    if (loading) {
      const spinner = document.createElement("span");
      spinner.className = "a2a4-runtime-spinner";
      target.append(spinner);
    }
    target.append(document.createTextNode(message));
  }

  function setBusy(next) {
    busy = next;
    mounted?.querySelectorAll("button,input").forEach((control) => {
      control.disabled = next;
    });
  }

  function readForm() {
    const baseUrl = officialDeepSeekBaseUrl(
      mounted.querySelector("#a2a4-base-url").value.trim(),
    );
    const highModel = mounted.querySelector("#a2a4-high-model").value.trim();
    const lowModel = mounted.querySelector("#a2a4-low-model").value.trim();
    const apiKey = mounted.querySelector("#a2a4-api-key").value.trim();
    if (!highModel || !lowModel) throw new Error("High / Low model 不能为空");
    return { ...DEFAULTS, baseUrl, highModel, lowModel, apiKey };
  }

  function settingsPatch(profile, fetchedModels = []) {
    const high = fullModelId(profile.highModel);
    const low = fullModelId(profile.lowModel);
    const { apiKey: _discardedApiKey, ...safeProfile } = profile;
    const enabledModels = { ...(latestSettings?.enabledModels ?? {}) };
    enabledModels.miyang = [];
    enabledModels[PROVIDER_ID] = [...new Set([profile.highModel, profile.lowModel])];
    const dynamicModels = { ...(latestSettings?.dynamicModels ?? {}) };
    dynamicModels.miyang = [];
    dynamicModels[PROVIDER_ID] = localModelCatalog(profile, fetchedModels);
    const providers = { ...(latestSettings?.providers ?? {}) };
    providers.miyang = { ...(providers.miyang ?? {}), enabled: false };
    providers[PROVIDER_ID] = { ...(providers[PROVIDER_ID] ?? {}), enabled: true };
    const providerToggles = {
      ...(latestSettings?.providerToggles ?? {}),
      miyang: false,
      [PROVIDER_ID]: true,
    };
    const providerBaseUrlOverrides = {
      ...(latestSettings?.providerBaseUrlOverrides ?? {}),
      [PROVIDER_ID]: profile.baseUrl,
    };
    const patch = {
      a2a4ModelProfileVersion: PROFILE_VERSION,
      aliceVendorNetworkDisabled: true,
      disableAutoUpdate: true,
      a2a4ModelProfile: { ...safeProfile, baseUrl: OFFICIAL_BASE_URL, updatedAt: new Date().toISOString() },
      defaultModelId: high,
      lastSelectedModelId: high,
      enabledModels,
      dynamicModels,
      providers,
      providerToggles,
      providerBaseUrlOverrides,
    };
    for (const [, [field, tier]] of Object.entries(ROLE_FIELDS)) {
      patch[field] = tier === "high" ? high : low;
    }
    return patch;
  }

  async function applyProfile({ verify = false } = {}) {
    if (busy) return;
    try {
      const profile = readForm();
      if (!profile.apiKey && !keyConfigured) {
        throw new Error("请先填写 DeepSeek API Key");
      }
      setBusy(true);
      setMessage(verify ? "正在保存并验证 DeepSeek…" : "正在保存配置…", "muted", true);
      if (profile.apiKey) {
        await window.alice.setKey(PROVIDER_ID, profile.apiKey);
        keyConfigured = true;
        mounted.querySelector("#a2a4-api-key").value = "";
      }
      await window.alice.setProviderBaseUrl(PROVIDER_ID, OFFICIAL_BASE_URL);
      let fetchedModels = [];
      let fetchWarning = "";
      const result = await window.alice.fetchProviderModels(
        PROVIDER_ID,
        undefined,
        OFFICIAL_BASE_URL,
        { baseUrl: OFFICIAL_BASE_URL, apiType: "openai_compatible" },
      );
      if (result?.error) fetchWarning = result.error;
      else if (Array.isArray(result?.models)) fetchedModels = result.models;
      const patch = settingsPatch(profile, fetchedModels);
      await window.alice.setSettings(patch);
      latestSettings = { ...(latestSettings ?? {}), ...patch };
      refreshRoles(profile);
      refreshCredentialState();
      if (verify && fetchWarning) throw new Error(`连接失败：${fetchWarning}`);
      const status = fetchWarning
        ? "配置已保存；模型目录使用本地安全清单，连接验证失败：" + fetchWarning
        : `已应用并注册 ${patch.dynamicModels[PROVIDER_ID].length} 个 DeepSeek 模型；正在刷新 Alice…`;
      setMessage(status, fetchWarning ? "warning" : "success");
      window.setTimeout(() => window.location.reload(), fetchWarning ? 1600 : 900);
    } catch (error) {
      setMessage(error?.message || String(error), "error");
    } finally {
      setBusy(false);
    }
  }

  async function verifyConnection(profileOverride) {
    const profile = profileOverride ?? readForm();
    if (!keyConfigured) throw new Error("请先保存 DeepSeek API Key");
    officialDeepSeekBaseUrl(profile.baseUrl);
    setMessage("正在请求 DeepSeek 模型目录…", "muted", true);
    const startedAt = performance.now();
    const result = await window.alice.fetchProviderModels(
      PROVIDER_ID,
      undefined,
      OFFICIAL_BASE_URL,
      { baseUrl: OFFICIAL_BASE_URL, apiType: "openai_compatible" },
    );
    if (result?.error) throw new Error(`连接失败：${result.error}`);
    const elapsed = Math.max(1, Math.round(performance.now() - startedAt));
    const count = Array.isArray(result?.models) ? result.models.length : 0;
    setMessage(`连接成功 · ${elapsed}ms · 读取到 ${count} 个模型`, "success");
  }

  function refreshCredentialState() {
    const chip = mounted?.querySelector("#a2a4-runtime-chip");
    const secret = mounted?.querySelector("#a2a4-secret-state");
    if (chip) {
      chip.className = `a2a4-runtime-status ${keyConfigured ? "text-alice-success bg-alice-success/10" : "text-alice-warning bg-alice-warning/10"}`;
      chip.innerHTML = `<span class="a2a4-runtime-status-dot"></span>${keyConfigured ? "已连接配置" : "待填写 Key"}`;
    }
    if (secret) {
      secret.className = `a2a4-runtime-secret-state ${keyConfigured ? "text-alice-success" : "text-alice-muted"}`;
      secret.textContent = keyConfigured ? "本机已保存" : "尚未保存";
    }
  }

  function refreshRoles(profile) {
    const list = mounted?.querySelector("#a2a4-role-list");
    if (list) list.innerHTML = roleMarkup(profile);
  }

  function bindPanel() {
    const form = mounted.querySelector("#a2a4-runtime-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      applyProfile();
    });
    mounted.querySelector("#a2a4-test").addEventListener("click", async () => {
      applyProfile({ verify: true });
    });
    mounted.querySelector("#a2a4-reset").addEventListener("click", () => {
      mounted.querySelector("#a2a4-base-url").value = OFFICIAL_BASE_URL;
      mounted.querySelector("#a2a4-high-model").value = DEFAULTS.highModel;
      mounted.querySelector("#a2a4-low-model").value = DEFAULTS.lowModel;
      refreshRoles(DEFAULTS);
      setMessage("已恢复表单中的 a2a4 当前值；点击“保存并应用”后生效。", "warning");
    });
    ["#a2a4-high-model", "#a2a4-low-model"].forEach((selector) => {
      mounted.querySelector(selector).addEventListener("input", () => {
        try { refreshRoles(readForm()); } catch {}
      });
    });
  }

  async function mountPanel() {
    const stack = findModelSettingsStack();
    if (!stack) {
      mounted = null;
      return;
    }
    const existing = document.getElementById(PANEL_ID);
    if (existing) {
      mounted = existing;
      return;
    }
    try {
      latestSettings = await window.alice?.getSettings?.();
      keyConfigured = Boolean(await window.alice?.hasKey?.(PROVIDER_ID));
    } catch {
      latestSettings = latestSettings ?? {};
    }
    if (!findModelSettingsStack() || document.getElementById(PANEL_ID)) return;
    const profile = profileFromSettings(latestSettings);
    const section = document.createElement("section");
    section.id = PANEL_ID;
    section.innerHTML = panelMarkup(profile);
    stack.insertBefore(section, stack.children[1] ?? null);
    mounted = section;
    bindPanel();
  }

  let mountTimer = 0;
  const observer = new MutationObserver(() => {
    window.clearTimeout(mountTimer);
    mountTimer = window.setTimeout(mountPanel, 60);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPanel, { once: true });
  } else {
    mountPanel();
  }
})();
