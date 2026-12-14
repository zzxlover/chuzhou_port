// Xuzhou Port Digital Operations - local static server + DeepSeek proxy.
// Usage: node server.js [port]     (default 8765, listens on 127.0.0.1)
import http from "node:http";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
import { spawn } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function safeResolve(root, requestPath) {
  const decoded = decodeURIComponent(requestPath.split("?")[0]);
  const rel = decoded.replace(/^\/+/, "");
  const full = path.resolve(root, rel);
  const rootWithSep = path.resolve(root) + path.sep;
  if (full !== path.resolve(root) && !full.startsWith(rootWithSep)) return null;
  return full;
}

function sendJson(res, status, payload) {
  const data = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(data);
}

async function readBody(req, limit = 2 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error("request body too large");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function handleAi(req, res) {
  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch (e) {
    return sendJson(res, 400, { ok: false, error: "invalid JSON body" });
  }
  const apiKey = (body.apiKey || process.env.DEEPSEEK_API_KEY || "").trim();
  if (!apiKey) {
    return sendJson(res, 400, {
      ok: false,
      error: "未配置 DeepSeek API Key。请在界面「设置」中填写，或启动前设置环境变量 DEEPSEEK_API_KEY。",
    });
  }
  let baseUrl = String(body.baseUrl || process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com").trim();
  baseUrl = baseUrl.replace(/\/+$/, "");
  if (!/^https?:\/\//i.test(baseUrl)) {
    return sendJson(res, 400, { ok: false, error: "API Base URL 必须以 http:// 或 https:// 开头" });
  }
  const model = String(body.model || process.env.DEEPSEEK_MODEL || "deepseek-flash").trim();
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length) return sendJson(res, 400, { ok: false, error: "messages 不能为空" });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Number(body.timeoutMs) || 60000);
  try {
    const payload = {
      model,
      messages,
      stream: false,
      temperature: typeof body.temperature === "number" ? body.temperature : 0.2,
      max_tokens: typeof body.maxTokens === "number" ? body.maxTokens : 1200,
    };
    if (body.responseFormat) payload.response_format = body.responseFormat;
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const text = await upstream.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }
    if (!upstream.ok) {
      const msg =
        (data && data.error && (data.error.message || data.error)) ||
        `上游 API 返回 ${upstream.status}`;
      return sendJson(res, upstream.status, { ok: false, error: String(msg), upstream: data });
    }
    const textOut = data?.choices?.[0]?.message?.content ?? "";
    return sendJson(res, 200, {
      ok: true,
      content: textOut,
      reasoning: data?.choices?.[0]?.message?.reasoning_content ?? "",
      model: data?.model || model,
      usage: data?.usage || null,
      raw: data,
    });
  } catch (err) {
    const isAbort = err?.name === "AbortError";
    return sendJson(res, isAbort ? 504 : 502, {
      ok: false,
      error: isAbort ? "AI API 请求超时" : `AI API 请求失败: ${err?.message || err}`,
    });
  } finally {
    clearTimeout(timer);
  }
}

export function createServer(options = {}) {
  const root = options.root || __dirname;
  const server = http.createServer(async (req, res) => {
    try {
      const urlPath = req.url || "/";
      if (req.method === "OPTIONS") {
        res.writeHead(204, {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
        });
        return res.end();
      }
      if (req.method === "POST" && urlPath.startsWith("/api/ai/chat")) {
        return await handleAi(req, res);
      }
      if (req.method === "GET" && urlPath.startsWith("/api/health")) {
        return sendJson(res, 200, {
          ok: true,
          service: "xzport-digital-operations",
          envKeyConfigured: Boolean(process.env.DEEPSEEK_API_KEY),
          time: new Date().toISOString(),
        });
      }
      if (req.method !== "GET" && req.method !== "HEAD") {
        return sendJson(res, 405, { ok: false, error: "method not allowed" });
      }
      const pathname = urlPath.split("?")[0];
      let full = safeResolve(root, pathname);
      if (!full) {
        res.writeHead(403);
        return res.end("Forbidden");
      }
      let st;
      try {
        st = fs.statSync(full);
      } catch {
        st = null;
      }
      if (st && st.isDirectory()) full = path.join(full, "index.html");
      if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not found");
      }
      const ext = path.extname(full).toLowerCase();
      const data = fs.readFileSync(full);
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Content-Length": data.length,
        "Cache-Control": ext === ".glb" ? "public, max-age=3600" : "no-cache",
      });
      if (req.method === "HEAD") return res.end();
      res.end(data);
    } catch (err) {
      console.error("[server]", err);
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: String(err?.message || err) });
      else res.end();
    }
  });
  return server;
}

export function startServer({ port = Number(process.env.PORT) || 8765, root = __dirname, host = "127.0.0.1" } = {}) {
  return new Promise((resolve, reject) => {
    const server = createServer({ root });
    server.once("error", reject);
    server.listen(port, host, () => {
      const addr = server.address();
      resolve({ server, port: addr.port, url: `http://${host}:${addr.port}/` });
    });
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const args = process.argv.slice(2);
  const open = args.includes("--open");
  const portArg = args.find((a) => /^\d+$/.test(a));
  const basePort = Number(portArg) || Number(process.env.PORT) || 8765;
  (async () => {
    let started = null;
    let lastErr = null;
    for (let i = 0; i < 20 && !started; i++) {
      try {
        started = await startServer({ port: basePort + i });
      } catch (err) {
        lastErr = err;
        if (err?.code !== "EADDRINUSE") throw err;
      }
    }
    if (!started) throw lastErr || new Error("没有可用端口");
    const { url, port } = started;
    if (url) {
      console.log(`\n  徐州港数字运营中枢 已启动\n  ${url}\n  浏览器打开上面的地址即可。Ctrl+C 结束。\n`);
      if (port !== basePort) console.log(`  （${basePort} 端口被占用，已自动改用 ${port}）\n`);
      if (open) {
        try {
          if (process.platform === "win32") {
            spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
          } else if (process.platform === "darwin") {
            spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
          } else {
            spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
          }
        } catch (e) {
          console.log("自动打开浏览器失败，请手动打开上面的网址。", e.message);
        }
      }
    }
  })().catch((err) => {
    console.error("启动失败:", err && err.message ? err.message : err);
    process.exit(1);
  });
}
