// Build the v1.2 user manual PDF from the real prompt sources + docs screenshots,
// so the prompt text in the PDF can never drift from the product.
//
//   node scripts/build-manual-pdf.mjs   (or: npm run docs:pdf)
//
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { SYSTEM_PROMPT, BILL_DISPATCH_PROMPT } from "../src/ai/prompts.js";
import { SAMPLE_AI_BILL } from "../src/data/demo.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outFile = path.join(root, "docs", "徐州港数字运营中枢-使用说明-v1.2.pdf");
const templateFile = path.join(root, "docs", "manual-v1.2.template.html");
const htmlPath = path.join(root, "test-output_manual.html");

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pre = (text, cls = "prompt") => `<pre class="code ${cls}">${esc(text)}</pre>`;
const img = (name) => {
  const file = path.join(root, "docs", "screenshots", name);
  const b64 = fs.readFileSync(file).toString("base64");
  return `data:image/jpeg;base64,${b64}`;
};

function findBrowser() {
  const env = process.env.CHROME_PATH || process.env.EDGE_PATH;
  if (env && fs.existsSync(env)) return env;
  const candidates = [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  ];
  return candidates.find((p) => fs.existsSync(p)) || "msedge";
}

const sampleResponse = {
  reply: "已为 3 艘船分配泊位（SHIP-21→B5、SHIP-22→B6、SHIP-23→B8）、6 辆卡车分配目标堆场、2 列火车分配卸煤堆场；船运/汽运/铁路运力均纳入本班次，交规则引擎校验后执行。",
  actions: [
    {
      type: "dispatch_bill",
      ships: [
        { id: "SHIP-21", berth: "B5" },
        { id: "SHIP-22", berth: "B6" },
        { id: "SHIP-23", berth: "B8" },
      ],
      trucks: [
        { id: "TRK-31", yard: "Y9" },
        { id: "TRK-32", yard: "Y4" },
        { id: "TRK-33", yard: "Y3" },
        { id: "TRK-34", yard: "Y10" },
        { id: "TRK-35", yard: "Y8" },
        { id: "TRK-36", yard: "Y7" },
      ],
      trains: [
        { id: "TRN-03", target: "Y4" },
        { id: "TRN-04", target: "Y9" },
      ],
    },
  ],
};

let html = fs.readFileSync(templateFile, "utf8");
html = html.replace("{{SYSTEM_PROMPT}}", () => pre(SYSTEM_PROMPT));
html = html.replace("{{BILL_PROMPT}}", () => pre(BILL_DISPATCH_PROMPT));
html = html.replace("{{SAMPLE_BILL}}", () => pre(JSON.stringify(SAMPLE_AI_BILL, null, 2), "json"));
html = html.replace("{{SAMPLE_RESPONSE}}", () => pre(JSON.stringify(sampleResponse), "json"));
html = html.replace(/\{\{IMG:([^}]+)\}\}/g, (_, name) => img(name));
fs.writeFileSync(htmlPath, html, "utf8");

const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
  await page.waitForTimeout(800);
  await page.pdf({
    path: outFile,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate:
      '<div style="font-size:7px;color:#8a9aa5;width:100%;padding:0 13mm;font-family:Microsoft YaHei,sans-serif;display:flex;justify-content:space-between;"><span>徐州港 · 顺堤河作业区 数字运营中枢</span><span>使用说明与 AI 全权调度 · v1.2</span></div>',
    footerTemplate:
      '<div style="font-size:7px;color:#8a9aa5;width:100%;padding:0 13mm;font-family:Microsoft YaHei,sans-serif;display:flex;justify-content:space-between;"><span>2026-12-23 · 演示与教学用途 · 非真实生产系统</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
    margin: { top: "15mm", bottom: "16mm", left: "13mm", right: "13mm" },
  });
} finally {
  await browser.close();
}
const size = fs.statSync(outFile).size;
console.log(`[manual] ${outFile} · ${(size / 1024).toFixed(0)} KB`);
