# Minecraft AI Launcher

EN: A local-first launcher that makes `Mindcraft + Paper + SkinsRestorer` easier to run, configure, and share.

中文：一个本地优先的 Minecraft AI 启动器，用来把 `Mindcraft + Paper + SkinsRestorer` 这套流程变得更容易部署、更适合普通用户使用。

## Project Name | 项目名称

Recommended open-source name:

`Minecraft AI Launcher`

Recommended GitHub repository name:

`minecraft-ai-launcher`

## What It Does | 这个项目是做什么的

EN:

- provides a bilingual `EN / 中文` launcher UI
- stores config locally
- writes config into Mindcraft and Paper runtime files
- starts and stops local Paper and Mindcraft processes
- shows runtime logs in one place
- keeps the workflow simpler than editing multiple files by hand

中文：

- 提供 `EN / 中文` 双语启动器界面
- 在本地保存配置
- 把配置写入 Mindcraft 和 Paper 的运行文件
- 统一启动和停止本地 Paper 与 Mindcraft
- 在一个页面里查看运行日志
- 尽量减少手动改多个配置文件的复杂度

## Why This Exists | 为什么做这个

EN:

Mindcraft is powerful, but setup is still too manual for many users. This project does not replace Mindcraft itself. It wraps the local workflow in a cleaner launcher layer.

中文：

Mindcraft 很强，但对很多用户来说部署流程还是太手动了。这个项目不是替代 Mindcraft，而是在它上面包一层更好用的本地启动器。

## Current Stack | 当前技术方案

- Backend: Node.js built-in `http` server
- Frontend: plain `HTML + CSS + JS`
- Process control: PowerShell scripts

EN:

This keeps the first version lightweight and easier to open-source.

中文：

这样做的好处是第一版依赖少、结构简单，也更容易开源。

## Quick Start | 快速开始

### 1. Install requirements | 安装环境

EN:

- Install Node.js
- Prepare a local `Paper` server
- Prepare a local `Mindcraft` folder

中文：

- 安装 Node.js
- 准备本地 `Paper` 服务端
- 准备本地 `Mindcraft` 目录

### 2. Start the launcher | 启动启动器

Open a terminal in this folder and run:

```powershell
npm start
```

Then open:

```text
http://127.0.0.1:4173
```

### 3. Fill launcher settings | 填写启动器设置

EN:

- set your `Paper` directory
- set your `Mindcraft` directory
- set your model endpoint
- set your model name
- enter your API key locally

中文：

- 填写 `Paper` 目录
- 填写 `Mindcraft` 目录
- 填写模型接口地址
- 填写模型名称
- 在本地输入 API key

### 4. Launch order | 启动顺序

EN:

1. Apply config
2. Start Paper
3. Join the Minecraft server address shown in the launcher
4. Start Mindcraft
5. Wait for the bot to join

中文：

1. 应用配置
2. 启动 Paper
3. 进入启动器里显示的 Minecraft 服务器地址
4. 启动 Mindcraft
5. 等待 Bot 进服

## Skin Command Example | 皮肤命令示例

Run these in the Paper console:

```text
sr createcustom miku https://example.com/skin.png slim
skin set miku Miku
sr applyskin Miku
```

## Files This Launcher Writes | 启动器会写入哪些文件

EN:

This project edits local runtime files only.

中文：

这个项目只会修改你本地环境中的运行文件。

- Mindcraft `settings.js`
- Mindcraft `keys.json`
- Mindcraft bot profile
- Paper `server.properties`
- Paper `eula.txt`

## Open Source Safety | 开源安全说明

Do not commit these:

- real API keys
- private relay endpoints you do not want to expose
- personal logs
- world saves
- local runtime binaries
- local path-specific config files

This repo already ignores:

- `launcher.config.json`
- `node_modules/`
- `*.log`

## How To Publish On GitHub | 如何发布到 GitHub

### Option A: GitHub website | 方法 A：直接用 GitHub 网站

1. Go to [GitHub](https://github.com/)
2. Click `New repository`
3. Repository name: `minecraft-ai-launcher`
4. Keep it `Public`
5. Do not add a new README if you are uploading this existing folder
6. Create the repository

Then in local terminal:

```powershell
git init
git add .
git commit -m "Initial release"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/minecraft-ai-launcher.git
git push -u origin main
```

### Option B: GitHub Desktop | 方法 B：用 GitHub Desktop

1. Open GitHub Desktop
2. Choose `Add an Existing Repository from your Hard Drive`
3. Select this folder
4. Publish repository
5. Set repository name to `minecraft-ai-launcher`
6. Choose `Public`
7. Publish

## Recommended Before Publishing | 发布前建议先检查

- confirm `launcher.config.json` is not staged
- confirm no real key is inside any template file
- confirm no personal endpoint is inside public docs
- confirm no Paper worlds or local jars are included
- confirm README matches the current UI

## Folder Structure | 目录结构

```text
minecraft-ai-launcher/
  public/
    index.html
    styles.css
    app.js
  templates/
    mindcraft/
    paper/
  server.js
  package.json
  README.md
  LICENSE
  .gitignore
```

## Templates | 模板

See:

- [`templates/mindcraft`](./templates/mindcraft)
- [`templates/paper`](./templates/paper)

## Next Steps | 下一步方向

- better process health detection
- import/export presets
- desktop shell packaging later
- smoother visual motion
- easier dependency checks
