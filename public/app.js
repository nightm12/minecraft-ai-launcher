const els = {
  paperStatus: document.getElementById("paperStatus"),
  mindcraftStatus: document.getElementById("mindcraftStatus"),
  serverAddressStat: document.getElementById("serverAddressStat"),
  paperMeta: document.getElementById("paperMeta"),
  mindcraftMeta: document.getElementById("mindcraftMeta"),
  paperMetaDuplicate: document.getElementById("paperMetaDuplicate"),
  mindcraftMetaDuplicate: document.getElementById("mindcraftMetaDuplicate"),
  paperLogs: document.getElementById("paperLogs"),
  mindcraftLogs: document.getElementById("mindcraftLogs"),
  applyConfigBtn: document.getElementById("applyConfigBtn"),
  refreshBtn: document.getElementById("refreshBtn"),
  startPaperBtn: document.getElementById("startPaperBtn"),
  stopPaperBtn: document.getElementById("stopPaperBtn"),
  startMindcraftBtn: document.getElementById("startMindcraftBtn"),
  stopMindcraftBtn: document.getElementById("stopMindcraftBtn"),
  paperDir: document.getElementById("paperDir"),
  paperStartScript: document.getElementById("paperStartScript"),
  mindcraftDir: document.getElementById("mindcraftDir"),
  mindcraftStartScript: document.getElementById("mindcraftStartScript"),
  serverAddress: document.getElementById("serverAddress"),
  botName: document.getElementById("botName"),
  endpoint: document.getElementById("endpoint"),
  modelName: document.getElementById("modelName"),
  apiKeyField: document.getElementById("apiKeyField"),
  apiKey: document.getElementById("apiKey"),
  cooldownMs: document.getElementById("cooldownMs"),
  skinProfileName: document.getElementById("skinProfileName"),
  skinUrl: document.getElementById("skinUrl"),
  speak: document.getElementById("speak"),
  allowInsecureCoding: document.getElementById("allowInsecureCoding"),
  allowVision: document.getElementById("allowVision"),
  narrateBehavior: document.getElementById("narrateBehavior")
};

const heroClock = document.getElementById("heroClock");

const translations = {
  en: {
    pageTitle: "Minecraft AI Launcher",
    brandChip: "Local launcher for Minecraft AI companions",
    eyebrow: "Minecraft AI Launcher",
    heroTitle: "A cleaner control room for local Paper, Mindcraft, and AI bot setup.",
    heroText: "Replace scattered json edits with one bilingual surface for startup, runtime, logs, and skin workflow.",
    brandWordmark: "Minecraft AI Launcher",
    navLaunch: "Launch",
    navRuntime: "Runtime",
    navLogs: "Logs",
    navGuide: "Guide",
    heroTimeLabel: "Local system",
    heroBadge: "Local-first control room",
    heroQuoteLabel: "Focus",
    heroQuote: "Design it like a poster, run it like a tool. Full-screen atmosphere on top, practical launch workflow below.",
    serverCardLabel: "Local server",
    serverCardBody: "Use this address inside Minecraft multiplayer after Paper starts.",
    paperCardLabel: "Paper runtime",
    mindcraftCardLabel: "Mindcraft runtime",
    quickGuideKicker: "Quick flow",
    quickGuideTitle: "Start in four moves",
    flow1Title: "Apply config",
    flow1Body: "Save local settings into Paper and Mindcraft files.",
    flow2Title: "Start Paper",
    flow2Body: "Open your local server and keep the console alive.",
    flow3Title: "Join Minecraft",
    flow3Body: "Connect to the local server address shown above.",
    flow4Title: "Start Mindcraft",
    flow4Body: "Wait for your bot to join, then chat normally in game.",
    controlKicker: "Control room",
    controlTitle: "One place for config, launch, logs, and skin commands",
    controlBody: "Built for local-first setup. Secrets stay on your machine and write into runtime files only when you apply.",
    applyConfig: "Apply Config",
    refreshState: "Refresh State",
    pathsKicker: "Paths",
    pathsTitle: "Runtime paths",
    pathsNote: "Point the launcher to your Paper and Mindcraft folders.",
    paperDirLabel: "Paper directory",
    paperStartScriptLabel: "Paper start script",
    mindcraftDirLabel: "Mindcraft directory",
    mindcraftStartScriptLabel: "Mindcraft start script",
    serverAddressLabel: "Server address",
    botNameLabel: "Bot name",
    modelKicker: "Model",
    modelTitle: "Provider, key, and behavior",
    modelNote: "Supports OpenAI-compatible endpoints and local-only secret storage.",
    endpointLabel: "Endpoint",
    endpointPlaceholder: "https://your-openai-compatible-endpoint.example/v1",
    modelNameLabel: "Model name",
    apiKeyFieldLabel: "API key field",
    apiKeyLabel: "API key",
    cooldownLabel: "Cooldown ms",
    skinProfileNameLabel: "Skin profile name",
    skinUrlLabel: "Skin URL",
    toggleSpeak: "Enable voice",
    toggleCoding: "Enable building and code actions",
    toggleVision: "Enable vision",
    toggleNarrate: "Narrate behavior",
    actionsKicker: "Actions",
    actionsTitle: "Launch sequence",
    actionsNote: "Run the local server first, then launch the bot.",
    startPaper: "Start Paper",
    stopPaper: "Stop Paper",
    startMindcraft: "Start Mindcraft",
    stopMindcraft: "Stop Mindcraft",
    logsKicker: "Live logs",
    logsTitle: "Read Paper and Mindcraft output here",
    logsNote: "Use this view first when you hit rate limits, startup issues, or skin problems.",
    guideKicker: "Guide",
    guideTitle: "Skin and beginner notes",
    guideSkinTitle: "Set a skin from the Paper console",
    guideRateTitle: "Avoid disconnect loops",
    guideRateBody: "Leave a few seconds between prompts, avoid spamming plugin commands in public chat, and keep one bot active while testing.",
    guideOpenSourceTitle: "Safe for open source",
    guideOpenSourceBody: "Never commit real API keys, personal logs, private endpoints, or world files into a public repository.",
    idle: "Idle",
    running: "Running",
    stopped: "Stopped",
    noPaperLogs: "[launcher] no paper logs yet",
    noMindcraftLogs: "[launcher] no mindcraft logs yet",
    applied: "Applied",
    requestFailed: "Request failed"
  },
  zh: {
    pageTitle: "Minecraft AI 启动器",
    brandChip: "面向 Minecraft AI 伙伴的本地启动器",
    eyebrow: "Minecraft AI 启动器",
    heroTitle: "更简单的本地 Minecraft AI 启动器",
    heroText: "把 Paper、Mindcraft、模型接口、皮肤和日志整合到一个更直观的双语工作台里。",
    brandWordmark: "Minecraft AI 启动器",
    navLaunch: "启动",
    navRuntime: "运行",
    navLogs: "日志",
    navGuide: "说明",
    heroTimeLabel: "本地时间",
    heroBadge: "本地优先控制台",
    heroQuoteLabel: "设计方向",
    heroQuote: "上半屏先做成电影海报，下半屏再承接真正能用的启动器流程。",
    serverCardLabel: "本地服务器",
    serverCardBody: "启动 Paper 后，在 Minecraft 多人游戏里使用这里显示的地址。",
    paperCardLabel: "Paper 运行状态",
    mindcraftCardLabel: "Mindcraft 运行状态",
    quickGuideKicker: "快速流程",
    quickGuideTitle: "四步启动",
    flow1Title: "应用配置",
    flow1Body: "把本地设置写入 Paper 和 Mindcraft 运行文件。",
    flow2Title: "启动 Paper",
    flow2Body: "打开本地服务器，并保持控制台处于运行状态。",
    flow3Title: "进入 Minecraft",
    flow3Body: "连接上方显示的本地服务器地址。",
    flow4Title: "启动 Mindcraft",
    flow4Body: "等待 Bot 进入服务器，然后就可以正常聊天。",
    controlKicker: "控制台",
    controlTitle: "把配置、启动、日志和皮肤命令放进一个真正能用的页面里",
    controlBody: "这是本地优先的启动器。密钥只保留在你的电脑上，只有在应用配置时才会写入运行文件。",
    applyConfig: "应用配置",
    refreshState: "刷新状态",
    pathsKicker: "路径",
    pathsTitle: "运行路径",
    pathsNote: "把启动器指向你的 Paper 和 Mindcraft 目录。",
    paperDirLabel: "Paper 目录",
    paperStartScriptLabel: "Paper 启动脚本",
    mindcraftDirLabel: "Mindcraft 目录",
    mindcraftStartScriptLabel: "Mindcraft 启动脚本",
    serverAddressLabel: "服务器地址",
    botNameLabel: "Bot 名字",
    modelKicker: "模型",
    modelTitle: "接口、密钥与行为",
    modelNote: "支持 OpenAI 兼容接口，并且只在本地保存密钥。",
    endpointLabel: "接口地址",
    endpointPlaceholder: "https://你的-openai-兼容接口.example/v1",
    modelNameLabel: "模型名",
    apiKeyFieldLabel: "API key 字段名",
    apiKeyLabel: "API key",
    cooldownLabel: "冷却毫秒",
    skinProfileNameLabel: "皮肤配置名",
    skinUrlLabel: "皮肤链接",
    toggleSpeak: "启用语音",
    toggleCoding: "启用建造与代码动作",
    toggleVision: "启用视觉",
    toggleNarrate: "启用行为旁白",
    actionsKicker: "启动操作",
    actionsTitle: "启动顺序",
    actionsNote: "先运行本地服务器，再启动 Bot。",
    startPaper: "启动 Paper",
    stopPaper: "停止 Paper",
    startMindcraft: "启动 Mindcraft",
    stopMindcraft: "停止 Mindcraft",
    logsKicker: "实时日志",
    logsTitle: "在这里查看 Paper 和 Mindcraft 输出",
    logsNote: "遇到限流、启动失败或皮肤问题时，先看这里。",
    guideKicker: "说明",
    guideTitle: "皮肤与小白提示",
    guideSkinTitle: "在 Paper 控制台设置皮肤",
    guideRateTitle: "减少断连循环",
    guideRateBody: "两次提问之间留几秒，不要在公共聊天里反复刷插件命令，测试时尽量只开一个 Bot。",
    guideOpenSourceTitle: "适合开源",
    guideOpenSourceBody: "不要把真实 API key、个人日志、私有接口地址或世界存档提交到公开仓库。",
    idle: "空闲",
    running: "运行中",
    stopped: "已停止",
    noPaperLogs: "[launcher] 暂无 Paper 日志",
    noMindcraftLogs: "[launcher] 暂无 Mindcraft 日志",
    applied: "已应用",
    requestFailed: "请求失败"
  }
};

const langButtons = [...document.querySelectorAll("[data-lang]")];
let currentLang = localStorage.getItem("minecraft-ai-launcher-lang") || "en";
let hasHydratedInputs = false;

function t(key) {
  return translations[currentLang][key] || translations.en[key] || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("minecraft-ai-launcher-lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.getAttribute("data-i18n-placeholder"));
  });

  langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });
}

function updateClock() {
  if (!heroClock) return;
  const now = new Date();
  const locale = currentLang === "zh" ? "zh-CN" : "en-GB";
  heroClock.textContent = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(now);
}

function setInputs(config) {
  els.paperDir.value = config.paths.paperDir;
  els.paperStartScript.value = config.paths.paperStartScript;
  els.mindcraftDir.value = config.paths.mindcraftDir;
  els.mindcraftStartScript.value = config.paths.mindcraftStartScript;
  els.serverAddress.value = config.minecraft.serverAddress;
  els.botName.value = config.minecraft.botName;
  els.endpoint.value = config.model.endpoint;
  els.modelName.value = config.model.model;
  els.apiKeyField.value = config.model.apiKeyField;
  els.apiKey.value = config.model.apiKey;
  els.cooldownMs.value = config.runtime.cooldownMs;
  els.skinProfileName.value = config.skin.profileName;
  els.skinUrl.value = config.skin.skinUrl;
  els.speak.checked = config.runtime.speak;
  els.allowInsecureCoding.checked = config.runtime.allowInsecureCoding;
  els.allowVision.checked = config.runtime.allowVision;
  els.narrateBehavior.checked = config.runtime.narrateBehavior;
}

function readInputs() {
  return {
    minecraft: {
      serverAddress: els.serverAddress.value.trim(),
      botName: els.botName.value.trim()
    },
    paths: {
      paperDir: els.paperDir.value.trim(),
      paperStartScript: els.paperStartScript.value.trim(),
      mindcraftDir: els.mindcraftDir.value.trim(),
      mindcraftStartScript: els.mindcraftStartScript.value.trim()
    },
    model: {
      endpoint: els.endpoint.value.trim(),
      model: els.modelName.value.trim(),
      apiKeyField: els.apiKeyField.value.trim(),
      apiKey: els.apiKey.value
    },
    runtime: {
      cooldownMs: Number(els.cooldownMs.value || 6000),
      speak: els.speak.checked,
      allowInsecureCoding: els.allowInsecureCoding.checked,
      allowVision: els.allowVision.checked,
      narrateBehavior: els.narrateBehavior.checked
    },
    skin: {
      profileName: els.skinProfileName.value.trim(),
      skinUrl: els.skinUrl.value.trim()
    }
  };
}

function formatProcessStatus(processState) {
  if (processState.running) return `${t("running")} (${processState.pid})`;
  if (processState.exitCode == null) return t("idle");
  return `${t("stopped")} (${processState.exitCode})`;
}

function renderStatus(state) {
  const paper = state.processes.paper;
  const mindcraft = state.processes.mindcraft;

  els.paperStatus.textContent = formatProcessStatus(paper);
  els.mindcraftStatus.textContent = formatProcessStatus(mindcraft);
  els.serverAddressStat.textContent = state.config.minecraft.serverAddress;

  const paperMeta = paper.running ? `pid ${paper.pid}` : t("idle");
  const mindcraftMeta = mindcraft.running ? `pid ${mindcraft.pid}` : t("idle");

  els.paperMeta.textContent = paperMeta;
  els.mindcraftMeta.textContent = mindcraftMeta;
  els.paperMetaDuplicate.textContent = paperMeta;
  els.mindcraftMetaDuplicate.textContent = mindcraftMeta;
  els.paperLogs.textContent = paper.logs.join("\n") || t("noPaperLogs");
  els.mindcraftLogs.textContent = mindcraft.logs.join("\n") || t("noMindcraftLogs");
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || t("requestFailed"));
  return payload;
}

async function refreshState({ hydrateInputs = false } = {}) {
  const state = await fetchJson("/api/state");
  if (hydrateInputs || !hasHydratedInputs) {
    setInputs(state.config);
    hasHydratedInputs = true;
  }
  renderStatus(state);
}

async function saveConfig() {
  return fetchJson("/api/config", {
    method: "POST",
    body: JSON.stringify(readInputs())
  });
}

async function applyConfig() {
  await saveConfig();
  await fetchJson("/api/apply", { method: "POST" });
  await refreshState({ hydrateInputs: true });
}

async function action(url) {
  await fetchJson(url, { method: "POST" });
  await refreshState();
}

els.applyConfigBtn.addEventListener("click", async () => {
  try {
    await applyConfig();
    const original = t("applyConfig");
    els.applyConfigBtn.textContent = t("applied");
    setTimeout(() => {
      els.applyConfigBtn.textContent = original;
    }, 1200);
  } catch (error) {
    alert(error.message);
  }
});

els.refreshBtn.addEventListener("click", () => refreshState({ hydrateInputs: true }).catch((error) => alert(error.message)));
els.startPaperBtn.addEventListener("click", () => action("/api/action/start-paper").catch((error) => alert(error.message)));
els.stopPaperBtn.addEventListener("click", () => action("/api/action/stop-paper").catch((error) => alert(error.message)));
els.startMindcraftBtn.addEventListener("click", () => action("/api/action/start-mindcraft").catch((error) => alert(error.message)));
els.stopMindcraftBtn.addEventListener("click", () => action("/api/action/stop-mindcraft").catch((error) => alert(error.message)));

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    refreshState().catch(() => {});
  });
});

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.scrollTarget);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

applyLanguage(currentLang);
updateClock();
refreshState({ hydrateInputs: true }).catch((error) => alert(error.message));
setInterval(updateClock, 1000);
setInterval(() => refreshState().catch(() => {}), 3000);
