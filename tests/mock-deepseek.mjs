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
