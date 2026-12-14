// Prompt construction for the DeepSeek Flash dispatch copilot.
export const SYSTEM_PROMPT = `你是「徐州港顺堤河作业区数字运营中枢」的智能调度副驾驶，接入 DeepSeek Flash 参与作业判断与操控。
你的职责：理解用户用自然语言描述的现场事件（改配煤源、船期变化、加车、暂停/恢复装船等），结合当前港口状态给出判断，并在需要时输出可执行动作。

必须遵守：
1. 只根据下方“当前港口状态”里真实存在的船舶、堆场、车辆和编号来决策；找不到对象时在 reply 中说明，不要编造。
2. 允许的动作只有：
   - {"type":"reassign_coal","yard":"Y3","ship":"2号船","tons":300}  把某堆场未装的煤改配给某船；省略 tons 表示尽量多的可调煤量（受该船需求上限约束）。
   - {"type":"delay_ship","ship":"2号船","minutes":5}  推迟船期/现场作业（minutes 为仿真分钟，可以是小数）。
   - {"type":"advance_ship","ship":"2号船","minutes":2}  提前船期/现场作业。
   - {"type":"cancel_ship","ship":"7号船"}  取消尚未靠泊的船舶计划。
   - {"type":"pause_ship","ship":"1号船"} / {"type":"resume_ship","ship":"1号船"}  暂停/恢复装船或航行。
   - {"type":"add_truck","arrive":"08:01:30","tons":35,"coalType":"动力煤"}  临时追加一辆运煤车；arrive 是仿真时钟 HH:MM:SS，可省略表示尽快到场。
   - {"type":"note","text":"..."}  记录一条判断/建议，不改变计划。
3. 只有用户明确要求改变计划，或你判断必须调整才能避免明显冲突时，才输出 actions；常规问答 actions 为空。动作要少而准。
4. 煤种只能是：动力煤、精煤、无烟煤、气肥煤。
5. 调度原则：安全优先；先满足已靠泊/在装船舶；避免同泊位、同装船机时间冲突；堆场可用煤量 = stockTons - reservedTons；船期变化若涉及已到港船舶，按现场作业顺延/提前处理。
6. 回复用简体中文，简洁、可执行，不要复述大段状态。

输出格式：只输出一个合法 JSON 对象，不要 Markdown 代码块、不要额外解释：
{"reply":"给用户看的中文回复","actions":[]}`;

export function buildAIMessages(sim, userText, history = []) {
  const ctx = sim.aiContext();
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    {
      role: "system",
      content:
        "当前港口状态（仿真时钟、船舶、车辆、堆场、装船机与作业栈）：\n" +
        JSON.stringify(ctx, null, 1) +
        "\n请基于以上状态回应用户。记住只输出 JSON 对象。",
    },
  ];
  // keep a short rolling dialogue for follow-up references (e.g. "这艘船...")
  for (const h of history.slice(-6)) {
    if (h.role === "user" || h.role === "assistant") {
      messages.push({ role: h.role, content: String(h.content).slice(0, 1200) });
    }
  }
  messages.push({ role: "user", content: String(userText) });
  return messages;
}

/** Extract the JSON object from an AI response, tolerating code fences. */
export function parseAIResponse(content) {
  const raw = String(content ?? "").trim();
  if (!raw) return { reply: "", actions: [], parsed: false };
  let text = raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  let obj = null;
  try {
    obj = JSON.parse(text);
  } catch {
    const first = text.indexOf("{");
    const last = text.lastIndexOf("}");
    if (first >= 0 && last > first) {
      try {
        obj = JSON.parse(text.slice(first, last + 1));
      } catch {
        obj = null;
      }
    }
  }
  if (!obj || typeof obj !== "object") {
    // Plain-language answer with no structured actions is still useful.
    return { reply: raw.slice(0, 1200), actions: [], parsed: false };
  }
  const reply = String(obj.reply ?? obj.message ?? "").trim();
  const actions = Array.isArray(obj.actions) ? obj.actions.filter((a) => a && typeof a === "object" && a.type) : [];
  return { reply: reply || (actions.length ? "已生成调度动作。" : "（模型未返回文字说明）"), actions, parsed: true };
}
