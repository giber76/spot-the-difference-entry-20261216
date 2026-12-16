// brush.js — the shared paintbox. Every scene is drawn twice from the same
// seeded randomness, so the two panels match pixel for pixel except where a
// painter deliberately changes something for the "twin" panel.

export const W = 560;
export const H = 420;

// A tiny deterministic generator: same seed, same scatter of stars / pebbles.
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, colour, width = 3) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function box(ctx, x, y, w, h, colour, r = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function stroke(ctx, points, colour, width = 3, cap = 'round') {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, colour, width = 3) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, colour, align = 'center', weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function star(ctx, x, y, r, colour, points = 5) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, colour) {
  poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y],
    [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22],
    [x - r, y], [x - r * 0.22, y - r * 0.22]], colour);
}

export function cloud(ctx, x, y, s, colour) {
  ellipse(ctx, x, y, 34 * s, 15 * s, colour);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, colour);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 13 * s, colour);
  ellipse(ctx, x + 2 * s, y - 10 * s, 24 * s, 15 * s, colour);
}

export function pine(ctx, x, y, s, dark, light) {
  box(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#5b3a26', 3 * s);
  for (let i = 0; i < 3; i++) {
    const w = (46 - i * 11) * s;
    const top = y - (58 + i * 30) * s;
    poly(ctx, [[x - w / 2, top + 42 * s], [x, top], [x + w / 2, top + 42 * s]],
      i % 2 ? light : dark);
  }
}

export function bird(ctx, x, y, s, colour) {
  curve(ctx, x - 14 * s, y, x - 5 * s, y - 9 * s, x, y, colour, 3 * s);
  curve(ctx, x, y, x + 6 * s, y - 9 * s, x + 15 * s, y - 1 * s, colour, 3 * s);
}

export function lantern(ctx, x, y, s, lit, body = '#e4572e') {
  stroke(ctx, [[x, y - 26 * s], [x, y - 14 * s]], '#3a2c22', 3 * s);
  if (lit) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, 44 * s);
    g.addColorStop(0, 'rgba(255,214,120,0.85)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 44 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, 15 * s, 18 * s, lit ? '#ffb84d' : '#8a7a68');
  for (const dx of [-9, -4.5, 0, 4.5, 9]) {
    curve(ctx, x + dx * s, y - 16 * s, x + dx * 1.25 * s, y, x + dx * s, y + 16 * s,
      body, 2 * s);
  }
  box(ctx, x - 8 * s, y - 20 * s, 16 * s, 5 * s, '#3a2c22', 2 * s);
  box(ctx, x - 8 * s, y + 15 * s, 16 * s, 5 * s, '#3a2c22', 2 * s);
  stroke(ctx, [[x, y + 20 * s], [x, y + 30 * s]], body, 3 * s);
}

export function signpost(ctx, x, y, text, board = '#7a4a2b', ink = '#ffe9c4') {
  box(ctx, x - 4, y, 8, 58, '#54331d', 3);
  box(ctx, x - 52, y - 26, 104, 34, board, 7);
  box(ctx, x - 52, y - 26, 104, 5, 'rgba(255,255,255,0.22)', 3);
  disc(ctx, x - 42, y - 9, 3, '#3d2716');
  disc(ctx, x + 42, y - 9, 3, '#3d2716');
  label(ctx, text, x, y - 8, 19, ink);
}

export function cat(ctx, x, y, s, fur, collar = '#d64550') {
  ellipse(ctx, x, y, 17 * s, 12 * s, fur);                    // body
  disc(ctx, x + 15 * s, y - 11 * s, 10 * s, fur);            // head
  poly(ctx, [[x + 8 * s, y - 18 * s], [x + 10 * s, y - 27 * s], [x + 15 * s, y - 19 * s]], fur);
  poly(ctx, [[x + 17 * s, y - 20 * s], [x + 22 * s, y - 27 * s], [x + 23 * s, y - 17 * s]], fur);
  curve(ctx, x - 16 * s, y - 2 * s, x - 30 * s, y - 14 * s, x - 24 * s, y - 26 * s, fur, 6 * s);
  disc(ctx, x + 18 * s, y - 12 * s, 1.8 * s, '#20242e');
  stroke(ctx, [[x + 8 * s, y - 4 * s], [x + 16 * s, y - 2 * s]], collar, 4 * s);
  box(ctx, x - 12 * s, y + 8 * s, 6 * s, 9 * s, fur, 3 * s);
  box(ctx, x + 6 * s, y + 8 * s, 6 * s, 9 * s, fur, 3 * s);
}

export function person(ctx, x, y, s, coat, hat, skin = '#f2c29b') {
  box(ctx, x - 11 * s, y - 34 * s, 22 * s, 38 * s, coat, 9 * s);       // coat
  box(ctx, x - 10 * s, y + 2 * s, 8 * s, 20 * s, '#33415c', 3 * s);    // legs
  box(ctx, x + 3 * s, y + 2 * s, 8 * s, 20 * s, '#33415c', 3 * s);
  disc(ctx, x, y - 46 * s, 12 * s, skin);                               // head
  ellipse(ctx, x, y - 56 * s, 16 * s, 6 * s, hat);                      // brim
  box(ctx, x - 10 * s, y - 72 * s, 20 * s, 17 * s, hat, 6 * s);         // crown
  stroke(ctx, [[x - 10 * s, y - 26 * s], [x - 22 * s, y - 8 * s]], coat, 8 * s);
  stroke(ctx, [[x + 10 * s, y - 26 * s], [x + 21 * s, y - 12 * s]], coat, 8 * s);
  disc(ctx, x - 4 * s, y - 47 * s, 1.7 * s, '#20242e');
  disc(ctx, x + 4 * s, y - 47 * s, 1.7 * s, '#20242e');
  curve(ctx, x - 4 * s, y - 40 * s, x, y - 37 * s, x + 4 * s, y - 40 * s, '#8a5638', 2 * s);
}

export function grain(ctx, seed, count, colour, y0, y1) {
  const r = rng(seed);
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    const x = r() * W;
    const y = y0 + r() * (y1 - y0);
    ctx.globalAlpha = 0.25 + r() * 0.6;
    ctx.beginPath();
    ctx.arc(x, y, 0.8 + r() * 1.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function vignette(ctx) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,8,24,0.30)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}
