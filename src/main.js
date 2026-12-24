import { bindMonitor, renderMonitor, showShip } from "./monitor.js";
// XZPORT Digital Operations — application entry point.
import worldConfig from "./config/world.json";
import { PortSim, RATES } from "./sim/PortSim.js";
import { parseBillText } from "./sim/bill.js";
import { localChatReply } from "./sim/chat.js";
import { fmtClock, fmtTons } from "./sim/util.js";
import { askAI, loadAISettings, saveAISettings, checkAIServer, DEFAULT_AI_SETTINGS } from "./ai/client.js";
import { buildAIMessages, buildBillDispatchMessages, parseAIResponse } from "./ai/prompts.js";
import { PortScene } from "./three/PortScene.js";
import { SAMPLE_BILL_TEXT, SAMPLE_AI_BILL_TEXT, DEMO_CHAT_HINTS } from "./data/demo.js";

const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nl2br = (s) => esc(s).replace(/\n/g, "<br>");
const fmtInt = (n) => Number(n || 0).toLocaleString("zh-CN", { maximumFractionDigits: 0 });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const state = {
  engine: null,
  scene: null,
  paused: false,
  speed: 4,
  selected: null,
  tab: "monitor",
  chatBusy: false,
  billBusy: false,
  aiSettings: loadAISettings(),
  envKey: false,
  aiLastError: null,
  aiServerChecked: false,
  chatHistory: [],
  chatUI: [],
  snapshot: null,
  lastInspectorRender: 0,
  inspectorInteracting: false,
  lastFpsUpdate: 0,
  frames: 0,
  _slowFrames: 0,
  slowPct: 0,
  fps: 0,
  lastTickerAt: 0,
  lastTickerText: "",
  autoPatrolAt: 0,
  timePreset: "day",
  cameraPreset: "overview",
  booted: false,
  loading: { step: 0, total: 1 },
  autoQuality: false,
  perfSamples: [],
  qualityMode: "auto",
  autoStage: 0,
  autoScale: 1,
  autoTuneAfter: 0,
  autoCooldownUntil: 0,
  autoWindow: 3,
  autoSlowStrikes: 0,
  autoLowTuning: false,
  autoLowStage: 0,
};
// Render-scale ladder for "自动" quality (multiplied with the DPR-aware base).
const AUTO_SCALES = [1, 0.86, 0.8];
// Extra ladder used only when auto has already fallen back to "性能" and the
// device is still GPU-starved (e.g. a video playing on the same integrated GPU).
const AUTO_LOW_SCALES = [1, 0.88, 0.78];

// ------------------------------------------------------------------ loading UI
function setLoadingProgress(pct, text) {
  pct = clamp(Math.round(pct), 0, 100);
  const bar = $("loading-bar");
  if (bar) bar.style.width = pct + "%";
  const p = $("loading-pct");
  if (p) p.textContent = pct + "%";
  const t = $("loading-text");
  if (t && text) t.textContent = text;
}

function finishLoading() {
  setLoadingProgress(100, "所有系统就绪");
  const overlay = $("loading-overlay");
  if (overlay) overlay.classList.add("loaded");
  state.booted = true;
}

function showLoadingError(err) {
  const el = $("loading-error");
  if (el) {
    el.textContent =
      "加载失败：" + (err?.message || err) +
      "\n请确认通过本地服务地址打开（如 http://127.0.0.1:8765），且 assets/models 目录完整。";
  }
  console.error(err);
}

// ------------------------------------------------------------------ toasts
function toast(text, kind = "") {
  const box = $("toast-container");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast " + kind;
  el.textContent = text;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity .3s";
    setTimeout(() => el.remove(), 320);
  }, 3300);
}

// ------------------------------------------------------------------ boot
async function boot() {
  bindStaticUI();
  bindMonitor(state, selectActor, renderAll);
  try {
    const scene = new PortScene({
      container: $("canvas-container"),
      labelLayer: $("label-layer"),
      world: worldConfig,
      onSelect: (id) => selectActor(id),
      onProgress: (info) => {
        const pct = (info.step / info.total) * 88 + 4;
        setLoadingProgress(pct, info.label || "加载中…");
      },
    });
    state.scene = scene;
    await scene.init();
    setLoadingProgress(92, "启动港口调度引擎与栈式任务系统");
    const sim = new PortSim(worldConfig, { demo: true });
    state.engine = sim;
    scene.resetActors(sim);
    scene.setCameraPreset("overview", 0.01);
    state.snapshot = sim.getSnapshot();
    renderAll();
    initChat();
    updateAIBadge();
    setLoadingProgress(98, "校准界面与智能调度通道");
    await checkAIServer().then((h) => {
      state.aiServerChecked = true;
      state.envKey = Boolean(h.envKeyConfigured);
      updateAIBadge();
    });
    finishLoading();
    // Give shaders / texture upload / first shadow pass time to settle before
    // judging frame rate (otherwise start-up hitches cause a false downgrade).
    state.autoTuneAfter = performance.now() + 4200;
    state.autoWindow = 3;
    state.lastTickerAt = performance.now();
    requestAnimationFrame(frame);
    // expose for acceptance tests and console debugging
    window.__app = {
      sim,
      scene,
      state,
      functions: { selectActor, submitBillFromText, submitBillWithAI, handleBillSubmit, sendChat, resetScenario, applyLightPreset, setCameraPreset },
    };
  } catch (err) {
    showLoadingError(err);
  }
}

// ------------------------------------------------------------------ frame loop
function frame(now) {
  const prev = state._lastFrame || now;
  const dtReal = Math.min(0.12, Math.max(0, (now - prev) / 1000));
  state._lastFrame = now;
  state.frames++;
  // A frame longer than ~1.5 vsync intervals is perceived as a stutter; track
  // it separately from the FPS average so "自动" can react to uneven delivery.
  if (dtReal > 0.0235) state._slowFrames++;
  if (now - state.lastFpsUpdate > 600) {
    state.fps = Math.round((state.frames * 1000) / (now - state.lastFpsUpdate));
    const slowPct = state.frames > 0 ? state._slowFrames / state.frames : 0;
    state.slowPct = slowPct;
    state._slowFrames = 0;
    state.frames = 0;
    state.lastFpsUpdate = now;
    const fpsEl = $("fps");
    if (fpsEl) fpsEl.textContent = state.fps + " FPS";
    const stat = $("stat-info");
    if (stat && state.scene?.renderer) {
      const info = state.scene.renderer.info.render;
      stat.textContent = `CALL ${info.calls} · TRI ${(info.triangles / 1000).toFixed(1)}k`;
    }
    notePerformance(state.fps, slowPct);
  }
  if (state.engine && state.scene) {
    let remaining = state.paused ? 0 : dtReal * state.speed;
    let steps = 0;
    while (remaining > 1e-6 && steps < 8) {
      const step = Math.min(0.5, remaining);
      state.engine.tick(step);
      remaining -= step;
      steps++;
    }
    state.scene.update(state.engine, state.paused ? 0 : dtReal * state.speed, dtReal);
  }
  if (state.booted && state.aiSettings.autoPatrol && state.engine && !state.paused && !state.chatBusy && !state.billBusy) {
    if (now - state.autoPatrolAt > 60000 && document.visibilityState !== "hidden") {
      state.autoPatrolAt = now;
      runAutoPatrol();
    }
  }
  requestAnimationFrame(frame);
}

function notePerformance(fps, slowPct = 0) {
  if (!state.booted || state.paused || !state.scene) return;
  const tuningLow = state.autoLowTuning && state.qualityMode === "low";
  if (!tuningLow && (state.autoQuality || state.qualityMode !== "auto")) return;
  if (!(fps > 0) || document.visibilityState === "hidden") return;
  const now = performance.now();
  if (now < state.autoTuneAfter || now < state.autoCooldownUntil) return;
  state.perfSamples.push({ fps, slow: slowPct });
  if (state.perfSamples.length < (state.autoWindow || 3)) return;
  const avg = state.perfSamples.reduce((a, b) => a + b.fps, 0) / state.perfSamples.length;
  const avgSlow = state.perfSamples.reduce((a, b) => a + b.slow, 0) / state.perfSamples.length;
  state.perfSamples = [];
  const smooth = (avg >= 57 && avgSlow <= 0.05) || (avg >= 53 && avgSlow <= 0.02);
  const qb = $("btn-quality");
  if (tuningLow) {
    if (smooth) {
      state.autoSlowStrikes = 0;
      return;
    }
    // Already in shadow-less performance mode; keep trading resolution only
    // while the GPU is under external pressure.
    if (state.autoLowStage < AUTO_LOW_SCALES.length - 1) {
      state.autoLowStage++;
      const sc = AUTO_LOW_SCALES[state.autoLowStage];
      state.scene.setLowRenderScale(sc);
      state.autoCooldownUntil = now + 900;
      state.autoTuneAfter = now + 900;
      if (qb) qb.title = `画质模式 · 性能（自动降级 · 当前 ${Math.round(sc * 100)}% 渲染比例）`;
    }
    return;
  }
  // Comfortable: high average AND even frame pacing. A 55 FPS average with 6%
  // dropped frames still shows visible micro-stutter, so step down in that case.
  if (smooth) {
    state.autoSlowStrikes = 0;
    return;
  }
  // At the base stage, require two consecutive bad windows before stepping
  // down. A single transient (GC, a background tab, a screenshot) should not
  // permanently reduce sharpness; a genuinely slow view (<40 FPS) reacts at once.
  if (state.autoStage === 0 && avg >= 40 && state.autoSlowStrikes < 1) {
    state.autoSlowStrikes = 1;
    state.autoCooldownUntil = now + 450;
    state.autoTuneAfter = now + 450;
    return;
  }
  state.autoSlowStrikes = 0;
  // Very slow even at base resolution: no point stepping resolution down slowly.
  if (avg < 24 || state.autoStage >= AUTO_SCALES.length - 1) {
    autoFallbackLow();
    return;
  }
  // First line of defence: keep shadows, trade a little render resolution.
  state.autoStage++;
  state.autoScale = AUTO_SCALES[state.autoStage];
  state.scene.setAutoRenderScale(state.autoScale);
  state.autoCooldownUntil = now + 900;
  state.autoTuneAfter = now + 900;
  if (qb) qb.title = `画质模式 · 自动（当前渲染比例 ${Math.round(state.autoScale * 100)}%）`;
}

function autoFallbackLow() {
  state.qualityMode = "low";
  state.autoQuality = true;
  state.autoLowTuning = true;
  state.autoLowStage = 0;
  state.perfSamples = [];
  state.autoSlowStrikes = 0;
  state.autoWindow = 2;
  state.scene.setQuality("low");
  state.autoCooldownUntil = 0;
  state.autoTuneAfter = performance.now() + 1300;
  const qb = $("btn-quality");
  if (qb) {
    qb.textContent = "画质 · 性能（自动）";
    qb.title = "画质模式 · 性能（自动降级：关闭阴影；必要时继续降低渲染比例）";
  }
  toast("检测到当前设备帧率偏低，已自动切换到性能画质；点击右上角「画质」可切回自动/高画质。", "warn");
}

function resetAutoForView(fast = true) {
  if (!state.scene) return;
  const now = performance.now();
  if (state.autoLowTuning) {
    // Leaving a heavy view: retry full auto (shadows + base resolution) instead
    // of staying stuck in performance mode for the rest of the session.
    state.autoLowTuning = false;
    state.autoLowStage = 0;
    state.autoQuality = false;
    state.qualityMode = "auto";
    state.autoStage = 0;
    state.autoScale = 1;
    state.perfSamples = [];
    state.autoCooldownUntil = 0;
    state.autoSlowStrikes = 0;
    state.autoWindow = fast ? 2 : 3;
    state.autoTuneAfter = now + (fast ? 1300 : 2400);
    state.scene.setQuality("high", { auto: true });
    const qb = $("btn-quality");
    if (qb) {
      qb.textContent = "画质 · 自动";
      qb.title = "画质模式 · 自动（按帧率自适应渲染比例，必要时关闭阴影）";
    }
    return;
  }
  if (state.qualityMode !== "auto" || state.autoQuality) return;
  state.autoStage = 0;
  state.autoScale = 1;
  state.perfSamples = [];
  state.autoCooldownUntil = 0;
  state.autoSlowStrikes = 0;
  state.autoWindow = fast ? 2 : 3;
  state.autoTuneAfter = now + (fast ? 1300 : 2400);
  state.scene.setAutoRenderScale(1);
  const qb = $("btn-quality");
  if (qb) qb.title = "画质模式 · 自动（按帧率自适应渲染比例，必要时关闭阴影）";
}

// ------------------------------------------------------------------ periodic UI
function renderAll() {
  const sim = state.engine;
  if (!sim) return;
  const snap = sim.getSnapshot();
  state.snapshot = snap;
  renderClock(snap);
  renderKpis(snap);
  if (state.tab === 'monitor') renderMonitor(snap, worldConfig, esc);
  updateShipList(snap.ships);
  if (state.tab === "yard") {
    updateYardList(snap.yards);
    updateEquipmentList(snap);
  }
  updateBillsTicker(snap);
  renderInspector(snap);
}

let lastUiRender = 0;
setInterval(() => {
  if (!state.engine || document.visibilityState === "hidden") return;
  renderAll();
}, 260);

function renderClock(snap) {
  const clock = $("sim-clock");
  if (clock) clock.textContent = snap.clock;
  const hour = Math.floor((snap.time % 86400) / 3600);
  const shift = $("sim-shift");
  if (shift) shift.textContent = hour >= 6 && hour < 14 ? "早班" : hour >= 14 && hour < 22 ? "中班" : "夜班";
  const speedLabel = $("sim-speed-label");
  if (speedLabel) speedLabel.textContent = state.paused ? "已暂停" : `×${state.speed}`;
  $("shift-tag").textContent = `列车 ${snap.kpis.activeTrain} 列 · 受煤坑 ${snap.kpis.activeHoppers} 处`;
  $("viewport-caption").classList.toggle("paused",state.paused);
  const vp = $("vp-status");
  if (vp) vp.textContent = state.paused ? "仿真已暂停" : `仿真运行 ×${state.speed}`;
  document.querySelectorAll("#speed-group button").forEach((b) => b.classList.toggle("active", Number(b.dataset.speed) === state.speed));
  const btn = $("btn-pause");
  if (btn) {
    btn.classList.toggle("paused", state.paused);
    btn.querySelector(".pause-glyph").textContent = state.paused ? "▶" : "❚❚";
    const lbl = $("pause-label");
    if (lbl) lbl.textContent = state.paused ? "继续" : "暂停";
  }
}

function renderKpis(snap) {
  const k = snap.kpis;
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  set("kpi-ships", k.shipsInPort);
  set("kpi-ships-sub", `装船 ${k.shipsLoading} · 进港待泊 ${k.shipsInbound}`);
  set("kpi-progress", Math.round(k.loadingProgress * 100));
  set("kpi-progress-sub", `装船 ${snap.loaders.filter(l => l.transfer.running).length} 台运行`);
  set("kpi-loaded", fmtInt(k.todayLoaded));
  set("kpi-stock", fmtInt(k.stockTotal));
  set("kpi-trucks", k.trucksActive);
  set("kpi-trucks-sub", `已出场 ${k.trucksDone} / 计划 ${k.trucksTotal}`);
  set("kpi-stack", k.stackDepth);
}

// ------------------------------------------------------------------ ship list
const shipEls = new Map();
function updateShipList(ships) {
  const host = $("ship-list");
  if (!host) return;
  const active = ships.filter(s => showShip(s.status, $("ship-filter").value));
  $("vessel-count").textContent = active.length;
  host.classList.toggle("empty", !active.length);
  const ids = new Set(active.map((s) => s.id));
  for (const [id, rec] of shipEls) {
    if (!ids.has(id)) { rec.el.remove(); shipEls.delete(id); }
  }
  for (const s of active) {
    let rec = shipEls.get(s.id);
    if (!rec) {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "ship-item";
      el.addEventListener("click", () => selectActor(`ship:${s.id}`));
      rec = { el, sig: null, bar: null };
      shipEls.set(s.id, rec);
    }
    const stopped = state.snapshot.loaders.find(l => l.shipId === s.id)?.transfer.stopped;
    const sig = [stopped,s.name, s.alias, s.status, s.coalType, s.demand, s.plannedBerth, s.plannedLoader, s.arriveClock, s.plannedStartClock, s.waitingMaterial, s.paused, s.tag, s.cargoStack.map((l) => l.yardId).join(",")].join("|");
    if (rec.sig !== sig) {
      const status = s.waitingMaterial ? "待料" : stopped || s.paused ? "已暂停" : s.statusLabel;
      rec.el.innerHTML = `
        <div class="ship-head"><span class="ship-name"><b>${esc(s.alias)}</b>${esc(s.name)}</span><span class="status-pill ${stopped || s.paused || s.waitingMaterial ? "hold" : esc(s.status)}">${esc(status)}</span></div>
        <div class="ship-meta"><span>${esc(s.plannedBerth || "-")} · ${esc(s.plannedLoader || "-")} · ${esc(s.coalType)}</span><span class="tonnage"></span></div>
        <div class="ship-progress"><i></i></div>`;
      rec.bar = rec.el.querySelector(".ship-progress i");
      rec.tons = rec.el.querySelector(".tonnage");
      rec.sig = sig;
    }
    rec.el.className = "ship-item status-" + s.status + (state.selected === `ship:${s.id}` ? " selected" : "");
    rec.tons.textContent = s.status === "scheduled" ? `${s.arriveClock} 到港` : `${fmtInt(s.loadedTons)} / ${fmtInt(s.demand)} t`;
    if (rec.bar) rec.bar.style.width = Math.round(clamp(s.progress, 0, 1) * 100) + "%";
  }
  // Only touch the DOM order when it actually changes; moving nodes every UI
  // tick causes needless reflow and can swallow click events mid-operation.
  const order = active.map((s) => s.id).join(",");
  if (host.dataset.order !== order) {
    for (const s of active) {
      const rec = shipEls.get(s.id);
      if (rec) host.appendChild(rec.el);
    }
    host.dataset.order = order;
  }
}

// ------------------------------------------------------------------ yard / equipment
function updateYardList(yards) {
  const host = $("yard-list");
  if (!host) return;
  const key = yards.map(y => [y.id,y.coalType,y.stock,y.reserved,y.received].join(':')).join('|');
  if (host.dataset.key === key) return;
  host.dataset.key = key;
  const html = yards
    .map((y) => {
      const pct = clamp(Math.round(y.percent * 100), 0, 100);
      return `<button data-yard="${esc(y.id)}" class="yard-card ${y.available < 600 ? "low" : ""}">
        <div class="yard-card-head"><span class="yard-id">${esc(y.id)}</span><span class="yard-coal">${esc(y.coalType)}</span></div>
        <div class="yard-stock">${fmtInt(y.stock)}<small>t · 可用 ${fmtInt(y.available)}</small></div>
        <div class="yard-meta">已占 ${fmtInt(y.reserved)}t · 累计入库 ${fmtInt(y.received)}t</div>
        <div class="yard-bar"><i style="width:${pct}%"></i></div>
      </button>`;
    })
    .join("");
  const tmp = document.createElement("template");
  tmp.innerHTML = html;
  if (host.childElementCount !== yards.length) host.replaceChildren(tmp.content);
  else Array.from(tmp.content.children).forEach((n, i) => {
    const el = host.children[i];
    el.className = n.className;
    if (el.innerHTML !== n.innerHTML) el.replaceChildren(...n.childNodes);
  });
}

const equipEls = new Map();
function updateEquipmentList(snap) {
  const host = $("equipment-list");
  if (!host) return;
  const items = [];
  for (const l of snap.loaders) {
    const ship = l.shipId ? snap.ships.find((s) => s.id === l.shipId) : null;
    items.push({ id: `loader:${l.id}`, name: l.id, desc: `装船机 · ${ship ? `${ship.alias} ${ship.name}` : "待命"}`, state: l.transfer.label, cls: l.transfer.stopped ? "paused" : l.state !== "idle" ? "active" : "" });
  }
  for (const s of snap.stackers) {
    items.push({ id: `stacker:${s.id}`, name: s.id, desc: `斗轮堆取料机 · ${s.yards.join("/")}`, state: s.operation, cls: s.paused ? "paused" : s.active ? "active" : "" });
  }
  for (const g of snap.gantries) {
    items.push({ id: `gantry:${g.id}`, name: g.id, desc: `轨道吊 · 集装箱堆场`, state: "自动", cls: "" });
  }
  const ids = new Set(items.map((i) => i.id));
  for (const [id, rec] of equipEls) if (!ids.has(id)) { rec.el.remove(); equipEls.delete(id); }
  for (const item of items) {
    let rec = equipEls.get(item.id);
    if (!rec) {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "equip-row";
      el.addEventListener("click", () => selectActor(item.id));
      const name = document.createElement("span");
      name.className = "equip-name";
      const desc = document.createElement("span");
      desc.className = "equip-desc";
      const st = document.createElement("span");
      st.className = "equip-state";
      el.append(name, desc, st);
      rec = { el, name, desc, st };
      equipEls.set(item.id, rec);
      host.appendChild(el);
    }
    rec.name.textContent = item.name;
    rec.desc.textContent = item.desc;
    rec.st.textContent = item.state;
    rec.st.className = "equip-state " + item.cls;
    rec.el.classList.toggle("selected", state.selected === item.id);
  }
}

function updateBillsTicker(snap) {
  const latest = snap.logs[snap.logs.length - 1];
  if (latest) {
    const el = $("left-latest");
    if (el) el.textContent = `${latest.clock} ${latest.message}`;
  }
  const now = performance.now();
  if (latest && (latest.message !== state.lastTickerText) && now - state.lastTickerAt > 1700) {
    const track = $("log-ticker");
    if (track) {
      track.textContent = `${latest.clock} · ${latest.message}`;
      track.style.animation = "none";
      void track.offsetWidth;
      track.style.animation = "";
    }
    state.lastTickerText = latest.message;
    state.lastTickerAt = now;
  }
}

// ------------------------------------------------------------------ selection & inspector
function findActor(snap, id) {
  if (!id) return null;
  const [kind, ...rest] = id.split(":");
  const key = rest.join(":");
  if (kind === "ship") return snap.ships.find((x) => x.id === key);
  if (kind === "truck") return snap.trucks.find((x) => x.id === key);
  if (kind === "train") return snap.trains.find((x) => x.id === key);
  if (kind === "worker") return snap.workers.find((x) => x.id === key);
  if (kind === "loader") return snap.loaders.find((x) => x.id === key);
  if (kind === "stacker") return snap.stackers.find((x) => x.id === key);
  if (kind === "gantry") return snap.gantries.find((x) => x.id === key);
  return null;
}

function selectActor(id, opts = {}) {
  if (!id) {
    state.selected = null;
    if (state.scene) state.scene.setSelection(null);
    const ins = $("inspector");
    if (ins) ins.classList.add("hidden");
    document.querySelectorAll(".ship-item.selected").forEach((el) => el.classList.remove("selected"));
    document.querySelectorAll(".equip-row.selected").forEach((el) => el.classList.remove("selected"));
    return;
  }
  if (!state.engine) return;
  const snap = state.engine.getSnapshot();
  const actor = findActor(snap, id);
  if (!actor) return;
  state.selected = id;
  $("app").removeAttribute("data-drawer");
  state.inspectorInteracting = false;
  if (state.scene) state.scene.setSelection(id);
  if (opts.fly && state.scene) focusActorById(id);
  renderInspector(snap, true);
  const ins = $("inspector");
  if (ins) ins.classList.remove("hidden");
  updateShipList(snap.ships);
  updateEquipmentList(snap);
}

function statusOf(actor) {
  return actor.paused ? "已暂停" : actor.statusLabel || actor.status || "";
}

function renderInspector(snap, force = false) {
  const ins = $("inspector");
  const body = $("inspector-body");
  if (!ins || !body) return;
  if (!state.selected) { ins.classList.add("hidden"); return; }
  if (state.inspectorInteracting && !force) return;
  const now = performance.now();
  if (!force && now - state.lastInspectorRender < 200) return;
  state.lastInspectorRender = now;
  const actor = findActor(snap, state.selected);
  if (!actor) { selectActor(null); return; }
  const [kind, ...rest] = state.selected.split(":");
  const id = rest.join(":");
  const title = $("inspector-title");
  const kicker = $("inspector-kicker");
  const row = (label, value) => `<div class="insp-row"><span>${esc(label)}</span><span>${esc(value)}</span></div>`;
  let kickerText = "", titleText = "", html = "";
  if (kind === "ship") {
    const s = actor;
    kickerText = "SHIP / 船舶作业对象";
    titleText = `${s.alias} · ${s.name}`;
    const pct = Math.round(clamp(s.progress, 0, 1) * 100);
    html += row("当前状态", s.statusLabel + (s.waitingMaterial ? " · 待料" : "") + (s.paused ? " · 已暂停" : ""));
    html += row("煤种 / 计划", `${s.coalType} · ${fmtInt(s.demand)} t`);
    html += row("已装船", `${fmtInt(s.loadedTons)} t (${pct}%)`);
    html += row("计划到场", s.arriveClock);
    html += row("靠泊窗口", `${s.plannedStartClock} — ${s.plannedEndClock}`);
    html += row("泊位 / 装船机", `${s.plannedBerth || "-"} / ${s.plannedLoader || "-"}`);
    html += row("现场位置", s.visible ? `u ${s.u.toFixed(0)} · v ${s.v.toFixed(0)}` : "未进入场景");
    html += `<div class="insp-progress"><i style="width:${pct}%"></i></div>`;
    if (s.cargoStack.length) {
      html += `<div style="color:#7899a9;font-size:10px">货堆栈（自栈顶向下装船）：</div><div class="insp-lots">${s.cargoStack.slice().reverse().map((l) => `<span class="insp-lot">${esc(l.yardId)} · ${fmtInt(l.tons)}t</span>`).join("")}</div>`;
    }
    const pauseLabel = s.paused ? "恢复装船" : "暂停装船";
    html += `<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${esc(state.selected)}">${pauseLabel}</button><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    if (s.status === "loaded" || s.status === "departing") html = html.replace(pauseLabel, "作业已完成");
    html += `<div class="insp-note">装船批次按 LIFO 顺序从货堆栈弹出；车辆/列车入场可实时补充对应堆场库存。</div>`;
  } else if (kind === "loader") {
    const l = actor;
    const ship = l.shipId ? snap.ships.find((s) => s.id === l.shipId) : null;
    kickerText = "EQUIPMENT / 装船机";
    titleText = `${l.id} 装船机`;
    html += row("状态", l.transfer.label);
    if (l.transfer.yard) html += row("本批煤流", [l.transfer.yard,l.transfer.stacker,l.transfer.line,l.id,l.transfer.berth].join(" → "));
    html += row("当前船舶", ship ? `${ship.alias} ${ship.name}` : "无");
    html += row("走行位置", l.x.toFixed(1) + " m");
    html += row("作业范围", l.zones.join(" / "));
    html += row("控制权", "自动调度 + 人工偏移");
    html += `<div class="slider-row"><span>回转偏移</span><input type="range" min="-1" max="1" step="0.01" value="${Number(l.manualYaw).toFixed(2)}" data-action="loader-yaw" data-id="${esc(l.id)}" /><output>${Number(l.manualYaw).toFixed(2)}</output></div>`;
    html += `<div class="slider-row"><span>俯仰偏移</span><input type="range" min="-0.35" max="0.45" step="0.01" value="${Number(l.manualBoom).toFixed(2)}" data-action="loader-boom" data-id="${esc(l.id)}" /><output>${Number(l.manualBoom).toFixed(2)}</output></div>`;
    html += `<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${esc(state.selected)}">${l.paused ? "恢复设备" : "暂停设备"}</button><button class="insp-btn" data-action="reset-offset" data-id="${esc(state.selected)}">偏移归零</button><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    html += `<div class="insp-note">自动状态下按船舶泊位对位并控制俯仰；滑块用于人工微调模型姿态。暂停会同时冻结装船进度。</div>`;
  } else if (kind === "stacker") {
    const s = actor;
    kickerText = "EQUIPMENT / 堆取料机";
    titleText = `${s.id} 斗轮堆取料机`;
    html += row("状态", s.operation + (s.activeYard ? " · " + s.activeYard : ""));
    html += row("服务堆场", s.yards.join(" / "));
    html += row("走行位置", s.x.toFixed(1) + " m");
    html += row("轨道位置", "v = " + s.v.toFixed(2) + " m");
    html += `<div class="slider-row"><span>回转偏移</span><input type="range" min="-1.4" max="1.4" step="0.01" value="${Number(s.manualYaw).toFixed(2)}" data-action="stacker-yaw" data-id="${esc(s.id)}" /><output>${Number(s.manualYaw).toFixed(2)}</output></div>`;
    html += `<div class="slider-row"><span>俯仰偏移</span><input type="range" min="-0.3" max="0.4" step="0.01" value="${Number(s.manualBoom).toFixed(2)}" data-action="stacker-boom" data-id="${esc(s.id)}" /><output>${Number(s.manualBoom).toFixed(2)}</output></div>`;
    html += `<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${esc(state.selected)}">${s.paused ? "恢复设备" : "暂停设备"}</button><button class="insp-btn" data-action="reset-offset" data-id="${esc(state.selected)}">偏移归零</button><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    html += `<div class="insp-note">暂停设备将停止相应堆场的装船出料。入库仍按受煤坑及翻车机的仿真计划结算。</div>`;
  } else if (kind === "gantry") {
    const g = actor;
    kickerText = "EQUIPMENT / 轨道吊";
    titleText = `${g.id} 集装箱轨道吊`;
    html += row("状态", "自动作业中");
    html += row("作业区域", "集装箱堆场 · 40 m 跨距");
    html += row("走行位置", g.x.toFixed(1) + " m");
    html += `<div class="insp-actions"><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    html += `<div class="insp-note">轨道吊按演示节奏自动完成小车行走与吊具升降，为后方集装箱堆场提供动态背景作业。</div>`;
  } else if (kind === "truck") {
    const t = actor;
    kickerText = "VEHICLE / 运煤卡车";
    titleText = t.plate;
    html += row("当前状态", t.statusLabel + (t.paused ? " · 已暂停" : ""));
    html += row("煤种 / 载重", `${t.coalType} · ${fmtInt(t.tons)} t`);
    html += row("计划到场", t.arriveClock);
    html += row("目标堆场 / 坑位", `${t.plannedYard || "-"} / ${t.hopperId || "-"}`);
    html += row("现场位置", t.visible ? `u ${t.u.toFixed(0)} · v ${t.v.toFixed(0)}` : "未进入场景");
    if (t.status === "unloading") html += row("卸煤进度", Math.round(t.unloadProgress * 100) + "%");
    html += `<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${esc(state.selected)}">${t.paused ? "恢复车辆" : "暂停车辆"}</button><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    html += `<div class="insp-note">车辆进场后按道路网自动行驶；受煤坑排队采用 LIFO 栈式调度，卸完煤后自动出场。</div>`;
  } else if (kind === "train") {
    const t = actor;
    kickerText = "VEHICLE / 铁路列车";
    titleText = t.id; 
    html += row("当前状态", t.statusLabel + (t.paused ? " · 已暂停" : ""));
    html += row("煤种 / 卸煤量", `${t.coalType} · ${fmtInt(t.tons)} t`);
    html += row("计划到场", t.arriveClock);
    html += row("目标堆场", t.plannedYard || "-");
    if (t.status === "unloading") html += row("翻卸进度", `${fmtInt(t.unloadedTons)} / ${fmtInt(t.tons)} t`);
    html += `<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${esc(state.selected)}">${t.paused ? "恢复列车" : "暂停列车"}</button><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    html += `<div class="insp-note">列车经翻车机房卸煤，直接补充对应堆场库存；卸完后沿铁路出场。</div>`;
  } else if (kind === "worker") {
    const w = actor;
    kickerText = "CREW / 现场角色";
    titleText = w.name;
    html += row("岗位", w.role);
    html += row("当前状态", w.status === "walking" ? "步行前往任务点" : w.assigned ? "现场值守" : "待命");
    html += row("任务绑定", w.assigned || "无");
    html += row("现场位置", `u ${w.u.toFixed(0)} · v ${w.v.toFixed(0)}`);
    html += `<div class="insp-actions"><button class="insp-btn" data-action="focus" data-id="${esc(state.selected)}">定位视角</button></div>`;
    html += `<div class="insp-note">系统根据船舶、受煤坑、列车与地磅事件自动派工，角色沿道路/码头步行路线自动前往并值守。</div>`;
  }
  const titleEl = $("inspector-title");
  const kickEl = $("inspector-kicker");
  if (titleEl) titleEl.textContent = titleText;
  if (kickEl) kickEl.textContent = kickerText;
  if (body.innerHTML !== html) body.innerHTML = html;
}

// ------------------------------------------------------------------ chat
function addChatMessage(entry) {
  const host = $("chat-messages");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "msg " + (entry.role === "user" ? "user" : "assistant") + (entry.source === "local" ? " local" : "");
  const who = entry.role === "user" ? "你" : entry.source === "local" ? "本地规则引擎" : entry.source === "ai" ? "DeepSeek Flash" : entry.source === "system" ? "系统" : "调度副驾驶";
  const meta = entry.meta || (entry.role === "user" ? "OPERATOR" : "COPILOT");
  const tools = entry.toolLines && entry.toolLines.length
    ? `<div class="tool-lines">${entry.toolLines.map((l) => `<div class="${l.ok ? "ok" : "fail"}">${esc(l.text)}</div>`).join("")}</div>`
    : "";
  el.innerHTML = `<div class="msg-meta"><b>${esc(who)}</b><span>${esc(meta)}</span></div><div class="msg-body">${nl2br(entry.content || "")}</div>${tools}`;
  host.appendChild(el);
  host.scrollTop = host.scrollHeight;
  return el;
}

function initChat() {
  const host = $("chat-messages");
  if (host) host.innerHTML = "";
  state.chatHistory = [];
  state.chatUI = [];
  addChatMessage({
    role: "assistant",
    source: "local",
    content:
      "你好，我是顺堤河作业区智能调度副驾驶。\n" +
      "你可以直接用一句话告诉我现场发生了什么：改配煤源、船期变化、临时加车、暂停/恢复装船。\n" +
      "系统会先用“规则引擎 + 栈式调度算法”判断；配置 API Key 后由 DeepSeek Flash 参与理解与决策，人工仍可随时在左侧列表或三维场景中干预。",
    meta: "SYSTEM READY · 08:00",
  });
  const hints = $("chat-hints");
  if (hints) {
    hints.innerHTML = "";
    DEMO_CHAT_HINTS.forEach((hint) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chat-hint";
      b.textContent = hint;
      b.addEventListener("click", () => {
        const input = $("chat-input");
        if (input) { input.value = hint; input.focus(); }
      });
      hints.appendChild(b);
    });
  }
}

function aiUsable() {
  return Boolean(state.aiSettings.enabled && (state.aiSettings.apiKey || state.envKey));
}

function updateAIBadge() {
  const badge = $("ai-mode-badge");
  const badgeText = $("ai-badge-text");
  const stripTitle = $("ai-strip-title");
  const stripSub = $("ai-strip-sub");
  const s = state.aiSettings;
  if (!badge || !badgeText) return;
  badge.classList.remove("local", "offline");
  const model = s.model || "deepseek-flash";
  if (!s.enabled) {
    badge.classList.add("local");
    badgeText.textContent = "本地规则引擎";
    if (stripTitle) stripTitle.textContent = "本地规则引擎 + 栈式调度";
    if (stripSub) stripSub.textContent = "可在 API 设置中重新启用 DeepSeek Flash 协同";
  } else if (!aiUsable()) {
    badge.classList.add("local");
    badgeText.textContent = "本地规则引擎";
    if (stripTitle) stripTitle.textContent = "本地规则引擎在线 · 未接入大模型";
    if (stripSub) stripSub.textContent = "点击配置，填入 DeepSeek API Key 后启用 Flash 智能判断";
  } else if (state.aiLastError) {
    badge.classList.add("offline");
    badgeText.textContent = "AI 暂不可用 · 本地规则兜底";
    if (stripTitle) stripTitle.textContent = "DeepSeek Flash 暂不可用";
    if (stripSub) stripSub.textContent = "最近一次调用失败，规则引擎仍在运行；可在 API 设置中测试连接";
  } else {
    badgeText.textContent = `规则引擎 + ${model}`;
    if (stripTitle) stripTitle.textContent = `DeepSeek Flash 协同调度 · ${model}`;
    if (stripSub) stripSub.textContent = state.envKey && !s.apiKey ? "使用服务器环境变量密钥 · 结构化动作直接驱动场景" : "规则引擎先行 · 大模型理解事件 · 人工可随时干预";
  }
  const enabled = Boolean(s.enabled && aiUsable());
  const strip = document.querySelector(".ai-strip");
  if (strip) strip.style.opacity = enabled ? "1" : "0.9";
  updateBillSubmitLabel();
}

function chatToolLines(results, parsedSource = "AI") {
  const lines = [];
  results.forEach((r) => {
    const t = r.action?.type || "action";
    lines.push({ ok: Boolean(r.ok), text: `${r.ok ? "✓" : "✗"} ${t} · ${r.message}` });
  });
  return lines;
}

async function sendChat() {
  const input = $("chat-input");
  if (!input) return;
  const text = input.value.trim();
  if (!text || state.chatBusy || !state.engine) return;
  input.value = "";
  autoGrowChat();
  state.chatBusy = true;
  const sendBtn = $("chat-send");
  if (sendBtn) sendBtn.disabled = true;

  addChatMessage({ role: "user", content: text });
  const historyBefore = state.chatHistory.slice();
  state.chatHistory.push({ role: "user", content: text });
  const thinking = addChatMessage({ role: "assistant", source: "local", content: "正在分析现场事件并生成调度动作…", meta: "THINKING" });
  if (thinking) thinking.classList.add("thinking");

  let reply = "";
  let usedSource = "local";
  let toolLines = [];
  let meta = "LOCAL RULE ENGINE";
  let aiHistoryContent = "";
  try {
    if (state.aiSettings.enabled && aiUsable()) {
      try {
        const messages = buildAIMessages(state.engine, text, historyBefore);
        const res = await askAI(messages, state.aiSettings);
        const parsed = parseAIResponse(res.content);
        const results = state.engine.applyActions(parsed.actions || [], "AI");
        reply = parsed.reply || "已根据现场事件完成调度。";
        toolLines = chatToolLines(results);
        usedSource = "ai";
        meta = `${(res.model || state.aiSettings.model || "deepseek-flash").toUpperCase()} · AI DECISION`;
        state.aiLastError = null;
        aiHistoryContent = reply;
        if (!parsed.parsed) {
          toolLines.push({ ok: true, text: "AI 返回为自然语言，未包含结构化动作" });
        }
      } catch (err) {
        state.aiLastError = String(err?.message || err);
        const local = localChatReply(state.engine, text);
        reply = local.reply;
        toolLines = chatToolLines(local.results);
        toolLines.unshift({ ok: false, text: `AI 调用失败：${state.aiLastError}` });
        toolLines.push({ ok: true, text: "已自动切换本地规则引擎完成处理" });
        usedSource = "local";
        meta = "LOCAL FALLBACK";
        aiHistoryContent = local.reply;
      }
    } else {
      const local = localChatReply(state.engine, text);
      reply = local.reply;
      toolLines = chatToolLines(local.results);
      usedSource = "local";
      meta = "LOCAL RULE ENGINE";
      aiHistoryContent = local.reply;
    }
  } finally {
    if (thinking) thinking.remove();
    state.chatHistory.push({ role: "assistant", content: aiHistoryContent || reply });
    if (state.chatHistory.length > 16) state.chatHistory.splice(0, state.chatHistory.length - 16);
    const el = addChatMessage({ role: "assistant", source: usedSource, content: reply, toolLines, meta });
    state.chatBusy = false;
    if (sendBtn) sendBtn.disabled = false;
    updateAIBadge();
    const t = state.engine.logs[state.engine.logs.length - 1];
    if (t && toolLines.some((l) => l.ok)) {
      const successCount = toolLines.filter((l) => l.ok && !/自然语言/.test(l.text)).length;
      if (successCount > 0) {
        // short toast for successful actions
        const msg = toolLines.find((l) => l.ok && !/自然语言|切换本地/.test(l.text));
        if (msg) toast(msg.text, "ok");
      }
    }
    // If the selected object's state changed, inspector will refresh on the periodic tick.
  }
}

async function runAutoPatrol() {
  if (!state.engine || state.chatBusy || !aiUsable() || !state.aiSettings.autoPatrol) return;
  state.chatBusy = true;
  try {
    const prompt =
      "自动巡检：请快速检查当前港口作业状态，判断是否存在船舶待料、装船机/泊位冲突、车辆/列车严重积压或明显可优化项。没有必要时 actions 为空；如有必要，给出最少且安全的 actions。";
    const messages = buildAIMessages(state.engine, prompt, []);
    const res = await askAI(messages, state.aiSettings);
    const parsed = parseAIResponse(res.content);
    const results = state.engine.applyActions(parsed.actions || [], "AI");
    const toolLines = chatToolLines(results);
    state.aiLastError = null;
    addChatMessage({ role: "assistant", source: "ai", content: parsed.reply || "自动巡检完成。", toolLines, meta: "AUTO PATROL · DEEPSEEK FLASH" });
    if (results.some((r) => r.ok)) {
      toast("AI 自动巡检已调整调度：" + results.filter((r) => r.ok).map((r) => r.action?.type).join(" / "), "ok");
    }
  } catch (err) {
    state.aiLastError = String(err?.message || err);
    updateAIBadge();
    addChatMessage({ role: "assistant", source: "local", content: "自动巡检调用失败，仍按本地规则运行。", meta: "AUTO PATROL · FAILED", toolLines: [{ ok: false, text: state.aiLastError }] });
  } finally {
    state.chatBusy = false;
  }
}

function autoGrowChat() {
  const input = $("chat-input");
  if (!input) return;
  input.style.height = "auto";
  input.style.height = Math.min(98, Math.max(40, input.scrollHeight)) + "px";
}

// ------------------------------------------------------------------ bills
function planSummaryHtml(res) {
  const p = res.plan;
  if (!p) return "";
  const group = (title, lines) => `<div class="plan-group"><b>${title}</b>${lines || '<span class="plan-line">无</span>'}</div>`;
  const shipLines = p.ships.map((s) => `<span class="plan-line">◈ <b>${esc(s.alias)} ${esc(s.name)}</b> ${esc(s.coalType)} ${fmtInt(s.tons)}t · ${esc(s.arriveClock)} 到场 → ${esc(s.berth)}/${esc(s.loader)}，预计 ${esc(s.startClock)} 靠泊 · 煤源 ${esc((s.lots || []).map((l) => `${l.yardId}:${Math.round(l.tons)}t`).join(" + ") || "待补")}</span>`).join("");
  const truckLines = p.trucks.map((t) => `<span class="plan-line">▸ ${esc(t.plate)} ${esc(t.arriveClock)} 到场 · ${esc(t.coalType)} ${fmtInt(t.tons)}t → ${esc(t.yard || "待定")} / ${esc(t.hopper || "-")}</span>`).join("");
  const trainLines = p.trains.map((t) => `<span class="plan-line">▤ ${esc(t.id)} ${esc(t.arriveClock)} 到场 · ${esc(t.coalType)} ${fmtInt(t.tons)}t → ${esc(t.yard || "待定")}</span>`).join("");
  return group("船舶排程", shipLines) + group("车辆排程", truckLines) + group("列车排程", trainLines);
}

function submitBillFromText(text) {
  if (!state.engine) return { ok: false, errors: ["引擎未就绪"] };
  const parsed = parseBillText(text, state.engine.now);
  const resultEl = $("bill-result");
  if (!parsed.ok) {
    if (resultEl) {
      resultEl.classList.remove("empty");
      resultEl.innerHTML = `<div class="plan-title">账单校验未通过</div>${parsed.errors.map((e) => `<span class="plan-line err">✗ ${esc(e)}</span>`).join("")}`;
    }
    toast("账单格式有误，请检查黄色提示", "err");
    return parsed;
  }
  const normalized = { ...parsed.bill, __normalized: true };
  const res = state.engine.submitBill(normalized, {});
  if (resultEl) {
    resultEl.classList.remove("empty");
    if (!res.ok) {
      resultEl.innerHTML = `<div class="plan-title">排程失败</div>${res.errors.map((e) => `<span class="plan-line err">✗ ${esc(e)}</span>`).join("")}`;
      toast("排程失败：" + res.errors[0], "err");
    } else {
      const warn = (parsed.warnings || []).concat(res.warnings || []);
      resultEl.innerHTML =
        `<div class="plan-title">✓ 已接收账单「${esc(parsed.bill.title)}」并完成自动排程</div>` +
        warn.map((w) => `<span class="plan-line warn">△ ${esc(w)}</span>`).join("") +
        planSummaryHtml(res) +
        `<span class="plan-line ok">计划已写入调度栈，到点自动执行；可在“调度对话”中继续用事件调整。</span>`;
      toast(`账单已排程：船 ${res.plan.ships.length} / 车 ${res.plan.trucks.length} / 列车 ${res.plan.trains.length}`, "ok");
    }
  }
  return res;
}

// ------------------------------------------------------------------ AI bill dispatch
// "AI 全权调度": the model picks the resources (berth for each ship, target yard
// for each truck/train); the deterministic engine validates them, derives the
// loader/hopper, computes every timestamp and writes the LIFO stacks.
function decisionList(value) {
  if (Array.isArray(value)) return value.filter((d) => d && typeof d === "object");
  if (value && typeof value === "object") {
    return Object.entries(value).map(([id, v]) => (v && typeof v === "object" ? { id, ...v } : { id, value: v }));
  }
  return [];
}

function pickDecisionValue(d, keys) {
  for (const k of keys) {
    if (d[k] != null && d[k] !== "") return String(d[k]).trim().toUpperCase();
  }
  return "";
}

function applyAIDispatchDecisions(bill, action) {
  const engine = state.engine;
  const lines = [];
  const rejected = [];
  let aiApplied = 0;
  let autoCount = 0;
  const shipDecisions = decisionList(action.ships);
  const truckDecisions = decisionList(action.trucks);
  const trainDecisions = decisionList(action.trains);
  const coveredShips = new Set();
  const coveredTrucks = new Set();
  const coveredTrains = new Set();

  const shipById = new Map((bill.ships || []).map((s) => [s.id, s]));
  for (const d of shipDecisions) {
    const id = String(d.id || "").trim();
    const ship = shipById.get(id);
    if (!ship) { rejected.push(`未知船舶 ${id || "?"}`); continue; }
    const berth = pickDecisionValue(d, ["berth", "berthId", "value"]);
    if (!/^B[1-9]$/.test(berth) || !engine.berthX[berth]) {
      rejected.push(`${ship.alias || ship.name} 的泊位 ${berth || "（空）"} 无效`);
      continue;
    }
    ship.berth = berth;
    coveredShips.add(id);
    const loader = engine.berthLoader[berth];
    lines.push(`船 · ${ship.alias || ship.name} → ${berth} 泊位（${loader} 装船机）`);
    aiApplied++;
  }
  for (const s of bill.ships || []) {
    if (coveredShips.has(s.id)) continue;
    autoCount++;
    lines.push(`船 · ${s.alias || s.name} → 自动分配泊位/装船机`);
  }

  const truckById = new Map((bill.trucks || []).map((t) => [t.id, t]));
  for (const d of truckDecisions) {
    const id = String(d.id || "").trim();
    const truck = truckById.get(id);
    if (!truck) { rejected.push(`未知车辆 ${id || "?"}`); continue; }
    let yardId = pickDecisionValue(d, ["yard", "target", "yardId", "value"]);
    let yard = /^Y\d{1,2}$/.test(yardId) ? engine.yardById.get(yardId) : null;
    // Tolerate models that return a hopper id instead of a yard id.
    if (!yard) {
      const hopperId = pickDecisionValue(d, ["hopper", "hopperId"]);
      if (/^H[1-4]$/.test(hopperId)) {
        const candidates = engine.yards.filter((y) => y.coalType === truck.coalType && engine.lineHopper[y.line] === hopperId);
        candidates.sort((a, b) => (b.stock - b.reserved) - (a.stock - a.reserved));
        if (candidates.length) yard = candidates[0];
      }
    }
    if (!yard || yard.coalType !== truck.coalType) {
      rejected.push(`${truck.plate || id} 的目标堆场 ${yardId || "（空）"} 无效或与${truck.coalType}不符`);
      continue;
    }
    truck.target = yard.id;
    coveredTrucks.add(id);
    const hopper = engine.lineHopper[yard.line];
    lines.push(`车 · ${truck.plate || id}（${truck.coalType}）→ ${yard.id} 堆场 / ${hopper} 受煤坑`);
    aiApplied++;
  }
  for (const t of bill.trucks || []) {
    if (coveredTrucks.has(t.id)) continue;
    autoCount++;
    lines.push(`车 · ${t.plate || t.id} → 自动分配堆场/受煤坑`);
  }

  const trainById = new Map((bill.trains || []).map((t) => [t.id, t]));
  for (const d of trainDecisions) {
    const id = String(d.id || "").trim();
    const train = trainById.get(id);
    if (!train) { rejected.push(`未知列车 ${id || "?"}`); continue; }
    const yardId = pickDecisionValue(d, ["target", "yard", "yardId", "value"]);
    const yard = /^Y\d{1,2}$/.test(yardId) ? engine.yardById.get(yardId) : null;
    if (!yard || yard.coalType !== train.coalType) {
      rejected.push(`列车 ${id} 的目标堆场 ${yardId || "（空）"} 无效或与${train.coalType}不符`);
      continue;
    }
    train.target = yard.id;
    coveredTrains.add(id);
    lines.push(`列 · ${train.id}（${train.coalType}）→ ${yard.id} 堆场翻卸`);
    aiApplied++;
  }
  for (const t of bill.trains || []) {
    if (coveredTrains.has(t.id)) continue;
    autoCount++;
    lines.push(`列 · ${t.id} → 自动分配卸煤堆场`);
  }

  return { lines, rejected, aiApplied, autoCount };
}

async function submitBillWithAI(text) {
  if (!state.engine || state.billBusy) return { ok: false, errors: ["引擎忙碌或未就绪"], plan: null };
  const parsed = parseBillText(text, state.engine.now);
  const resultEl = $("bill-result");
  const btn = $("bill-submit");
  if (!parsed.ok) {
    if (resultEl) {
      resultEl.classList.remove("empty");
      resultEl.innerHTML = `<div class="plan-title">账单校验未通过</div>${parsed.errors.map((e) => `<span class="plan-line err">✗ ${esc(e)}</span>`).join("")}`;
    }
    toast("账单格式有误，请检查提示", "err");
    return parsed;
  }
  state.billBusy = true;
  if (btn) btn.disabled = true;
  if (resultEl) {
    resultEl.classList.remove("empty");
    resultEl.innerHTML =
      `<div class="plan-title">DeepSeek Flash 正在通过 API 全权调度…</div>` +
      `<span class="plan-line">已读取账单：船 ${parsed.bill.ships.length} / 车 ${parsed.bill.trucks.length} / 列车 ${parsed.bill.trains.length}；模型正在分配泊位、目标堆场与受煤坑…</span>`;
  }
  try {
    const messages = buildBillDispatchMessages(state.engine, parsed.bill);
    const res = await askAI(messages, state.aiSettings);
    const ai = parseAIResponse(res.content);
    const dispatchAction = (ai.actions || []).find((a) => a && a.type === "dispatch_bill");
    if (!dispatchAction) throw new Error("模型未返回 dispatch_bill 调度决策");
    const merged = applyAIDispatchDecisions(parsed.bill, dispatchAction);
    const submit = state.engine.submitBill({ ...parsed.bill, __normalized: true }, {});
    if (!submit.ok) {
      if (resultEl) {
        resultEl.innerHTML = `<div class="plan-title">排程失败（AI 决策已返回，但引擎校验未通过）</div>${submit.errors.map((e) => `<span class="plan-line err">✗ ${esc(e)}</span>`).join("")}`;
      }
      toast("排程失败：" + submit.errors[0], "err");
      return submit;
    }
    state.aiLastError = null;
    updateAIBadge();
    const model = res.model || state.aiSettings.model || "deepseek-flash";
    const warn = (parsed.warnings || [])
      .concat(submit.warnings || [])
      .concat(merged.rejected.map((r) => `AI 决策未采用：${r}（已自动补位）`));
    const decisionHtml = merged.lines
      .map((l) => `<span class="plan-line ${/自动分配/.test(l) ? "warn" : "ok"}">${/自动分配/.test(l) ? "△" : "✓"} ${esc(l)}</span>`)
      .join("");
    if (resultEl) {
      resultEl.innerHTML =
        `<div class="plan-title">✓ ${esc(model)} 已通过 API 全权调度账单「${esc(parsed.bill.title)}」</div>` +
        `<div class="bill-ai-reply">${nl2br(ai.reply || "已完成船/车/列资源分配。")}</div>` +
        `<div class="plan-group"><b>AI 分配决策（${merged.aiApplied} 项由模型指定${merged.autoCount ? `，${merged.autoCount} 项自动补位` : ""}）</b>${decisionHtml}</div>` +
        warn.map((w) => `<span class="plan-line warn">△ ${esc(w)}</span>`).join("") +
        planSummaryHtml(submit) +
        `<span class="plan-line ok">模型只负责“选资源”，引擎负责“算时刻、留窗口、排 LIFO 队列”；结果已写入作业栈并开始调度。</span>`;
    }
    state.engine.log(
      "plan",
      `AI 全权调度（${model}）：船 ${submit.plan.ships.length} / 车 ${submit.plan.trucks.length} / 列车 ${submit.plan.trains.length}，模型决策 ${merged.aiApplied} 项`,
    );
    addChatMessage({
      role: "assistant",
      source: "ai",
      content: ai.reply || "已完成账单全权调度。",
      toolLines: merged.lines.map((l) => ({ ok: true, text: l })),
      meta: `AI DISPATCH · BILL · ${model.toUpperCase()}`,
    });
    state.chatHistory.push({ role: "user", content: `【AI 全权调度账单】${parsed.bill.title}` }, { role: "assistant", content: ai.reply || "已完成全权调度" });
    if (state.chatHistory.length > 16) state.chatHistory.splice(0, state.chatHistory.length - 16);
    toast(`AI 全权调度完成：船 ${submit.plan.ships.length} / 车 ${submit.plan.trucks.length} / 列车 ${submit.plan.trains.length}`, "ok");
    renderAll();
    return submit;
  } catch (err) {
    state.aiLastError = String(err?.message || err);
    updateAIBadge();
    const local = submitBillFromText(text);
    if (resultEl && local?.ok) {
      resultEl.insertAdjacentHTML(
        "afterbegin",
        `<div class="bill-ai-reply" style="border-left-color:#ff6b70;background:rgba(255,107,112,.08);color:#992a32">AI 全权调度失败：${esc(state.aiLastError)}<br/>已自动回退本地规则排程（泊位/堆场仍由引擎自动分配）。</div>`,
      );
    }
    addChatMessage({
      role: "assistant",
      source: "local",
      content: "AI 全权调度失败，已回退本地规则完成排程。",
      meta: "AI DISPATCH · FALLBACK",
      toolLines: [{ ok: false, text: state.aiLastError }],
    });
    toast("AI 调度失败，已回退本地规则", "warn");
    return local;
  } finally {
    state.billBusy = false;
    if (btn) btn.disabled = false;
  }
}

function updateBillSubmitLabel() {
  const btn = $("bill-submit");
  if (!btn) return;
  const wantsAI = Boolean($("bill-use-ai")?.checked);
  const withAI = wantsAI && aiUsable();
  btn.innerHTML = withAI ? 'AI 全权调度并排程 <span>→</span>' : '解析并自动排程 <span>→</span>';
  btn.title = withAI
    ? "将账单发送给 DeepSeek Flash 分配泊位/堆场，再由引擎校验排程"
    : "使用本地规则自动排程；配置 API Key 并勾选 AI 全权调度后由模型决策";
}

async function handleBillSubmit() {
  const ta = $("bill-textarea");
  if (!ta || !state.engine || state.billBusy) return;
  const text = ta.value;
  const wantsAI = Boolean($("bill-use-ai")?.checked);
  if (!wantsAI) {
    submitBillFromText(text);
    return;
  }
  if (!state.aiSettings.enabled || !aiUsable()) {
    const reason = !state.aiSettings.enabled ? "AI 协同已关闭" : "未配置 DeepSeek API Key";
    const res = submitBillFromText(text);
    if (res?.ok) {
      const resultEl = $("bill-result");
      if (resultEl) {
        resultEl.insertAdjacentHTML(
          "beforeend",
          `<span class="plan-line warn">△ ${esc(reason)}：本次已按本地规则自动排程（泊位/堆场由引擎自动分配）；在「API 设置」配置 Key 后，可由 DeepSeek Flash 全权决策。</span>`,
        );
      }
      toast(`${reason}，已回退本地规则排程`, "warn");
    }
    return;
  }
  await submitBillWithAI(text);
}

// ------------------------------------------------------------------ reset
function resetScenario() {
  if (!state.engine || !state.scene) return;
  state.engine.reset({ demo: true });
  state.scene.resetActors(state.engine);
  state.selected = null;
  state.scene.setSelection(null);
  state.inspectorInteracting = false;
  state.chatBusy = false;
  state.billBusy = false;
  state.aiLastError = null;
  state.paused = false;
  state.autoPatrolAt = performance.now();
  state.perfSamples = [];
  state.autoTuneAfter = performance.now() + 2400;
  resetAutoForView(false);
  const ins = $("inspector");
  if (ins) ins.classList.add("hidden");
  initChat();
  const resultEl = $("bill-result");
  if (resultEl) {
    resultEl.classList.add("empty");
    resultEl.textContent = "等待提交账单。默认「AI 全权调度」：DeepSeek Flash 为船选泊位、为车/列车选堆场，随后由规则引擎校验并排程；未配置 API Key 时自动回退本地规则。";
  }
  state.snapshot = state.engine.getSnapshot();
  renderAll();
  updateAIBadge();
  toast("场景已重置至 08:00 预置作业状态", "ok");
}

// ------------------------------------------------------------------ settings
async function openSettings() {
  const s = state.aiSettings;
  $("ai-enabled").checked = Boolean(s.enabled);
  $("ai-key").value = s.apiKey || "";
  $("ai-model").value = s.model || "deepseek-flash";
  $("ai-baseurl").value = s.baseUrl || "https://api.deepseek.com";
  $("ai-autopilot").checked = Boolean(s.autoPatrol);
  $("ai-test-result").textContent = "";
  $("ai-test-result").className = "test-result";
  $("settings-modal").classList.remove("hidden");
  const envEl = $("settings-env-status");
  envEl.textContent = "正在检查本地代理与服务器密钥…";
  const h = await checkAIServer();
  state.envKey = Boolean(h.envKeyConfigured);
  state.aiServerChecked = true;
  if (h.ok) {
    envEl.innerHTML = h.envKeyConfigured
      ? `本地代理在线 · <b>服务器已配置 DEEPSEEK_API_KEY</b>（浏览器不填 Key 也可直接使用）`
      : `本地代理在线 · 服务器未配置 DEEPSEEK_API_KEY，请在下方填写浏览器本地 Key，或设置环境变量后重启服务`;
  } else {
    envEl.innerHTML = `未检测到本地代理（可能以 file:// 直接打开）· 将尝试浏览器直连 DeepSeek API，可能受跨域限制；建议通过启动脚本访问。`;
  }
}

function collectSettingsFromModal() {
  return {
    enabled: $("ai-enabled").checked,
    apiKey: $("ai-key").value.trim(),
    model: ($("ai-model").value.trim() || "deepseek-flash"),
    baseUrl: ($("ai-baseurl").value.trim() || "https://api.deepseek.com").replace(/\/+$/, ""),
    autoPatrol: $("ai-autopilot").checked,
  };
}

async function saveSettings() {
  const s = collectSettingsFromModal();
  state.aiSettings = { ...DEFAULT_AI_SETTINGS, ...s };
  saveAISettings(state.aiSettings);
  state.aiLastError = null;
  state.autoPatrolAt = performance.now();
  $("settings-modal").classList.add("hidden");
  updateAIBadge();
  toast("AI 接入设置已保存到本机浏览器", "ok");
}

async function testAIConnection() {
  const s = collectSettingsFromModal();
  const result = $("ai-test-result");
  const btn = $("btn-ai-test");
  result.className = "test-result";
  result.textContent = "正在请求模型…";
  btn.disabled = true;
  const t0 = performance.now();
  try {
    const res = await askAI(
      [
        { role: "system", content: "你是港口调度系统的连接测试端。只回复四个字：连接成功。" },
        { role: "user", content: "请回复：连接成功" },
      ],
      s,
    );
    const ms = Math.round(performance.now() - t0);
    result.className = "test-result ok";
    result.textContent = `连接成功 · ${res.model || s.model} · ${ms} ms · 回复：${(res.content || "").trim().slice(0, 40)}`;
    state.aiLastError = null;
    state.aiSettings = { ...DEFAULT_AI_SETTINGS, ...s, enabled: true };
    updateAIBadge();
  } catch (err) {
    result.className = "test-result err";
    result.textContent = "连接失败：" + String(err?.message || err);
  } finally {
    btn.disabled = false;
  }
}

// ------------------------------------------------------------------ events
function bindStaticUI() {
  // speed & pause
  document.querySelectorAll("#speed-group button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.speed = Number(btn.dataset.speed) || 4;
      if (state.paused) state.paused = false;
      if (state.engine) renderClock(state.engine.getSnapshot());
    });
  });
  $("btn-pause").addEventListener("click", () => {
    state.paused = !state.paused;
    if (state.engine) renderClock(state.engine.getSnapshot());
  });
  // time preset
  document.querySelectorAll("#time-group button").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLightPreset(btn.dataset.time);
    });
  });
  // quality
  $("btn-quality").addEventListener("click", () => {
    const order = ["auto", "high", "low"];
    const next = order[(order.indexOf(state.qualityMode) + 1) % order.length];
    applyQualityMode(next);
  });
  $("btn-fullscreen").addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (e) {
      toast("全屏请求被浏览器拒绝：" + e.message, "warn");
    }
  });
  // right tabs
  document.querySelectorAll("#right-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#right-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll("#right-panel .tab-pane").forEach((p) => p.classList.toggle("active", p.id === "tab-" + btn.dataset.tab));
      state.tab = btn.dataset.tab;
      renderAll();
    });
  });
  // camera presets
  document.querySelectorAll("#cam-group button").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCameraPreset(btn.dataset.camera);
    });
  });
  $("btn-autorotate").addEventListener("click", () => {
    const scene = state.scene;
    if (!scene) return;
    scene.setAutoRotate(!scene.autoRotate);
    $("btn-autorotate").classList.toggle("active", scene.autoRotate);
  });
  $("btn-reset").addEventListener("click", () => resetScenario());
  // chat
  $("chat-send").addEventListener("click", () => sendChat());
  $("chat-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChat();
    }
  });
  $("chat-input").addEventListener("input", autoGrowChat);
  // bill
  $("bill-load-sample").addEventListener("click", () => {
    const ta = $("bill-textarea");
    if (ta) { ta.value = SAMPLE_BILL_TEXT; ta.focus(); }
  });
  $("bill-load-ai-sample").addEventListener("click", () => {
    const ta = $("bill-textarea");
    if (ta) { ta.value = SAMPLE_AI_BILL_TEXT; ta.focus(); }
    toast("已载入 AI 全权调度示例账单（3 船 / 6 车 / 2 列）；配置 API Key 后点击「AI 全权调度并排程」", "ok");
  });
  $("bill-use-ai").addEventListener("change", () => updateBillSubmitLabel());
  $("bill-clear").addEventListener("click", () => {
    const ta = $("bill-textarea");
    if (ta) { ta.value = ""; ta.focus(); }
  });
  $("bill-submit").addEventListener("click", () => {
    handleBillSubmit();
  });
  $("bill-file").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      $("bill-textarea").value = text;
      toast(`已导入 ${file.name}`, "ok");
    } catch (err) {
      toast("文件读取失败：" + err.message, "err");
    }
    e.target.value = "";
  });
  // inspector events
  $("inspector-close").addEventListener("click", () => selectActor(null));
  $("inspector-focus").addEventListener("click", () => {
    if (state.selected && state.scene) focusActorById(state.selected);
  });
  const ib = $("inspector-body");
  ib.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (action === "focus") {
      if (state.scene) focusActorById(id);
      return;
    }
    if (action === "toggle-pause") {
      togglePauseActor(id);
      return;
    }
    if (action === "reset-offset") {
      if (id.startsWith("loader:")) {
        state.engine.setLoaderOverride(id.slice(7), { slew: 0, boom: 0 });
      } else {
        const st = state.engine.stackerStates.find((s) => s.id === id.slice(8));
        if (st) { st.manualYaw = 0; st.manualBoom = 0; }
      }
      renderInspector(state.engine.getSnapshot(), true);
      return;
    }
  });
  ib.addEventListener("input", (e) => {
    const inp = e.target;
    if (!inp.matches || !inp.matches('input[type="range"]')) return;
    const id = inp.dataset.id;
    const val = Number(inp.value);
    const out = inp.parentElement?.querySelector("output");
    if (out) out.textContent = val.toFixed(2);
    if (inp.dataset.action === "loader-yaw") state.engine.setLoaderOverride(id, { slew: val });
    else if (inp.dataset.action === "loader-boom") state.engine.setLoaderOverride(id, { boom: val });
    else if (inp.dataset.action === "stacker-yaw") {
      const st = state.engine.stackerStates.find((s) => s.id === id);
      if (st) st.manualYaw = val;
    } else if (inp.dataset.action === "stacker-boom") {
      const st = state.engine.stackerStates.find((s) => s.id === id);
      if (st) st.manualBoom = val;
    }
  });
  ib.addEventListener("pointerdown", (e) => {
    if (e.target.matches && e.target.matches('input[type="range"]')) state.inspectorInteracting = true;
  });
  window.addEventListener("pointerup", () => { state.inspectorInteracting = false; });
  // settings
  $("btn-settings").addEventListener("click", openSettings);
  $("btn-open-settings-2").addEventListener("click", openSettings);
  $("settings-close").addEventListener("click", () => $("settings-modal").classList.add("hidden"));
  $("btn-settings-cancel").addEventListener("click", () => $("settings-modal").classList.add("hidden"));
  $("btn-settings-save").addEventListener("click", saveSettings);
  $("btn-ai-test").addEventListener("click", testAIConnection);
  $("settings-modal").addEventListener("mousedown", (e) => {
    if (e.target === $("settings-modal")) $("settings-modal").classList.add("hidden");
  });
  // keyboard
  window.addEventListener("keydown", (e) => {
    const t = e.target;
    const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    if (e.code === "Space" && !typing && $("settings-modal").classList.contains("hidden")) {
      e.preventDefault();
      state.paused = !state.paused;
      if (state.engine) renderClock(state.engine.getSnapshot());
    }
    if (e.key === "Escape") {
      if (!$("settings-modal").classList.contains("hidden")) $("settings-modal").classList.add("hidden");
      else selectActor(null);
    }
  });
}

function togglePauseActor(id) {
  if (!state.engine || !id) return;
  const snap = state.engine.getSnapshot();
  const actor = findActor(snap, id);
  if (!actor) return;
  const kind = id.split(":")[0];
  if (kind === "ship") {
    const ship = state.engine.shipById.get(id.slice(5));
    if (!ship) return;
    const pause = !actor.paused;
    state.engine.applyAction({ type: pause ? "pause_ship" : "resume_ship", ship: ship.id });
  } else if (kind === "loader") {
    const l = state.engine.loaders.find((x) => x.id === id.slice(7));
    if (l) state.engine.setPaused(l.id, !l.paused);
  } else if (kind === "stacker") {
    const s = state.engine.stackerStates.find((x) => x.id === id.slice(8));
    if (s) state.engine.setPaused(s.id, !s.paused);
  } else if (kind === "truck" || kind === "train" || kind === "worker") {
    state.engine.setPaused(id.split(":").slice(1).join(":"), !actor.paused);
  }
  renderInspector(state.engine.getSnapshot(), true);
}

function applyQualityMode(mode, opts = {}) {
  if (!state.scene) return;
  state.qualityMode = mode;
  state.perfSamples = [];
  state.autoScale = 1;
  state.autoCooldownUntil = 0;
  state.autoLowTuning = false;
  state.autoLowStage = 0;
  state.autoSlowStrikes = 0;
  state.autoWindow = 3;
  const qb = $("btn-quality");
  if (mode === "auto") {
    state.autoQuality = false;
    state.autoStage = 0;
    state.scene.setQuality("high", { auto: true });
    resetAutoForView(false);
    state.autoTuneAfter = performance.now() + 3000;
    if (qb) {
      qb.textContent = "画质 · 自动";
      qb.title = "画质模式 · 自动（按帧率自适应渲染比例，必要时关闭阴影）";
    }
    if (!opts.silent) toast("画质：自动（优先保持 45–60 FPS，必要时自动微调渲染比例）", "ok");
  } else if (mode === "high") {
    state.autoQuality = true;
    state.scene.setQuality("high");
    if (qb) {
      qb.textContent = "画质 · 高";
      qb.title = "画质模式 · 高（完整阴影 + 原生分辨率）";
    }
    if (!opts.silent) toast("画质：高（完整阴影与原生分辨率；帧率偏低时可切回自动/性能）", "ok");
  } else {
    state.autoQuality = true;
    state.scene.setQuality("low");
    if (qb) {
      qb.textContent = "画质 · 性能";
      qb.title = "画质模式 · 性能（关闭阴影，优先流畅）";
    }
    if (!opts.silent) toast("画质：性能（关闭阴影与高分辨率，优先流畅）", "ok");
  }
}

function applyLightPreset(name) {
  if (!state.scene) return;
  state.timePreset = name;
  state.scene.applyLightPreset(name);
  document.querySelectorAll("#time-group button").forEach((b) => b.classList.toggle("active", b.dataset.time === name));
}

function setCameraPreset(name) {
  if (!state.scene) return;
  state.cameraPreset = name;
  state.scene.setCameraPreset(name);
  resetAutoForView();
  document.querySelectorAll("#cam-group button").forEach((b) => b.classList.toggle("active", b.dataset.camera === name));
}

function focusActorById(id) {
  if (!state.scene || !state.engine || !id) return;
  state.scene.focusActor(state.engine, id);
  resetAutoForView();
}

// boot
boot();

// helpful for debugging in the browser console
window.__xzport = state;
