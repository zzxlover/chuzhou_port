// DeepSeek Flash client.  Uses the local server proxy (recommended) and falls
// back to a direct browser call if the page was opened without the server.
export const DEFAULT_AI_SETTINGS = {
  enabled: true,
  apiKey: "",
  baseUrl: "https://api.deepseek.com",
  model: "deepseek-flash",
  autoPatrol: false,
};

const KEY = "xzport.ai.settings.v1";

export function loadAISettings() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_AI_SETTINGS };
    const saved = JSON.parse(raw);
    return { ...DEFAULT_AI_SETTINGS, ...saved };
  } catch {
    return { ...DEFAULT_AI_SETTINGS };
  }
}

export function saveAISettings(settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* ignore storage restrictions */
  }
}

async function postJson(url, body, timeoutMs = 65000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
    } catch (err) {
      // Transport failure (server down / aborted) - caller may fall back to a direct call.
      if (err?.name === "AbortError") throw new Error("AI 请求超时，请稍后重试");
      const e = new Error("无法连接本地 AI 代理");
      e.isNetworkError = true;
      throw e;
    }
    const data = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));
    if (!res.ok) {
      const e = new Error(data?.error || `HTTP ${res.status}`);
      e.isHttpError = true;
      e.status = res.status;
      throw e;
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function checkAIServer() {
  if (typeof location !== "undefined" && location.protocol === "file:") {
    return { ok: false, fileMode: true, envKeyConfigured: false };
  }
  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    if (!res.ok) return { ok: false, envKeyConfigured: false };
    return await res.json();
  } catch {
    return { ok: false, envKeyConfigured: false };
  }
}

/**
 * Ask DeepSeek Flash for a structured decision.
 * @param {Array} messages OpenAI-style messages
 * @param {object} settings AI settings (apiKey/baseUrl/model)
 * @returns {{ok:boolean, content?:string, reasoning?:string, error?:string, source?:string}}
 */
export async function askAI(messages, settings = {}) {
  const model = settings.model || DEFAULT_AI_SETTINGS.model;
  const baseUrl = (settings.baseUrl || DEFAULT_AI_SETTINGS.baseUrl).replace(/\/+$/, "");
  const apiKey = settings.apiKey || "";
  const payload = { apiKey, baseUrl, model, messages, temperature: 0.15, maxTokens: 1400 };
  // Preferred path: local proxy (keeps the key out of preflight/CORS issues).
  if (typeof location !== "undefined" && /^https?:$/.test(location.protocol)) {
    try {
      const data = await postJson("/api/ai/chat", payload);
      if (data?.ok) {
        return { ok: true, content: data.content || "", reasoning: data.reasoning || "", model: data.model || model, usage: data.usage, source: "local-proxy" };
      }
      const e = new Error(data?.error || "AI 服务返回异常");
      e.isHttpError = true;
      throw e;
    } catch (err) {
      // A reachable proxy that returned a business error (missing key, bad key,
      // rate limit, upstream failure) is authoritative: do not silently retry
      // another way and hide the real reason.
      if (err?.isHttpError) throw err;
      // Transport failure only: fall through to a direct browser call.
    }
  }
  if (!apiKey) {
    throw new Error("未配置 DeepSeek API Key。请在「API 设置」中填写，或在启动服务前设置环境变量 DEEPSEEK_API_KEY。");
  }
  // Direct call (may fail under strict CORS when opened as a standalone file).
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 65000);
  let res;
  try {
    res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model, messages, temperature: 0.15, max_tokens: 1400, stream: false }),
      signal: ctrl.signal,
    });
  } catch (err) {
    throw new Error(
      err?.name === "AbortError"
        ? "直连 DeepSeek API 超时"
        : "直连 DeepSeek API 失败（浏览器跨域限制或网络不可达）。建议通过本地启动脚本运行，由内置代理转发请求。",
    );
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error?.message || data?.error || `AI API HTTP ${res.status}`;
    throw new Error(String(msg));
  }
  const choice = data?.choices?.[0]?.message;
  return { ok: true, content: choice?.content || "", reasoning: choice?.reasoning_content || "", model: data?.model || model, usage: data?.usage, source: "direct" };
}
