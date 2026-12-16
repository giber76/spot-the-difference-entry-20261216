// paint-observatory.js — Scene 1: an aurora observatory on a snowy ridge.
// `twin` flips the seven planted differences; everything else is identical.
import { rng, sky, disc, ellipse, box, poly, stroke, curve,
  sparkle, pine, lantern, signpost, person, grain, vignette } from './brush.js';

export function paintObservatory(ctx, twin) {
  sky(ctx, [[0, '#0b1030'], [0.45, '#1d2a5e'], [0.75, '#3a4a7d'], [1, '#5a6b9c']]);

  // Aurora ribbons: three translucent curtains sweeping the sky.
  const ribbons = [
    ['rgba(84,255,190,0.34)', 58, 26], ['rgba(64,200,255,0.26)', 92, 34],
    ['rgba(190,120,255,0.20)', 128, 22],
  ];
  for (const [colour, base, amp] of ribbons) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(-10, base + 30);
    for (let x = -10; x <= W + 10; x += 28) {
      ctx.lineTo(x, base + Math.sin(x / 95) * amp);
    }
    for (let x = W + 10; x >= -10; x -= 28) {
      ctx.lineTo(x, base + 52 + Math.sin(x / 95 + 0.7) * amp);
    }
    ctx.closePath();
    ctx.fill();
  }

  grain(ctx, 1101, 150, '#ffffff', 4, 210);
  const r = rng(1102);
  for (let i = 0; i < 14; i++) sparkle(ctx, r() * W, 12 + r() * 150, 4 + r() * 5, '#ffeeb8');

  // Difference 1: the moon is a crescent in one panel, full in the twin.
  disc(ctx, 486, 64, 27, '#f7ead0');
  disc(ctx, 478, 58, 5, '#e3d3ae');
  disc(ctx, 496, 76, 4, '#e3d3ae');
  if (!twin) disc(ctx, 502, 52, 24, '#16204d');

  // Difference 2: a comet streaks past only in the first panel.
  if (!twin) {
    const g = ctx.createLinearGradient(96, 44, 196, 96);
    g.addColorStop(0, 'rgba(160,230,255,0)');
    g.addColorStop(1, 'rgba(200,245,255,0.95)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(98, 46);
    ctx.lineTo(192, 94);
    ctx.stroke();
    disc(ctx, 196, 96, 8, '#eafcff');
    sparkle(ctx, 196, 96, 16, 'rgba(190,240,255,0.8)');
  }

  // Distant peaks and the snowy ridge the observatory sits on.
  poly(ctx, [[-10, 300], [90, 205], [180, 300]], '#2c3a66');
  poly(ctx, [[120, 300], [250, 185], [380, 300]], '#35477a');
  poly(ctx, [[330, 300], [460, 200], [570, 300]], '#2c3a66');
  poly(ctx, [[228, 208], [250, 185], [272, 208], [258, 200], [250, 210], [242, 200]], '#eef3ff');
  poly(ctx, [[72, 224], [90, 205], [108, 224], [96, 217], [90, 226], [83, 217]], '#e6edff');
  ellipse(ctx, 280, 452, 360, 105, '#dfe8fa');
  ellipse(ctx, 90, 430, 190, 70, '#eef3ff');
  grain(ctx, 1103, 90, '#b9c9ea', 330, 418);

  // Pines framing the ridge.
  pine(ctx, 46, 368, 1.15, '#173d33', '#1f5242');
  pine(ctx, 96, 388, 0.85, '#173d33', '#25604c');
  pine(ctx, 516, 372, 1.05, '#173d33', '#1f5242');
  pine(ctx, 472, 394, 0.7, '#173d33', '#25604c');
  for (const [x, y] of [[46, 306], [516, 316], [96, 344]]) {
    ellipse(ctx, x, y, 17, 6, '#f4f8ff');
  }

  // Difference 3: an owl watches from the left pine — or doesn't.
  if (!twin) {
    ellipse(ctx, 70, 252, 13, 17, '#8a6238');
    ellipse(ctx, 70, 258, 8, 11, '#d9b98a');
    disc(ctx, 64, 242, 6, '#f7ead0');
    disc(ctx, 76, 242, 6, '#f7ead0');
    disc(ctx, 64, 242, 2.6, '#20242e');
    disc(ctx, 76, 242, 2.6, '#20242e');
    poly(ctx, [[66, 248], [74, 248], [70, 253]], '#e4572e');
    poly(ctx, [[58, 232], [62, 222], [66, 232]], '#8a6238');
    poly(ctx, [[74, 232], [78, 222], [82, 232]], '#8a6238');
  }

  // The observatory: stone drum, copper dome, brass telescope.
  box(ctx, 218, 268, 132, 96, '#8d93ad', 8);
  box(ctx, 218, 268, 132, 12, '#a7adc4', 6);
  for (let i = 0; i < 5; i++) {
    stroke(ctx, [[226, 292 + i * 15], [342, 292 + i * 15]], 'rgba(60,66,92,0.35)', 2);
  }
  box(ctx, 268, 316, 32, 48, '#54331d', 12);
  disc(ctx, 293, 342, 3.5, '#ffcf6e');
  // Windows: Difference 4 — the right window goes dark in the twin.
  box(ctx, 234, 292, 22, 26, '#ffcf6e', 5);
  stroke(ctx, [[245, 292], [245, 318]], '#8a6238', 3);
  box(ctx, 312, 292, 22, 26, twin ? '#39415f' : '#ffcf6e', 5);
  stroke(ctx, [[323, 292], [323, 318]], '#8a6238', 3);

  // Dome with its shutter slit: Difference 5 — open one way, shut the other.
  ctx.fillStyle = '#2e8f86';
  ctx.beginPath();
  ctx.arc(284, 272, 74, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  ctx.beginPath();
  ctx.arc(262, 252, 52, Math.PI * 1.05, Math.PI * 1.55);
  ctx.lineTo(262, 252);
  ctx.fill();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI + (i / 5) * Math.PI;
    stroke(ctx, [[284, 272], [284 + Math.cos(a) * 72, 272 + Math.sin(a) * 72]],
      'rgba(16,70,66,0.45)', 2.5);
  }
  if (!twin) {
    poly(ctx, [[284, 272], [330, 214], [352, 232], [306, 272]], '#101736');
    // Telescope poking through the open slit.
    stroke(ctx, [[292, 262], [348, 200]], '#c98a2d', 17);
    stroke(ctx, [[292, 262], [348, 200]], '#e8b34d', 10);
    disc(ctx, 350, 198, 10, '#8a5a1d');
    disc(ctx, 350, 198, 6, '#bfe9ff');
    stroke(ctx, [[286, 270], [268, 292]], '#54331d', 5);
    stroke(ctx, [[286, 270], [302, 292]], '#54331d', 5);
  } else {
    poly(ctx, [[284, 272], [330, 214], [352, 232], [306, 272]], '#257a72');
    stroke(ctx, [[284, 272], [341, 223]], 'rgba(16,70,66,0.6)', 3);
  }
  disc(ctx, 284, 196, 6, '#ffcf6e');
  stroke(ctx, [[284, 202], [284, 214]], '#c98a2d', 4);

  // The astronomer with a chart; Difference 6 — her hat changes colour.
  person(ctx, 168, 352, 1.0, '#7a3b69', twin ? '#2e8f86' : '#d64550');
  box(ctx, 188, 322, 30, 22, '#f7ead0', 3);
  sparkle(ctx, 198, 330, 5, '#7a3b69');
  sparkle(ctx, 210, 338, 4, '#2e8f86');
  disc(ctx, 192, 340, 2.4, '#33415c');

  // A small tripod telescope and a crate of star charts.
  stroke(ctx, [[392, 330], [438, 292]], '#c98a2d', 12);
  disc(ctx, 440, 290, 8, '#8a5a1d');
  stroke(ctx, [[404, 322], [390, 356]], '#54331d', 5);
  stroke(ctx, [[404, 322], [420, 356]], '#54331d', 5);
  box(ctx, 128, 366, 44, 30, '#a9743f', 4);
  stroke(ctx, [[128, 380], [172, 380]], '#7a4a2b', 3);
  box(ctx, 136, 352, 28, 16, '#f7ead0', 3);
  sparkle(ctx, 150, 360, 5, '#33415c');

  lantern(ctx, 384, 356, 0.9, true);
  stroke(ctx, [[384, 318], [384, 330]], '#54331d', 4);
  box(ctx, 380, 356, 8, 34, '#54331d', 3);

  // Difference 7: the signpost names a different night.
  signpost(ctx, 462, 344, twin ? 'MOON' : 'STARS');
  curve(ctx, 150, 402, 280, 386, 430, 404, 'rgba(150,170,215,0.55)', 4);
  vignette(ctx);
}
