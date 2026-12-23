// A tiny OpenAI-compatible mock for local end-to-end tests of the DeepSeek path.
// It lets the acceptance suite verify: proxy -> structured JSON -> validated actions -> scene.
// Usage: node tests/mock-deepseek.mjs [port]
import http from "node:http";

export function createMockDeepSeek() {
  const calls = [];
  const server = http.createServer(async (req, res) => {
    const send = (status, data) => {
      res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      });
      res.end(JSON.stringify(data));
    };
    if (req.method === "OPTIONS") {
      res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Allow-Methods": "POST, OPTIONS" });
      return res.end();
    }
    if (req.method === "GET" && req.url === "/__stats") return send(200, { calls: calls.length, last: calls[calls.length - 1] || null });
    if (req.method !== "POST" || !req.url?.includes("/chat/completions")) return send(404, { error: { message: "not found" } });
    const chunks = [];
    for await (const c of req) chunks.push(c);
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return send(400, { error: { message: "bad json" } });
    }
    calls.push({ model: body.model, messages: body.messages?.length, auth: req.headers.authorization ? "present" : "missing", at: Date.now() });
    const system = body.messages?.find((m) => m.role === "system")?.content || "";
    const lastUser = [...(body.messages || [])].reverse().find((m) => m.role === "user")?.content || "";
    let content;
    if (/连接测试端/.test(system) || /请回复：连接成功/.test(lastUser)) {
      content = "连接成功";
    } else if (/全权调度决策模型|dispatch_bill/.test(system) || /待排程账单/.test(lastUser)) {
      // Full AI dispatch of a bill: pick a berth for each ship and a target yard
      // for every truck / train, then hand the decisions back to the engine.
      let draft = null;
      const fence = lastUser.match(/```json\s*([\s\S]*?)```/i);
      try {
        draft = JSON.parse(fence ? fence[1] : (lastUser.match(/\{[\s\S]*\}/) || ["{}"])[0]);
      } catch {
        draft = null;
      }
      const ships = Array.isArray(draft?.ships) ? draft.ships : [];
      const trucks = Array.isArray(draft?.trucks) ? draft.trucks : [];
      const trains = Array.isArray(draft?.trains) ? draft.trains : [];
      const berthPool = ["B5", "B6", "B8", "B7", "B9", "B4", "B2", "B3", "B1"];
      const yardPrefs = {
        动力煤: ["Y9", "Y7", "Y1", "Y2", "Y5"],
        精煤: ["Y4", "Y3"],
        气肥煤: ["Y10", "Y6"],
        无烟煤: ["Y8"],
      };
      const trainPrefs = {
        动力煤: ["Y9", "Y7"],
        精煤: ["Y4", "Y3"],
        气肥煤: ["Y10", "Y6"],
        无烟煤: ["Y8"],
      };
      const truckCount = {};
      const trainCount = {};
      const shipDecisions = ships.map((s, i) => ({ id: s.id, berth: berthPool[i % berthPool.length] }));
      const truckDecisions = trucks.map((t) => {
        const prefs = yardPrefs[t.coalType] || ["Y9"];
        const k = truckCount[t.coalType] || 0;
        truckCount[t.coalType] = k + 1;
        return { id: t.id, yard: prefs[k % prefs.length] };
      });
      const trainDecisions = trains.map((t) => {
        const prefs = trainPrefs[t.coalType] || ["Y9"];
        const k = trainCount[t.coalType] || 0;
        trainCount[t.coalType] = k + 1;
        return { id: t.id, target: prefs[k % prefs.length] };
      });
      content = JSON.stringify({
        reply:
          `已为 ${ships.length} 艘船分配泊位（${shipDecisions.map((s) => `${s.id}→${s.berth}`).join("、") || "无"}）、` +
          `${trucks.length} 辆卡车分配目标堆场、${trains.length} 列火车分配卸煤堆场；船运/汽运/铁路运力均纳入本班次，交规则引擎校验后执行。`,
        actions: [{ type: "dispatch_bill", ships: shipDecisions, trucks: truckDecisions, trains: trainDecisions }],
      });
    } else if (/自动巡检/.test(lastUser)) {
      content = JSON.stringify({
        reply: "自动巡检完成：当前装船与受煤坑队列正常，无冲突；建议保持现有排程。",
        actions: [],
      });
    } else {
      content = JSON.stringify({
        reply: "收到现场事件：已将 Y2 的动力煤优先保障 6 号船，并同步调整装船批次与补料顺序。",
        actions: [
          { type: "reassign_coal", yard: "Y2", ship: "6号船" },
          { type: "note", text: "DeepSeek Flash 已将 Y2 动力煤优先配给 6 号船" },
        ],
      });
    }
    return send(200, {
      id: "chatcmpl-mock",
      object: "chat.completion",
      created: Math.floor(Date.now() / 1000),
      model: body.model || "deepseek-flash",
      choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
      usage: { prompt_tokens: 100, completion_tokens: 40, total_tokens: 140 },
    });
  });
  return { server, calls };
}

const isMain = process.argv[1] && process.argv[1].endsWith("mock-deepseek.mjs");
if (isMain) {
  const port = Number(process.argv[2]) || 8799;
  const { server } = createMockDeepSeek();
  server.listen(port, "127.0.0.1", () => console.log(`[mock-deepseek] http://127.0.0.1:${port}/v1/chat/completions`));
}
