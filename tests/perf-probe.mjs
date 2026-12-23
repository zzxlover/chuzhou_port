// Frame-rate probe for the smoothness work (default: report only; --assert for CI-style gate).
// Measures the real Windows display profile: 1680x960 CSS at 150% scaling
// (equivalent to a 2560x1440 monitor at 150%), Windows Edge + GPU.
// Run: npm run test:perf
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { startServer } from "../server.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const wantAssert = process.argv.includes("--assert");

function findBrowser() {
  const candidates = [
    process.env.EDGE_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  ].filter(Boolean);
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error("未找到 Edge/Chrome，请设置 EDGE_PATH");
}

async function frameStats(page, ms) {
  return page.evaluate(
    (ms) =>
      new Promise((resolve) => {
        const deltas = [];
        let last = performance.now();
        const t0 = last;
        function loop(now) {
          deltas.push(now - last);
          last = now;
          if (now - t0 < ms) return requestAnimationFrame(loop);
          const sorted = deltas.slice().sort((a, b) => a - b);
          const n = sorted.length;
          const avg = deltas.reduce((a, b) => a + b, 0) / n;
          resolve({
            frames: n,
            fps: +(1000 / avg).toFixed(1),
            avgMs: +avg.toFixed(1),
            p50: +sorted[Math.floor(n * 0.5)].toFixed(1),
            p95: +sorted[Math.floor(n * 0.95)].toFixed(1),
            p99: +sorted[Math.floor(n * 0.99)].toFixed(1),
            max: +sorted[n - 1].toFixed(1),
            over24: deltas.filter((x) => x > 24).length,
            over33: deltas.filter((x) => x > 33).length,
          });
        }
        requestAnimationFrame(loop);
      }),
    ms,
  );
}

function reportState(st) {
  const pct = Math.round((st.pr / (st.dpr > 1.15 ? 0.85 : 1)) * 100);
  return `${st.mode} / ${st.btn} / ${st.pr}x（约 ${pct}% 自动基准）/${st.canvas[0]}×${st.canvas[1]} / 阴影 ${st.shadows ? "开" : "关"}`;
}

const appServer = await startServer({ port: 0, root });
const browser = await chromium.launch({ executablePath: findBrowser(), headless: true, args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 1680, height: 960 }, deviceScaleFactor: 1.5 });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

const getState = () =>
  page.evaluate(() => {
    const s = window.__app.scene;
    const st = window.__app.state;
    return {
      mode: st.qualityMode,
      auto: st.autoQuality,
      scale: st.autoScale,
      fpsHud: st.fps,
      btn: document.querySelector("#btn-quality").textContent,
      pr: +s.renderer.getPixelRatio().toFixed(2),
      dpr: devicePixelRatio,
      canvas: [s.renderer.domElement.width, s.renderer.domElement.height],
      shadows: s.renderer.shadowMap.enabled,
      tris: s.renderer.info.render.triangles,
      calls: s.renderer.info.render.calls,
      detail: s._detailState,
    };
  });

console.log(`\nPerf probe: 1680×960 CSS @ DPR 1.5 (150% Windows scaling) · Edge headless · GPU`);
await page.goto(appServer.url, { waitUntil: "load", timeout: 120000 });
await page.waitForFunction(() => window.__app && window.__app.state.booted, null, { timeout: 30000 });
// Default "自动" quality runs its own ladder; give it time to settle.
await page.waitForTimeout(7000);
const st0 = await getState();
console.log("画质状态:", reportState(st0), `| tris ${Math.round(st0.tris / 1000)}k · calls ${st0.calls}`);

const rows = [];
const overview = await frameStats(page, 3000);
rows.push({ name: "全景（默认自动画质）", ...overview });

// Orbit drag: real pointer interaction while sampling RAF.
await page.mouse.move(840, 520);
await page.mouse.down();
const dragPromise = frameStats(page, 3200);
for (let i = 0; i < 36; i++) {
  await page.mouse.move(840 + Math.sin(i / 4) * 170, 520 - Math.cos(i / 5) * 42, { steps: 1 });
  await page.waitForTimeout(70);
}
await page.mouse.up();
rows.push({ name: "镜头拖拽（Orbit）", ...(await dragPromise) });

// Restore overview, focus ship 2.
await page.click('#cam-group button[data-camera="overview"]');
await page.waitForTimeout(2600);
await page.locator("#ship-list .ship-item", { hasText: "2号船" }).first().click();
await page.waitForTimeout(350);
await page.click("#inspector-focus");
await page.waitForTimeout(1200);
rows.push({ name: "聚焦 2 号船（切入瞬间）", ...(await frameStats(page, 2400)) });
await page.waitForTimeout(2400);
const stShip = await getState();
rows.push({ name: "聚焦 2 号船（自动稳定后）", ...(await frameStats(page, 2600)) });

// Overview -> loader L2 focus.
await page.click('#cam-group button[data-camera="overview"]');
await page.waitForTimeout(2600);
await page.locator('[data-tab="yard"]').click();
await page.waitForTimeout(350);
await page.locator("#equipment-list .equip-row").nth(1).click();
await page.waitForTimeout(350);
await page.click("#inspector-focus");
await page.waitForTimeout(1200);
rows.push({ name: "聚焦 L2 装船机（切入瞬间）", ...(await frameStats(page, 2400)) });
await page.waitForTimeout(2400);
const stLoader = await getState();
rows.push({ name: "聚焦 L2 装船机（自动稳定后）", ...(await frameStats(page, 2600)) });

console.log("\n场景                         FPS   平均ms  p95ms  p99ms  maxms  >24ms  >33ms");
for (const r of rows) {
  console.log(
    r.name.padEnd(26),
    String(r.fps).padStart(5),
    String(r.avgMs).padStart(7),
    String(r.p95).padStart(6),
    String(r.p99).padStart(6),
    String(r.max).padStart(6),
    String(r.over24).padStart(6),
    String(r.over33).padStart(6),
  );
}
console.log("\n聚焦时画质:", reportState(stShip), "|", reportState(stLoader));
console.log("console/page errors:", errors.length);

const out = { when: new Date().toISOString(), viewport: "1680x960@1.5", initial: st0, shipFocus: stShip, loaderFocus: stLoader, rows, errors };
fs.writeFileSync(path.join(root, "test-output_perf_report.json"), JSON.stringify(out, null, 2));
await browser.close();
await new Promise((r) => appServer.server.close(r));

const by = Object.fromEntries(rows.map((r) => [r.name, r]));
const checks = [
  ["全景 FPS ≥ 48", by["全景（默认自动画质）"].fps >= 48],
  ["拖拽 FPS ≥ 45", by["镜头拖拽（Orbit）"].fps >= 45],
  ["聚焦船舶（切入）FPS ≥ 42", by["聚焦 2 号船（切入瞬间）"].fps >= 42],
  ["聚焦船舶（稳定）FPS ≥ 52", by["聚焦 2 号船（自动稳定后）"].fps >= 52],
  ["聚焦装船机（切入）FPS ≥ 42", by["聚焦 L2 装船机（切入瞬间）"].fps >= 42],
  ["聚焦装船机（稳定）FPS ≥ 50", by["聚焦 L2 装船机（自动稳定后）"].fps >= 50],
  ["无 console/page error", errors.length === 0],
];
for (const [name, ok] of checks) console.log(`${ok ? "  ✓" : "  ✗"} ${name}`);
const failed = checks.filter(([, ok]) => !ok);
if (wantAssert && failed.length) {
  console.error(`\nPerf assertions failed: ${failed.map(([n]) => n).join("; ")}`);
  process.exit(1);
}
console.log(`\nPerf probe complete${wantAssert ? " (assertions passed)" : ""}.`);
