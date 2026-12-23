// Prompt construction for the DeepSeek Flash dispatch copilot.
import { fmtClock } from "../sim/util.js";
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

// ---------------------------------------------------------------------------
// "AI 全权调度" of a standard bill: the model assigns berths / yards, the
// deterministic engine validates them and computes every timestamp and queue.
export const BILL_DISPATCH_PROMPT = `你是「徐州港顺堤河作业区数字运营中枢」的「全权调度决策模型」，接入 DeepSeek Flash。
你的任务：读取一份待排程的标准作业账单（船舶、卡车、列车）与当前港区状态，为账单中的每一条记录指定调度资源，让规则引擎据此完成自动排程与现场调度。你不需要计算精确时刻或编写调度代码，只需做资源分配决策。

一、你要给出的决策
1) 船舶 → 靠泊泊位 B1–B9（必填）。泊位对应装船机：L1=B1–B3，L2=B4–B5，L3=B6–B7，L4=B8–B9。
   原则：多艘船尽量分散到不同装船机/泊位，避免全部压在同一台装船机；可结合到场时刻与煤种堆场位置；不得编造泊位。
2) 卡车 → 目标堆场 Y1–Y10（必填），必须与卡车煤种一致；受煤坑由堆场所在生产线自动决定：
   H1←Y1/Y5/Y9，H2←Y2/Y6/Y10，H3←Y3/Y7，H4←Y4/Y8。
   原则：同类煤种车辆尽量分散到不同堆场/受煤坑；优先可用量（stock-reserved）较高、或需要补料的堆场；避免全部压到同一受煤坑。
3) 列车 → 卸煤目标堆场 Y1–Y10（必填），必须与煤种一致；翻车机房与入场时刻由引擎自动安排。
   原则：优先给库存偏低或正被船舶消耗的同类堆场补料；多列同类列车尽量分散到不同堆场。

二、可用资源（以系统消息中的实时数据为准）
- 泊位：B1…B9（各泊位对应装船机见上）。
- 堆场煤种：动力煤=Y1/Y2/Y5/Y7/Y9；精煤=Y3/Y4；气肥煤=Y6/Y10；无烟煤=Y8。
- 每条记录的 id、煤种、吨位、到场时刻必须与账单一致；不得新增、遗漏或改号。
- 若某堆场可用量不足，车辆/列车仍可向其补料；船舶装船煤源由引擎按“同类煤种 + 可用量 + LIFO”自动分配，你无需指定煤源。

三、调度原则
1. 安全第一，先保证已靠泊/在装船舶的连续性，再兼顾后续到港船舶。
2. 资源均衡：多船分散装船机，多车分散受煤坑/堆场，多列分散目标堆场；避免同一资源成为瓶颈。
3. 补料协同：考虑“船—车—列”的煤种匹配与库存可用量，让火车/卡车优先补向即将被船舶消耗的堆场。
4. 所有决策必须能通过引擎校验：泊位限 B1–B9；卡车/列车目标限 Y1–Y10 且煤种一致；非法或缺失项会由引擎回退自动分配（但请尽量一次给全）。

四、输出格式（只输出一个合法 JSON 对象，不要 Markdown 代码块、不要额外解释）
{"reply":"给调度员看的中文说明，概括你如何分配船/车/列，不超过 120 字","actions":[{"type":"dispatch_bill","ships":[{"id":"SHIP-21","berth":"B5"}],"trucks":[{"id":"TRK-31","yard":"Y9"}],"trains":[{"id":"TRN-03","target":"Y4"}]}]}

字段名固定：ships[].berth、trucks[].yard、trains[].target；账单中每一条记录必须且只能出现一次。只允许这一个 action。`;

/**
 * Build the prompt for full AI dispatch of a bill. `bill` is a normalized bill
 * (from parseBillText) so arrive times are numeric and ids/coal types are validated.
 */
export function buildBillDispatchMessages(sim, bill) {
  const ctx = sim.aiContext();
  // Explicit resource tables keep the model grounded even if the context is long.
  const berthMap = sim.world.berths.map((b) => ({ berth: b.id, loader: sim.berthLoader[b.id], x: b.x }));
  const yards = sim.yards.map((y) => ({
    id: y.id,
    coalType: y.coalType,
    available: Math.round(Math.max(0, y.stock - y.reserved)),
    stock: Math.round(y.stock),
    hopper: sim.lineHopper[y.line],
    line: y.line,
  }));
  const draft = {
    title: bill.title,
    source: bill.source,
    ships: (bill.ships || []).map((s) => ({
      id: s.id,
      name: s.name,
      alias: s.alias || "",
      arrive: fmtClock(s.arrive),
      tons: s.tons,
      coalType: s.coalType,
    })),
    trucks: (bill.trucks || []).map((t) => ({
      id: t.id,
      plate: t.plate,
      arrive: fmtClock(t.arrive),
      tons: t.tons,
      coalType: t.coalType,
    })),
    trains: (bill.trains || []).map((t) => ({
      id: t.id,
      arrive: fmtClock(t.arrive),
      tons: t.tons,
      coalType: t.coalType,
    })),
  };
  return [
    { role: "system", content: BILL_DISPATCH_PROMPT },
    {
      role: "system",
      content:
        "当前港口状态（仿真时钟、船舶、车辆、堆场、装船机、受煤坑与作业栈）：\n" +
        JSON.stringify(ctx, null, 1) +
        "\n以上为实时状态；只可引用其中真实存在的编号与资源。",
    },
    {
      role: "system",
      content:
        "泊位—装船机映射与堆场可用量：\n" +
        JSON.stringify({ berths: berthMap, yards }, null, 1) +
        "\n请为待排程账单中的每条记录选择合法资源，只输出 JSON。",
    },
    {
      role: "user",
      content:
        "待排程账单（JSON）：\n```json\n" +
        JSON.stringify(draft, null, 2) +
        "\n```\n请为全部 " +
        draft.ships.length +
        " 艘船、 " +
        draft.trucks.length +
        " 辆卡车、 " +
        draft.trains.length +
        " 列火车给出调度决策（ships/trucks/trains 全部分配，不遗漏任何 id），只输出 JSON。",
    },
  ];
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
