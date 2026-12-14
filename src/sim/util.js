// Small pure helpers shared by the scheduler, renderer and tests.
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const TAU = Math.PI * 2;

/** Parse "HH:MM" or "HH:MM:SS" into seconds after midnight. */
export function parseClock(value) {
  if (typeof value !== "string") return null;
  const m = value.trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!m) return null;
  const h = Number(m[1]);
  const mi = Number(m[2]);
  const s = m[3] ? Number(m[3]) : 0;
  if (h > 23 || mi > 59 || s > 59) return null;
  return h * 3600 + mi * 60 + s;
}

export function fmtClock(sec, withSeconds = true) {
  let x = Math.floor(((sec % 86400) + 86400) % 86400);
  const h = Math.floor(x / 3600);
  x -= h * 3600;
  const m = Math.floor(x / 60);
  const s = x - m * 60;
  const hh = String(h).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  return withSeconds ? `${hh}:${mm}:${String(s).padStart(2, "0")}` : `${hh}:${mm}`;
}

/** seconds-of-day -> "HH:MM" for a given reference clock base */
export function fmtClockStr(sec) {
  return fmtClock(sec, true);
}

export function fmtTons(n, digits = 0) {
  if (!Number.isFinite(n)) return "-";
  return Number(n).toLocaleString("zh-CN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

export function dist2(a, b) {
  const du = a[0] - b[0];
  const dv = a[1] - b[1];
  return Math.sqrt(du * du + dv * dv);
}

/**
 * Round the corners of a 2D polyline (site coordinates [u,v]).
 * Returns a new polyline.  Arcs are quadratic Bezier segments.
 */
export function roundPath(points, radius = 6, segs = 3) {
  const pts = [];
  for (const p of points) {
    if (!pts.length || dist2(p, pts[pts.length - 1]) > 0.01) pts.push([p[0], p[1]]);
  }
  if (pts.length <= 2) return pts;
  const out = [pts[0].slice()];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], a = pts[i - 1], b = pts[i + 1];
    const d1 = Math.hypot(p[0] - a[0], p[1] - a[1]);
    const d2 = Math.hypot(b[0] - p[0], b[1] - p[1]);
    if (d1 < 1e-4 || d2 < 1e-4) continue;
    const r = Math.min(radius, d1 * 0.42, d2 * 0.42);
    const s = [p[0] + ((a[0] - p[0]) / d1) * r, p[1] + ((a[1] - p[1]) / d1) * r];
    const e = [p[0] + ((b[0] - p[0]) / d2) * r, p[1] + ((b[1] - p[1]) / d2) * r];
    if (dist2(out[out.length - 1], s) > 0.01) out.push(s);
    for (let k = 1; k <= segs; k++) {
      const t = k / segs;
      const q = [
        (1 - t) * (1 - t) * s[0] + 2 * (1 - t) * t * p[0] + t * t * e[0],
        (1 - t) * (1 - t) * s[1] + 2 * (1 - t) * t * p[1] + t * t * e[1],
      ];
      if (dist2(out[out.length - 1], q) > 0.005) out.push(q);
    }
  }
  const last = pts[pts.length - 1];
  if (dist2(out[out.length - 1], last) > 0.005) out.push(last.slice());
  return out;
}

export function measurePath(points) {
  const cum = [0];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    cum.push(total);
  }
  return { length: total, cum };
}

/** Sample a polyline at distance d. Returns position, heading (site angle) and indices. */
export function samplePath(points, cum, d) {
  const n = points.length;
  if (n === 0) return { u: 0, v: 0, heading: 0, index: 0, done: true };
  if (n === 1) return { u: points[0][0], v: points[0][1], heading: 0, index: 0, done: true };
  const total = cum[cum.length - 1];
  const dd = clamp(d, 0, total);
  let lo = 0, hi = n - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] <= dd) lo = mid; else hi = mid;
  }
  const seg = cum[hi] - cum[lo] || 1;
  const t = (dd - cum[lo]) / seg;
  const a = points[lo], b = points[hi];
  const u = lerp(a[0], b[0], t);
  const v = lerp(a[1], b[1], t);
  return { u, v, heading: Math.atan2(b[1] - a[1], b[0] - a[0]), index: lo, done: dd >= total - 1e-6 };
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A genuine LIFO task stack with blocked-task rotation. */
export class DispatchStack {
  constructor() {
    this.items = [];
    this.seq = 0;
    this.history = [];
  }
  push(task, now = 0) {
    task.seq = ++this.seq;
    task.pushedAt = now;
    task.blocked = false;
    this.items.push(task);
    this._remember({ op: "PUSH", seq: task.seq, type: task.type, label: task.label, now });
    return task;
  }
  pop() {
    return this.items.pop();
  }
  requeueBottom(task, now) {
    task.blocked = true;
    task.retryAt = now + 2.0;
    this.items.unshift(task);
    this._remember({ op: "HOLD", seq: task.seq, type: task.type, label: task.label, now });
  }
  remove(task) {
    const i = this.items.indexOf(task);
    if (i >= 0) this.items.splice(i, 1);
  }
  clear() {
    this.items.length = 0;
  }
  _remember(entry) {
    this.history.push(entry);
    if (this.history.length > 160) this.history.splice(0, this.history.length - 160);
  }
  snapshot(limit = 10) {
    return this.items.slice(-limit).map((t) => ({ seq: t.seq, type: t.type, label: t.label, blocked: Boolean(t.blocked), readyAt: t.retryAt || t.readyAt || 0 }));
  }
}
