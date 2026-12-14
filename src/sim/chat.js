// Local rule-based fallback for the dispatch chat.  It turns common Chinese
// event descriptions into the same structured actions the AI returns.
import { parseClock, fmtClock } from "./util.js";
import { COAL_TYPES, normalizeCoalType } from "./bill.js";

function compact(s) {
  return String(s || "").replace(/\s+/g, "");
}

function findShips(sim, text) {
  const low = compact(text).toLowerCase();
  const live = sim.ships.filter((s) => !["departed", "cancelled"].includes(s.status));
  const hits = [];
  for (const s of live) {
    const keys = [s.alias, s.id, s.name, compact(s.name)].filter(Boolean).map((k) => compact(k).toLowerCase());
    let found = false;
    for (const k of keys) {
      if (k && low.includes(k)) { found = true; break; }
    }
    if (found) hits.push({ ship: s, score: s.name.length + (s.alias || "").length });
  }
  // "3号船" is the most reliable form; check explicitly
  const m = /(\d+)\s*号船/.exec(text);
  if (m) {
    const alias = `${Number(m[1])}号船`;
    const s = live.find((x) => x.alias === alias);
    if (s && !hits.some((h) => h.ship === s)) hits.push({ ship: s, score: 99 });
  }
  hits.sort((a, b) => b.score - a.score);
  const uniq = [];
  for (const h of hits) if (!uniq.some((u) => u.ship === h.ship)) uniq.push(h);
  return uniq.map((h) => h.ship);
}

function findYard(sim, text) {
  let m = /Y\s*(\d{1,2})/i.exec(text);
  if (!m) m = /(\d{1,2})\s*号(?:堆场|场|煤堆|堆区|料场)/.exec(text);
  if (!m) return null;
  const id = `Y${Number(m[1])}`;
  return sim.yards.find((y) => y.id === id) || null;
}

function parseMinutes(text) {
  const m = /(\d+(?:\.\d+)?)\s*(小时|h|分钟|分|min|秒|s)/i.exec(text);
  if (!m) return 5;
  const v = Number(m[1]);
  const unit = m[2].toLowerCase();
  if (unit.startsWith("小时") || unit === "h") return v * 60;
  if (unit.startsWith("秒") || unit === "s") return v / 60;
  return v;
}

function parseAddTruck(sim, text) {
  const coalMatch = COAL_TYPES.find((c) => text.includes(c));
  const coalType = normalizeCoalType(coalMatch || "动力煤");
  const tonsM = /(\d+(?:\.\d+)?)\s*吨/.exec(text);
  const tons = tonsM ? Number(tonsM[1]) : 35;
  let arrive = null;
  const clockM = /(\d{1,2}:\d{2}(?::\d{2})?)/.exec(text);
  if (clockM) {
    const t = parseClock(clockM[1]);
    if (t != null) arrive = fmtClock(t < sim.now - 0.5 ? sim.now + 2 : t);
  }
  if (!arrive) {
    const minM = /(\d+(?:\.\d+)?)\s*分钟后/.exec(text);
    if (minM) arrive = fmtClock(sim.now + Number(minM[1]) * 60);
  }
  if (!arrive) {
    if (/现在|立刻|马上|立即/.test(text)) arrive = fmtClock(sim.now + 2);
    else arrive = fmtClock(sim.now + 8);
  }
  const plateM = /(苏[^，。,.;；\s]{1,10})/.exec(text);
  return {
    type: "add_truck",
    plate: plateM ? plateM[1] : undefined,
    arrive,
    tons,
    coalType,
  };
}

export function parseLocalChat(sim, text) {
  const raw = String(text || "").trim();
  if (!raw) return { intent: "none", actions: [], reply: "请输入事件内容，例如：把 Y3 的煤给 2 号船" };
  const ships = findShips(sim, raw);
  const yard = findYard(sim, raw);
  const ship = ships[0] || null;
  const actions = [];
  const lower = raw.toLowerCase();

  // 0) add a truck
  if (/(加|增加|新增|追加|调|派).{0,6}(车|车辆|卡车|货车)|来(了)?一?辆?车/.test(raw) && /吨|煤|车/.test(raw)) {
    const act = parseAddTruck(sim, raw);
    actions.push(act);
    return { intent: "add_truck", actions, reply: `已收到加车事件：${act.tons} 吨${act.coalType}，${act.arrive} 到场。` };
  }

  // 1) coal reassignment ("这些煤/把Y3的煤 运/给 2号船")
  const giveVerb = /(给|改给|调给|转给|运到|运给|改配|划给|送到|装到|调到|拉到)/.test(raw);
  if (yard && ship && (giveVerb || /煤/.test(raw))) {
    const m = /(\d+(?:\.\d+)?)\s*吨/.exec(raw);
    const tons = m ? Number(m[1]) : undefined;
    actions.push({ type: "reassign_coal", yard: yard.id, ship: ship.alias || ship.id, tons });
    return { intent: "reassign_coal", actions, reply: `收到：把 ${yard.id} 的${yard.coalType}改配给 ${ship.alias} ${ship.name}${tons ? `（${tons} 吨）` : ""}，正在调整货堆栈与装船计划。` };
  }
  // "这批煤/这些煤 -> ship" without yard — use the first active ship's current cargo lot
  if (ship && giveVerb && /(这些煤|这批煤|那批煤|这堆煤|煤)/.test(raw) && !yard) {
    let fallbackYard = null;
    for (const s of sim.ships) {
      if (s !== ship && s.cargoStack && s.cargoStack.length) {
        fallbackYard = sim.yardById.get(s.cargoStack[s.cargoStack.length - 1].yardId);
        if (fallbackYard) break;
      }
    }
    if (fallbackYard) {
      const m = /(\d+(?:\.\d+)?)\s*吨/.exec(raw);
      actions.push({ type: "reassign_coal", yard: fallbackYard.id, ship: ship.alias || ship.id, tons: m ? Number(m[1]) : undefined });
      return { intent: "reassign_coal", actions, reply: `未指明堆场，按当前在装/待装批次推断为 ${fallbackYard.id}，改配给 ${ship.alias}。`, inferredYard: fallbackYard.id };
    }
  }

  // 2) delay / advance ship arrival
  if (ship && /(晚到|延误|推迟|顺延|晚点|迟到|delay)/i.test(raw)) {
    const minutes = parseMinutes(raw);
    actions.push({ type: "delay_ship", ship: ship.alias, minutes });
    return { intent: "delay_ship", actions, reply: `收到：${ship.alias} 晚到/顺延约 ${minutes} 分钟，正在更新到场与泊位计划。` };
  }
  if (ship && /(提前|早到|加速到场|提前到|advance)/i.test(raw)) {
    const minutes = parseMinutes(raw);
    actions.push({ type: "advance_ship", ship: ship.alias, minutes });
    return { intent: "advance_ship", actions, reply: `收到：${ship.alias} 提前约 ${minutes} 分钟，正在校验泊位与装船机窗口。` };
  }
  // 3) cancel
  if (ship && /(取消|撤销|不来了|不作业|删掉)/.test(raw)) {
    actions.push({ type: "cancel_ship", ship: ship.alias });
    return { intent: "cancel_ship", actions, reply: `收到：取消 ${ship.alias} ${ship.name} 的作业计划。` };
  }
  // 4) pause / resume
  if (ship && /(暂停|停止|停下|停装|暂停装船|先别装|停一下)/.test(raw)) {
    actions.push({ type: "pause_ship", ship: ship.alias });
    return { intent: "pause_ship", actions, reply: `收到：暂停 ${ship.alias} 的装船/作业，等待恢复指令。` };
  }
  if (ship && /(恢复|继续|复工|接着装|resume)/i.test(raw)) {
    actions.push({ type: "resume_ship", ship: ship.alias });
    return { intent: "resume_ship", actions, reply: `收到：恢复 ${ship.alias} 作业。` };
  }

  // 5) fallback
  return {
    intent: "unknown",
    actions: [],
    reply:
      "已收到事件，但本地规则暂时没有匹配到可执行指令。" +
      "可以试试：「把 Y3 的煤给 2 号船」「3号船晚到 5 分钟」「暂停 1 号船装船」「再加一辆车，08:01:30 到，35 吨动力煤」。" +
      "配置 DeepSeek API Key 后，AI 还能理解更自由的事件描述。",
  };
}

/** Parse + apply locally, returning a chat-ready result. */
export function localChatReply(sim, text) {
  const parsed = parseLocalChat(sim, text);
  const results = parsed.actions.length ? sim.applyActions(parsed.actions, "local") : [];
  let reply = parsed.reply;
  const failures = results.filter((r) => !r.ok);
  if (failures.length) {
    reply += `\n未能执行：${failures.map((f) => f.message).join("；")}`;
  } else if (results.length) {
    reply += `\n执行结果：${results.map((r) => r.message).join("；")}`;
  }
  return { ...parsed, results, reply, source: "local" };
}
