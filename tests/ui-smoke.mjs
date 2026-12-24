// End-to-end browser acceptance test (Edge/Chromium via playwright-core).
// Covers: load, 3D actors, chat, bill scheduling, inspector manipulation,
// camera/time presets, reset, pause/speed, and the DeepSeek proxy/action path
// using a local OpenAI-compatible mock. Run: npm run test:ui
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { startServer } from "../server.js";
import { createMockDeepSeek } from "./mock-deepseek.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// QA screenshots go to an ignored folder so they never overwrite the curated
// showcase images under docs/screenshots (use `npm run shots` to regenerate those).
const shots = path.join(root, "test-output_ui_shots");
fs.mkdirSync(shots, { recursive: true });

function findBrowser() {
  const candidates = [
    process.env.EDGE_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  ].filter(Boolean);
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error("未找到 Edge/Chrome 浏览器，请设置 EDGE_PATH 环境变量");
}

const results = [];
let passed = 0;
async function step(name, fn) {
  try {
    await fn();
    passed++;
    results.push({ name, ok: true });
    console.log(`  ✓ ${name}`);
  } catch (err) {
    results.push({ name, ok: false, error: String(err?.stack || err) });
    console.error(`  ✗ ${name}\n    ${String(err?.stack || err).split("\n").slice(0, 4).join("\n    ")}`);
  }
}

const appServer = await startServer({ port: 0, root });
const mock = createMockDeepSeek();
await new Promise((resolve) => mock.server.listen(0, "127.0.0.1", resolve));
const mockPort = mock.server.address().port;
const mockBase = `http://127.0.0.1:${mockPort}/v1`;
console.log(`\nUI smoke: app ${appServer.url} · mock ${mockBase}`);

let browser;
let page;
const consoleErrors = [];
const pageErrors = [];
try {
  browser = await chromium.launch({
    executablePath: findBrowser(),
    headless: true,
    args: ["--enable-gpu", "--ignore-gpu-blocklist"],
  });
  page = await browser.newPage({ viewport: { width: 1680, height: 960 } });
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  page.on("pageerror", (e) => pageErrors.push(e.message));

  console.log("\n[1] boot & scene");
  const t0 = Date.now();
  await page.goto(appServer.url, { waitUntil: "load", timeout: 120000 });
  await step("page loads and exposes the app within 30s", async () => {
    await page.waitForFunction(() => window.__app && window.__app.sim && window.__app.state.booted, null, { timeout: 30000 });
    assert.ok(Date.now() - t0 < 30000);
    assert.equal(await page.locator("#loading-overlay").getAttribute("class"), "loaded");
  });
  await step("no page errors on boot", async () => assert.deepEqual(pageErrors, []));

  await step("engine warm-up reaches 08:00 with 3 ships in port", async () => {
    await page.waitForTimeout(900);
    const s = await page.evaluate(() => {
      const sim = window.__app.sim;
      return { clock: sim.getSnapshot().clock, inPort: sim.getSnapshot().kpis.shipsInPort, loading: sim.ships.filter((x) => x.status === "loading").length, ships: sim.ships.length, trucks: sim.trucks.length };
    });
    assert.ok(s.clock >= "08:00:00", s.clock);
    assert.equal(s.inPort, 3);
    assert.equal(s.loading, 2);
    assert.equal(s.ships, 7);
    assert.ok(s.trucks >= 8);
  });
  await step("3D actors are created and animation advances", async () => {
    const a = await page.evaluate(() => {
      const app = window.__app;
      return { actors: app.scene.actors.size, shipActors: [...app.scene.actors.keys()].filter((k) => k.startsWith("ship:")).length, loaderActors: [...app.scene.actors.keys()].filter((k) => k.startsWith("loader:")).length, clock: app.sim.now };
    });
    await page.waitForTimeout(700);
    const b = await page.evaluate(() => window.__app.sim.now);
    assert.ok(a.actors >= 20, `actors=${a.actors}`);
    assert.ok(a.shipActors >= 5);
    assert.equal(a.loaderActors, 4);
    assert.ok(b > a.clock + 0.3, `sim time ${a.clock} -> ${b}`);
  });
  await page.evaluate(() => { window.__app.state.autoQuality = true; });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(shots, "01-overview.jpg"), type: "jpeg", quality: 84 });

  console.log("\n[2] human intervention through the UI");
  await step("selecting a ship opens the inspector with live data", async () => {
    await page.locator("#ship-list .ship-item", { hasText: "2号船" }).first().click();
    await page.waitForTimeout(450);
    assert.equal(await page.locator("#inspector").isVisible(), true);
    const title = await page.locator("#inspector-title").textContent();
    assert.match(title, /2号船/);
    assert.match(await page.locator("#inspector-body").innerText(), /当前状态/);
    assert.match(await page.locator("#inspector-body").innerText(), /货堆栈/);
  });
  await step("inspector pause/resume changes engine state", async () => {
    const shipId = await page.evaluate(() => window.__app.state.selected.replace("ship:", ""));
    await page.locator('#inspector-body [data-action="toggle-pause"]').click();
    await page.waitForTimeout(400);
    assert.equal(await page.evaluate((id) => window.__app.sim.shipById.get(id).paused, shipId), true);
    await page.locator('#inspector-body [data-action="toggle-pause"]').click();
    await page.waitForTimeout(400);
    assert.equal(await page.evaluate((id) => window.__app.sim.shipById.get(id).paused, shipId), false);
  });
  await step("loader inspector sliders drive manual offsets and reset", async () => {
    await page.locator('[data-tab="yard"]').click();
    await page.waitForTimeout(350);
    await page.locator("#equipment-list .equip-row").nth(1).click();
    await page.waitForTimeout(450);
    assert.match(await page.locator("#inspector-title").textContent(), /L2/);
    await page.screenshot({ path: path.join(shots, "04-loader-inspector.jpg"), type: "jpeg", quality: 84 });
    await page.$eval('#inspector-body input[data-action="loader-yaw"]', (el) => {
      el.value = "0.35";
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await page.waitForTimeout(150);
    assert.ok(Math.abs((await page.evaluate(() => window.__app.sim.loaders.find((l) => l.id === "L2").manualYaw)) - 0.35) < 1e-6);
    await page.locator('#inspector-body [data-action="reset-offset"]').click();
    await page.waitForTimeout(250);
    assert.equal(await page.evaluate(() => window.__app.sim.loaders.find((l) => l.id === "L2").manualYaw), 0);
    await page.locator("#inspector-close").click();
    await page.waitForTimeout(250);
    assert.equal(await page.locator("#inspector").isVisible(), false);
  });

  console.log("\n[3] chat events (local rule engine)");
  await step("chat reassigns Y3 coal to ship 7 and shows the LIFO stack change", async () => {
    await page.locator('[data-tab="chat"]').click();
    await page.waitForTimeout(250);
    await page.fill("#chat-input", "把 Y3 的煤给 7 号船");
    await page.click("#chat-send");
    await page.waitForFunction(() => !window.__app.state.chatBusy, null, { timeout: 15000 });
    await page.waitForTimeout(450);
    const st = await page.evaluate(() => {
      const s = window.__app.sim.resolveShip("7号船");
      return { lots: s ? s.cargoStack.map((l) => l.yardId) : [], paused: window.__app.state.paused };
    });
    assert.ok(st.lots.includes("Y3"), `lots=${JSON.stringify(st.lots)}`);
    const last = await page.locator("#chat-messages .msg").last().innerText();
    assert.match(last, /reassign_coal/);
    assert.match(last, /Y3/);
  });
  await page.waitForTimeout(3300);
  await page.screenshot({ path: path.join(shots, "02-chat-reassign.jpg"), type: "jpeg", quality: 84 });
  await step("chat add-truck event updates the fleet plan", async () => {
    const before = await page.evaluate(() => window.__app.sim.trucks.length);
    await page.fill("#chat-input", "再加一辆车，08:06:00 到，35 吨动力煤");
    await page.click("#chat-send");
    await page.waitForFunction(() => !window.__app.state.chatBusy, null, { timeout: 15000 });
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(() => window.__app.sim.trucks.length), before + 1);
    assert.match(await page.locator("#chat-messages .msg").last().innerText(), /add_truck/);
  });

  console.log("\n[4] standard bill input");
  await step("sample bill is scheduled automatically", async () => {
    const before = await page.evaluate(() => ({ ships: window.__app.sim.ships.length, trucks: window.__app.sim.trucks.length }));
    await page.locator('[data-tab="bill"]').click();
    await page.waitForTimeout(300);
    await page.click("#bill-load-sample");
    await page.waitForTimeout(150);
    await page.click("#bill-submit");
    await page.waitForTimeout(800);
    const txt = await page.locator("#bill-result").innerText();
    assert.match(txt, /已接收账单/);
    assert.match(txt, /8号船/);
    assert.match(txt, /B4/);
    const s = await page.evaluate(() => ({ ships: window.__app.sim.ships.length, trucks: window.__app.sim.trucks.length, newShip: Boolean(window.__app.sim.resolveShip("8号船")) }));
    assert.equal(s.ships, before.ships + 1);
    assert.equal(s.trucks, before.trucks + 3);
    assert.equal(s.newShip, true);
  });
  await page.waitForTimeout(3200);
  await page.screenshot({ path: path.join(shots, "03-bill.jpg"), type: "jpeg", quality: 84 });
  await step("invalid bill shows validation errors without mutating the plan", async () => {
    const before = await page.evaluate(() => window.__app.sim.ships.length);
    await page.fill("#bill-textarea", '{"ships":[{"id":"BADS","name":"坏账单","arrive":"99:99","tons":0,"coalType":"钻石"}]}');
    await page.click("#bill-submit");
    await page.waitForTimeout(500);
    assert.match(await page.locator("#bill-result").innerText(), /校验未通过|错误|无效/);
    assert.equal(await page.evaluate(() => window.__app.sim.ships.length), before);
  });

  console.log("\n[5] DeepSeek Flash proxy + structured action path (mock upstream)");
  await step("settings test-connection reaches the proxy and model", async () => {
    await page.click("#btn-settings");
    await page.waitForTimeout(500);
    await page.fill("#ai-key", "mock-key-123");
    await page.fill("#ai-baseurl", mockBase);
    await page.fill("#ai-model", "deepseek-flash");
    await page.click("#btn-ai-test");
    await page.waitForFunction(() => /连接成功|连接失败/.test(document.querySelector("#ai-test-result")?.textContent || ""), null, { timeout: 15000 });
    const txt = await page.locator("#ai-test-result").textContent();
    assert.match(txt, /连接成功/);
    assert.match(txt, /deepseek-flash/);
    await page.screenshot({ path: path.join(shots, "05-ai-settings.jpg"), type: "jpeg", quality: 84 });
    await page.click("#btn-settings-save");
    await page.waitForTimeout(500);
  });
  await step("AI badge switches to DeepSeek mode", async () => {
    assert.match(await page.locator("#ai-badge-text").textContent(), /deepseek-flash|规则引擎 \+/);
    assert.match(await page.locator("#ai-strip-title").textContent(), /DeepSeek Flash/);
  });
  await step("AI chat parses structured actions and applies them to the engine", async () => {
    await page.locator('[data-tab="chat"]').click();
    await page.waitForTimeout(250);
    await page.fill("#chat-input", "把 Y2 的煤给 6 号船");
    await page.click("#chat-send");
    await page.waitForFunction(() => !window.__app.state.chatBusy, null, { timeout: 20000 });
    await page.waitForTimeout(500);
    const last = await page.locator("#chat-messages .msg").last().innerText();
    assert.match(last, /DeepSeek Flash/);
    assert.match(last, /reassign_coal/);
    const st = await page.evaluate(() => {
      const s = window.__app.sim.resolveShip("6号船");
      return { lots: s ? s.cargoStack.map((l) => l.yardId) : [], err: window.__app.state.aiLastError, sel: window.__app.state.selected };
    });
    assert.ok(st.lots.includes("Y2"), JSON.stringify(st));
    assert.equal(st.err, null);
    assert.ok(mock.calls.length >= 2, `mock calls=${mock.calls.length}`);
    assert.ok(mock.calls.every((c) => c.model === "deepseek-flash" && c.auth === "present"));
  });

  console.log("\n[5b] AI 全权调度账单（API → 船运 / 汽车 / 铁路）");
  await step("AI bill dispatch assigns berths, truck yards and train yards via the API", async () => {
    const before = await page.evaluate(() => ({ ships: window.__app.sim.ships.length, trucks: window.__app.sim.trucks.length, trains: window.__app.sim.trains.length }));
    const callsBefore = mock.calls.length;
    await page.locator('[data-tab="bill"]').click();
    await page.waitForTimeout(300);
    await page.click("#bill-load-ai-sample");
    await page.waitForTimeout(200);
    assert.equal(await page.locator("#bill-use-ai").isChecked(), true);
    const billText = await page.inputValue("#bill-textarea");
    assert.match(billText, /SHIP-21/);
    assert.match(billText, /TRK-31/);
    assert.match(billText, /TRN-03/);
    assert.match(await page.locator("#bill-submit").innerText(), /AI 全权调度/);
    await page.click("#bill-submit");
    await page.waitForFunction(() => !window.__app.state.billBusy && /已通过 API 全权调度/.test(document.querySelector("#bill-result")?.textContent || ""), null, { timeout: 20000 });
    await page.waitForTimeout(500);
    const result = await page.locator("#bill-result").innerText();
    assert.match(result, /已通过 API 全权调度/);
    assert.match(result, /9号船 → B5 泊位/);
    assert.match(result, /苏C·X101.*Y9 堆场/);
    assert.match(result, /TRN-03.*Y4 堆场/);
    const st = await page.evaluate(() => {
      const sim = window.__app.sim;
      const ship = (id) => sim.ships.find((s) => s.id === id);
      const truck = (id) => sim.trucks.find((t) => t.id === id);
      const train = (id) => sim.trains.find((t) => t.id === id);
      return {
        ships: ["SHIP-21", "SHIP-22", "SHIP-23"].map((id) => { const s = ship(id); return [id, s?.plannedBerth, s?.plannedLoader]; }),
        trucks: ["TRK-31", "TRK-32", "TRK-33", "TRK-34", "TRK-35", "TRK-36"].map((id) => { const t = truck(id); return [id, t?.plannedYard, t?.hopperId]; }),
        trains: ["TRN-03", "TRN-04"].map((id) => { const t = train(id); return [id, t?.plannedYard]; }),
        aiErr: window.__app.state.aiLastError,
        counts: { ships: sim.ships.length, trucks: sim.trucks.length, trains: sim.trains.length },
      };
    });
    assert.deepEqual(st.ships, [["SHIP-21", "B5", "L2"], ["SHIP-22", "B6", "L3"], ["SHIP-23", "B8", "L4"]]);
    assert.deepEqual(st.trucks, [["TRK-31", "Y9", "H1"], ["TRK-32", "Y4", "H4"], ["TRK-33", "Y3", "H3"], ["TRK-34", "Y10", "H2"], ["TRK-35", "Y8", "H4"], ["TRK-36", "Y7", "H3"]]);
    assert.deepEqual(st.trains, [["TRN-03", "Y4"], ["TRN-04", "Y9"]]);
    assert.equal(st.aiErr, null);
    assert.deepEqual(st.counts, { ships: before.ships + 3, trucks: before.trucks + 6, trains: before.trains + 2 });
    assert.ok(mock.calls.length >= callsBefore + 1, "bill dispatch did not call the AI upstream");
    const lastChat = await page.locator("#chat-messages .msg").last().innerText();
    assert.match(lastChat, /DeepSeek Flash/);
    assert.match(lastChat, /AI DISPATCH/);
    assert.match(lastChat, /9号船 → B5/);
  });

  console.log("\n[6] camera, lighting, simulation controls, reset");
  let cameraShots = 0;
  for (const cam of ["quay", "rail", "containers", "gate", "campus", "yard"]) {
    await step(`camera preset ${cam}`, async () => {
      await page.click(`#cam-group button[data-camera="${cam}"]`);
      await page.waitForTimeout(1350);
      await page.waitForFunction((c) => window.__app.state.cameraPreset === c, cam);
      const active = await page.locator(`#cam-group button[data-camera="${cam}"]`).getAttribute("class");
      assert.match(active || "", /active/);
      if (["quay", "rail", "containers"].includes(cam)) {
        const file = `06-${cam === "quay" ? "quay" : cam === "rail" ? "rail" : "containers"}.jpg`;
        await page.screenshot({ path: path.join(shots, file), type: "jpeg", quality: 84 });
        cameraShots++;
      }
    });
  }
  await page.click('#cam-group button[data-camera="overview"]');
  await page.waitForTimeout(1200);
  await step("dusk / night lighting presets apply", async () => {
    await page.click('#time-group button[data-time="dusk"]');
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => window.__app.scene.timePreset), "dusk");
    await page.screenshot({ path: path.join(shots, "08-dusk.jpg"), type: "jpeg", quality: 84 });
    await page.click('#time-group button[data-time="night"]');
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => window.__app.scene.timePreset), "night");
    await page.click('#time-group button[data-time="day"]');
    await page.waitForTimeout(500);
  });
  await step("quality modes cycle 自动 → 高 → 性能 → 自动", async () => {
    await page.evaluate(() => { window.__app.state.autoQuality = true; });
    const modes = [];
    for (let i = 0; i < 3; i++) {
      await page.click("#btn-quality");
      await page.waitForTimeout(500);
      modes.push(
        await page.evaluate(() => {
          const s = window.__app.scene;
          const st = window.__app.state;
          return {
            mode: st.qualityMode,
            q: s.quality,
            shadows: s.renderer.shadowMap.enabled,
            btn: document.querySelector("#btn-quality").textContent,
            pr: +s.renderer.getPixelRatio().toFixed(2),
          };
        }),
      );
    }
    assert.deepEqual(modes.map((m) => m.mode), ["high", "low", "auto"]);
    assert.match(modes[0].btn, /画质 · 高/);
    assert.equal(modes[0].shadows, true);
    assert.match(modes[1].btn, /画质 · 性能/);
    assert.equal(modes[1].shadows, false);
    assert.match(modes[2].btn, /画质 · 自动/);
    assert.equal(modes[2].shadows, true);
    // Freeze auto-tuning again for deterministic reset/layout checks below.
    await page.evaluate(() => { window.__app.state.autoQuality = true; });
  });
  await step("speed and pause control the simulation clock", async () => {
    await page.click('#speed-group button[data-speed="8"]');
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(() => window.__app.state.speed), 8);
    await page.click("#btn-pause");
    await page.waitForTimeout(300);
    const t1 = await page.evaluate(() => window.__app.sim.now);
    await page.waitForTimeout(700);
    const t2 = await page.evaluate(() => window.__app.sim.now);
    assert.ok(Math.abs(t2 - t1) < 0.05, `paused clock moved ${t1} -> ${t2}`);
    assert.equal(await page.locator("#sim-speed-label").textContent(), "已暂停");
    await page.click("#btn-pause");
    await page.waitForTimeout(700);
    assert.ok((await page.evaluate(() => window.__app.sim.now)) > t2 + 0.5);
    await page.click('#speed-group button[data-speed="4"]');
  });
  await step("reset restores the preloaded scenario and clears chat", async () => {
    await page.click("#btn-reset");
    await page.waitForTimeout(900);
    const s = await page.evaluate(() => ({ ships: window.__app.sim.ships.length, trucks: window.__app.sim.trucks.length, clock: window.__app.sim.now, selected: window.__app.state.selected, msgs: document.querySelectorAll("#chat-messages .msg").length }));
    assert.equal(s.ships, 7);
    assert.equal(s.trucks, 14);
    assert.equal(s.selected, null);
    assert.equal(s.msgs, 1);
    assert.ok(s.clock >= 7 * 3600 + 56 * 60 && s.clock < 8 * 3600 + 120, `clock=${s.clock}`);
  });
  await step("no console errors during the whole UI walkthrough", async () => {
    assert.deepEqual(pageErrors, []);
    assert.deepEqual(consoleErrors, []);
  });

  await step("all 11 machines render after reset and switch detail on approach", async () => {
    await page.click("#btn-pause");
    const visible = await page.evaluate(() => {
      const {scene} = window.__app;
      const equipment = [...scene.actors.values()].filter(a => a.levels);
      return equipment.filter(a => {
        let meshes = 0;
        a.root.traverseVisible(o => { if (o.isMesh) meshes++; });
        return meshes && a.root.parent === scene.scene && a.levels.some(o => o.visible);
      }).length;
    });
    assert.equal(visible,11);
    await page.click('[data-tab="monitor"]');
    assert.equal(await page.locator("#berths button").count(),9);
    assert.equal(await page.locator("#runs button").count(),4);
    await page.click('#runs button[data-actor="loader:L2"]');
    await page.waitForFunction(() => !window.__app.scene.cameraTween);
    assert.equal(await page.evaluate(() => {
      const actor = window.__app.scene.actors.get("loader:L2");
      return actor.levels.some(o => o.name === "detailed" && o.visible)
        && !actor.levels.some(o => o.name === "distant" && o.visible);
    }),true);
    await page.click("#inspector-close");
    await page.click('[data-camera="overview"]');
  });
  await step("layers, filter and clear view work without changing the schedule", async () => {
    const before = await page.evaluate(() => window.__app.sim.now);
    await page.click("#btn-flow");
    await page.waitForFunction(() => !window.__app.scene.terminal.links.visible);
    await page.click("#btn-labels");
    assert.ok(await page.locator("#label-layer").isHidden());
    await page.click("#btn-panels");
    assert.ok(await page.locator("#right-panel").isHidden());
    await page.click("#btn-panels");
    await page.click("#btn-flow");
    await page.click("#btn-labels");
    await page.selectOption("#ship-filter","planned");
    assert.equal(await page.locator("#ship-list button").count(),
      await page.evaluate(() => window.__app.sim.ships.filter(s => s.status === "scheduled").length));
    await page.selectOption("#ship-filter","all");
    assert.equal(await page.evaluate(() => window.__app.sim.now),before);
    await page.click("#btn-pause");
  });
  await step("stockpile heights follow stock and reset from the original profile", async () => {
    const result = await page.evaluate(() => {
      const {scene,sim} = window.__app;
      const positions = scene.worldScene.getObjectByName("W_Coal_Pile").geometry.attributes.position;
      const yard = sim.yards[0];
      const original = yard.stock;
      const peak = () => {
        scene.terminal.updatePiles(sim);
        let max = -1;
        for (let i=0;i<positions.count;i++) if (positions.getZ(i)<241.65) max = Math.max(max,positions.getY(i));
        return max;
      };
      const a = peak();
      yard.stock = original/2;
      const b = peak();
      yard.stock = 0;
      const c = peak();
      yard.stock = original;
      return [a,b,c,peak()];
    });
    const [a,b,c,d] = result;
    assert.ok(a>1 && Math.abs(b-0.08-(a-0.08)/2)<0.001 && c<0 && a===d);
  });
  await step("1440x900 layout keeps panels and canvas inside viewport", async () => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => {
      const rect = (id) => document.getElementById(id).getBoundingClientRect();
      const l = rect("left-panel"), rr = rect("right-panel"), bb = rect("bottombar"), tp = rect("topbar");
      return { l: [l.left, l.right, l.top, l.bottom], r: [rr.left, rr.right, rr.top, rr.bottom], bb: [bb.left, bb.right, bb.top, bb.bottom], tp: [tp.top, tp.height], w: innerWidth, h: innerHeight };
    });
    assert.ok(r.l[1] < r.r[0], "left/right panels overlap");
    assert.ok(r.l[0] >= 0 && r.r[1] <= r.w);
    assert.ok(r.bb[3] <= r.h);
    assert.ok(r.tp[0] === 0);
    await page.screenshot({ path: path.join(shots, "07-1440x900.jpg"), type: "jpeg", quality: 84 });
  });
} finally {
  try { await page?.screenshot({ path: path.join(root, "test-output_ui_final.jpg"), type: "jpeg", quality: 80 }); } catch {}
  await browser?.close().catch(() => {});
  await new Promise((r) => appServer.server.close(r));
  await new Promise((r) => mock.server.close(r));
}

console.log(`\nUI smoke: ${passed}/${results.length} checks passed`);
fs.writeFileSync(path.join(root, "test-output_ui_report.json"), JSON.stringify({ passed, total: results.length, results, consoleErrors, pageErrors, mockCalls: mock.calls.length }, null, 2));
if (results.some((r) => !r.ok)) process.exit(1);
