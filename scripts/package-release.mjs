// Assemble the shareable Windows package:
//   release/XZPORT-v1.2/                 (web app + bundled Node runtime + offline HTML + PDF + example bill)
//   release/徐州港数字运营中枢-v1.2-完整包.zip
//   release/徐州港数字运营中枢-v1.2-轻量离线版.zip
// Run after: npm run build && npm run package:standalone
import fs from "node:fs/promises";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const release = path.join(root, "release");
const VERSION = "v1.2";
const stage = path.join(release, `XZPORT-${VERSION}`);
const offlineSrc = path.join(release, "徐州港数字运营中枢-离线版.html");
const nodeExe = process.env.NODE_EXE || "C:/Program Files/nodejs/node.exe";

async function ensure(p, hint) {
  if (!existsSync(p)) throw new Error(`缺少 ${p}。${hint || ""}`);
}
await ensure(offlineSrc, "请先运行 npm run package:standalone");
await ensure(path.join(root, "app", "app.js"), "请先运行 npm run build");
await ensure(path.join(root, "README.md"), "请先编写 README.md");

console.log(`[release] staging XZPORT-${VERSION} …`);
await fs.rm(stage, { recursive: true, force: true });
await fs.mkdir(path.join(stage, "runtime"), { recursive: true });
await fs.mkdir(path.join(stage, "docs", "screenshots"), { recursive: true });

await fs.copyFile(path.join(root, "index.html"), path.join(stage, "index.html"));
await fs.copyFile(path.join(root, "server.js"), path.join(stage, "server.js"));
await fs.copyFile(path.join(root, "README.md"), path.join(stage, "README.md"));
await fs.copyFile(offlineSrc, path.join(stage, "offline.html"));
await fs.cp(path.join(root, "app"), path.join(stage, "app"), { recursive: true });
await fs.cp(path.join(root, "assets"), path.join(stage, "assets"), { recursive: true });
for (const f of ["01-overview.jpg", "02-chat-reassign.jpg", "03-bill.jpg", "04-loader-inspector.jpg", "05-ai-settings.jpg", "06-quay.jpg", "06-rail.jpg", "06-containers.jpg", "08-dusk.jpg", "09-ai-bill-chat.jpg"]) {
  const src = path.join(root, "docs", "screenshots", f);
  if (existsSync(src)) await fs.copyFile(src, path.join(stage, "docs", "screenshots", f));
}
// Example bill + user manual PDF travel with both the full and the offline package.
await fs.mkdir(path.join(stage, "examples"), { recursive: true });
if (existsSync(path.join(root, "examples", "ai-dispatch-bill.json"))) {
  await fs.copyFile(path.join(root, "examples", "ai-dispatch-bill.json"), path.join(stage, "examples", "ai-dispatch-bill.json"));
}
const pdfName = "徐州港数字运营中枢-使用说明-v1.2.pdf";
const pdfSrc = path.join(root, "docs", pdfName);
if (existsSync(pdfSrc)) await fs.copyFile(pdfSrc, path.join(stage, "docs", pdfName));
if (existsSync(nodeExe)) {
  await fs.copyFile(nodeExe, path.join(stage, "runtime", "node.exe"));
  await fs.writeFile(
    path.join(stage, "runtime", "README.txt"),
    "runtime/node.exe 来自 Node.js 官方 Windows 发行版（MIT License），仅用于在本机运行 server.js 提供静态页面与 DeepSeek API 代理。\r\n无需安装 Node.js；如系统已安装 Node.js，也可直接运行 `node server.js`。\r\n",
    "utf8",
  );
  console.log(`[release] bundled node.exe (${(statSync(nodeExe).size / 1024 / 1024).toFixed(1)} MB)`);
} else {
  console.warn("[release] 未找到本机 node.exe，完整包将不含内置运行时；可用离线版 HTML 或自行安装 Node.js。");
}

// ASCII-named launchers avoid cmd.exe codepage issues on Chinese Windows.
await fs.writeFile(
  path.join(stage, "start-port.bat"),
  [
    "@echo off",
    "setlocal",
    'cd /d "%~dp0"',
    "title XZPORT Digital Operations",
    'if not exist "runtime\\node.exe" (',
    "  echo [XZPORT] runtime\\node.exe not found. Opening offline HTML instead...",
    '  start "" "%~dp0offline.html"',
    "  exit /b 0",
    ")",
    'echo Starting Xuzhou Port Digital Operations...',
    'echo The browser will open automatically. Keep this window open while using the app.',
    'echo Press Ctrl+C or close this window to stop the local server.',
    '"runtime\\node.exe" server.js --open',
    "if errorlevel 1 pause",
    "",
  ].join("\r\n"),
  "utf8",
);
await fs.writeFile(
  path.join(stage, "start-offline.bat"),
  ["@echo off", "setlocal", 'cd /d "%~dp0"', 'start "" "%~dp0offline.html"', ""].join("\r\n"),
  "utf8",
);

const quick = `徐州港 · 顺堤河作业区 数字运营中枢 v1.2 — 快速开始
============================================================

【推荐】双击 start-port.bat
   · 启动本机服务并自动打开浏览器（默认 http://127.0.0.1:8765/）。
   · 已内置 Node 运行时，无需安装任何环境；关闭命令行窗口即停止服务。
   · 该方式支持 DeepSeek Flash 代理（在右上角「API 设置」中填 Key，或启动前设置
     环境变量 DEEPSEEK_API_KEY）。
   · 右上角「画质」默认「自动」：按帧率自适应渲染比例，优先保持流畅；
     可手动切换 自动 → 高 → 性能。
   · 标准账单页勾选「AI 全权调度（DeepSeek API）」：由 DeepSeek Flash 为船选泊位、
     为卡车/列车选目标堆场，再由规则引擎校验排程；未配置 Key 时回退本地规则。

【零依赖】双击 start-offline.bat（或直接双击 offline.html）
   · 单文件离线版，全部模型、贴图、代码都在文件内，可单独发给别人。
   · 规则引擎、账单、聊天、3D 全部可用；AI 直连可能受浏览器跨域限制，
     需要 AI 时建议用 start-port.bat。

使用：
   1) 右侧「标准账单」→ 载入示例账单 → 解析并自动排程；
   1b) AI 全权调度：配置 API Key →「载入 AI 调度账单」→「AI 全权调度并排程」
       （示例见 examples/ai-dispatch-bill.json；说明见 docs/徐州港数字运营中枢-使用说明-v1.2.pdf）；
   2) 「调度对话」输入：把 Y3 的煤给 2 号船 / 3号船晚到 5 分钟 / 暂停 1 号船装船；
   3) 点击船舶/设备/3D 场景对象 → 左下角检查器可暂停、调装船机滑杆、定位；
   4) 右上角「API 设置」→ 填 DeepSeek API Key（模型 deepseek-flash）。

详细说明、账单格式、校验记录见 README.md。
`;
await fs.writeFile(path.join(stage, "快速开始.txt"), quick, "utf8");

console.log("[release] zipping full package …");
const fullZip = path.join(release, `徐州港数字运营中枢-${VERSION}-完整包.zip`);
await zipFolder(stage, fullZip, path.dirname(stage), path.basename(stage));

// ---- light offline-only package ----
console.log("[release] staging offline lightweight package …");
const lightRoot = path.join(release, "light");
const lightFolder = path.join(lightRoot, `XZPORT-${VERSION}-offline`);
await fs.rm(lightRoot, { recursive: true, force: true });
await fs.mkdir(path.join(lightFolder, "docs", "screenshots"), { recursive: true });
await fs.copyFile(offlineSrc, path.join(lightFolder, "offline.html"));
await fs.copyFile(path.join(root, "README.md"), path.join(lightFolder, "README.md"));
await fs.writeFile(
  path.join(lightFolder, "快速开始.txt"),
  `徐州港 · 顺堤河作业区 数字运营中枢 v1.2 — 轻量离线版
====================================================

1. 双击 offline.html 即可运行（单文件，无需安装 Node、无需联网）。
2. 规则引擎、标准账单、聊天改配、3D 操控、相机/时段/画质切换全部可用。
3. 需要 DeepSeek Flash 在线协同与自动巡检时，请使用完整包里的 start-port.bat
   （经本机代理调用 API，避免浏览器跨域限制），或按 README 的源码方式启动。
4. 更多说明见 README.md。
`,
  "utf8",
);
for (const f of ["01-overview.jpg", "02-chat-reassign.jpg", "03-bill.jpg", "04-loader-inspector.jpg", "05-ai-settings.jpg", "06-quay.jpg", "06-rail.jpg", "06-containers.jpg", "08-dusk.jpg", "09-ai-bill-chat.jpg"]) {
  const src = path.join(root, "docs", "screenshots", f);
  if (existsSync(src)) await fs.copyFile(src, path.join(lightFolder, "docs", "screenshots", f));
}
await fs.mkdir(path.join(lightFolder, "examples"), { recursive: true });
if (existsSync(path.join(root, "examples", "ai-dispatch-bill.json"))) {
  await fs.copyFile(path.join(root, "examples", "ai-dispatch-bill.json"), path.join(lightFolder, "examples", "ai-dispatch-bill.json"));
}
if (existsSync(pdfSrc)) await fs.copyFile(pdfSrc, path.join(lightFolder, "docs", pdfName));
const lightZip = path.join(release, `徐州港数字运营中枢-${VERSION}-轻量离线版.zip`);
await zipFolder(lightFolder, lightZip, lightRoot, path.basename(lightFolder));

const mb = (p) => (statSync(p).size / 1024 / 1024).toFixed(1) + " MB";
console.log(`[release] ${path.basename(fullZip)} → ${mb(fullZip)}`);
console.log(`[release] ${path.basename(lightZip)} → ${mb(lightZip)}`);
console.log(`[release] staging folder: ${stage}`);

function zipFolder(srcDir, zipPath, cwd, folderName) {
  // bsdtar (shipped with Windows 10/11) handles UTF-8 names and large files well.
  const r = spawnSync("tar", ["-a", "-c", "-f", zipPath, "-C", cwd, folderName], { stdio: "inherit" });
  if (r.status === 0) return;
  console.warn("[release] tar failed, falling back to PowerShell Compress-Archive…");
  const ps = spawnSync("powershell", ["-NoProfile", "-Command", `Compress-Archive -Path '${srcDir}' -DestinationPath '${zipPath}' -Force`], { stdio: "inherit" });
  if (ps.status !== 0) throw new Error("zip failed");
}
