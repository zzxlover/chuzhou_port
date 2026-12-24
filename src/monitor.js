const icons = {
  chart: "M3 3v18h18 M8 16v-5m5 5V6m5 10V9",
  radio: "M12 11v10m-4 0h8M8 6a6 6 0 0 0 0 9m8-9a6 6 0 0 1 0 9M5 3a10 10 0 0 0 0 15M19 3a10 10 0 0 1 0 15M11 10h2v2h-2z",
  ship: "M6 17l-3-6 9-3 9 3-3 6M6 10V5h12v5M12 5V2m0 7v7M2 20q3-3 5 0t5 0 5 0 5 0",
  route: "M4 5h13a3 3 0 0 1 0 6H7a4 4 0 0 0 0 8h13m-4-4 4 4-4 4",
  panels: "M3 4h18v16H3zM8 4v16M16 4v16",
  pin: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  orbit: "M19 8c5 2 4 8-7 8S-2 9 7 8m-3-3 3 3-3 3M9 5a8 8 0 1 1-4 10",
  expand: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  reset: "M4 5v6h6M4 11a8 8 0 1 1 2 7",
  bell: "M4 18h16l-2-4v-4a6 6 0 0 0-12 0v4zM10 21h4M12 4V2",
};
const $ = (id) => document.getElementById(id);

export function bindMonitor(state, selectActor, refresh) {
  for (const el of document.querySelectorAll("[data-icon]")) {
    el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[el.dataset.icon]}"/></svg>`;
  }
  for (const id of ["labels","flow","panels","warnings"]) {
    const btn = $(id === "warnings" ? id : "btn-" + id);
    btn.onclick = () => {
      const on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(on));
      if (id === "labels") $("label-layer").hidden = !on;
      if (id === "flow") state.scene.showFlow = on;
      if (id === "panels") {
        $("app").classList.toggle("clean", on);
        $("app").removeAttribute("data-drawer");
        btn.lastChild.textContent = on ? "展开" : "净屏";
      }
      refresh();
    };
  }
  for (const b of document.querySelectorAll("[data-panel]")) {
    b.onclick = () => {
      const app = $("app");
      app.dataset.drawer = app.dataset.drawer === b.dataset.panel ? "" : b.dataset.panel;
    };
  }
  $("ship-filter").onchange = refresh;
  $("tab-monitor").onclick = (e) => {
    const b = e.target.closest("[data-actor],[data-berth]");
    if (!b) return;
    if (b.dataset.actor) selectActor(b.dataset.actor, {fly:true});
    else state.scene.focusBerth(b.dataset.berth);
  };
  $("yard-list").onclick = (e) => {
    const b = e.target.closest("[data-yard]");
    if (b) state.scene.focusYard(b.dataset.yard);
  };
}

export function showShip(status, filter) {
  if (["departed", "cancelled"].includes(status)) return false;
  if (filter === "all") return true;
  if (filter === "planned") return status === "scheduled";
  if (filter === "alongside") return ["berthed", "loading", "loaded"].includes(status);
  return ["to_anchor","waiting","inbound_berth"].includes(status);
}

// Keep buttons mounted between ticks so a mouse-down cannot lose its target.
function cell(host, index, content, cls, actor) {
  let el = host.children[index];
  if (!el) {
    el = document.createElement("button");
    host.append(el);
  }
  if (el._content !== content) {
    el.innerHTML = content;
    el._content = content;
  }
  el.className = cls;
  el.dataset.actor = actor || "";
  return el;
}

export function renderMonitor(snap, world, esc) {
  const moored = snap.ships.filter(s => showShip(s.status,"alongside"));
  $("occupied").textContent = `在泊 ${moored.length} / ${world.berths.length}`;
  world.berths.forEach(({id}, i) => {
    const s = moored.find(s => s.berth === id);
    const transfer = s && snap.loaders.find(l => l.shipId === s.id)?.transfer;
    const stopped = s?.paused || s?.waitingMaterial || transfer?.stopped;
    const cls = !s ? "" : stopped ? "hold" : s.status === "loading" ? "working" : "docked";
    const text = !s ? "空闲" : stopped ? (s.waitingMaterial ? "待料" : "暂停") : s.alias;
    const el = cell($("berths"), i, `<b>${id}</b><span>${esc(text)}</span>`, cls, s && "ship:" + s.id);
    el.dataset.berth = id;
    el.title = s ? s.name + " · " + (transfer?.label || s.statusLabel) : "定位 " + id;
  });
  snap.loaders.forEach(({id, transfer:f, zones}, i) => {
    const route = f.yard ? [f.yard, f.line, f.berth].map(esc).join(" <em>→</em> ") : zones.join(" / ");
    const el = cell($("runs"),i,`<b>${id}</b><span>${route}</span><strong>${esc(f.label)}</strong>`,
      f.running ? "working" : f.stopped ? "hold" : f.shipId ? "docked" : "", "loader:" + id);
    el.title = f.yard ? `供料设备 ${f.stacker} · 点击定位装船机` : "服务泊位 · 点击定位装船机";
  });
  const warnings = $("warnings").getAttribute("aria-pressed") === "true";
  const list = $("events");
  const logs = snap.logs.filter(l => !warnings || ["warn","error"].includes(l.kind)).reverse();
  const key = JSON.stringify([warnings,logs.length,logs[0]]);
  if (list.dataset.key === key) return;
  list.dataset.key = key;
  list.innerHTML = logs.map(l => `<div class="event ${esc(l.kind)}"><time>${esc(l.clock)}</time><span>${esc(l.message)}</span></div>`).join("") ||
    '<div class="empty-note">当前记录中暂无匹配事件</div>';
}
