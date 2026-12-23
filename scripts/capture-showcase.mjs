// Regenerate the curated screenshots under docs/screenshots/ against the
// production build (1680x960 CSS, 1x DPR, auto quality frozen for consistency).
// Run: npm run shots   (requires a built app: npm run build)
import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { startServer } from "../server.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shotsDir = path.join(root, "docs", "screenshots");
await fs.mkdir(shotsDir, { recursive: true });

function findBrowser() {
  for (const p of [
    process.env.EDGE_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  ].filter(Boolean)) {
    if (fsSync.existsSync(p)) return p;
  }
  throw new Error("未找到 Edge/Chrome，请设置 EDGE_PATH");
}

const appServer = await startServer({ port: 0, root });
const browser = await chromium.launch({ executablePath: findBrowser(), headless: true, args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 1680, height: 960 }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(e.message));
const shot = (name) => page.screenshot({ path: path.join(shotsDir, `${name}.jpg`), type: "jpeg", quality: 86 });
const clickCam = async (cam, wait = 1500) => {
  await page.click(`#cam-group button[data-camera="${cam}"]`);
  await page.waitForTimeout(wait);
};

console.log("[shots] loading app…");
await page.goto(appServer.url, { waitUntil: "load", timeout: 120000 });
await page.waitForFunction(() => window.__app && window.__app.state.booted, null, { timeout: 30000 });
// Freeze adaptive quality at native 1x so screenshots are crisp and reproducible.
await page.evaluate(() => { window.__app.state.autoQuality = true; });
await page.waitForTimeout(3200);
await shot("01-overview");

await clickCam("rail");
await shot("06-rail");
await clickCam("quay");
await shot("06-quay");
await clickCam("containers");
await shot("06-containers");

await clickCam("overview");
await page.click('#time-group button[data-time="dusk"]');
await page.waitForTimeout(900);
await shot("08-dusk");
await page.click('#time-group button[data-time="day"]');
await page.waitForTimeout(600);

// Local rule chat: Y3 -> ship 7.
await page.fill("#chat-input", "把 Y3 的煤给 7 号船");
await page.click("#chat-send");
await page.waitForFunction(() => !window.__app.state.chatBusy, null, { timeout: 15000 });
await page.waitForTimeout(3700);
await shot("02-chat-reassign");

// Standard bill auto-scheduling.
await page.locator('[data-tab="bill"]').click();
await page.waitForTimeout(300);
await page.click("#bill-load-sample");
await page.waitForTimeout(150);
await page.click("#bill-submit");
await page.waitForTimeout(3700);
await shot("03-bill");

// Loader inspector with manual override sliders.
await page.locator('[data-tab="yard"]').click();
await page.waitForTimeout(350);
await page.locator("#equipment-list .equip-row").nth(1).click();
await page.waitForTimeout(800);
await shot("04-loader-inspector");

// AI settings modal (no key stored in clean browser context).
await page.click("#inspector-close");
await page.click("#btn-settings");
await page.waitForTimeout(1000);
await shot("05-ai-settings");
await page.click("#btn-settings-cancel");

console.log(`[shots] captured 9 screenshots to docs/screenshots (errors: ${errors.length})`);
await browser.close();
await new Promise((r) => appServer.server.close(r));
if (errors.length) {
  console.error(errors);
  process.exit(1);
}
