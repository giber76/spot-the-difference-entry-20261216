// paint-alpine.js — Scene 4: a bakery chalet under the gondola line at dawn.
// Twelve differences, the sneakiest set: icicles, firewood, a wreath, a sled.
import { W, H, rng, sky, disc, ring, ellipse, box, poly, stroke, curve,
  label, cloud, pine, lantern, cat, grain, vignette } from './brush.js';

function chaletWindow(ctx, x, y, lit, wreath) {
  box(ctx, x - 17, y - 21, 34, 42, '#54331d', 5);
  box(ctx, x - 13, y - 17, 26, 34, lit ? '#ffcf6e' : '#7d94b8', 4);
  stroke(ctx, [[x, y - 17], [x, y + 17]], '#54331d', 3.5);
  stroke(ctx, [[x - 13, y], [x + 13, y]], '#54331d', 3.5);
  box(ctx, x - 20, y + 20, 40, 7, '#7a4a2b', 3);
  for (const dx of [-12, 0, 12]) disc(ctx, x + dx, y + 18, 4.5, '#ff7fa5');
  if (wreath) {
    ring(ctx, x, y - 2, 11, '#2e7d4f', 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      disc(ctx, x + Math.cos(a) * 11, y - 2 + Math.sin(a) * 11, 2.6, '#d64550');
    }
  }
}

export function paintAlpine(ctx, twin) {
  sky(ctx, [[0, '#8fc7e8'], [0.45, '#cfe8f7'], [0.75, '#fdeeda'], [1, '#fff3e0']]);
  // Difference 1: the dawn sun is whole in one panel, cloud-bitten in the twin.
  disc(ctx, 84, 74, 34, '#ffd98a');
  disc(ctx, 84, 74, 27, '#ffeec0');
  if (twin) cloud(ctx, 108, 82, 0.95, '#ffffff');
  cloud(ctx, 300, 56, 0.8, 'rgba(255,255,255,0.92)');
  cloud(ctx, 470, 96, 0.65, 'rgba(255,255,255,0.85)');

  // Peaks behind the village.
  poly(ctx, [[-20, 300], [110, 130], [240, 300]], '#7d94b8');
  poly(ctx, [[150, 300], [320, 105], [490, 300]], '#8fa8c9');
  poly(ctx, [[380, 300], [500, 160], [580, 300]], '#7d94b8');
  poly(ctx, [[82, 168], [110, 130], [138, 168], [120, 156], [110, 170], [98, 156]], '#ffffff');
  poly(ctx, [[282, 150], [320, 105], [358, 150], [334, 136], [320, 154], [304, 136]], '#ffffff');
  poly(ctx, [[476, 188], [500, 160], [524, 188], [508, 178], [500, 190], [490, 178]], '#ffffff');
  ellipse(ctx, 280, 466, 390, 110, '#f4f9ff');
  ellipse(ctx, 70, 438, 180, 66, '#ffffff');
  grain(ctx, 4401, 80, '#c9dcf2', 350, 418);

  pine(ctx, 40, 386, 1.2, '#1f5242', '#2e7d4f');
  pine(ctx, 524, 390, 1.1, '#1f5242', '#2e7d4f');
  pine(ctx, 486, 404, 0.75, '#25604c', '#35915c');
  for (const [x, y] of [[40, 322], [524, 332]]) ellipse(ctx, x, y, 18, 6, '#ffffff');

  // The gondola line. Difference 2: the near cabin's colour.
  // Difference 3: a passenger waves from it in one panel only.
  stroke(ctx, [[-6, 118], [566, 196]], '#33415c', 3);
  stroke(ctx, [[-6, 130], [566, 208]], 'rgba(51,65,92,0.45)', 2);
  const cabin = (x, y, colour, passenger) => {
    stroke(ctx, [[x, y - 34], [x, y - 12]], '#33415c', 5);
    box(ctx, x - 30, y - 12, 60, 52, colour, 12);
    box(ctx, x - 23, y - 5, 46, 26, '#dff2ff', 8);
    if (passenger) {
      disc(ctx, x - 6, y + 8, 8, '#f2c29b');
      box(ctx, x - 14, y - 4, 16, 9, '#d64550', 4);
      stroke(ctx, [[x + 2, y + 12], [x + 16, y - 2]], '#33415c', 5);
      disc(ctx, x + 17, y - 4, 4, '#f2c29b');
    }
    box(ctx, x - 30, y + 26, 60, 7, 'rgba(0,0,0,0.18)', 3);
  };
  cabin(150, 158, twin ? '#2e8f86' : '#d64550', false);
  cabin(428, 196, '#e8a13c', !twin);

  // The bakery chalet.
  box(ctx, 196, 252, 176, 118, '#a9743f', 8);
  for (let i = 0; i < 6; i++) {
    stroke(ctx, [[202, 272 + i * 17], [366, 272 + i * 17]], 'rgba(84,51,29,0.4)', 3);
  }
  box(ctx, 196, 252, 176, 14, '#7a4a2b', 6);
  poly(ctx, [[178, 258], [284, 196], [390, 258]], '#8e3b3b');
  poly(ctx, [[178, 258], [284, 196], [390, 258], [368, 258], [284, 210], [200, 258]], '#a84a4a');
  poly(ctx, [[196, 244], [284, 196], [372, 244], [352, 244], [284, 208], [216, 244]], '#ffffff');
  box(ctx, 330, 196, 24, 44, '#8d93ad', 4);
  box(ctx, 326, 190, 32, 10, '#6b7280', 4);
  // Difference 4: chimney smoke curls in one panel, absent in the twin.
  if (!twin) {
    cloud(ctx, 344, 168, 0.55, 'rgba(255,255,255,0.95)');
    cloud(ctx, 362, 142, 0.42, 'rgba(255,255,255,0.85)');
    cloud(ctx, 384, 120, 0.32, 'rgba(255,255,255,0.7)');
  }
  // Difference 5: icicles under the eaves — five, or three.
  const icicles = twin ? [216, 284, 352] : [216, 250, 284, 318, 352];
  for (const x of icicles) {
    poly(ctx, [[x - 5, 258], [x + 5, 258], [x, 282]], '#dff2ff');
  }

  // Difference 6: the bakery sign.
  box(ctx, 230, 262, 108, 30, '#54331d', 8);
  label(ctx, twin ? 'WINTER' : 'ALPINE', 284, 278, 19, '#ffe9c4');
  disc(ctx, 242, 277, 3, '#ffcf6e');
  disc(ctx, 326, 277, 3, '#ffcf6e');

  // Windows. Difference 7: a wreath. Difference 8: the left window dark.
  chaletWindow(ctx, 228, 326, !twin, false);
  chaletWindow(ctx, 340, 326, true, !twin);
  // Door with a pretzel knocker.
  box(ctx, 264, 306, 40, 64, '#5d6c84', 16);
  box(ctx, 270, 312, 28, 58, '#71829c', 12);
  ring(ctx, 284, 338, 8, '#e8a13c', 5);
  disc(ctx, 284, 338, 3, '#c97e1d');
  ellipse(ctx, 284, 376, 34, 7, 'rgba(160,190,225,0.6)');

  // Firewood stack. Difference 9: the top log is missing in the twin.
  const logRow = (y, xs) => {
    for (const x of xs) {
      disc(ctx, x, y, 11, '#c98d54');
      ring(ctx, x, y, 11, '#7a4a2b', 3);
      ring(ctx, x, y, 5.5, '#a9743f', 2);
    }
  };
  logRow(360, [404, 428, 452]);
  logRow(340, [416, 440]);
  if (!twin) logRow(320, [428]);

  // The snowman. Difference 10: carrot nose, or a twig. Hat colour too —
  // no: keep it one change, the nose.
  disc(ctx, 112, 378, 30, '#ffffff');
  disc(ctx, 112, 336, 21, '#ffffff');
  disc(ctx, 112, 306, 15, '#ffffff');
  ring(ctx, 112, 378, 30, 'rgba(160,190,225,0.7)', 3);
  disc(ctx, 106, 302, 2.4, '#20242e');
  disc(ctx, 118, 302, 2.4, '#20242e');
  if (!twin) poly(ctx, [[112, 308], [136, 312], [112, 314]], '#e8734a');
  else stroke(ctx, [[112, 310], [130, 306]], '#54331d', 3.5);
  box(ctx, 94, 288, 36, 7, '#33415c', 3);
  box(ctx, 100, 264, 24, 26, '#33415c', 4);
  box(ctx, 100, 282, 24, 7, '#d64550');
  stroke(ctx, [[96, 332], [66, 312]], '#54331d', 5);
  stroke(ctx, [[128, 332], [156, 318]], '#54331d', 5);
  disc(ctx, 112, 334, 3.2, '#20242e');
  disc(ctx, 112, 348, 3.2, '#20242e');
  curve(ctx, 96, 322, 112, 330, 128, 322, '#d64550', 8);

  // Difference 11: a sled with a cat aboard, gone in the twin.
  if (!twin) {
    curve(ctx, 430, 398, 480, 404, 522, 392, '#b85c38', 6);
    stroke(ctx, [[446, 396], [446, 384]], '#8a5a33', 5);
    stroke(ctx, [[498, 396], [498, 384]], '#8a5a33', 5);
    box(ctx, 436, 376, 76, 10, '#d64550', 5);
    cat(ctx, 468, 362, 0.95, '#f0a35e');
    curve(ctx, 522, 392, 536, 384, 534, 372, '#b85c38', 5);
  }

  // Difference 12: the lamp by the path is lit in one panel only.
  box(ctx, 168, 330, 7, 52, '#33415c', 3);
  lantern(ctx, 171, 316, 0.85, !twin, '#33415c');
  box(ctx, 392, 330, 7, 52, '#33415c', 3);
  lantern(ctx, 395, 316, 0.85, true, '#33415c');

  // Falling snow, same flakes both panels.
  const r = rng(4402);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.5 + r() * 0.5;
    ctx.beginPath();
    ctx.arc(r() * W, r() * 380, 1.4 + r() * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  curve(ctx, 120, 408, 280, 394, 440, 410, 'rgba(160,190,225,0.55)', 4);
  vignette(ctx);
}
