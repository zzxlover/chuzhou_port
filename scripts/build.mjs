// Bundle the browser application into app/app.js and app/app.css.
import { build } from "esbuild";
import { mkdir, copyFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outdir = path.join(root, "app");
await mkdir(outdir, { recursive: true });

const t0 = Date.now();
const result = await build({
  entryPoints: [path.join(root, "src", "main.js")],
  bundle: true,
  format: "iife",
  target: ["es2020"],
  minify: true,
  sourcemap: false,
  legalComments: "none",
  loader: { ".json": "json" },
  outfile: path.join(outdir, "app.js"),
  logLevel: "info",
});
await build({
  entryPoints: [path.join(root, "src", "styles.css")],
  bundle: true,
  minify: true,
  outfile: path.join(outdir, "app.css"),
  logLevel: "warning",
});
const js = await stat(path.join(outdir, "app.js"));
const css = await stat(path.join(outdir, "app.css"));
console.log(`[build] app.js ${(js.size / 1024).toFixed(0)} KB, app.css ${(css.size / 1024).toFixed(0)} KB in ${Date.now() - t0} ms`);
