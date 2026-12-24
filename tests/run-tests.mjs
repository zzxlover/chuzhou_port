// Logic-level acceptance tests for the port scheduler. Run: npm test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PortSim } from "../src/sim/PortSim.js";
import { normalizeBill, parseBillText } from "../src/sim/bill.js";
import { SAMPLE_BILL_TEXT, SAMPLE_AI_BILL } from "../src/data/demo.js";
import { localChatReply, parseLocalChat } from "../src/sim/chat.js";
import { DispatchStack, parseClock, fmtClock, roundPath, measurePath } from "../src/sim/util.js";
import { parseAIResponse, buildAIMessages, buildBillDispatchMessages } from "../src/ai/prompts.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const world = JSON.parse(fs.readFileSync(path.join(root, "src/config/world.json"), "utf8"));

let passed = 0;
const results = [];
function test(name, fn) {
  try {
    fn();
    passed++;
    results.push({ name, ok: true });
    console.log(`  ✓ ${name}`);
  } catch (err) {
    results.push({ name, ok: false, error: err });
    console.error(`  ✗ ${name}\n    ${err?.stack || err}`);
  }
}

console.log("\n[1] utility / parsing");
test("parseClock accepts HH:MM and HH:MM:SS", () => {
  assert.equal(parseClock("08:00"), 8 * 3600);
  assert.equal(parseClock("8:05:10"), 8 * 3600 + 310);
  assert.equal(parseClock("25:00"), null);
  assert.equal(fmtClock(8 * 3600 + 5), "08:00:05");
});
test("roundPath keeps endpoints and cuts corners", () => {
  const p = roundPath([[0, 0], [10, 0], [10, 10]], 2, 4);
  assert.deepEqual(p[0], [0, 0]);
  assert.deepEqual(p[p.length - 1], [10, 10]);
  assert.ok(p.length > 3);
  const len = measurePath(p).length;
  assert.ok(len > 19.0 && len <= 20.01, `rounded length ${len}`);
});
test("DispatchStack is LIFO", () => {
  const s = new DispatchStack();
  s.push({ type: "a", label: "A" });
  s.push({ type: "b", label: "B" });
  assert.equal(s.pop().label, "B");
  assert.equal(s.pop().label, "A");
});
test("bill normalization validates and maps aliases", () => {
  const r = normalizeBill({
    title: "test",
    ships: [{ id: "S1", name: "船1", arrive: "09:00", tons: 500, coalType: "电煤" }],
    trucks: [{ id: "T1", plate: "苏C·12345", arrive: "08:30", tons: 35, coalType: "动力煤" }],
  }, 8 * 3600);
  assert.ok(r.ok, r.errors.join(";"));
  assert.equal(r.bill.ships[0].coalType, "动力煤");
  assert.equal(r.bill.ships[0].arrive, 9 * 3600);
  assert.equal(r.bill.trucks.length, 1);
});
test("bill normalization rejects malformed input", () => {
  const r = parseBillText("{ bad json", 8 * 3600);
  assert.equal(r.ok, false);
  const r2 = normalizeBill({ ships: [{ id: "X", arrive: "99:99", tons: 0, coalType: "钻石" }] }, 8 * 3600);
  assert.equal(r2.ok, false);
  assert.ok(r2.errors.length >= 2);
});
test("sample bill is valid", () => {
  const r = parseBillText(SAMPLE_BILL_TEXT, 8 * 3600);
  assert.ok(r.ok, r.errors.join(";"));
  assert.equal(r.bill.ships.length, 1);
  assert.equal(r.bill.trucks.length, 3);
});
test("AI JSON parser tolerates fenced output", () => {
  const p = parseAIResponse("```json\n{\"reply\":\"好的\",\"actions\":[{\"type\":\"note\",\"text\":\"x\"}]}\n```");
  assert.equal(p.parsed, true);
  assert.equal(p.reply, "好的");
  assert.equal(p.actions.length, 1);
  const p2 = parseAIResponse("抱歉，我无法完成");
  assert.equal(p2.parsed, false);
  assert.equal(p2.actions.length, 0);
});

console.log("\n[2] engine planning & warm-up");
let sim;
test("engine constructs demo scenario and reaches 08:00:00", () => {
  sim = new PortSim(world, { demo: true });
  assert.equal(sim.now, 8 * 3600);
  assert.equal(sim.ships.length, 7);
  assert.ok(sim.trucks.length >= 8);
  assert.equal(sim.logs.filter((l) => /NaN|undefined/.test(l.message)).length, 0);
});
test("opening state has a loading ship and no NaN plans", () => {
  const snap = sim.getSnapshot();
  assert.ok(snap.clock.startsWith("08:00"));
  assert.ok(snap.ships.some((s) => s.status === "loading"));
  for (const s of snap.ships) {
    assert.ok(Number.isFinite(s.plannedStart));
    assert.ok(s.plannedBerth && /^B\d$/.test(s.plannedBerth));
    assert.ok(s.plannedLoader && /^L\d$/.test(s.plannedLoader));
  }
});
test("loader zones match berth assignments", () => {
  for (const s of sim.ships) {
    const loader = world.loaders.find((l) => l.id === s.plannedLoader);
    assert.ok(loader.zones.includes(s.plannedBerth), `${s.alias} ${s.plannedBerth}/${s.plannedLoader}`);
  }
});
test("ships have cargo stacks that sum to demand (or report shortage)", () => {
  for (const s of sim.ships) {
    const planned = s.cargoStack.reduce((a, l) => a + l.tons, 0);
    assert.ok(planned <= s.demand + 0.01);
    assert.ok(planned > 0);
    for (const l of s.cargoStack) assert.equal(sim.yardById.get(l.yardId).coalType, s.coalType);
  }
});
test("reservations never overlap on the same loader", () => {
  for (const [lid, arr] of Object.entries(sim.reservations.loaders)) {
    const sorted = arr.slice().sort((a, b) => a.start - b.start);
    for (let i = 1; i < sorted.length; i++) {
      assert.ok(sorted[i].start + 1e-6 >= sorted[i - 1].end, `${lid}: ${sorted[i - 1].shipId} overlaps ${sorted[i].shipId}`);
    }
  }
});

console.log("\n[3] runtime simulation");
test("advancing 240 simulation seconds completes ships, trucks and train", () => {
  for (let i = 0; i < 960; i++) sim.tick(0.25);
  assert.ok(sim.ships.some((s) => ["loaded", "departing", "departed"].includes(s.status)));
  assert.ok(sim.trucks.some((t) => t.status === "done"));
  assert.ok(sim.trains.some((t) => ["exiting", "done"].includes(t.status)));
  assert.ok(sim.logs.some((l) => l.message.includes("作业栈 POP")));
  assert.ok(sim.logs.some((l) => l.message.includes("货堆栈 POP")));
});
test("no actor ends up with NaN coordinates", () => {
  for (const arr of [sim.ships, sim.trucks, sim.trains, sim.workers]) {
    for (const a of arr) {
      assert.ok(Number.isFinite(a.u) && Number.isFinite(a.v), `${a.id} at ${a.u},${a.v}`);
    }
  }
});
test("worker dispatch moves crew to tasks", () => {
  assert.ok(sim.workers.some((w) => w.assigned && ["ship:", "hopper:", "train:", "weigh"].some((p) => w.assigned.startsWith(p))));
  assert.ok(sim.workers.some((w) => w.u !== w.home[0] || w.v !== w.home[1]));
});

console.log("\n[4] chat / external intervention");
let chatSim;
test("chat test engine starts at 08:00", () => {
  chatSim = new PortSim(world, { demo: true });
  assert.equal(chatSim.now, 8 * 3600);
});
test("local parser recognizes reassign, delay, pause, add_truck", () => {
  const a = parseLocalChat(chatSim, "把 Y3 的煤给 2 号船");
  assert.equal(a.actions[0].type, "reassign_coal");
  assert.equal(a.actions[0].yard, "Y3");
  const b = parseLocalChat(chatSim, "6号船晚到 5 分钟");
  assert.equal(b.actions[0].type, "delay_ship");
  const c = parseLocalChat(chatSim, "暂停 1 号船装船");
  assert.equal(c.actions[0].type, "pause_ship");
  const d = parseLocalChat(chatSim, "再加一辆车，08:01:30 到，35 吨动力煤");
  assert.equal(d.actions[0].type, "add_truck");
  assert.equal(d.actions[0].tons, 35);
  assert.equal(d.actions[0].coalType, "动力煤");
});
test("reassign_coal changes the target ship's LIFO cargo stack", () => {
  const target = chatSim.resolveShip("2号船");
  assert.ok(target);
  const before = target.cargoStack.map((l) => l.yardId).join(",");
  const r = chatSim.reassignCoal("Y3", "2号船");
  assert.equal(r.ok, true, r.message);
  const after = target.cargoStack.map((l) => l.yardId).join(",");
  assert.notEqual(before, after);
  const planned = target.cargoStack.reduce((a, l) => a + l.tons, 0);
  assert.ok(Math.abs(planned + target.loadedTons - target.demand) < 0.05, `planned=${planned} loaded=${target.loadedTons} demand=${target.demand}`);
  assert.ok(target.cargoStack.some((l) => l.yardId === "Y3"));
});
test("delay_ship shifts an upcoming ship and rejects unknown ship", () => {
  const ship = chatSim.resolveShip("6号船");
  const before = ship.arrive;
  const r = chatSim.applyAction({ type: "delay_ship", ship: "6号船", minutes: 5 });
  assert.equal(r.ok, true);
  assert.ok(Math.abs(ship.arrive - before - 300) < 1.5);
  const bad = chatSim.applyAction({ type: "delay_ship", ship: "不存在99号", minutes: 5 });
  assert.equal(bad.ok, false);
});
test("pause / resume and add truck actions work", () => {
  const ship = chatSim.resolveShip("1号船") || chatSim.ships.find((s) => s.status === "loading");
  assert.ok(ship);
  const p = chatSim.applyAction({ type: "pause_ship", ship: ship.alias });
  assert.equal(p.ok, true);
  assert.equal(ship.paused, true);
  const q = chatSim.applyAction({ type: "resume_ship", ship: ship.alias });
  assert.equal(q.ok, true);
  assert.equal(ship.paused, false);
  const beforeCount = chatSim.trucks.length;
  const added = chatSim.applyAction({ type: "add_truck", arrive: fmtClock(chatSim.now + 40), tons: 35, coalType: "精煤" });
  assert.equal(added.ok, true, added.message);
  assert.equal(chatSim.trucks.length, beforeCount + 1);
});
test("localChatReply applies actions and returns result lines", () => {
  const nBefore = chatSim.trucks.length;
  const r = localChatReply(chatSim, "再加一辆车，08:05:00 到，40 吨无烟煤");
  assert.equal(r.results.length, 1);
  assert.equal(r.results[0].ok, true);
  assert.equal(chatSim.trucks.length, nBefore + 1);
});
test("AI prompt contains the live context and action schema", () => {
  const msgs = buildAIMessages(chatSim, "Y3 的煤给 2 号船", []);
  assert.ok(msgs.length >= 3);
  assert.ok(msgs[0].content.includes("reassign_coal"));
  assert.ok(msgs[1].content.includes("yards"));
  assert.ok(msgs[1].content.includes("Y3"));
});
test("AI bill-dispatch prompt maps resources and covers every bill id", () => {
  const parsed = normalizeBill(SAMPLE_AI_BILL, chatSim.now);
  assert.ok(parsed.ok, parsed.errors.join(";"));
  const msgs = buildBillDispatchMessages(chatSim, parsed.bill);
  const all = msgs.map((m) => m.content).join("\n");
  assert.ok(msgs[0].content.includes("dispatch_bill"));
  assert.ok(msgs[0].content.includes("B1–B9"));
  assert.ok(msgs[0].content.includes("H1←Y1/Y5/Y9"));
  for (const id of ["SHIP-21", "SHIP-22", "SHIP-23", "TRK-31", "TRK-32", "TRK-36", "TRN-03", "TRN-04"]) {
    assert.ok(all.includes(id), `missing ${id} in prompt`);
  }
  assert.ok(msgs[msgs.length - 1].content.includes("3 艘船"));
  assert.ok(msgs[msgs.length - 1].content.includes("6 辆卡车"));
  assert.ok(msgs[msgs.length - 1].content.includes("2 列火车"));
});

console.log("\n[5] new bill input");
let billSim;
test("bill test engine starts at 08:00", () => {
  billSim = new PortSim(world, { demo: true });
  assert.equal(billSim.now, 8 * 3600);
});
test("submitting a user bill appends planned ships/trucks without breaking the timeline", () => {
  const r = parseBillText(SAMPLE_BILL_TEXT, billSim.now);
  // sample arrivals that have already passed are accepted as immediate; ensure valid
  assert.ok(r.ok, r.errors.join(";"));
  const res = billSim.submitBill({ ...r.bill, __normalized: true });
  assert.equal(res.ok, true, res.errors.join(";"));
  assert.ok(res.plan.ships.length === 1);
  assert.ok(billSim.ships.length >= 8);
  assert.ok(billSim.trucks.length >= 15);
  for (let i = 0; i < 240; i++) billSim.tick(0.25);
  const s = billSim.getSnapshot();
  assert.ok(s.ships.some((x) => x.name.includes("1518")));
});
test("duplicate IDs are rejected", () => {
  const r = normalizeBill({ ships: [{ id: "SHIP-01", name: "dup", arrive: "09:00", tons: 100, coalType: "动力煤" }] }, billSim.now);
  // matching id case: normalizeBill itself allows; engine must reject via idSet
  const res = billSim.submitBill({ ...r.bill, __normalized: true });
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("已存在")));
});
test("explicit target yards are honored (truck hopper + train yard)", () => {
  const ts = new PortSim(world, { demo: true });
  const r = normalizeBill(
    {
      trucks: [{ id: "T-TGT", plate: "苏C·T001", arrive: "08:01:00", tons: 35, coalType: "精煤", target: "Y3" }],
      trains: [{ id: "N-TGT", arrive: "08:01:30", tons: 1000, coalType: "动力煤", target: "Y9" }],
    },
    ts.now,
  );
  assert.ok(r.ok, r.errors.join(";"));
  const res = ts.submitBill({ ...r.bill, __normalized: true });
  assert.ok(res.ok, res.errors.join(";"));
  const tr = ts.trucks.find((t) => t.id === "T-TGT");
  assert.equal(tr.plannedYard, "Y3");
  assert.equal(tr.hopperId, "H3");
  const tn = ts.trains.find((t) => t.id === "N-TGT");
  assert.equal(tn.plannedYard, "Y9");
});
test("simulation remains stable for 10 further minutes with no NaN", () => {
  for (let i = 0; i < 2400; i++) billSim.tick(0.25);
  const snap = billSim.getSnapshot();
  assert.ok(Number.isFinite(snap.time));
  assert.ok(snap.kpis.stockTotal >= 0);
  for (const s of snap.ships) {
    assert.ok(Number.isFinite(s.u) && Number.isFinite(s.v));
    assert.ok(s.progress >= -0.01 && s.progress <= 1.01);
  }
});

test("a ship loads from the current lot and live route changes on reassignment", () => {
  const sim = new PortSim(world, {demo:true});
  const loader = sim.loaders.find(l => l.id === "L2");
  const ship = sim.shipById.get(loader.shipId);
  assert.equal(sim.transferFor(loader).yard, "Y1");
  assert.ok(sim.reassignCoal("Y7", ship.id, 100).ok);
  sim.tick(0.1);
  const route = sim.transferFor(loader);
  assert.equal(route.yard, "Y7");
  assert.equal(route.stacker, "D4");
  assert.equal(route.line, "P3");
  assert.equal(route.running, true);
  assert.equal(sim.stackerStates[3].activeYard, "Y7");
  assert.deepEqual(sim.getSnapshot().loaders[1].transfer, route);
  assert.equal(route.berth, "B5");
});

test("pausing a supply machine stops its own outbound tonnage and resumes cleanly", () => {
  const sim = new PortSim(world, {demo:true});
  const l = sim.loaders.find(l => l.id === "L2");
  const ship = sim.shipById.get(l.shipId);
  const other = sim.shipById.get(sim.loaders[2].shipId);
  const initial = ship.loadedTons, second = other.loadedTons;
  const yard = sim.yardById.get("Y1");
  const shipped = yard.shipped;
  sim.setPaused("D1",true);
  sim.tick(0.5);
  assert.equal(ship.loadedTons, initial);
  assert.equal(yard.shipped, shipped);
  assert.ok(other.loadedTons > second);
  assert.equal(sim.transferFor(l).running, false);
  sim.setPaused("D1",false);
  sim.tick(0.5);
  assert.ok(ship.loadedTons > initial);
  assert.equal(ship.loadedTons-initial, yard.shipped-shipped);
  sim.setPaused(l.id,true);
  assert.equal(sim.transferFor(l).running, false);
});

test("one time step cannot cross into a paused batch", () => {
  const sim = new PortSim(world, {demo:true});
  const l = sim.loaders[1], ship = sim.shipById.get(l.shipId);
  const initial = ship.loadedTons;
  sim.setPaused("D1",true);
  assert.ok(sim.reassignCoal("Y7",ship.id,2).ok);
  sim.tick(0.5);
  assert.equal(ship.loadedTons,initial+2);
  assert.equal(sim.transferFor(l).yard,"Y1");
  assert.equal(sim.transferFor(l).stopped,true);
});

console.log(`\n${passed}/${results.length} tests passed`);
if (results.some((r) => !r.ok)) process.exit(1);
