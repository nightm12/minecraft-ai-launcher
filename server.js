const http = require("http");
const fsp = require("fs/promises");
const path = require("path");
const { spawn } = require("child_process");

const APP_ROOT = __dirname;
const PUBLIC_DIR = path.join(APP_ROOT, "public");
const CONFIG_PATH = path.join(APP_ROOT, "launcher.config.json");
const LOG_LIMIT = 400;

const defaultConfig = {
  projectName: "Minecraft AI Launcher",
  language: "bilingual",
  minecraft: {
    botName: "Miku",
    serverAddress: "127.0.0.1:25565"
  },
  paths: {
    paperDir: path.resolve(APP_ROOT, "..", "paper-server"),
    paperStartScript: "start-paper.ps1",
    mindcraftDir: path.resolve(APP_ROOT, "..", "mindcraft-stable"),
    mindcraftStartScript: "run-mindcraft-node20.ps1"
  },
  model: {
    endpoint: "https://your-openai-compatible-endpoint.example/v1",
    model: "gemini-3.1-pro-preview",
    apiKey: "",
    apiKeyField: "OPENAI_API_KEY"
  },
  runtime: {
    cooldownMs: 6000,
    speak: false,
    allowInsecureCoding: false,
    allowVision: false,
    initMessage: "",
    narrateBehavior: false,
    blockedActions: [
      "!checkBlueprint",
      "!checkBlueprintLevel",
      "!getBlueprint",
      "!getBlueprintLevel"
    ]
  },
  skin: {
    profileName: "miku",
    skinUrl: "",
    variant: "slim"
  }
};

const processState = {
  paper: createProcessSlot("paper"),
  mindcraft: createProcessSlot("mindcraft")
};

function createProcessSlot(name) {
  return {
    name,
    proc: null,
    logs: [],
    startedAt: null,
    exitCode: null
  };
}

function pushLog(slot, chunk) {
  const text = String(chunk || "").replace(/\r/g, "");
  if (!text.trim()) return;
  slot.logs.push(...text.split("\n").filter(Boolean));
  if (slot.logs.length > LOG_LIMIT) {
    slot.logs = slot.logs.slice(-LOG_LIMIT);
  }
}

async function fileExists(target) {
  try {
    await fsp.access(target);
    return true;
  } catch {
    return false;
  }
}

function mergeConfig(base, incoming) {
  if (Array.isArray(base)) {
    return Array.isArray(incoming) ? incoming : base;
  }
  if (base && typeof base === "object") {
    const out = { ...base };
    for (const [key, value] of Object.entries(incoming || {})) {
      out[key] = key in base ? mergeConfig(base[key], value) : value;
    }
    return out;
  }
  return incoming ?? base;
}

async function saveConfig(config) {
  await fsp.writeFile(CONFIG_PATH, JSON.stringify(config, null, 2), "utf8");
}

async function ensureConfig() {
  if (!(await fileExists(CONFIG_PATH))) {
    await saveConfig(defaultConfig);
    return structuredClone(defaultConfig);
  }
  const raw = await fsp.readFile(CONFIG_PATH, "utf8");
  return mergeConfig(defaultConfig, JSON.parse(raw));
}

function settingsSource(config) {
  const settings = {
    minecraft_version: "auto",
    host: "127.0.0.1",
    port: Number(config.minecraft.serverAddress.split(":")[1] || 25565),
    auth: "offline",
    mindserver_port: 8080,
    auto_open_ui: true,
    base_profile: "assistant",
    profiles: ["./profiles/launcher-bot.json"],
    load_memory: false,
    init_message: config.runtime.initMessage,
    only_chat_with: [],
    speak: !!config.runtime.speak,
    chat_ingame: true,
    language: "en",
    render_bot_view: false,
    allow_insecure_coding: !!config.runtime.allowInsecureCoding,
    allow_vision: !!config.runtime.allowVision,
    blocked_actions: config.runtime.blockedActions,
    code_timeout_mins: -1,
    relevant_docs_count: 5,
    max_messages: 15,
    num_examples: 2,
    max_commands: -1,
    show_command_syntax: "full",
    narrate_behavior: !!config.runtime.narrateBehavior,
    chat_bot_messages: true,
    spawn_timeout: 30,
    block_place_delay: 0,
    log_all_prompts: false
  };
  return `const settings = ${JSON.stringify(settings, null, 2)};\n\nexport default settings;\n`;
}

function profileSource(config) {
  const profile = {
    name: config.minecraft.botName,
    model: {
      api: "openai",
      model: config.model.model,
      url: config.model.endpoint
    },
    speak_model: "google/gemini-2.5-flash-preview-tts/Kore",
    cooldown: Number(config.runtime.cooldownMs) || 6000
  };
  return `${JSON.stringify(profile, null, 2)}\n`;
}

function keysSource(config) {
  const template = {
    OPENAI_API_KEY: "",
    OPENAI_ORG_ID: "",
    GEMINI_API_KEY: "",
    ANTHROPIC_API_KEY: "",
    REPLICATE_API_KEY: "",
    GROQCLOUD_API_KEY: "",
    HUGGINGFACE_API_KEY: "",
    QWEN_API_KEY: "",
    XAI_API_KEY: "",
    MISTRAL_API_KEY: "",
    DEEPSEEK_API_KEY: "",
    GHLF_API_KEY: "",
    HYPERBOLIC_API_KEY: "",
    NOVITA_API_KEY: "",
    OPENROUTER_API_KEY: "",
    CEREBRAS_API_KEY: "",
    MERCURY_API_KEY: ""
  };
  template[config.model.apiKeyField || "OPENAI_API_KEY"] = config.model.apiKey || "";
  return `${JSON.stringify(template, null, 2)}\n`;
}

function paperPropertiesSource(config) {
  const port = Number(config.minecraft.serverAddress.split(":")[1] || 25565);
  return [
    "accepts-transfers=false",
    "allow-flight=false",
    "allow-nether=true",
    "broadcast-console-to-ops=true",
    "broadcast-rcon-to-ops=true",
    "difficulty=easy",
    "enable-command-block=false",
    "enable-jmx-monitoring=false",
    "enable-query=false",
    "enable-rcon=false",
    "enable-status=true",
    "enforce-secure-profile=false",
    "entity-broadcast-range-percentage=100",
    "force-gamemode=false",
    "function-permission-level=2",
    "gamemode=survival",
    "generate-structures=true",
    "generator-settings={}",
    "hardcore=false",
    "hide-online-players=false",
    "initial-disabled-packs=",
    "initial-enabled-packs=vanilla",
    "level-name=world",
    "level-seed=",
    "level-type=minecraft:normal",
    "log-ips=true",
    "max-chained-neighbor-updates=1000000",
    "max-players=10",
    "max-tick-time=60000",
    "max-world-size=29999984",
    "motd=Minecraft AI Launcher Local Server",
    "network-compression-threshold=256",
    "online-mode=false",
    "op-permission-level=4",
    "player-idle-timeout=0",
    "prevent-proxy-connections=false",
    "pvp=true",
    `query.port=${port}`,
    "rate-limit=0",
    "resource-pack=",
    "resource-pack-id=",
    "resource-pack-prompt=",
    "resource-pack-sha1=",
    "server-ip=127.0.0.1",
    `server-port=${port}`,
    "simulation-distance=10",
    "spawn-animals=true",
    "spawn-monsters=true",
    "spawn-npcs=true",
    "spawn-protection=0",
    "sync-chunk-writes=true",
    "text-filtering-config=",
    "use-native-transport=true",
    "view-distance=10",
    "white-list=false"
  ].join("\n") + "\n";
}

async function applyConfig(config) {
  await fsp.mkdir(path.join(config.paths.mindcraftDir, "profiles"), { recursive: true });
  await fsp.mkdir(config.paths.paperDir, { recursive: true });
  await Promise.all([
    fsp.writeFile(path.join(config.paths.mindcraftDir, "settings.js"), settingsSource(config), "utf8"),
    fsp.writeFile(path.join(config.paths.mindcraftDir, "keys.json"), keysSource(config), "utf8"),
    fsp.writeFile(path.join(config.paths.mindcraftDir, "profiles", "launcher-bot.json"), profileSource(config), "utf8"),
    fsp.writeFile(path.join(config.paths.paperDir, "server.properties"), paperPropertiesSource(config), "utf8"),
    fsp.writeFile(path.join(config.paths.paperDir, "eula.txt"), "eula=true\n", "utf8")
  ]);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function contentTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return ({
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8"
  }[ext] || "text/plain; charset=utf-8");
}

async function serveStatic(reqPath, res) {
  const cleanPath = reqPath === "/" ? "/index.html" : reqPath;
  const filePath = path.join(PUBLIC_DIR, cleanPath.replace(/^\/+/, ""));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const data = await fsp.readFile(filePath);
    res.writeHead(200, { "Content-Type": contentTypeFor(filePath) });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}

function serializeSlot(slot) {
  return {
    running: !!slot.proc && !slot.proc.killed,
    pid: slot.proc?.pid || null,
    startedAt: slot.startedAt,
    exitCode: slot.exitCode,
    logs: slot.logs.slice(-120)
  };
}

function stateSnapshot(config) {
  return {
    config,
    processes: {
      paper: serializeSlot(processState.paper),
      mindcraft: serializeSlot(processState.mindcraft)
    }
  };
}

function spawnManaged(slotName, cwd, scriptFile) {
  const slot = processState[slotName];
  if (slot.proc && !slot.proc.killed) return { ok: true, alreadyRunning: true };
  const proc = spawn("powershell", ["-ExecutionPolicy", "Bypass", "-File", `.${path.sep}${scriptFile}`], {
    cwd,
    windowsHide: false
  });
  slot.proc = proc;
  slot.startedAt = new Date().toISOString();
  slot.exitCode = null;
  slot.logs = [];
  pushLog(slot, `[launcher] starting ${slotName} in ${cwd}`);
  proc.stdout.on("data", (chunk) => pushLog(slot, chunk));
  proc.stderr.on("data", (chunk) => pushLog(slot, chunk));
  proc.on("exit", (code) => {
    slot.exitCode = code;
    pushLog(slot, `[launcher] ${slotName} exited with code ${code}`);
    slot.proc = null;
  });
  proc.on("error", (error) => {
    pushLog(slot, `[launcher] ${slotName} failed: ${error.message}`);
    slot.proc = null;
  });
  return { ok: true, alreadyRunning: false };
}

function stopManaged(slotName) {
  const slot = processState[slotName];
  if (!slot.proc) return { ok: true, alreadyStopped: true };
  spawn("taskkill", ["/PID", String(slot.proc.pid), "/T", "/F"], { windowsHide: true });
  pushLog(slot, `[launcher] stop requested for ${slotName}`);
  return { ok: true, alreadyStopped: false };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  try {
    if (req.method === "GET" && url.pathname === "/api/state") {
      return sendJson(res, 200, stateSnapshot(await ensureConfig()));
    }
    if (req.method === "POST" && url.pathname === "/api/config") {
      const incoming = await readBody(req);
      const config = mergeConfig(await ensureConfig(), incoming);
      await saveConfig(config);
      return sendJson(res, 200, { ok: true, config });
    }
    if (req.method === "POST" && url.pathname === "/api/apply") {
      await applyConfig(await ensureConfig());
      return sendJson(res, 200, { ok: true });
    }
    if (req.method === "POST" && url.pathname === "/api/action/start-paper") {
      const config = await ensureConfig();
      return sendJson(res, 200, spawnManaged("paper", config.paths.paperDir, config.paths.paperStartScript));
    }
    if (req.method === "POST" && url.pathname === "/api/action/stop-paper") {
      return sendJson(res, 200, stopManaged("paper"));
    }
    if (req.method === "POST" && url.pathname === "/api/action/start-mindcraft") {
      const config = await ensureConfig();
      return sendJson(res, 200, spawnManaged("mindcraft", config.paths.mindcraftDir, config.paths.mindcraftStartScript));
    }
    if (req.method === "POST" && url.pathname === "/api/action/stop-mindcraft") {
      return sendJson(res, 200, stopManaged("mindcraft"));
    }
    return serveStatic(url.pathname, res);
  } catch (error) {
    return sendJson(res, 500, { error: error.message });
  }
});

server.listen(4173, "127.0.0.1", async () => {
  await ensureConfig();
  console.log("Minecraft AI Launcher ready at http://127.0.0.1:4173");
});
