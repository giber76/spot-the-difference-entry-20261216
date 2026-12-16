// paint-reef.js — Scene 3: a sunken library on the reef floor, read by fish.
// Eleven differences: books, bubbles, a pearl, a turtle and more.
import { W, H, rng, sky, disc, ring, ellipse, box, poly, stroke, curve,
  label, star, grain, vignette } from './brush.js';

function fish(ctx, x, y, s, body, stripe, flip = 1) {
  ellipse(ctx, x, y, 24 * s, 13 * s, body);
  poly(ctx, [[x - flip * 20 * s, y], [x - flip * 38 * s, y - 13 * s],
    [x - flip * 38 * s, y + 13 * s]], stripe);
  if (stripe) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, 24 * s, 13 * s, 0, 0, Math.PI * 2);
    ctx.clip();
    box(ctx, x - 4 * s, y - 14 * s, 9 * s, 28 * s, stripe);
    ctx.restore();
  }
  disc(ctx, x + flip * 13 * s, y - 3 * s, 3 * s, '#10222e');
  curve(ctx, x + flip * 8 * s, y + 5 * s, x + flip * 14 * s, y + 8 * s,
    x + flip * 19 * s, y + 4 * s, 'rgba(16,34,46,0.6)', 2 * s);
  poly(ctx, [[x - 2 * s, y - 11 * s], [x + 6 * s, y - 20 * s], [x + 10 * s, y - 10 * s]], stripe || body);
}

function coral(ctx, x, y, s, colour) {
  stroke(ctx, [[x, y], [x, y - 44 * s]], colour, 11 * s);
  stroke(ctx, [[x, y - 26 * s], [x - 24 * s, y - 52 * s]], colour, 8 * s);
  stroke(ctx, [[x, y - 34 * s], [x + 22 * s, y - 62 * s]], colour, 8 * s);
  stroke(ctx, [[x - 24 * s, y - 52 * s], [x - 34 * s, y - 72 * s]], colour, 6 * s);
  stroke(ctx, [[x + 22 * s, y - 62 * s], [x + 34 * s, y - 78 * s]], colour, 6 * s);
  for (const [dx, dy] of [[0, -48], [-36, -76], [36, -82], [-24, -56], [24, -66]]) {
    disc(ctx, x + dx * s, y + dy * s, 6 * s, colour);
  }
}

function weed(ctx, x, y, s, colour) {
  for (let i = -1; i <= 1; i++) {
    curve(ctx, x + i * 9 * s, y, x + i * 14 * s, y - 42 * s,
      x + i * 6 * s, y - 78 * s, colour, 7 * s);
  }
}

function jelly(ctx, x, y, s, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, 20 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x + 10 * s, y + 10 * s, x, y + 6 * s);
  ctx.quadraticCurveTo(x - 10 * s, y + 10 * s, x - 20 * s, y);
  ctx.fill();
  for (let i = -2; i <= 2; i++) {
    curve(ctx, x + i * 8 * s, y + 6 * s, x + i * 11 * s, y + 26 * s,
      x + i * 7 * s, y + 44 * s, colour, 3.5 * s);
  }
  disc(ctx, x - 6 * s, y - 8 * s, 4 * s, 'rgba(255,255,255,0.55)');
}

export function paintReef(ctx, twin) {
  sky(ctx, [[0, '#7fd4e8'], [0.35, '#2e8fb8'], [0.75, '#16658f'], [1, '#0d4a70']]);
  // Sun shafts slanting through the water.
  ctx.fillStyle = 'rgba(255,246,200,0.16)';
  for (const x of [70, 190, 330, 450]) {
    poly(ctx, [[x, -10], [x + 44, -10], [x + 110, 330], [x + 30, 330]],
      'rgba(255,246,200,0.13)');
  }
  grain(ctx, 3301, 80, '#dff6ff', 6, 360);

  // The library: a stone arch with two shelves of books.
  box(ctx, 150, 128, 260, 238, '#7d8aa0', 14);
  box(ctx, 150, 128, 260, 20, '#97a5ba', 10);
  poly(ctx, [[138, 132], [280, 74], [422, 132]], '#5d6c84');
  poly(ctx, [[164, 126], [280, 84], [396, 126]], '#71829c');
  disc(ctx, 280, 104, 17, '#ffcf6e');
  ring(ctx, 280, 104, 17, '#8a5a1d', 4);
  star(ctx, 280, 104, 10, '#e8734a');
  box(ctx, 172, 160, 216, 190, '#2c4258', 10);

  // Difference 1: the carved sign over the arch.
  box(ctx, 216, 132, 128, 30, '#54331d', 8);
  label(ctx, twin ? 'DEEP' : 'REEF', 280, 148, 20, '#ffe9c4');

  // Two shelves. Difference 2: one spine on the top shelf changes colour.
  const spineColours = ['#d64550', '#e8a13c', '#2e8f86', '#7a3b69', '#57b8c9',
    '#e8734a', '#35915c', '#c94f7c', '#f2e2c4', '#4a6fa5'];
  for (let shelf = 0; shelf < 2; shelf++) {
    const baseY = shelf === 0 ? 238 : 322;
    let x = 188;
    const r = rng(3310 + shelf);
    for (let i = 0; i < 10; i++) {
      const w = 15 + r() * 8;
      const h = 52 + r() * 16;
      let colour = spineColours[(i + shelf * 3) % spineColours.length];
      if (shelf === 0 && i === 4) colour = twin ? '#ffcf6e' : '#7a3b69';
      box(ctx, x, baseY - h, w, h, colour, 3);
      box(ctx, x + 2, baseY - h + 7, w - 4, 4, 'rgba(255,240,210,0.8)');
      box(ctx, x + 2, baseY - 14, w - 4, 4, 'rgba(255,240,210,0.55)');
      x += w + 3.5;
    }
    box(ctx, 180, baseY, 200, 10, '#54331d', 4);
  }
  // A leaning ladder and a reading lamp with a shell shade.
  stroke(ctx, [[356, 352], [330, 196]], '#a9743f', 7);
  stroke(ctx, [[382, 352], [356, 196]], '#a9743f', 7);
  for (let i = 0; i < 5; i++) {
    stroke(ctx, [[352 - i * 5, 322 - i * 30], [378 - i * 5, 322 - i * 30]], '#c98d54', 5);
  }
  stroke(ctx, [[196, 352], [196, 306]], '#33415c', 6);
  poly(ctx, [[176, 306], [216, 306], [206, 282], [186, 282]], '#ff9fb0');
  disc(ctx, 196, 300, 8, '#fff3c4');

  // Sandy floor with shells and pebbles.
  ellipse(ctx, 280, 468, 380, 92, '#ecd9a8');
  ellipse(ctx, 90, 446, 170, 56, '#f4e6bc');
  grain(ctx, 3302, 90, '#c9ae72', 382, 418);
  const r2 = rng(3303);
  for (let i = 0; i < 12; i++) {
    ellipse(ctx, 24 + r2() * 512, 390 + r2() * 24, 6 + r2() * 5, 4 + r2() * 3,
      ['#ffb3c2', '#fff3e0', '#c9b8e8'][i % 3]);
  }

  coral(ctx, 66, 398, 1.05, '#ff7f6e');
  // Difference 3: the right-hand coral turns violet in the twin.
  coral(ctx, 496, 402, 0.95, twin ? '#9b7ede' : '#ff9f43');
  weed(ctx, 122, 404, 0.95, '#2e9e6b');
  weed(ctx, 448, 408, 0.8, '#35b57a');
  weed(ctx, 30, 410, 0.7, '#27875a');

  // Difference 4: a turtle glides over the roof in one panel only.
  if (!twin) {
    ellipse(ctx, 112, 92, 40, 24, '#3f9e63');
    ellipse(ctx, 112, 88, 30, 17, '#57b57a');
    for (const [dx, dy] of [[-16, -4], [2, -8], [16, -2], [-6, 6], [10, 7]]) {
      disc(ctx, 112 + dx, 88 + dy, 6, '#2e7d4f');
    }
    disc(ctx, 156, 94, 11, '#7ac98f');
    disc(ctx, 160, 91, 2.4, '#10222e');
    ellipse(ctx, 82, 112, 15, 7, '#7ac98f', 0.7);
    ellipse(ctx, 140, 112, 15, 7, '#7ac98f', -0.7);
  }

  // Fish. Difference 5: the big fish loses its stripe in the twin.
  fish(ctx, 452, 150, 1.15, '#ffb84d', twin ? null : '#d64550', -1);
  fish(ctx, 92, 196, 0.85, '#57b8c9', '#2e6fa5', 1);
  fish(ctx, 478, 232, 0.7, '#ff9fb0', '#c94f7c', -1);
  fish(ctx, 64, 282, 0.62, '#c9b8e8', '#7a3b69', 1);

  // Difference 6: three jellyfish drift left; the twin has only two.
  jelly(ctx, 70, 66, 0.9, 'rgba(255,159,176,0.85)');
  if (!twin) jelly(ctx, 128, 40, 0.62, 'rgba(201,184,232,0.85)');
  jelly(ctx, 500, 62, 0.78, 'rgba(143,216,228,0.85)');

  // A diver's helmet resting on the sand; Difference 7: its lamp.
  disc(ctx, 238, 378, 27, '#c98a2d');
  disc(ctx, 238, 378, 27, 'rgba(0,0,0,0)');
  ring(ctx, 238, 378, 27, '#8a5a1d', 4);
  disc(ctx, 238, 378, 16, '#bfe9ff');
  ring(ctx, 238, 378, 16, '#8a5a1d', 5);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    disc(ctx, 238 + Math.cos(a) * 22, 378 + Math.sin(a) * 22, 2.6, '#8a5a1d');
  }
  box(ctx, 206, 398, 64, 10, '#8a5a1d', 5);
  if (!twin) {
    const g = ctx.createRadialGradient(266, 356, 2, 266, 356, 40);
    g.addColorStop(0, 'rgba(255,243,196,0.95)');
    g.addColorStop(1, 'rgba(255,243,196,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(266, 356, 40, 0, Math.PI * 2);
    ctx.fill();
  }
  disc(ctx, 266, 356, 7, twin ? '#6b7280' : '#fff3c4');
  ring(ctx, 266, 356, 7, '#8a5a1d', 3);

  // Treasure chest. Difference 8: open with gems, or shut.
  box(ctx, 330, 374, 72, 34, '#7a4a2b', 6);
  stroke(ctx, [[330, 388], [402, 388]], '#54331d', 4);
  box(ctx, 358, 382, 16, 18, '#ffcf6e', 4);
  disc(ctx, 366, 390, 3.5, '#54331d');
  if (!twin) {
    poly(ctx, [[330, 374], [340, 338], [402, 344], [402, 374]], '#8a5a33');
    disc(ctx, 348, 366, 7, '#57e6c9');
    disc(ctx, 366, 360, 8, '#ff7fa5');
    disc(ctx, 384, 366, 7, '#ffcf6e');
    star(ctx, 366, 348, 7, '#fff3c4', 4);
  } else {
    ctx.fillStyle = '#8a5a33';
    ctx.beginPath();
    ctx.arc(366, 374, 36, Math.PI, 0);
    ctx.fill();
    stroke(ctx, [[330, 374], [402, 374]], '#54331d', 4);
  }

  // The clam. Difference 9: a pearl inside, or empty.
  ellipse(ctx, 452, 392, 30, 13, '#c94f7c');
  ctx.fillStyle = '#e8739b';
  ctx.beginPath();
  ctx.ellipse(452, 388, 30, 16, 0, Math.PI, 0);
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    stroke(ctx, [[452, 388], [428 + i * 12, 376 - Math.sin(i / 4 * Math.PI) * 8]],
      'rgba(140,40,80,0.5)', 2.5);
  }
  if (!twin) {
    disc(ctx, 452, 384, 10, '#fff6ec');
    disc(ctx, 448, 380, 3.5, '#ffffff');
  }

  // Difference 10: a starfish on the sand vanishes in the twin.
  if (!twin) star(ctx, 150, 398, 17, '#ff9f43');
  star(ctx, 520, 386, 12, '#ff7f6e');

  // Difference 11: a column of bubbles rises by the arch — or not.
  if (twin) {
    const rb = rng(3304);
    for (let i = 0; i < 9; i++) {
      const y = 340 - i * 26;
      const x = 428 + Math.sin(i * 1.3) * 10 + rb() * 6;
      ring(ctx, x, y, 4 + rb() * 5, 'rgba(230,250,255,0.9)', 2);
      disc(ctx, x - 2, y - 2, 1.6, 'rgba(255,255,255,0.95)');
    }
  }
  ring(ctx, 104, 150, 6, 'rgba(230,250,255,0.8)', 2);
  ring(ctx, 118, 122, 4.5, 'rgba(230,250,255,0.8)', 2);
  vignette(ctx);
}
