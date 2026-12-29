// NusaData chart helpers — small canvas charts drawn by hand, no library.
// Every chart reads the page's CSS variables at draw time, so the same code
// looks right in the light and the dark theme. Charts are redrawn whenever
// the view renders (including on window resize), so they always fit their
// container.

function theme() {
  const cs = getComputedStyle(document.documentElement);
  const get = (name, fallback) => (cs.getPropertyValue(name) || '').trim() || fallback;
  return {
    ink: get('--ink', '#1d2b26'),
    soft: get('--ink-soft', '#4c5b54'),
    line: get('--line', '#ddd5c0'),
    teal: get('--teal-2', '#17706a'),
    amber: get('--amber', '#e39a2d'),
    coral: get('--coral', '#b64a2e'),
    good: get('--good', '#1e7a4c'),
  };
}

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, t, x0, y0, x1, y1, ticks, fmt) {
  ctx.strokeStyle = t.line;
  ctx.fillStyle = t.soft;
  ctx.font = '11px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 1;
  for (const tick of ticks) {
    const y = y0 - (tick / ticks[ticks.length - 1]) * (y0 - y1);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(fmt(tick), x0 - 6, y);
  }
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y0);
  ctx.stroke();
}

function barGeometry(values, w, h, pad) {
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const top = niceMax(Math.max(Math.abs(max), Math.abs(min)) * 1.15);
  const span = top * (min < 0 ? 2 : 1);
  const y0 = pad.top + (max >= 0 ? (top / span) * (h - pad.top - pad.bottom) : 0);
  const scale = (h - pad.top - pad.bottom) / span;
  return { min, max, top, y0, scale };
}

// Vertical bar chart with value labels on top of each bar.
export function drawBarChart(canvas, { labels, values, fmt, color }) {
  const t = theme();
  const { ctx, w, h } = setup(canvas);
  const pad = { top: 24, right: 10, bottom: 26, left: 46 };
  const g = barGeometry(values, w, h, pad);
  const ticks = [0, g.top / 2, g.top];
  const fmtTick = (v) => fmt(v);
  drawAxes(ctx, t, pad.left, g.y0, w - pad.right, pad.top, ticks, fmtTick);
  const slot = (w - pad.left - pad.right) / values.length;
  const barW = Math.min(46, slot * 0.62);
  // On narrow screens the value labels would collide: label every other bar.
  // Labelled points are spaced by the step, so neighbours never collide.
  const step = slot < 44 ? 2 : 1;
  const showLabel = (i) => i % step === 0;
  ctx.font = '11px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  values.forEach((v, i) => {
    const x = pad.left + slot * i + slot / 2;
    const barH = Math.abs(v) * g.scale;
    const y = v >= 0 ? g.y0 - barH : g.y0;
    ctx.fillStyle = v < 0 ? t.coral : color || t.teal;
    ctx.fillRect(x - barW / 2, y, barW, Math.max(1, barH));
    if (showLabel(i)) {
      ctx.fillStyle = t.ink;
      ctx.textBaseline = v >= 0 ? 'bottom' : 'top';
      ctx.fillText(fmt(v), x, v >= 0 ? y - 4 : y + barH + 4);
    }
    ctx.fillStyle = t.soft;
    ctx.textBaseline = 'top';
    if (showLabel(i)) ctx.fillText(String(labels[i]), x, h - pad.bottom + 6);
  });
}

// Line chart with dots and value labels.
export function drawLineChart(canvas, { labels, values, fmt, color }) {
  const t = theme();
  const { ctx, w, h } = setup(canvas);
  const pad = { top: 26, right: 14, bottom: 26, left: 46 };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = Math.min(0, Math.floor(min * 0.9));
  const hi = niceMax(max * 1.15);
  const y = (v) => pad.top + (1 - (v - lo) / (hi - lo)) * (h - pad.top - pad.bottom);
  const ticks = [lo, (lo + hi) / 2, hi];
  drawAxes(ctx, t, pad.left, y(lo), w - pad.right, pad.top, ticks, (v) => fmt(v));
  const x = (i) => pad.left + (i / (values.length - 1)) * (w - pad.left - pad.right);
  ctx.strokeStyle = color || t.teal;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.font = '11px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  // On narrow screens the value labels would collide: label every other point.
  // Labelled points are spaced by the step, so neighbours never collide.
  const slotW = (w - pad.left - pad.right) / (values.length - 1);
  const step = slotW < 52 ? 2 : 1;
  const showLabel = (i) => i % step === 0;
  values.forEach((v, i) => {
    ctx.fillStyle = color || t.teal;
    ctx.beginPath();
    ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
    if (showLabel(i)) {
      ctx.fillStyle = t.ink;
      ctx.textBaseline = 'bottom';
      ctx.fillText(fmt(v), x(i), y(v) - 8);
    }
    if (showLabel(i)) {
      ctx.fillStyle = t.soft;
      ctx.textBaseline = 'top';
      ctx.fillText(String(labels[i]), x(i), h - pad.bottom + 6);
    }
  });
}

// Grouped bars: two series side by side per year, with a legend.
export function drawGroupedBars(canvas, { labels, a, b, labelA, labelB, fmt }) {
  const t = theme();
  const { ctx, w, h } = setup(canvas);
  const pad = { top: 30, right: 10, bottom: 26, left: 52 };
  const all = [...a, ...b];
  const top = niceMax(Math.max(...all) * 1.12);
  const y = (v) => pad.top + (1 - v / top) * (h - pad.top - pad.bottom);
  drawAxes(ctx, t, pad.left, y(0), w - pad.right, pad.top, [0, top / 2, top], (v) => fmt(v));
  const slot = (w - pad.left - pad.right) / labels.length;
  const barW = Math.min(30, slot * 0.3);
  ctx.font = '11px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  labels.forEach((lab, i) => {
    const cx = pad.left + slot * i + slot / 2;
    ctx.fillStyle = t.teal;
    ctx.fillRect(cx - barW - 2, y(a[i]), barW, y(0) - y(a[i]));
    ctx.fillStyle = t.amber;
    ctx.fillRect(cx + 2, y(b[i]), barW, y(0) - y(b[i]));
    ctx.fillStyle = t.soft;
    ctx.textBaseline = 'top';
    ctx.fillText(String(lab), cx, h - pad.bottom + 6);
  });
  // Legend, top-right.
  ctx.font = '12px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const ly = 12;
  ctx.fillStyle = t.teal;
  ctx.fillRect(w - 210, ly - 5, 12, 10);
  ctx.fillStyle = t.ink;
  ctx.fillText(labelA, w - 194, ly);
  ctx.fillStyle = t.amber;
  ctx.fillRect(w - 108, ly - 5, 12, 10);
  ctx.fillStyle = t.ink;
  ctx.fillText(labelB, w - 92, ly);
}

// Horizontal bars, best for ranked lists (provinces, generations).
export function drawHBarChart(canvas, { labels, values, fmt, color }) {
  const t = theme();
  const { ctx, w, h } = setup(canvas);
  const pad = { top: 8, right: 64, bottom: 8, left: 8 };
  const max = Math.max(...values);
  const rowH = (h - pad.top - pad.bottom) / values.length;
  const labelW = Math.max(...labels.map((l) => l.length)) * 6.4 + 8;
  ctx.font = '12.5px system-ui, -apple-system, sans-serif';
  values.forEach((v, i) => {
    const y = pad.top + rowH * i + rowH / 2;
    const barX = pad.left + labelW;
    const barW = (v / max) * (w - barX - pad.right);
    ctx.fillStyle = t.ink;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], barX - 8, y);
    ctx.fillStyle = color || t.teal;
    ctx.fillRect(barX, y - 9, Math.max(2, barW), 18);
    ctx.fillStyle = t.ink;
    ctx.textAlign = 'left';
    ctx.fillText(fmt(v), barX + Math.max(2, barW) + 6, y);
  });
}

// Donut chart; the legend is HTML next to the canvas.
export function drawDonut(canvas, { parts }) {
  const t = theme();
  const { ctx, w, h } = setup(canvas);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let angle = -Math.PI / 2;
  for (const p of parts) {
    const sweep = (p.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = p.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--card').trim() || '#fffdf6';
  ctx.fill();
  ctx.fillStyle = t.ink;
  ctx.font = '700 15px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(parts[0].label, cx, cy - 9);
  ctx.font = '12px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = t.soft;
  ctx.fillText(parts[0].valueText, cx, cy + 10);
}
