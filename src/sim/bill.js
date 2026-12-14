import { parseClock, fmtClock } from "./util.js";

export const COAL_TYPES = ["动力煤", "精煤", "无烟煤", "气肥煤"];

const COAL_ALIASES = {
  动力煤: "动力煤", 电煤: "动力煤", 混煤: "动力煤", thermal: "动力煤",
  精煤: "精煤", 洗精煤: "精煤", coking: "精煤",
  无烟煤: "无烟煤", 白煤: "无烟煤", anthracite: "无烟煤",
  气肥煤: "气肥煤", 气煤: "气肥煤",
};

export function normalizeCoalType(value) {
  if (value == null || value === "") return "动力煤";
  const key = String(value).trim();
  return COAL_ALIASES[key] || COAL_ALIASES[key.toLowerCase()] || null;
}

function normId(v) {
  return String(v ?? "").trim();
}

/**
 * Normalise and validate a "standard bill".
 * Accepted top-level: { title?, date?, ships?:[], trucks?:[], trains?:[] }
 * (or a bare array, treated as ships).
 */
export function normalizeBill(raw, nowSec) {
  const errors = [];
  const warnings = [];
  const obj = Array.isArray(raw) ? { ships: raw } : raw;
  if (!obj || typeof obj !== "object") {
    return { ok: false, errors: ["账单必须是一个 JSON 对象或数组"], warnings, bill: null };
  }
  const bill = {
    title: String(obj.title || obj.name || "未命名作业账单").trim().slice(0, 60),
    date: String(obj.date || "").trim(),
    ships: [],
    trucks: [],
    trains: [],
    source: String(obj.source || "用户账单"),
  };
  const seen = new Set();
  const checkId = (id) => {
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  };
  const timeToSec = (value, label) => {
    const t = parseClock(value);
    if (t == null) {
      errors.push(`${label}: 时间格式应为 HH:MM 或 HH:MM:SS（收到 ${JSON.stringify(value)}）`);
      return null;
    }
    let t2 = t;
    if (nowSec != null && t2 < nowSec - 0.5) {
      t2 = nowSec + 2;
      warnings.push(`${label}: ${value} 早于当前时钟，按立即到场处理（如需次日请使用后续时段）`);
    }
    return t2;
  };

  const shipsRaw = Array.isArray(obj.ships) ? obj.ships : obj.vessel ? [obj.vessel] : [];
  shipsRaw.forEach((r, i) => {
    if (!r || typeof r !== "object") { errors.push(`ships[${i}] 不是对象`); return; }
    const id = normId(r.id) || `SHIP-${String(i + 1).padStart(2, "0")}`;
    if (!checkId(id)) errors.push(`船舶编号重复: ${id}`);
    const tons = Number(r.tons ?? r.demandTons ?? r.amount ?? r.load);
    if (!(tons > 0)) errors.push(`船舶 ${id}: 装煤量 tons 必须大于 0`);
    const coalType = normalizeCoalType(r.coalType ?? r.coal ?? r.cargo);
    if (!coalType) errors.push(`船舶 ${id}: 不支持的煤种 ${JSON.stringify(r.coalType ?? r.coal ?? r.cargo)}`);
    const arriveRaw = r.arrive ?? r.arrival ?? r.eta;
    const arrive = timeToSec(arriveRaw, `船舶 ${id} 到场时间`);
    if (arrive == null) return;
    bill.ships.push({
      id,
      name: String(r.name || r.shipName || id).trim(),
      alias: String(r.alias || "").trim(),
      arrive,
      arriveText: arriveRaw,
      tons,
      coalType,
      berth: String(r.berth || "auto").trim(),
      deadline: r.deadline || null,
      priority: Number(r.priority) || 0,
      tag: r.tag || "",
    });
  });

  const trucksRaw = Array.isArray(obj.trucks) ? obj.trucks : [];
  trucksRaw.forEach((r, i) => {
    if (!r || typeof r !== "object") { errors.push(`trucks[${i}] 不是对象`); return; }
    const id = normId(r.id) || `TRK-${String(i + 1).padStart(2, "0")}`;
    if (!checkId(id)) errors.push(`车辆编号重复: ${id}`);
    const tons = Number(r.tons ?? r.loadTons ?? r.payload ?? 35);
    if (!(tons > 0)) errors.push(`车辆 ${id}: 载煤量 tons 必须大于 0`);
    const coalType = normalizeCoalType(r.coalType ?? r.coal);
    if (!coalType) errors.push(`车辆 ${id}: 不支持的煤种 ${JSON.stringify(r.coalType ?? r.coal)}`);
    const arriveRaw = r.arrive ?? r.arrival ?? r.eta;
    const arrive = timeToSec(arriveRaw, `车辆 ${id} 到场时间`);
    if (arrive == null) return;
    bill.trucks.push({
      id,
      plate: String(r.plate || r.name || `苏C·${id}`).trim(),
      arrive,
      arriveText: arriveRaw,
      tons,
      coalType,
      target: String(r.target || r.yard || r.destination || "auto").trim(),
      tag: r.tag || "",
    });
  });

  const trainsRaw = Array.isArray(obj.trains) ? obj.trains : [];
  trainsRaw.forEach((r, i) => {
    if (!r || typeof r !== "object") { errors.push(`trains[${i}] 不是对象`); return; }
    const id = normId(r.id) || `TRN-${String(i + 1).padStart(2, "0")}`;
    if (!checkId(id)) errors.push(`列车编号重复: ${id}`);
    const tons = Number(r.tons ?? r.unloadTons ?? r.amount ?? 1000);
    if (!(tons > 0)) errors.push(`列车 ${id}: 卸煤量 tons 必须大于 0`);
    const coalType = normalizeCoalType(r.coalType ?? r.coal);
    if (!coalType) errors.push(`列车 ${id}: 不支持的煤种 ${JSON.stringify(r.coalType ?? r.coal)}`);
    const arriveRaw = r.arrive ?? r.arrival ?? r.eta;
    const arrive = timeToSec(arriveRaw, `列车 ${id} 到场时间`);
    if (arrive == null) return;
    bill.trains.push({
      id,
      name: String(r.name || `XZ 货运 ${id}`).trim(),
      arrive,
      arriveText: arriveRaw,
      tons,
      coalType,
      target: String(r.target || r.yard || "auto").trim(),
      tag: r.tag || "",
    });
  });

  if (!bill.ships.length && !bill.trucks.length && !bill.trains.length) {
    errors.push("账单中没有 ships / trucks / trains 任何一项");
  }
  return { ok: errors.length === 0, errors, warnings, bill };
}

export function parseBillText(text, nowSec) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (err) {
    return { ok: false, errors: [`JSON 解析失败：${err.message}`], warnings: [], bill: null };
  }
  return normalizeBill(raw, nowSec);
}

export function describeBillPlan(result, clock) {
  if (!result.ok) return result;
  const b = result.bill;
  return {
    title: b.title,
    ships: b.ships.map((s) => ({ ...s, arriveClock: fmtClock(s.arrive, false) })),
    trucks: b.trucks.map((t) => ({ ...t, arriveClock: fmtClock(t.arrive, false) })),
    trains: b.trains.map((t) => ({ ...t, arriveClock: fmtClock(t.arrive, false) })),
  };
}
