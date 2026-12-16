// paint-desert.js — Scene 2: a caravan camp at sunset between two dunes.
// Nine differences hide in the camp gear, the camel and the sky.
import { W, H, rng, sky, disc, ellipse, box, poly, stroke, curve, label,
  bird, lantern, grain, vignette } from './brush.js';

function tent(ctx, x, y, s, cloth, trim) {
  poly(ctx, [[x - 62 * s, y], [x, y - 74 * s], [x + 62 * s, y]], cloth);
  poly(ctx, [[x - 62 * s, y], [x, y - 74 * s], [x - 8 * s, y]], 'rgba(0,0,0,0.14)');
  poly(ctx, [[x - 20 * s, y], [x, y - 46 * s], [x + 20 * s, y]], '#3d2716');
  poly(ctx, [[x - 20 * s, y], [x, y - 46 * s], [x - 4 * s, y]], trim);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    disc(ctx, x - 52 * s + t * 104 * s, y - 6 * s - Math.sin(t * Math.PI) * 8 * s,
      4 * s, i % 2 ? '#ffcf6e' : '#d64550');
  }
  stroke(ctx, [[x - 62 * s, y], [x - 84 * s, y + 12 * s]], '#7a4a2b', 2.5 * s);
  stroke(ctx, [[x + 62 * s, y], [x + 84 * s, y + 12 * s]], '#7a4a2b', 2.5 * s);
}

function jar(ctx, x, y, s, colour) {
  ellipse(ctx, x, y, 15 * s, 19 * s, colour);
  box(ctx, x - 7 * s, y - 27 * s, 14 * s, 12 * s, colour, 4 * s);
  ellipse(ctx, x, y - 27 * s, 8 * s, 3.5 * s, '#3d2716');
  curve(ctx, x - 13 * s, y - 6 * s, x, y + 2 * s, x + 13 * s, y - 6 * s,
    'rgba(255,240,210,0.75)', 3 * s);
}

function cactus(ctx, x, y, s, flower) {
  box(ctx, x - 11 * s, y - 96 * s, 22 * s, 96 * s, '#2e7d4f', 11 * s);
  box(ctx, x - 34 * s, y - 72 * s, 14 * s, 34 * s, '#2e7d4f', 7 * s);
  box(ctx, x - 34 * s, y - 44 * s, 26 * s, 13 * s, '#2e7d4f', 6 * s);
  box(ctx, x + 20 * s, y - 84 * s, 14 * s, 40 * s, '#35915c', 7 * s);
  box(ctx, x + 8 * s, y - 50 * s, 26 * s, 13 * s, '#35915c', 6 * s);
  stroke(ctx, [[x, y - 92 * s], [x, y - 8 * s]], 'rgba(20,70,40,0.5)', 3 * s);
  if (flower) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 8 * s, y - 102 * s + Math.sin(a) * 6 * s,
        6 * s, 4 * s, '#ff7fa5', a);
    }
    disc(ctx, x, y - 102 * s, 4.5 * s, '#ffcf6e');
  }
}

export function paintDesert(ctx, twin) {
  sky(ctx, [[0, '#3a2a63'], [0.38, '#9c4a6e'], [0.62, '#e8734a'], [0.8, '#f7b267']]);

  // Difference 1: the low sun wears stripes in one panel only.
  disc(ctx, 118, 196, 46, '#ffd98a');
  disc(ctx, 118, 196, 38, '#ffe9b0');
  if (twin) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(118, 196, 46, 0, Math.PI * 2);
    ctx.clip();
    for (const dy of [-22, -6, 12, 30]) box(ctx, 66, 196 + dy, 104, 7, '#e8734a');
    ctx.restore();
  }
  grain(ctx, 2201, 70, '#ffffff', 4, 120);

  // Difference 2: a vulture circles in the first panel, gone in the twin.
  if (!twin) {
    bird(ctx, 430, 72, 1.7, '#2c2138');
    bird(ctx, 486, 104, 1.1, '#2c2138');
  }
  bird(ctx, 330, 52, 0.9, 'rgba(44,33,56,0.75)');

  // Layered dunes.
  ellipse(ctx, 90, 420, 330, 130, '#d98a4b');
  ellipse(ctx, 500, 430, 340, 145, '#c9753d');
  ellipse(ctx, 280, 470, 420, 130, '#eda55e');
  curve(ctx, 20, 322, 180, 292, 360, 326, 'rgba(255,220,170,0.7)', 4);
  curve(ctx, 240, 356, 400, 330, 545, 360, 'rgba(255,220,170,0.55)', 4);
  grain(ctx, 2202, 110, '#b8642f', 320, 416);

  // Palms at the oasis edge.
  for (const [x, y, s] of [[508, 330, 1], [36, 344, 0.8]]) {
    curve(ctx, x, y, x + 10 * s, y - 60 * s, x + 4 * s, y - 104 * s, '#7a4a2b', 9 * s);
    for (let i = 0; i < 6; i++) {
      const a = -0.3 - i * 0.52;
      curve(ctx, x + 4 * s, y - 104 * s,
        x + 4 * s + Math.cos(a) * 44 * s, y - 104 * s + Math.sin(a) * 30 * s - 16 * s,
        x + 4 * s + Math.cos(a) * 66 * s, y - 104 * s + Math.sin(a) * 44 * s + 8 * s,
        i % 2 ? '#2e7d4f' : '#35915c', 6 * s);
    }
    disc(ctx, x - 4 * s, y - 98 * s, 6 * s, '#8a5a1d');
    disc(ctx, x + 10 * s, y - 96 * s, 6 * s, '#a9743f');
  }
  ellipse(ctx, 500, 352, 58, 13, '#57b8c9');
  ellipse(ctx, 500, 349, 44, 8, '#8fd8e4');

  tent(ctx, 150, 352, 1.05, '#f2e2c4', '#d64550');
  tent(ctx, 318, 338, 0.78, '#e8d3ae', '#2e8f86');

  // Difference 3: the big tent's pennant flies only in the twin.
  stroke(ctx, [[150, 274], [150, 240]], '#54331d', 4);
  if (twin) poly(ctx, [[150, 240], [184, 248], [150, 258]], '#d64550');
  stroke(ctx, [[318, 280], [318, 254]], '#54331d', 3.5);
  poly(ctx, [[318, 254], [344, 261], [318, 269]], '#2e8f86');

  // The camel, kneeling by the fire. Difference 4: its saddle blanket.
  ellipse(ctx, 438, 344, 52, 30, '#c98d54');
  ellipse(ctx, 420, 322, 24, 20, '#d69e63');
  curve(ctx, 472, 330, 496, 300, 492, 268, '#c98d54', 17);
  ellipse(ctx, 494, 262, 17, 11, '#d69e63', -0.35);
  disc(ctx, 500, 258, 2.6, '#20242e');
  poly(ctx, [[482, 250], [486, 238], [492, 250]], '#b87c44');
  box(ctx, 398, 362, 34, 12, '#b87c44', 6);
  box(ctx, 452, 362, 34, 12, '#b87c44', 6);
  curve(ctx, 388, 336, 372, 352, 380, 370, '#a9743f', 6);
  box(ctx, 404, 300, 62, 30, twin ? '#2e8f86' : '#d64550', 7);
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[410 + i * 12, 322], [416 + i * 12, 310], [422 + i * 12, 322]], '#ffcf6e');
  }
  box(ctx, 420, 282, 30, 20, '#7a4a2b', 5);
  stroke(ctx, [[420, 292], [450, 292]], '#ffcf6e', 3);

  // Campfire with a kettle.
  for (const dx of [-22, 0, 22]) {
    stroke(ctx, [[252 + dx, 384], [252 - dx * 0.4, 368]], '#54331d', 7);
  }
  poly(ctx, [[236, 374], [252, 332], [268, 374]], '#e8734a');
  poly(ctx, [[243, 374], [252, 346], [261, 374]], '#ffb84d');
  poly(ctx, [[248, 374], [252, 358], [256, 374]], '#fff3c4');
  disc(ctx, 252, 380, 7, '#8a8f9e');
  ellipse(ctx, 252, 390, 34, 7, 'rgba(120,60,30,0.35)');

  // Difference 5: one water jar is missing from the row in the twin.
  jar(ctx, 84, 386, 0.95, '#b85c38');
  jar(ctx, 122, 392, 0.8, '#2e8f86');
  if (!twin) jar(ctx, 156, 388, 0.9, '#e8a13c');
  jar(ctx, 190, 394, 0.72, '#7a3b69');

  // Difference 6: the cactus blooms in one panel only.
  cactus(ctx, 62, 330, 0.92, !twin);

  // Woven rug in front of the big tent; Difference 7: its centre stripe.
  poly(ctx, [[196, 398], [322, 398], [306, 416], [212, 416]], '#8e3b5e');
  poly(ctx, [[212, 403], [306, 403], [298, 412], [220, 412]],
    twin ? '#57b8c9' : '#ffcf6e');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[222 + i * 14, 407], [228 + i * 14, 402], [234 + i * 14, 407]], '#f7ead0');
  }

  // Hanging lanterns on a rope between the tents.
  // Difference 8: the middle lantern is lit in one panel, dark in the twin.
  curve(ctx, 196, 292, 258, 316, 292, 296, '#54331d', 3);
  lantern(ctx, 216, 316, 0.72, true);
  lantern(ctx, 252, 324, 0.72, !twin);
  lantern(ctx, 284, 316, 0.72, true, '#2e8f86');

  // Difference 9: the banner over the small tent changes its word.
  box(ctx, 272, 356, 92, 26, '#7a3b69', 6);
  label(ctx, twin ? 'DUNES' : 'OASIS', 318, 370, 17, '#ffe9c4');
  stroke(ctx, [[278, 356], [278, 344]], '#54331d', 3);
  stroke(ctx, [[358, 356], [358, 344]], '#54331d', 3);

  const r = rng(2203);
  for (let i = 0; i < 16; i++) {
    ellipse(ctx, 20 + r() * 520, 366 + r() * 44, 3 + r() * 6, 2 + r() * 3, '#c9753d');
  }
  vignette(ctx);
}
