// Xuzhou Port dispatch & operations engine.
// Pure JavaScript (no DOM / Three.js dependency) so it can be unit-tested in Node.
import {
  clamp,
  fmtClock,
  fmtTons,
  measurePath,
  parseClock,
  roundPath,
  samplePath,
  DispatchStack,
} from "./util.js";
import { normalizeBill, parseBillText, COAL_TYPES } from "./bill.js";
import { BACKGROUND_BILL, UPCOMING_BILL, WARMUP_START, SIM_START } from "../data/demo.js";

// --- rates / speeds (simulation seconds & metres) ---------------------------
export const RATES = {
  SHIP_SPEED: 5.5,
  TRUCK_SPEED: 11.5,
  TRUCK_BAY_SPEED: 4.0,
  TRAIN_SPEED: 10.5,
  TRAIN_UNLOAD: 30, // tonnes / sim-second
  WORKER_SPEED: 3.2,
  LOADER_TRAVEL: 2.6,
  LOAD_RATE: 20, // tonnes / sim-second
  TRUCK_UNLOAD_TIME: 5.0,
  LOADER_HOME_DWELL: 4.0,
};

const TAU = Math.PI * 2;
const ENTRY_ROAD_SOUTH = [647.5, 1460];
const ENTRY_ROAD_OUT = [657.5, 1460];
const EAST_RING_X = 1038;
const SHIP_CENTER_V = -11.0;
const SHIP_ROUTE_POINT = -88.0;
const SHIP_SIDE_SPLIT = 525.0;

const YARD_META = [
  { id: "Y1", coalType: "动力煤", stock: 9200, line: 0, stacker: 0 },
  { id: "Y2", coalType: "动力煤", stock: 7600, line: 1, stacker: 0 },
  { id: "Y3", coalType: "精煤", stock: 5200, line: 2, stacker: 1 },
  { id: "Y4", coalType: "精煤", stock: 6600, line: 3, stacker: 1 },
  { id: "Y5", coalType: "动力煤", stock: 8600, line: 0, stacker: 2 },
  { id: "Y6", coalType: "气肥煤", stock: 5400, line: 1, stacker: 2 },
  { id: "Y7", coalType: "动力煤", stock: 7200, line: 2, stacker: 3 },
  { id: "Y8", coalType: "无烟煤", stock: 4900, line: 3, stacker: 3 },
  { id: "Y9", coalType: "动力煤", stock: 8100, line: 0, stacker: 4 },
  { id: "Y10", coalType: "气肥煤", stock: 5600, line: 1, stacker: 4 },
];

export const STATUS_CN = {
  scheduled: "待到场",
  holding: "等待调度",
  to_hopper: "驶向受煤坑",
  queued: "受煤坑排队",
  to_bay: "驶入卸煤位",
  unloading: "卸煤中",
  outbound: "出场",
  done: "已完成",
  to_anchor: "驶向锚泊区",
  waiting: "锚地待泊",
  inbound_berth: "进港靠泊",
  berthed: "靠泊待装",
  loading: "装船中",
  loaded: "装船完成",
  departing: "离港",
  departed: "已离港",
  inbound: "进港",
  exiting: "出场",
};

function makeLoaderStates(world) {
  return world.loaders.map((l) => ({
    id: l.id,
    zones: l.zones.slice(),
    homeX: l.home_x,
    x: l.home_x,
    railV: l.rail_v,
    y: l.y,
    state: "idle",
    shipId: null,
    targetX: l.home_x,
    manualYaw: 0,
    manualBoom: 0,
    paused: false,
    dwell: 0,
  }));
}

function makeStackerStates(world) {
  return world.stackers.map((s) => ({
    id: s.id,
    yards: s.yards.slice(),
    homeX: s.home_x,
    x: s.home_x,
    v: s.v,
    y: s.y,
    targetX: s.home_x,
    active: false,
    paused: false,
    manualYaw: 0,
    manualBoom: 0,
  }));
}

function makeWorkerStates(world) {
  const defs = [
    { id: "W-DISP", name: "调度员 周工", role: "调度", roleKey: "dispatch", home: [1002.5, 906.0] },
    { id: "W-WEIGH", name: "地磅员 李工", role: "司磅", roleKey: "weigh", home: [643.4, 1153.4] },
    { id: "W-TALLY-1", name: "理货员 张工", role: "理货", roleKey: "tally", home: [392.0, 49.0] },
    { id: "W-TALLY-2", name: "理货员 刘工", role: "理货", roleKey: "tally", home: [392.0, 49.0] },
    { id: "W-SAFETY", name: "安全员 王工", role: "安全", roleKey: "safety", home: [690.0, 1152.0] },
    { id: "W-YARD", name: "堆场巡检 赵工", role: "巡检", roleKey: "yard", home: [392.0, 49.0] },
    { id: "W-RAIL", name: "铁路值守 孙工", role: "铁路", roleKey: "rail", home: [572.0, 786.0] },
  ];
  return defs.map((d) => ({
    ...d,
    u: d.home[0],
    v: d.home[1],
    heading: d.roleKey === "dispatch" ? Math.PI * 0.5 : 0,
    visible: true,
    status: "idle",
    assigned: null,
    path: null,
    pathCum: null,
    pathLen: 0,
    pathDist: 0,
    walking: false,
  }));
}

// ---------------------------------------------------------------------------
// route builders (site coordinates: u east, v inland)
// ---------------------------------------------------------------------------
function truckQueuePoint(laneX) {
  return [laneX - 2.3, 45.5];
}
function truckBayPoint(laneX) {
  return [laneX, 56.5];
}
function buildTruckInbound(laneX) {
  const q = truckQueuePoint(laneX);
  return roundPath(
    [
      ENTRY_ROAD_SOUTH,
      [ENTRY_ROAD_SOUTH[0], 1141.5],
      [EAST_RING_X + 2.5, 1141.5],
      [EAST_RING_X + 2.5, 36.4],
      [q[0], 36.4],
      q,
    ],
    4.0,
    3,
  );
}
function buildTruckBayPath(laneX) {
  return roundPath([truckQueuePoint(laneX), [laneX, 50.5], truckBayPoint(laneX)], 2.0, 2);
}
function buildTruckOutbound(laneX) {
  return roundPath(
    [
      truckBayPoint(laneX),
      [laneX + 2.3, 50.5],
      [laneX + 2.3, 31.6],
      [EAST_RING_X - 2.5, 31.6],
      [EAST_RING_X - 2.5, 1138.5],
      [ENTRY_ROAD_OUT[0], 1138.5],
      [ENTRY_ROAD_OUT[0], 1460],
    ],
    4.0,
    3,
  );
}

function shipDirectRoute(side, bx) {
  const pts =
    side === "W"
      ? [[-180, -88], [bx - 140, -88], [bx - 100, -60], [bx - 55, -27], [bx - 18, -11], [bx, -11]]
      : [[1230, -88], [bx + 140, -88], [bx + 100, -60], [bx + 55, -27], [bx + 18, -11], [bx, -11]];
  return roundPath(pts, 26, 4);
}
function shipAnchorPoint(side, bx) {
  return side === "W" ? [bx - 140, -88] : [bx + 140, -88];
}
function shipFromAnchorRoute(side, bx, u, v) {
  const pts = side === "W"
    ? [[u, v], [bx - 100, -60], [bx - 55, -27], [bx - 18, -11], [bx, -11]]
    : [[u, v], [bx + 100, -60], [bx + 55, -27], [bx + 18, -11], [bx, -11]];
  return roundPath(pts, 22, 4);
}
function shipExitRoute(side, bx) {
  const pts = side === "W"
    ? [[bx, -11], [bx + 18, -11], [bx + 55, -27], [bx + 100, -60], [bx + 140, -88], [1300, -88]]
    : [[bx, -11], [bx - 18, -11], [bx - 55, -27], [bx - 100, -60], [bx - 140, -88], [-320, -88]];
  return roundPath(pts, 26, 4);
}
function shipEntryPoint(side) {
  return side === "W" ? [-180, -88] : [1230, -88];
}

function assignPath(actor, pts) {
  actor.path = pts;
  const m = measurePath(pts);
  actor.pathCum = m.cum;
  actor.pathLen = m.length;
  actor.pathDist = 0;
  if (pts.length) {
    actor.u = pts[0][0];
    actor.v = pts[0][1];
    actor.heading = pts.length > 1 ? Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]) : actor.heading || 0;
  }
}

function moveActor(actor, speed, dt) {
  if (!actor.path || actor.pathDist >= actor.pathLen || actor.paused) return false;
  actor.pathDist = Math.min(actor.pathLen, actor.pathDist + speed * dt);
  const s = samplePath(actor.path, actor.pathCum, actor.pathDist);
  actor.u = s.u;
  actor.v = s.v;
  actor.heading = s.heading;
  return s.done;
}

function earliestGap(schedule, from, dur) {
  let t = from;
  for (const iv of schedule.slice().sort((a, b) => a.start - b.start)) {
    if (iv.end <= t + 1e-6) continue;
    if (t + dur <= iv.start + 1e-6) break;
    t = Math.max(t, iv.end);
  }
  return t;
}

// ===========================================================================
export class PortSim {
  constructor(world, options = {}) {
    if (!world) throw new Error("PortSim requires the parsed world.json config");
    this.world = world;
    this.berthX = Object.fromEntries(world.berths.map((b) => [b.id, b.x]));
    this.berthLoader = {};
    for (const l of world.loaders) for (const b of l.zones) this.berthLoader[b] = l.id;
    this.loaderById = Object.fromEntries(world.loaders.map((l) => [l.id, l]));
    this.hopperLineX = Object.fromEntries(world.hoppers.map((h) => [h.id, h.line_x]));
    this.lineHopper = Object.fromEntries(world.hoppers.map((h, i) => [i, h.id]));
    this.autoWarmup = options.demo !== false;
    this.reset({ demo: this.autoWarmup });
  }

  reset({ demo = true } = {}) {
    this.now = demo ? parseClock(WARMUP_START) : parseClock(SIM_START);
    this.startClock = demo ? parseClock(SIM_START) : this.now;
    this.simulationClock = clamp(this.now, 0, 86399);
    this.ships = [];
    this.shipById = new Map();
    this.trucks = [];
    this.truckById = new Map();
    this.trains = [];
    this.trainById = new Map();
    this.workers = makeWorkerStates(this.world);
    this.loaders = makeLoaderStates(this.world);
    this.stackerStates = makeStackerStates(this.world);
    this.gantries = this.world.gantries.map((g) => ({ id: g.id, x: g.home_x, v: g.v, y: g.y || 0.175, state: "auto" }));
    this.yards = YARD_META.map((y) => ({ ...y, reserved: 0, received: 0, shipped: 0, initial: y.stock }));
    this.yardById = new Map(this.yards.map((y) => [y.id, y]));
    this.hoppers = this.world.hoppers.map((h) => ({
      id: h.id,
      lineX: h.line_x,
      laneX: h.lane_x,
      v: h.v,
      stack: [],
      pending: 0,
      currentTruckId: null,
      cooldown: 0,
      activeSince: null,
      totalUnloaded: 0,
    }));
    this.hopperById = new Map(this.hoppers.map((h) => [h.id, h]));
    this.reservations = {
      berths: Object.fromEntries(this.world.berths.map((b) => [b.id, []])),
      loaders: Object.fromEntries(this.world.loaders.map((l) => [l.id, []])),
    };
    this.bills = [];
    this.logs = [];
    this.taskStack = new DispatchStack();
    this.counters = { lots: 0, tasksDone: 0, plans: 0, coaliLoaded: 0 };
    this.taskSeq = 0;
    this.lastStackSignature = "";
    this.log("system", `${fmtClock(this.now, false)} 运营中枢启动，规则引擎在线（${demo ? "早班预置场景" : "空白场景"}）`);
    if (demo) {
      this.submitBill(BACKGROUND_BILL, { silent: false });
      this.warmup(parseClock(SIM_START));
      this.submitBill(UPCOMING_BILL, { silent: false });
    }
  }

  warmup(targetSec) {
    const dt = 0.25;
    let guard = 0;
    while (this.now < targetSec - 1e-6 && guard < 100000) {
      this.tick(Math.min(dt, targetSec - this.now), true);
      guard++;
    }
    this.now = Math.max(this.now, targetSec);
    // trim warm-up noise but keep the last 130 records
    if (this.logs.length > 130) this.logs.splice(0, this.logs.length - 130);
  }

  // ------------------------------------------------------------------ logging
  log(kind, message, meta = null) {
    const entry = { t: this.now, clock: fmtClock(this.now, false), kind, message, meta };
    this.logs.push(entry);
    if (this.logs.length > 260) this.logs.splice(0, this.logs.length - 260);
    return entry;
  }

  // ------------------------------------------------------------- bill planning
  nextAlias() {
    let max = 0;
    for (const s of this.ships) {
      const m = /^(\d+)号船$/.exec(s.alias || "");
      if (m) max = Math.max(max, Number(m[1]));
    }
    return `${max + 1}号船`;
  }

  _sideForBerth(bx) {
    return bx < SHIP_SIDE_SPLIT ? "W" : "E";
  }

  _shipTransitDirect(side, bx) {
    const route = shipDirectRoute(side, bx);
    return measurePath(route).length / RATES.SHIP_SPEED;
  }

  _planShip(ship) {
    const demand = ship.demand;
    const duration = demand / RATES.LOAD_RATE + 30.0;
    const explicitBerth = /^B[1-9]$/.test(ship.requestedBerth || "") ? ship.requestedBerth : null;
    const candidates = explicitBerth ? [explicitBerth] : this.world.berths.map((b) => b.id);
    let best = null;
    for (const bid of candidates) {
      const bx = this.berthX[bid];
      const side = this._sideForBerth(bx);
      const transit = this._shipTransitDirect(side, bx);
      const dockEarliest = ship.arrive + transit + 2.5;
      const lid = this.berthLoader[bid];
      let t = dockEarliest;
      for (let i = 0; i < 5; i++) {
        const tBerth = earliestGap(this.reservations.berths[bid], t, duration);
        const tLoader = earliestGap(this.reservations.loaders[lid], tBerth, duration);
        if (tLoader === tBerth) break;
        t = tLoader;
      }
      t = Math.max(earliestGap(this.reservations.berths[bid], t, duration), earliestGap(this.reservations.loaders[lid], t, duration));
      if (!best || t < best.start - 1e-6 || (Math.abs(t - best.start) < 1e-6 && candidates.indexOf(bid) < candidates.indexOf(best.berth))) {
        best = { berth: bid, loader: lid, start: t, end: t + duration, side, transit, dockEarliest };
      }
    }
    if (!best) return null;
    const reservation = {
      shipId: ship.id,
      start: best.start,
      end: best.end,
      berth: best.berth,
      loader: best.loader,
      duration,
    };
    this.reservations.berths[best.berth].push({ ...reservation });
    const loaderRes = { ...reservation };
    this.reservations.loaders[best.loader].push(loaderRes);
    this.reservations.berths[best.berth][this.reservations.berths[best.berth].length - 1]._ref = loaderRes;
    ship.reservation = reservation;
    ship.plannedBerth = best.berth;
    ship.plannedLoader = best.loader;
    ship.plannedStart = best.start;
    ship.plannedEnd = best.end;
    ship.side = best.side;
    ship.transitDirect = best.transit;
    ship.reservedDuration = duration;
    return best;
  }

  _availableYards(coalType) {
    return this.yards
      .filter((y) => y.coalType === coalType)
      .map((y) => ({ yard: y, available: Math.max(0, y.stock - y.reserved) }))
      .filter((x) => x.available > 0.01)
      .sort((a, b) => b.available - a.available);
  }

  _shipRemainingDemand(ship) {
    const planned = ship.cargoStack.reduce((s, l) => s + l.tons, 0);
    return Math.max(0, ship.demand - ship.loadedTons - planned);
  }

  _allocateCargo(ship, amount) {
    let left = amount;
    const lots = [];
    for (const { yard, available } of this._availableYards(ship.coalType)) {
      if (left <= 0.005) break;
      const take = Math.min(left, available);
      if (take <= 0.005) continue;
      const lot = { id: `LOT-${++this.counters.lots}`, yardId: yard.id, tons: take, coalType: ship.coalType };
      yard.reserved += take;
      ship.cargoStack.push(lot);
      lots.push({ yardId: yard.id, tons: take });
      left -= take;
    }
    return { lots, missing: left };
  }

  _ensureCargo(ship) {
    const need = this._shipRemainingDemand(ship);
    if (need <= 0.01) return 0;
    const res = this._allocateCargo(ship, need);
    if (res.lots.length) {
      this.log(
        "stack",
        `货堆栈 PUSH ${res.lots.map((l) => `${l.yardId} ${fmtTons(l.tons)}t`).join(" + ")} → ${ship.alias} ${ship.name}`,
      );
    }
    return need - res.missing;
  }

  _planTruck(truck) {
    let target = /^Y\d{1,2}$/i.test(truck.target || "") ? truck.target.toUpperCase() : null;
    let yard = target ? this.yardById.get(target) : null;
    const sameTypeYards = this.yards.filter((y) => y.coalType === truck.coalType);
    if (!yard || yard.coalType !== truck.coalType) {
      // ship target or automatic assignment
      const shipRef = truck.target && !/^auto$/i.test(truck.target) && !/^y\d+$/i.test(truck.target)
        ? this.resolveShip(truck.target)
        : null;
      if (shipRef) {
        const lots = shipRef.cargoStack.filter((l) => l.coalType === truck.coalType && l.tons > 0).sort((a, b) => b.tons - a.tons);
        if (lots.length) yard = this.yardById.get(lots[0].yardId);
      }
      if (!yard) {
        const scored = sameTypeYards
          .map((y) => {
            let committed = 0;
            for (const s of this.ships) {
              if (s.status === "departed" || s.status === "cancelled") continue;
              for (const l of s.cargoStack) if (l.yardId === y.id) committed += l.tons;
            }
            return { y, score: committed * 1000 + (y.stock - y.reserved) };
          })
          .sort((a, b) => b.score - a.score);
        yard = scored.length ? scored[0].y : sameTypeYards[0];
      }
    }
    if (!yard) return { yard: null, hopper: null };
    const hopper = this.lineHopper[yard.line];
    return { yard, hopper };
  }

  _planTrain(train) {
    let yard = null;
    if (/^Y\d{1,2}$/i.test(train.target || "")) {
      const y = this.yardById.get(train.target.toUpperCase());
      if (y && y.coalType === train.coalType) yard = y;
    }
    if (!yard) {
      const matching = this.yards.filter((y) => y.coalType === train.coalType).sort((a, b) => (b.stock - b.reserved) - (a.stock - a.reserved));
      yard = matching[0] || null;
    }
    return yard;
  }

  _newShip(s, bill) {
    return {
      kind: "ship",
      id: s.id,
      name: s.name,
      alias: s.alias || this.nextAlias(),
      arrive: s.arrive,
      arriveText: s.arriveText,
      demand: s.tons,
      requestedBerth: s.berth || "auto",
      loadedTons: 0,
      coalType: s.coalType,
      status: "scheduled",
      visible: false,
      u: -180,
      v: SHIP_ROUTE_POINT,
      heading: 0,
      plannedBerth: null,
      plannedLoader: null,
      plannedStart: 0,
      plannedEnd: 0,
      berth: null,
      loaderId: null,
      cargoStack: [],
      path: null,
      pathCum: null,
      pathLen: 0,
      pathDist: 0,
      paused: false,
      side: "W",
      spawnQueued: false,
      approachQueued: false,
      waitAnchor: null,
      loadedAt: null,
      departAt: null,
      sourceBill: bill.title,
      tag: s.tag || "",
      reservation: null,
    };
  }

  _newTruck(t, bill) {
    return {
      kind: "truck",
      id: t.id,
      plate: t.plate,
      arrive: t.arrive,
      arriveText: t.arriveText,
      tons: t.tons,
      coalType: t.coalType,
      target: t.target,
      targetSpec: t.target,
      status: "scheduled",
      visible: false,
      u: ENTRY_ROAD_SOUTH[0],
      v: ENTRY_ROAD_SOUTH[1],
      heading: -Math.PI / 2,
      plannedYard: null,
      hopperId: null,
      laneX: null,
      loaded: true,
      unloadProgress: 0,
      tipperAngle: 0,
      path: null,
      pathCum: null,
      pathLen: 0,
      pathDist: 0,
      paused: false,
      spawnQueued: false,
      sourceBill: bill.title,
      tag: t.tag || "",
      unloadStartedAt: null,
    };
  }

  _newTrain(t, bill) {
    return {
      kind: "train",
      id: t.id,
      name: t.name,
      arrive: t.arrive,
      arriveText: t.arriveText,
      tons: t.tons,
      coalType: t.coalType,
      target: t.target,
      targetSpec: t.target,
      status: "scheduled",
      visible: false,
      u: -700,
      v: this.world.rail.use_track_v,
      heading: 0,
      plannedYard: null,
      unloadProgress: 0,
      unloadedTons: 0,
      path: null,
      pathCum: null,
      pathLen: 0,
      pathDist: 0,
      paused: false,
      spawnQueued: false,
      sourceBill: bill.title,
      tag: t.tag || "",
      unloadStartedAt: null,
      departPendingAt: null,
      exitQueued: false,
      outbound: false,
    };
  }

  submitBill(raw, opts = {}) {
    const norm = raw && raw.__normalized ? { ok: true, errors: [], warnings: [], bill: raw } : normalizeBill(raw, this.now);
    if (!norm.ok) {
      return { ok: false, errors: norm.errors, warnings: norm.warnings || [], plan: null };
    }
    const b = norm.bill;
    const errors = [];
    const warnings = norm.warnings.slice();
    const idSet = new Set([
      ...this.ships.map((s) => s.id),
      ...this.trucks.map((t) => t.id),
      ...this.trains.map((t) => t.id),
    ]);
    const newShips = [], newTrucks = [], newTrains = [];
    for (const s of b.ships) {
      if (idSet.has(s.id)) errors.push(`编号已存在: ${s.id}`);
      else idSet.add(s.id);
    }
    for (const t of b.trucks) {
      if (idSet.has(t.id)) errors.push(`编号已存在: ${t.id}`);
      else idSet.add(t.id);
    }
    for (const t of b.trains) {
      if (idSet.has(t.id)) errors.push(`编号已存在: ${t.id}`);
      else idSet.add(t.id);
    }
    if (errors.length) return { ok: false, errors, warnings, plan: null };

    const summary = { ships: [], trucks: [], trains: [] };
    for (const s of b.ships) {
      const ship = this._newShip(s, b);
      const plan = this._planShip(ship);
      if (!ship.alias) ship.alias = this.nextAlias();
      const alloc = this._allocateCargo(ship, ship.demand);
      if (alloc.missing > 0.5) warnings.push(`船舶 ${ship.name}: 匹配煤种库存不足，缺口 ${fmtTons(alloc.missing)} 吨，将在车辆补充后动态补量`);
      this.ships.push(ship);
      this.shipById.set(ship.id, ship);
      newShips.push(ship);
      summary.ships.push({
        id: ship.id,
        name: ship.name,
        alias: ship.alias,
        arriveClock: fmtClock(ship.arrive),
        berth: plan ? plan.berth : "待定",
        loader: plan ? plan.loader : "待定",
        startClock: fmtClock(ship.plannedStart),
        endClock: fmtClock(ship.plannedEnd),
        tons: ship.demand,
        coalType: ship.coalType,
        lots: alloc.lots,
      });
      if (plan) {
        this.log(
          "plan",
          `排程 船舶 ${ship.alias} ${ship.name} → ${plan.berth} 泊位 / ${plan.loader} 装船机，预计 ${fmtClock(ship.plannedStart, false)} 靠泊`,
        );
      }
    }
    for (const t of b.trucks) {
      const truck = this._newTruck(t, b);
      const { yard, hopper } = this._planTruck(truck);
      truck.plannedYard = yard ? yard.id : null;
      truck.hopperId = hopper;
      truck.laneX = hopper ? this.world.hoppers.find((h) => h.id === hopper).lane_x : null;
      this.trucks.push(truck);
      this.truckById.set(truck.id, truck);
      newTrucks.push(truck);
      summary.trucks.push({
        id: truck.id,
        plate: truck.plate,
        arriveClock: fmtClock(truck.arrive),
        tons: truck.tons,
        coalType: truck.coalType,
        yard: truck.plannedYard,
        hopper: truck.hopperId,
      });
    }
    for (const t of b.trains) {
      const train = this._newTrain(t, b);
      const yard = this._planTrain(train);
      train.plannedYard = yard ? yard.id : null;
      this.trains.push(train);
      this.trainById.set(train.id, train);
      newTrains.push(train);
      summary.trains.push({
        id: train.id,
        arriveClock: fmtClock(train.arrive),
        tons: train.tons,
        coalType: train.coalType,
        yard: train.plannedYard,
      });
    }
    this.counters.plans++;
    this.bills.push({ title: b.title, source: b.source, submittedAt: this.now, summary });
    if (!opts.silent) this.log("plan", `收到账单「${b.title}」：船 ${newShips.length} 艘 / 车 ${newTrucks.length} 辆 / 列车 ${newTrains.length} 列，已完成自动排程`);
    return { ok: true, errors: [], warnings, plan: summary };
  }

  // ------------------------------------------------------------ task stack glue
  pushTask(type, actorId, label, extra = {}) {
    const task = { type, actorId, label, readyAt: extra.readyAt ?? this.now, ...extra };
    this.taskStack.push(task, this.now);
    this.log("stack", `作业栈 PUSH [${type}] ${label}`);
    return task;
  }

  _drainStack() {
    let guard = this.taskStack.items.length + 4;
    while (this.taskStack.items.length && guard-- > 0) {
      const task = this.taskStack.pop();
      const readyAt = task.retryAt != null ? task.retryAt : task.readyAt || 0;
      if (readyAt > this.now + 1e-6) {
        this.taskStack.items.unshift(task);
        break;
      }
      const handled = this._handleTask(task);
      if (handled === false) {
        this.taskStack.requeueBottom(task, this.now);
      } else {
        this.counters.tasksDone++;
      }
    }
  }

  _handleTask(task) {
    switch (task.type) {
      case "dispatch_ship": {
        const ship = this.shipById.get(task.actorId);
        if (!ship || ship.status !== "scheduled" || !ship.plannedBerth) return true;
        this._startShipDispatch(ship);
        return true;
      }
      case "ship_approach": {
        const ship = this.shipById.get(task.actorId);
        if (!ship || ship.status !== "waiting") {
          if (ship) ship.approachQueued = false;
          return true;
        }
        if (!this._berthFree(ship.plannedBerth, ship)) return false;
        ship.approachQueued = false;
        const route = shipFromAnchorRoute(ship.side, this.berthX[ship.plannedBerth], ship.u, ship.v);
        assignPath(ship, route);
        ship.status = "inbound_berth";
        ship.visible = true;
        this.log("ship", `${ship.alias} ${ship.name} 离开锚地，驶向 ${ship.plannedBerth} 泊位`);
        return true;
      }
      case "dispatch_truck": {
        const truck = this.truckById.get(task.actorId);
        if (!truck || truck.status !== "holding") return true;
        const hopper = this.hopperById.get(truck.hopperId);
        if (!hopper) return true;
        const load = (hopper.currentTruckId ? 1 : 0) + hopper.stack.length + hopper.pending;
        if (load >= 2) return false; // LIFO queue full — wait at gate stack
        hopper.pending++;
        truck.status = "to_hopper";
        assignPath(truck, buildTruckInbound(truck.laneX));
        truck.visible = true;
        this.log("truck", `车辆 ${truck.plate} 进场 → ${truck.hopperId} 受煤坑（${truck.plannedYard} ${truck.coalType}）`);
        return true;
      }
      case "dispatch_train": {
        const train = this.trainById.get(task.actorId);
        if (!train || train.status !== "holding") return true;
        const active = this.trains.some((t) => t !== train && ["inbound", "unloading", "exiting"].includes(t.status));
        if (active) return false;
        train.status = "inbound";
        train.visible = true;
        assignPath(train, roundPath([[-700, this.world.rail.use_track_v], [this.world.rail.train_stop_center_x, this.world.rail.use_track_v]], 1, 1));
        this.log("train", `列车 ${train.id} 进港，驶向翻车机房`);
        return true;
      }
      default:
        return true;
    }
  }

  _berthOccupant(berthId, exclude = null) {
    return this.ships.find((s) => s !== exclude && s.berth === berthId && ["berthed", "loading", "loaded"].includes(s.status));
  }
  _berthFree(berthId, exclude = null) {
    return !this._berthOccupant(berthId, exclude);
  }

  _startShipDispatch(ship) {
    const bx = this.berthX[ship.plannedBerth];
    const side = this._sideForBerth(bx);
    ship.side = side;
    const entry = shipEntryPoint(side);
    const directLen = measurePath(shipDirectRoute(side, bx)).length / RATES.SHIP_SPEED;
    const occupied = !this._berthFree(ship.plannedBerth, ship);
    if (occupied || this.now + directLen + 3 < ship.plannedStart) {
      const anchor = shipAnchorPoint(side, bx);
      const route = roundPath([entry, anchor], 24, 3);
      assignPath(ship, route);
      ship.waitAnchor = anchor;
      ship.status = "to_anchor";
      ship.visible = true;
      ship.heading = side === "W" ? 0 : Math.PI;
      this.log("ship", `${ship.alias} ${ship.name} 抵达河口，因泊位/装船机计划顺延，先驶往锚泊区`);
    } else {
      assignPath(ship, shipDirectRoute(side, bx));
      ship.status = "inbound_berth";
      ship.visible = true;
      this.log("ship", `${ship.alias} ${ship.name} 进港，驶向 ${ship.plannedBerth} 泊位（${ship.plannedLoader} 装船机）`);
    }
  }

  _spawnDue() {
    for (const ship of this.ships) {
      if (ship.status === "scheduled" && ship.arrive <= this.now && !ship.spawnQueued) {
        ship.spawnQueued = true;
        ship.visible = true;
        ship.side = this._sideForBerth(this.berthX[ship.plannedBerth]);
        const entry = shipEntryPoint(ship.side);
        ship.u = entry[0];
        ship.v = entry[1];
        ship.heading = ship.side === "W" ? 0 : Math.PI;
        this.pushTask("dispatch_ship", ship.id, `${ship.alias} ${ship.name} 进港调度`);
      }
    }
    for (const truck of this.trucks) {
      if (truck.status === "scheduled" && truck.arrive <= this.now && !truck.spawnQueued) {
        truck.spawnQueued = true;
        truck.status = "holding";
        truck.visible = false;
        truck.u = ENTRY_ROAD_SOUTH[0];
        truck.v = ENTRY_ROAD_SOUTH[1];
        truck.heading = -Math.PI / 2;
        this.pushTask("dispatch_truck", truck.id, `${truck.plate} 进场调度`);
      }
    }
    for (const train of this.trains) {
      if (train.status === "scheduled" && train.arrive <= this.now && !train.spawnQueued) {
        train.spawnQueued = true;
        train.status = "holding";
        train.visible = true;
        train.u = -700;
        train.v = this.world.rail.use_track_v;
        this.pushTask("dispatch_train", train.id, `${train.id} 进港调度`);
      }
    }
  }

  // ------------------------------------------------------------------- ticking
  tick(dt, warming = false) {
    if (!(dt > 0)) return;
    dt = Math.min(dt, 2.0);
    this.now += dt;
    this._moveActors(dt);
    this._spawnDue();
    this._drainStack();
    this._processHoppers(dt);
    this._updateLoaders(dt);
    this._updateShipLoading(dt);
    this._updateTrains(dt);
    this._updateShipDepartures();
    this._queueWaitingApproaches();
    this._updateStackers(dt);
    this._maintainWorkerAssignments();
    this._drainStack();
    if (!warming) {
      // keep only recent "system" noise sensible
    }
  }

  _moveActors(dt) {
    for (const ship of this.ships) {
      if (["inbound_berth", "to_anchor", "departing"].includes(ship.status) && ship.path) {
        if (ship.holdUntil && this.now < ship.holdUntil) continue;
        if (moveActor(ship, RATES.SHIP_SPEED, dt)) this._onShipMoveDone(ship);
      }
    }
    for (const truck of this.trucks) {
      if (["to_hopper", "to_bay", "outbound"].includes(truck.status) && truck.path) {
        const speed = truck.status === "to_bay" ? RATES.TRUCK_BAY_SPEED : RATES.TRUCK_SPEED;
        if (moveActor(truck, speed, dt)) this._onTruckMoveDone(truck);
      }
    }
    for (const train of this.trains) {
      if (["inbound", "exiting"].includes(train.status) && train.path) {
        if (moveActor(train, RATES.TRAIN_SPEED, dt)) this._onTrainMoveDone(train);
      }
    }
    for (const worker of this.workers) {
      if (worker.status === "walking" && worker.path) {
        if (moveActor(worker, RATES.WORKER_SPEED, dt)) {
          worker.path = null;
          worker.status = "idle";
          worker.walking = false;
        }
      }
    }
  }

  _onShipMoveDone(ship) {
    ship.path = null;
    if (ship.status === "inbound_berth") {
      ship.status = "berthed";
      ship.berth = ship.plannedBerth;
      ship.loaderId = ship.plannedLoader;
      ship.u = this.berthX[ship.plannedBerth];
      ship.v = SHIP_CENTER_V;
      this.log("ship", `${ship.alias} ${ship.name} 靠妥 ${ship.plannedBerth} 泊位，等待 ${ship.plannedLoader} 装船机`);
    } else if (ship.status === "to_anchor") {
      ship.status = "waiting";
      this.log("ship", `${ship.alias} ${ship.name} 在锚地待泊，等待泊位与装船机窗口`);
    } else if (ship.status === "departing") {
      ship.status = "departed";
      ship.visible = false;
      ship.berth = null;
      ship.loaderId = null;
      this.log("ship", `${ship.alias} ${ship.name} 离港完成，航行出港`);
    }
  }

  _onTruckMoveDone(truck) {
    truck.path = null;
    if (truck.status === "to_hopper") {
      truck.status = "queued";
      const hopper = this.hopperById.get(truck.hopperId);
      hopper.pending = Math.max(0, hopper.pending - 1);
      hopper.stack.push(truck.id);
      this.log("stack", `作业栈 PUSH ${truck.plate} 到达 ${hopper.id} 受煤坑排队（栈深 ${hopper.stack.length + (hopper.currentTruckId ? 1 : 0)}）`);
    } else if (truck.status === "to_bay") {
      truck.status = "unloading";
      truck.unloadProgress = 0;
      truck.unloadStartedAt = this.now;
      this.log("truck", `${truck.plate} 驶入卸煤位，开始举升卸煤`);
    } else if (truck.status === "outbound") {
      truck.status = "done";
      truck.visible = false;
      truck.tipperAngle = 0;
      this.log("truck", `${truck.plate} 出场完成`);
    }
  }

  _onTrainMoveDone(train) {
    train.path = null;
    if (train.status === "inbound") {
      train.status = "unloading";
      train.unloadProgress = 0;
      train.unloadedTons = 0;
      train.unloadStartedAt = this.now;
      train.departPendingAt = null;
      this.log("train", `列车 ${train.id} 停妥翻车机房，开始自动翻卸（${fmtTons(train.tons)} 吨 ${train.coalType}）`);
    } else if (train.status === "exiting") {
      train.status = "done";
      train.visible = false;
      this.log("train", `列车 ${train.id} 出场完成`);
    }
  }

  // ------------------------------------------------------------------ hoppers
  _processHoppers(dt) {
    for (const hopper of this.hoppers) {
      hopper.cooldown = Math.max(0, hopper.cooldown - dt);
      if (hopper.currentTruckId) {
        const truck = this.truckById.get(hopper.currentTruckId);
        if (truck && truck.status === "unloading") {
          if (!truck.paused) {
            truck.unloadProgress = clamp(truck.unloadProgress + dt / RATES.TRUCK_UNLOAD_TIME, 0, 1);
            truck.tipperAngle = truck.unloadProgress < 0.16
              ? (truck.unloadProgress / 0.16) * 0.82
              : truck.unloadProgress < 0.80
                ? 0.82
                : ((1 - truck.unloadProgress) / 0.20) * 0.82;
            if (truck.unloadProgress >= 1) {
              truck.unloadProgress = 0;
              truck.tipperAngle = 0;
              truck.loaded = false;
              truck.status = "outbound";
              const yard = this.yardById.get(truck.plannedYard);
              if (yard) {
                yard.stock += truck.tons;
                yard.received += truck.tons;
              }
              hopper.totalUnloaded += truck.tons;
              hopper.currentTruckId = null;
              hopper.cooldown = 2.2;
              assignPath(truck, buildTruckOutbound(truck.laneX));
              this.log("truck", `${truck.plate} 卸煤完成 +${fmtTons(truck.tons)}t → ${truck.plannedYard}（${truck.coalType}），驶向出场口`);
            }
          }
        } else if (truck && truck.status === "done") {
          hopper.currentTruckId = null;
        }
      }
      if (!hopper.currentTruckId && hopper.stack.length && hopper.cooldown <= 1e-6) {
        const truckId = hopper.stack.pop(); // LIFO
        const truck = this.truckById.get(truckId);
        if (truck && truck.status === "queued") {
          hopper.currentTruckId = truckId;
          truck.status = "to_bay";
          assignPath(truck, buildTruckBayPath(truck.laneX));
          this.log("stack", `作业栈 POP ${truck.plate} 自 ${hopper.id} 排队栈顶出栈，驶入卸煤位`);
        }
      }
    }
  }

  // ------------------------------------------------------------------ loaders
  _updateLoaders(dt) {
    for (const loader of this.loaders) {
      if (loader.state === "idle" && !loader.paused) {
        const candidates = this.ships
          .filter((s) => s.status === "berthed" && s.plannedLoader === loader.id && s.berth === s.plannedBerth)
          .sort((a, b) => a.plannedStart - b.plannedStart);
        if (candidates.length) {
          const ship = candidates[0];
          loader.shipId = ship.id;
          loader.state = "to_ship";
          loader.targetX = this.berthX[ship.plannedBerth];
          ship.loaderId = loader.id;
          this.log("equip", `${loader.id} 装船机受令 → ${ship.plannedBerth} 泊位（${ship.alias} ${ship.name}）`);
        }
      }
      if (loader.shipId) {
        const ship = this.shipById.get(loader.shipId);
        if (!ship || !["berthed", "loading"].includes(ship.status) || ship.berth !== ship.plannedBerth) {
          if (loader.state === "loading" && ship && ship.status === "loaded") {
            // handled by completeShipLoading
          }
          loader.shipId = null;
          loader.state = "idle";
          loader.targetX = loader.homeX;
          continue;
        }
      }
      if (loader.paused) continue;
      if (loader.state === "to_ship") {
        const ship = this.shipById.get(loader.shipId);
        const target = ship ? this.berthX[ship.plannedBerth] : loader.homeX;
        const d = target - loader.x;
        const step = RATES.LOADER_TRAVEL * dt;
        if (Math.abs(d) <= step + 0.01) {
          loader.x = target;
          const s = this.shipById.get(loader.shipId);
          if (s && s.status === "berthed") {
            s.status = "loading";
            s.loadingStartedAt = this.now;
            loader.state = "loading";
            this.log("ship", `${s.alias} ${s.name} 开始装船（${loader.id} 装船机到位，计划 ${fmtTons(s.demand)} 吨）`);
          }
        } else {
          loader.x += Math.sign(d) * step;
        }
        loader.targetX = target;
      } else if (loader.state === "idle") {
        loader.x += clamp(loader.homeX - loader.x, -RATES.LOADER_TRAVEL * dt, RATES.LOADER_TRAVEL * dt);
        loader.targetX = loader.homeX;
      }
    }
  }

  _consumeCargo(ship, amount) {
    let left = amount;
    let loaded = 0;
    while (left > 1e-6 && ship.cargoStack.length) {
      const lot = ship.cargoStack[ship.cargoStack.length - 1];
      // Check each lot, including when one tick crosses a LIFO batch boundary.
      const source = this.yardById.get(lot.yardId);
      if (source && this.stackerStates[source.stacker]?.paused) break;
      const take = Math.min(lot.tons, left);
      if (take <= 1e-9) break;
      lot.tons -= take;
      left -= take;
      loaded += take;
      ship.loadedTons += take;
      const yard = this.yardById.get(lot.yardId);
      if (yard) {
        yard.stock = Math.max(0, yard.stock - take);
        yard.reserved = Math.max(0, yard.reserved - take);
        yard.shipped += take;
      }
      if (lot.tons <= 0.01) {
        ship.cargoStack.pop();
        this.log("stack", `货堆栈 POP ${lot.yardId} ${fmtTons(lot.tons + take)}t → ${ship.alias} ${ship.name}（完成该批次装船）`);
      }
    }
    return loaded;
  }

  _updateShipLoading(dt) {
    for (const loader of this.loaders) {
      if (loader.state !== "loading" || loader.paused) continue;
      const ship = this.shipById.get(loader.shipId);
      if (!ship || ship.status !== "loading") continue;
      if (ship.paused || (ship.pauseUntil && this.now < ship.pauseUntil)) continue;
      const remain = ship.demand - ship.loadedTons;
      if (remain <= 0.01) {
        this._completeShipLoading(ship, loader);
        continue;
      }
      let planned = ship.cargoStack.reduce((s, l) => s + l.tons, 0);
      if (planned < remain - 0.01) {
        const added = this._ensureCargo(ship);
        // _ensureCargo logs the pushed lots itself
      }
      planned = ship.cargoStack.reduce((s, l) => s + l.tons, 0);
      if (planned <= 0.01) {
        if (!ship.waitingMaterial) {
          ship.waitingMaterial = true;
          this.log("warn", `${ship.alias} ${ship.name} 待料：${ship.coalType} 堆场库存告罄，等待车辆/列车补煤`);
        }
        continue;
      }
      ship.waitingMaterial = false;
      const want = Math.min(RATES.LOAD_RATE * dt, remain);
      let got = this._consumeCargo(ship, want);
      // if stack emptied mid-step and more is needed, top up on the next tick
      if (ship.loadedTons >= ship.demand - 0.02) {
        this._completeShipLoading(ship, loader);
      }
    }
  }

  _completeShipLoading(ship, loader) {
    ship.loadedTons = ship.demand;
    ship.status = "loaded";
    ship.loadedAt = this.now;
    ship.departAt = this.now + 8.0;
    ship.loaderId = null;
    loader.state = "idle";
    loader.shipId = null;
    loader.targetX = loader.homeX;
    // release any rounding leftovers
    for (const lot of ship.cargoStack) {
      const yard = this.yardById.get(lot.yardId);
      if (yard) yard.reserved = Math.max(0, yard.reserved - lot.tons);
    }
    ship.cargoStack = [];
    this.log("ship", `${ship.alias} ${ship.name} 装船完成 ${fmtTons(ship.demand)} 吨，${loader.id} 装船机归位`);
  }

  _updateTrains(dt) {
    for (const train of this.trains) {
      if (train.status === "unloading" && !train.paused) {
        if (train.unloadedTons < train.tons) {
          const delta = Math.min(RATES.TRAIN_UNLOAD * dt, train.tons - train.unloadedTons);
          train.unloadedTons += delta;
          train.unloadProgress = clamp(train.unloadedTons / train.tons, 0, 1);
          if (train.unloadedTons >= train.tons - 0.01) {
            train.unloadedTons = train.tons;
            train.unloadProgress = 1;
            const yard = this.yardById.get(train.plannedYard);
            if (yard) {
              yard.stock += train.tons;
              yard.received += train.tons;
            }
            train.departPendingAt = this.now + 2.5;
            this.log("train", `列车 ${train.id} 翻卸完成 +${fmtTons(train.tons)}t → ${train.plannedYard}（${train.coalType}）`);
          }
        } else if (train.departPendingAt != null && this.now >= train.departPendingAt) {
          train.status = "exiting";
          train.unloadProgress = 0;
          train.visible = true;
          assignPath(train, roundPath([[this.world.rail.train_stop_center_x, this.world.rail.use_track_v], [1500, this.world.rail.use_track_v]], 1, 1));
          this.log("train", `列车 ${train.id} 卸车完毕，驶离翻车机房`);
        }
      }
    }
  }

  _updateShipDepartures() {
    for (const ship of this.ships) {
      if (ship.status === "loaded" && ship.departAt != null && this.now >= ship.departAt) {
        const bx = this.berthX[ship.plannedBerth];
        ship.status = "departing";
        ship.berth = null;
        ship.loaderId = null;
        ship.visible = true;
        assignPath(ship, shipExitRoute(ship.side, bx));
        ship.pathStart = [bx, -11];
        ship.heading = ship.side === "W" ? 0 : Math.PI;
        this.log("ship", `${ship.alias} ${ship.name} 装船完毕离泊出港`);
      }
    }
  }

  _queueWaitingApproaches() {
    for (const ship of this.ships) {
      if (ship.status !== "waiting" || ship.approachQueued) continue;
      const bx = this.berthX[ship.plannedBerth];
      const side = ship.side || this._sideForBerth(bx);
      const route = shipFromAnchorRoute(side, bx, ship.u, ship.v);
      const transit = measurePath(route).length / RATES.SHIP_SPEED;
      if (this.now + transit + 1.5 >= ship.plannedStart) {
        ship.approachQueued = true;
        this.pushTask("ship_approach", ship.id, `${ship.alias} ${ship.name} 起锚靠泊`);
      }
    }
  }

  // ----------------------------------------------------------------- stackers
  // Both the control room and the 3D layer use the current LIFO batch.
  transferFor(loader) {
    const ship = this.shipById.get(loader.shipId);
    const lot = ship?.cargoStack.at(-1);
    const yard = lot && this.yardById.get(lot.yardId);
    const stacker = yard && this.stackerStates[yard.stacker];
    const hold = loader.paused || ship?.paused || ship?.pauseUntil > this.now;
    const loading = loader.state === "loading" && ship?.status === "loading";
    const blocked = loading && stacker?.paused;
    const running = Boolean(loading && !hold && !blocked && yard && !ship.waitingMaterial);
    return {
      shipId: ship?.id, berth: ship?.berth, yard: yard?.id,
      line: yard && this.world.lines[yard.line]?.id, stacker: stacker?.id,
      running, stopped: Boolean(hold || blocked),
      label: hold ? "暂停" : blocked ? stacker.id + " 暂停" : running ? "装船中"
        : loading ? "待料" : loader.state === "to_ship" ? "对位中" : "待命",
    };
  }

  _updateStackers(dt) {
    const flows = this.loaders.map((l) => this.transferFor(l));
    for (const st of this.stackerStates) {
      const out = flows.find((f) => f.running && f.stacker === st.id);
      const receiving = (t) => !t.paused && t.status === "unloading" && st.yards.includes(t.plannedYard);
      const inbound = this.trucks.find(receiving) || this.trains.find(receiving);
      st.activeYard = out?.yard || inbound?.plannedYard || null;
      st.active = Boolean(st.activeYard && !st.paused);
      st.operation = st.paused ? "暂停" : out ? "取料中" : inbound ? "堆料中" : "待命";
      // Use the pile block next to the assigned line as the visual work face.
      const yard = this.yardById.get(st.activeYard);
      const block = yard && this.world.yard.pile_blocks_u[yard.line];
      st.targetX = block ? (block[0] + block[1]) / 2 : st.homeX;
      if (!st.paused) st.x += clamp(st.targetX - st.x, -1.1 * dt, 1.1 * dt);
    }
  }

  // ------------------------------------------------------------------ workers
  _workerRoute(worker, targetU, targetV, mode) {
    const u0 = worker.u, v0 = worker.v;
    let pts;
    if (mode === "short") {
      pts = [[u0, v0], [targetU, targetV]];
    } else if (mode === "gate" && v0 > 500) {
      pts = [
        [u0, v0],
        [u0, 1140],
        [EAST_RING_X, 1140],
        [EAST_RING_X, 34],
        [targetU, 34],
        [targetU, targetV],
      ];
    } else {
      pts = [
        [u0, v0],
        [u0, 34],
        [targetU, 34],
        [targetU, targetV],
      ];
    }
    return roundPath(pts, 3.0, 2);
  }

  _assignWorker(roleKey, targetKey, targetU, targetV, mode = "quay") {
    if (this.workers.some((w) => w.assigned === targetKey)) return null;
    const worker = this.workers.find((w) => w.roleKey === roleKey && !w.assigned);
    if (!worker) return null;
    worker.assigned = targetKey;
    const pts = this._workerRoute(worker, targetU, targetV, mode);
    assignPath(worker, pts);
    if (worker.pathLen < 0.4) {
      worker.path = null;
      worker.status = "idle";
      worker.walking = false;
      worker.u = targetU;
      worker.v = targetV;
    } else {
      worker.status = "walking";
      worker.walking = true;
    }
    return worker;
  }

  _maintainWorkerAssignments() {
    // release finished assignments
    for (const w of this.workers) {
      if (!w.assigned) continue;
      const key = w.assigned;
      let keep = false;
      if (key.startsWith("ship:")) {
        const s = this.shipById.get(key.slice(5));
        keep = Boolean(s && s.status === "loading");
      } else if (key.startsWith("hopper:")) {
        const h = this.hopperById.get(key.slice(7));
        keep = Boolean(h && (h.currentTruckId || h.stack.length || h.pending));
      } else if (key === "weigh") {
        keep = this.trucks.some((t) =>
          ["holding", "to_hopper", "queued", "to_bay", "unloading"].includes(t.status),
        );
      } else if (key.startsWith("train:")) {
        const tr = this.trainById.get(key.slice(6));
        keep = Boolean(tr && tr.status === "unloading");
      }
      if (!keep) w.assigned = null;
    }
    // tally clerks for loading berths
    for (const s of this.ships) {
      if (s.status !== "loading") continue;
      const key = `ship:${s.id}`;
      const bx = this.berthX[s.plannedBerth];
      this._assignWorker("tally", key, bx + 5.0, 20.5, "quay");
    }
    // safety officer + yard inspector at active receiving pits
    for (const h of this.hoppers) {
      if (!(h.currentTruckId || h.stack.length || h.pending)) continue;
      const tu = h.laneX - 4.6;
      this._assignWorker("safety", `hopper:${h.id}`, tu, 47.5, "gate");
      this._assignWorker("yard", `hopper:${h.id}`, tu + 8.0, 49.0, "quay");
    }
    // weighbridge operator while trucks are in the entry system
    if (this.trucks.some((t) => ["holding", "to_hopper", "queued", "to_bay", "unloading"].includes(t.status))) {
      this._assignWorker("weigh", "weigh", 643.4, 1153.4, "short");
    }
    // rail attendant while a train is in the dumper
    for (const tr of this.trains) {
      if (tr.status === "unloading") {
        this._assignWorker("rail", `train:${tr.id}`, 532.0, 786.0, "short");
      }
    }
  }

  _updateWorkers(dt) {
    for (const worker of this.workers) {
      if (worker.status === "walking" && worker.path) {
        if (moveActor(worker, RATES.WORKER_SPEED, dt)) {
          worker.path = null;
          worker.status = "idle";
          worker.walking = false;
        }
      }
    }
  }

  // -------------------------------------------------------------- resolution
  resolveShip(ref) {
    if (ref == null) return null;
    const raw = String(ref).trim();
    if (!raw) return null;
    const low = raw.toLowerCase();
    const live = this.ships.filter((s) => !["departed", "cancelled"].includes(s.status));
    let s = live.find((x) => x.id.toLowerCase() === low);
    if (s) return s;
    s = live.find((x) => x.alias === raw || x.name === raw || x.name.toLowerCase() === low);
    if (s) return s;
    const m = /^(\d+)\s*号?船?$/.exec(raw);
    if (m) {
      const alias = `${m[1]}号船`;
      s = live.find((x) => x.alias === alias);
      if (s) return s;
      s = this.ships.find((x) => x.alias === alias || x.id === `SHIP-${String(m[1]).padStart(2, "0")}`);
      if (s) return s;
    }
    if (/^\d+$/.test(raw)) {
      s = live.find((x) => x.alias === `${raw}号船`);
      if (s) return s;
    }
    s = live.find((x) => x.name.includes(raw));
    if (s) return s;
    return this.ships.find((x) => x.id.toLowerCase() === low) || null;
  }

  resolveTruck(ref) {
    if (ref == null) return null;
    const raw = String(ref).trim();
    const low = raw.toLowerCase();
    return this.trucks.find((t) => t.id.toLowerCase() === low || t.plate === raw || t.plate.toLowerCase() === low) || null;
  }

  resolveYard(ref) {
    if (ref == null) return null;
    const m = /Y\s*(\d{1,2})/i.exec(String(ref));
    if (!m) return null;
    return this.yardById.get(`Y${Number(m[1])}`) || null;
  }

  _shiftReservations(ship, delta) {
    if (!ship.reservation) return;
    const old = ship.reservation;
    for (const key of ["berths", "loaders"]) {
      const id = key === "berths" ? old.berth : old.loader;
      const arr = this.reservations[key][id];
      if (!arr) continue;
      for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i].shipId === ship.id) arr.splice(i, 1);
      }
    }
    old.start += delta;
    old.end += delta;
    this.reservations.berths[old.berth].push({ ...old });
    this.reservations.loaders[old.loader].push({ ...old });
  }

  _releaseShipCargo(ship) {
    for (const lot of ship.cargoStack) {
      const yard = this.yardById.get(lot.yardId);
      if (yard) yard.reserved = Math.max(0, yard.reserved - lot.tons);
    }
    ship.cargoStack = [];
  }

  _removeReservation(ship) {
    if (!ship.reservation) return;
    const r = ship.reservation;
    for (const key of ["berths", "loaders"]) {
      const id = key === "berths" ? r.berth : r.loader;
      const arr = this.reservations[key][id];
      if (!arr) continue;
      for (let i = arr.length - 1; i >= 0; i--) if (arr[i].shipId === ship.id) arr.splice(i, 1);
    }
  }

  // ---------------------------------------------------------------- actions
  reassignCoal(yardRef, shipRef, tons) {
    const yard = this.resolveYard(yardRef);
    const target = this.resolveShip(shipRef);
    if (!yard) return { ok: false, message: `未找到堆场 ${yardRef}` };
    if (!target) return { ok: false, message: `未找到船舶 ${shipRef}` };
    if (["departed", "loaded", "departing", "cancelled"].includes(target.status)) {
      return { ok: false, message: `${target.alias} 当前状态为「${STATUS_CN[target.status] || target.status}」，无法改配未装煤炭` };
    }
    const others = this.ships.filter((s) => s !== target && !["departed", "cancelled"].includes(s.status));
    const freeY = Math.max(0, yard.stock - yard.reserved);
    const donorLots = [];
    for (const s of others) {
      for (const lot of s.cargoStack) {
        if (lot.yardId === yard.id && lot.tons > 0.01) donorLots.push({ ship: s, lot });
      }
    }
    const totalDonor = donorLots.reduce((a, b) => a + b.lot.tons, 0);
    const availableY = freeY + totalDonor;
    if (availableY <= 0.01) {
      return { ok: false, message: `${yard.id} 的${yard.coalType}库存已全部被占用，暂无可调拨煤量` };
    }
    const plannedBefore = target.cargoStack.reduce((a, b) => a + b.tons, 0);
    const targetNeed = Math.max(0, target.demand - target.loadedTons - plannedBefore);
    const removableOther = target.cargoStack.reduce((a, b) => a + (b.yardId === yard.id ? 0 : b.tons), 0);
    const capacity = targetNeed + removableOther;
    if (capacity <= 0.01) {
      return { ok: false, message: `${target.alias} 的货量已全部由 ${yard.id} 覆盖，且需求已排满，无需重复改配` };
    }
    const request = tons != null && Number(tons) > 0 ? Number(tons) : availableY;
    const move = Math.min(request, availableY, capacity);
    if (move <= 0.01) {
      return { ok: false, message: `${yard.id} 可用煤量不足或 ${target.alias} 需求余量不足` };
    }
    const absorb = Math.min(move, targetNeed);
    const swapOut = move - absorb;
    // 1) source the coal: free stock first, then LIFO lots from other ships
    const freeTake = Math.min(move, freeY);
    let donorTake = move - freeTake;
    let left = donorTake;
    const donorShips = [];
    for (let i = donorLots.length - 1; i >= 0 && left > 0.01; i--) {
      const { ship, lot } = donorLots[i];
      if (!ship.cargoStack.includes(lot)) continue;
      const take = Math.min(lot.tons, left);
      lot.tons -= take;
      if (lot.tons <= 0.01) {
        const idx = ship.cargoStack.indexOf(lot);
        if (idx >= 0) ship.cargoStack.splice(idx, 1);
      }
      if (!donorShips.includes(ship)) donorShips.push(ship);
      left -= take;
    }
    donorTake = donorTake - left;
    const moved = freeTake + donorTake;
    if (moved <= 0.01) return { ok: false, message: `${yard.id} 没有可调拨的煤量` };
    if (freeTake > 0.01) yard.reserved += freeTake;
    target.cargoStack.push({ id: `LOT-${++this.counters.lots}`, yardId: yard.id, tons: moved, coalType: yard.coalType });
    // 2) replace the target's existing other-yard plan (or release it when it came from free stock)
    let swapLeft = swapOut;
    const removed = [];
    for (let i = target.cargoStack.length - 1; i >= 0 && swapLeft > 0.01; i--) {
      const lot = target.cargoStack[i];
      if (lot.yardId === yard.id) continue;
      const take = Math.min(lot.tons, swapLeft);
      lot.tons -= take;
      if (lot.tons <= 0.01) target.cargoStack.splice(i, 1);
      removed.push({ yardId: lot.yardId, coalType: lot.coalType, tons: take });
      swapLeft -= take;
    }
    let donorReturn = donorTake;
    let di = 0;
    for (const r of removed) {
      let give = 0;
      if (donorReturn > 0.01 && donorShips.length) {
        give = Math.min(r.tons, donorReturn);
        const ship = donorShips[di % donorShips.length];
        ship.cargoStack.push({ id: `LOT-${++this.counters.lots}`, yardId: r.yardId, tons: give, coalType: r.coalType });
        donorReturn -= give;
        di++;
      }
      const released = r.tons - give;
      if (released > 0.01) {
        const y = this.yardById.get(r.yardId);
        if (y) y.reserved = Math.max(0, y.reserved - released);
      }
    }
    const msg = `${yard.id} 的 ${fmtTons(moved)} 吨${yard.coalType}改配给 ${target.alias} ${target.name}（库存划拨 ${fmtTons(freeTake)}t，其他船调拨 ${fmtTons(donorTake)}t，置换原计划煤 ${fmtTons(swapOut)}t）`;
    this.log("ai", `人工/AI 干预：${msg}`);
    return { ok: true, message: msg, moved, swapped: swapOut, target: target.alias };
  }

  _uniqueTruckPlate() {
    return `苏C·AI${String(Math.floor(Math.random() * 900) + 100)}`;
  }

  addTruckAction(action) {
    const coalType = action.coalType || "动力煤";
    const ids = new Set(this.trucks.map((t) => t.id));
    let n = this.trucks.length + 1;
    let id = action.id;
    if (!id) {
      // Use a distinct "TRK-Axx" series so chat/AI-added trucks never collide
      // with numbered IDs that arrive later in a user-submitted bill.
      do { id = `TRK-A${String(n).padStart(2, "0")}`; n++; } while (ids.has(id));
    }
    if (ids.has(id) || this.ships.some((s) => s.id === id) || this.trains.some((t) => t.id === id)) {
      return { ok: false, message: `编号已存在: ${id}` };
    }
    let arriveSec;
    if (typeof action.arrive === "string") {
      const t = parseClock(action.arrive);
      if (t == null) return { ok: false, message: `到场时间格式错误: ${action.arrive}` };
      arriveSec = t < this.now - 0.5 ? this.now + 2 : t;
    } else if (typeof action.arrive === "number") {
      arriveSec = this.now + Math.max(0, action.arrive);
    } else {
      arriveSec = this.now + 5;
    }
    const raw = {
      title: "智能加车",
      source: "AI/人工",
      trucks: [
        {
          id,
          plate: action.plate || this._uniqueTruckPlate(),
          arrive: fmtClock(arriveSec),
          tons: Number(action.tons) > 0 ? Number(action.tons) : 35,
          coalType,
          target: action.target || "auto",
        },
      ],
    };
    const res = this.submitBill(raw, { silent: false });
    if (!res.ok) return { ok: false, message: res.errors.join("；") };
    return { ok: true, message: `已追加车辆 ${raw.trucks[0].plate}，预计 ${fmtClock(arriveSec, false)} 到场，${fmtTons(raw.trucks[0].tons)} 吨${coalType}`, plan: res.plan };
  }

  applyAction(action, opts = {}) {
    if (!action || typeof action !== "object") return { ok: false, message: "无效动作" };
    const type = String(action.type || "").trim();
    switch (type) {
      case "reassign_coal":
        return this.reassignCoal(action.yard, action.ship, action.tons);
      case "delay_ship":
      case "advance_ship": {
        const ship = this.resolveShip(action.ship ?? action.shipId);
        if (!ship) return { ok: false, message: `未找到船舶 ${action.ship ?? action.shipId}` };
        const sign = type === "delay_ship" ? 1 : -1;
        const seconds = Number(action.seconds || 0) + Number(action.minutes || 0) * 60;
        if (!(seconds > 0)) return { ok: false, message: "延迟/提前时间必须大于 0" };
        const delta = sign * seconds;
        if (ship.status === "scheduled") {
          ship.arrive = Math.max(this.now + 1, ship.arrive + delta);
          const newStart = Math.max(this.now + ship.transitDirect + 2.5, ship.plannedStart + delta);
          this._shiftReservations(ship, newStart - ship.plannedStart);
          ship.plannedEnd += newStart - ship.plannedStart;
          ship.plannedStart = newStart;
          this.log("ai", `干预：${ship.alias} ${ship.name} ${sign > 0 ? "推迟" : "提前"} ${fmtTons(seconds / 60, 1)} 分钟，预计 ${fmtClock(ship.arrive, false)} 到场`);
          return { ok: true, message: `${ship.alias} 已${sign > 0 ? "推迟" : "提前"} ${fmtTons(seconds / 60, 1)} 分钟，预计 ${fmtClock(ship.arrive, false)} 到场` };
        }
        if (["to_anchor", "waiting", "inbound_berth", "berthed"].includes(ship.status)) {
          if (sign > 0) {
            ship.holdUntil = Math.max(ship.holdUntil || 0, this.now + seconds);
            if (ship.status === "waiting") ship.plannedStart += seconds;
          } else {
            ship.holdUntil = Math.max(this.now, (ship.holdUntil || this.now) - seconds);
            if (ship.status === "waiting") ship.plannedStart = Math.max(this.now + 1, ship.plannedStart - seconds);
            ship.approachQueued = ship.approachQueued && ship.status === "waiting";
          }
          this.log("ai", `干预：${ship.alias} ${ship.name} ${sign > 0 ? "作业顺延" : "作业提前"} ${fmtTons(seconds / 60, 1)} 分钟`);
          return { ok: true, message: `${ship.alias} 现场作业已${sign > 0 ? "顺延" : "提前"} ${fmtTons(seconds / 60, 1)} 分钟` };
        }
        if (["loading", "loaded"].includes(ship.status)) {
          if (sign > 0) {
            ship.pauseUntil = Math.max(ship.pauseUntil || 0, this.now + seconds);
            if (ship.status === "loaded") ship.departAt += seconds;
          } else {
            ship.pauseUntil = Math.max(this.now, (ship.pauseUntil || this.now) - seconds);
            if (ship.status === "loaded") ship.departAt = Math.max(this.now, ship.departAt - seconds);
          }
          this.log("ai", `干预：${ship.alias} ${ship.name} 装船/离泊计划${sign > 0 ? "顺延" : "提前"} ${fmtTons(seconds / 60, 1)} 分钟`);
          return { ok: true, message: `${ship.alias} 作业已${sign > 0 ? "顺延" : "提前"} ${fmtTons(seconds / 60, 1)} 分钟` };
        }
        return { ok: false, message: `${ship.alias} 当前状态无法调整到场时间` };
      }
      case "cancel_ship": {
        const ship = this.resolveShip(action.ship ?? action.shipId);
        if (!ship) return { ok: false, message: `未找到船舶 ${action.ship ?? action.shipId}` };
        if (["berthed", "loading", "loaded", "departing"].includes(ship.status)) {
          return { ok: false, message: `${ship.alias} 已在港作业，不能直接取消；可先暂停装船或调整计划` };
        }
        ship.status = "cancelled";
        ship.visible = false;
        ship.path = null;
        this._releaseShipCargo(ship);
        this._removeReservation(ship);
        this.log("ai", `干预：取消船舶 ${ship.alias} ${ship.name} 的作业计划`);
        return { ok: true, message: `已取消 ${ship.alias} ${ship.name} 的作业计划` };
      }
      case "pause_ship": {
        const ship = this.resolveShip(action.ship ?? action.shipId);
        if (!ship) return { ok: false, message: `未找到船舶 ${action.ship ?? action.shipId}` };
        ship.paused = true;
        this.log("ai", `人工干预：暂停 ${ship.alias} ${ship.name} 装船/航行`);
        return { ok: true, message: `已暂停 ${ship.alias} 作业` };
      }
      case "resume_ship": {
        const ship = this.resolveShip(action.ship ?? action.shipId);
        if (!ship) return { ok: false, message: `未找到船舶 ${action.ship ?? action.shipId}` };
        ship.paused = false;
        ship.pauseUntil = 0;
        ship.holdUntil = 0;
        this.log("ai", `人工干预：恢复 ${ship.alias} ${ship.name} 作业`);
        return { ok: true, message: `已恢复 ${ship.alias} 作业` };
      }
      case "add_truck":
        return this.addTruckAction(action);
      case "assign_yard": {
        // reserved for future extension
        return { ok: false, message: "暂不支持直接改派堆场，可使用 reassign_coal 调整煤源" };
      }
      case "note": {
        const text = String(action.text || action.message || "").slice(0, 200);
        if (!text) return { ok: false, message: "备注为空" };
        this.log("ai", `AI 建议：${text}`);
        return { ok: true, message: text };
      }
      default:
        return { ok: false, message: `未知动作类型: ${type}` };
    }
  }

  applyActions(actions, source = "AI") {
    const results = [];
    if (!Array.isArray(actions)) return results;
    for (const action of actions) {
      try {
        results.push({ action, ...this.applyAction(action) });
      } catch (err) {
        results.push({ action, ok: false, message: String(err?.message || err) });
      }
    }
    return results;
  }

  setPaused(id, paused) {
    const target = this.shipById.get(id) || this.truckById.get(id) || this.trainById.get(id) ||
      this.loaders.find((l) => l.id === id) || this.stackerStates.find((s) => s.id === id) || this.workers.find((w) => w.id === id);
    if (!target) return false;
    target.paused = Boolean(paused);
    if (Boolean(paused) && target.pauseUntil) target.pauseUntil = 0;
    this._updateStackers(0);
    this.log("manual", `${paused ? "暂停" : "恢复"} ${id}（人工干预）`);
    return true;
  }

  setLoaderOverride(id, patch = {}) {
    const loader = this.loaders.find((l) => l.id === id);
    if (!loader) return false;
    if (Number.isFinite(patch.slew)) loader.manualYaw = clamp(Number(patch.slew), -1.2, 1.2);
    if (Number.isFinite(patch.boom)) loader.manualBoom = clamp(Number(patch.boom), -0.35, 0.45);
    return true;
  }

  // --------------------------------------------------------------- snapshots
  getKpis() {
    const activeShips = this.ships.filter((s) => !["departed", "cancelled"].includes(s.status));
    const inPort = this.ships.filter((s) => ["berthed", "loading", "loaded", "departing"].includes(s.status));
    const inbound = this.ships.filter((s) => ["to_anchor", "waiting", "inbound_berth"].includes(s.status));
    const loading = this.ships.filter((s) => s.status === "loading");
    const todayLoaded = this.ships.reduce((sum, s) => sum + s.loadedTons, 0);
    const stockTotal = this.yards.reduce((sum, y) => sum + y.stock, 0);
    const trucksActive = this.trucks.filter((t) => ["holding", "to_hopper", "queued", "to_bay", "unloading", "outbound"].includes(t.status));
    const trucksDone = this.trucks.filter((t) => t.status === "done").length;
    const trainsActive = this.trains.filter((t) => ["inbound", "unloading", "exiting"].includes(t.status));
    const loadersActive = this.loaders.filter((l) => l.state !== "idle").length;
    return {
      shipsPlanned: activeShips.length,
      shipsInPort: inPort.length,
      shipsInbound: inbound.length,
      shipsLoading: loading.length,
      todayLoaded,
      stockTotal,
      trucksActive: trucksActive.length,
      trucksDone,
      trucksTotal: this.trucks.filter((t) => t.status !== "cancelled").length,
      activeTrain: trainsActive.length,
      loadersActive,
      stackDepth: this.taskStack.items.length,
      activeHoppers: this.hoppers.filter((h) => h.currentTruckId || h.stack.length || h.pending).length,
      loadingProgress: loading.length
        ? loading.reduce((sum, s) => sum + s.loadedTons / s.demand, 0) / loading.length
        : 0,
    };
  }

  getSnapshot() {
    const kpis = this.getKpis();
    const r1 = (v) => Math.round(v * 10) / 10;
    const ships = this.ships.map((s) => ({
      id: s.id,
      kind: "ship",
      name: s.name,
      alias: s.alias,
      coalType: s.coalType,
      demand: s.demand,
      loadedTons: r1(s.loadedTons),
      progress: s.demand > 0 ? clamp(s.loadedTons / s.demand, 0, 1) : 0,
      status: s.status,
      statusLabel: STATUS_CN[s.status] || s.status,
      arrive: s.arrive,
      arriveClock: fmtClock(s.arrive, false),
      plannedStart: s.plannedStart,
      plannedStartClock: fmtClock(s.plannedStart, false),
      plannedEndClock: fmtClock(s.plannedEnd, false),
      plannedBerth: s.plannedBerth,
      plannedLoader: s.plannedLoader,
      berth: s.berth,
      loaderId: s.loaderId,
      waitingMaterial: Boolean(s.waitingMaterial),
      paused: Boolean(s.paused || (s.pauseUntil && s.pauseUntil > this.now)),
      visible: s.visible,
      u: s.u,
      v: s.v,
      heading: s.heading,
      eta: s.arrive,
      cargoStack: s.cargoStack.map((l) => ({ yardId: l.yardId, tons: r1(l.tons), coalType: l.coalType })),
      sourceBill: s.sourceBill,
      tag: s.tag || "",
    }));
    ships.sort((a, b) => {
      const dead = (s) => ["departed", "cancelled"].includes(s.status);
      if (dead(a) !== dead(b)) return dead(a) ? 1 : -1;
      const sa = a.status === "scheduled" ? 1 : 0;
      const sb = b.status === "scheduled" ? 1 : 0;
      if (sa !== sb) return sa - sb;
      return a.plannedStart - b.plannedStart;
    });
    const trucks = this.trucks.map((t) => ({
      id: t.id,
      kind: "truck",
      plate: t.plate,
      coalType: t.coalType,
      tons: t.tons,
      status: t.status,
      statusLabel: STATUS_CN[t.status] || t.status,
      arrive: t.arrive,
      arriveClock: fmtClock(t.arrive, false),
      plannedYard: t.plannedYard,
      hopperId: t.hopperId,
      laneX: t.laneX,
      targetSpec: t.targetSpec,
      visible: t.visible,
      loaded: t.loaded,
      unloadProgress: t.unloadProgress,
      tipperAngle: t.tipperAngle,
      u: t.u,
      v: t.v,
      heading: t.heading,
      paused: Boolean(t.paused),
      sourceBill: t.sourceBill,
      tag: t.tag || "",
    }));
    const trains = this.trains.map((tr) => ({
      id: tr.id,
      kind: "train",
      name: tr.name,
      coalType: tr.coalType,
      tons: tr.tons,
      unloadedTons: r1(tr.unloadedTons),
      unloadProgress: tr.unloadProgress,
      status: tr.status,
      statusLabel: STATUS_CN[tr.status] || tr.status,
      arriveClock: fmtClock(tr.arrive, false),
      plannedYard: tr.plannedYard,
      visible: tr.visible,
      u: tr.u,
      v: tr.v,
      heading: tr.heading,
      paused: Boolean(tr.paused),
      sourceBill: tr.sourceBill,
    }));
    const workers = this.workers.map((w) => ({
      id: w.id,
      name: w.name,
      role: w.role,
      roleKey: w.roleKey,
      status: w.status,
      assigned: w.assigned,
      u: w.u,
      v: w.v,
      heading: w.heading,
      visible: w.visible,
    }));
    const loaders = this.loaders.map((l) => ({
      id: l.id,
      zones: l.zones,
      transfer: this.transferFor(l),
      x: l.x,
      state: l.state,
      shipId: l.shipId,
      targetX: l.targetX,
      homeX: l.homeX,
      manualYaw: l.manualYaw,
      manualBoom: l.manualBoom,
      paused: l.paused,
    }));
    const stackers = this.stackerStates.map((s) => ({
      id: s.id,
      yards: s.yards,
      x: s.x,
      homeX: s.homeX,
      v: s.v,
      active: s.active,
      operation: s.operation,
      activeYard: s.activeYard,
      paused: s.paused,
      manualYaw: s.manualYaw,
      manualBoom: s.manualBoom,
    }));
    const gantries = this.gantries.map((g) => ({ ...g }));
    const yards = this.yards.map((y) => ({
      id: y.id,
      coalType: y.coalType,
      stock: y.stock,
      reserved: y.reserved,
      available: Math.max(0, y.stock - y.reserved),
      initial: y.initial,
      received: y.received,
      shipped: y.shipped,
      line: y.line,
      stacker: y.stacker,
      percent: clamp(y.stock / Math.max(y.initial, 1), 0, 1.4),
    }));
    const hoppers = this.hoppers.map((h) => ({
      id: h.id,
      lineX: h.lineX,
      laneX: h.laneX,
      currentTruckId: h.currentTruckId,
      stack: h.stack.slice(),
      pending: h.pending,
      cooldown: h.cooldown,
      totalUnloaded: h.totalUnloaded,
    }));
    const logs = this.logs.slice(-90).map((l) => ({ clock: l.clock, kind: l.kind, message: l.message, t: l.t }));
    return {
      time: this.now,
      clock: fmtClock(this.now),
      kpis,
      ships,
      trucks,
      trains,
      workers,
      loaders,
      stackers,
      gantries,
      yards,
      hoppers,
      stackItems: this.taskStack.snapshot(12),
      stackDepth: this.taskStack.items.length,
      stackHistory: this.taskStack.history.slice(-24).map((h) => ({ ...h, clock: fmtClock(h.now, false) })),
      logs,
      bills: this.bills.map((b) => ({
        title: b.title,
        source: b.source,
        submittedClock: fmtClock(b.submittedAt, false),
        summary: {
          ships: b.summary.ships.map((s) => ({ ...s })),
          trucks: b.summary.trucks.map((s) => ({ ...s })),
          trains: b.summary.trains.map((s) => ({ ...s })),
        },
      })),
    };
  }

  aiContext() {
    const snap = this.getSnapshot();
    return {
      clock: snap.clock,
      rates: {
        loadRateTonnesPerSimSecond: RATES.LOAD_RATE,
        note: "时间以仿真时钟计；延迟参数使用 minutes（分钟）",
      },
      kpis: snap.kpis,
      ships: snap.ships
        .filter((s) => !["departed", "cancelled"].includes(s.status))
        .map((s) => ({
          id: s.id, alias: s.alias, name: s.name, status: s.status, coalType: s.coalType,
          demandTons: s.demand, loadedTons: s.loadedTons, arrive: s.arriveClock,
          plannedStart: s.plannedStartClock, berth: s.plannedBerth, loader: s.plannedLoader,
          cargoLots: s.cargoStack, note: s.waitingMaterial ? "待料" : undefined,
        })),
      trucks: snap.trucks
        .filter((t) => t.status !== "done")
        .slice(0, 30)
        .map((t) => ({
          id: t.id, plate: t.plate, status: t.status, coalType: t.coalType, tons: t.tons,
          arrive: t.arriveClock, yard: t.plannedYard, hopper: t.hopperId,
        })),
      trains: snap.trains
        .filter((t) => t.status !== "done")
        .map((t) => ({ id: t.id, status: t.status, arrive: t.arriveClock, tons: t.tons, coalType: t.coalType, yard: t.plannedYard })),
      yards: snap.yards.map((y) => ({ id: y.id, coalType: y.coalType, stockTons: y.stock, reservedTons: y.reserved, availableTons: y.available })),
      loaders: snap.loaders,
      hopperQueues: snap.hoppers.map((h) => ({ id: h.id, current: h.currentTruckId, stack: h.stack, pending: h.pending })),
      taskStack: snap.stackItems,
      recentEvents: snap.logs.slice(-18).map((l) => `${l.clock} ${l.message}`),
      allowedActions: [
        '{type:"reassign_coal", yard:"Y3", ship:"2号船", tons:300} （可省略 tons 表示该堆场全部可调煤炭）',
        '{type:"delay_ship", ship:"2号船", minutes:5}',
        '{type:"advance_ship", ship:"2号船", minutes:2}',
        '{type:"cancel_ship", ship:"7号船"}',
        '{type:"pause_ship", ship:"1号船"}',
        '{type:"resume_ship", ship:"1号船"}',
        '{type:"add_truck", arrive:"08:01:30", tons:35, coalType:"动力煤"}',
        '{type:"note", text:"判断依据"}',
      ],
    };
  }
}
