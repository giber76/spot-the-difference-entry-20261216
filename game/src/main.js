// main.js — boot, input and overlays for Twin Postcards.
// The engine (engine.js) owns the rules; this file owns the screen: it
// paints both postcards, rings every find on BOTH panels, runs the clock,
// and turns clicks, taps and keystrokes into guesses.
import { SCENES } from './scenes.js';
import { Hunt, DIFFICULTIES } from './engine.js';
import { sound } from './sound.js';
import { stageShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const hunt = new Hunt();
const panels = [$('left'), $('right')];
const ctxs = panels.map((c) => c.getContext('2d'));

// Painted postcards are cached offscreen; each frame only markers redraw.
const cache = [document.createElement('canvas'), document.createElement('canvas')];
cache.forEach((c) => { c.width = 560; c.height = 420; });
let cachedScene = -1;

let particles = [];   // sparkle bursts on a find
let floaters = [];    // rising "+125" labels
let crosshair = { panel: 0, x: 280, y: 210, visible: false };
let frozen = false;   // screenshot staging stops the clock
let lastFrame = performance.now();

function paintCache() {
  if (cachedScene === hunt.sceneIndex) return;
  cachedScene = hunt.sceneIndex;
  hunt.scene.paint(cache[0].getContext('2d'), false);
  hunt.scene.paint(cache[1].getContext('2d'), true);
}

function drawMarker(ctx, d, now, style) {
  const pulse = style === 'hint' ? 1 + Math.sin(now / 160) * 0.16 : 1;
  const r = Math.max(20, d.r * 0.78) * pulse;
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = style === 'missed' ? '#57b8c9'
    : style === 'hint' ? '#ffcf6e' : '#ff4757';
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#fff7e0';
  ctx.beginPath();
  ctx.arc(d.x, d.y, r + 4.5, 0, Math.PI * 2);
  ctx.stroke();
  if (style === 'found') {
    // A check badge pinned to the ring's shoulder.
    const bx = d.x + r * 0.72;
    const by = d.y - r * 0.72;
    ctx.fillStyle = '#2e9e6b';
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff7e0';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5.5, by);
    ctx.lineTo(bx - 1.5, by + 4.5);
    ctx.lineTo(bx + 6, by - 4.5);
    ctx.stroke();
  }
  if (style === 'hint') {
    ctx.fillStyle = '#ffcf6e';
    ctx.font = '800 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', d.x, d.y - r - 12);
  }
  ctx.restore();
}

function draw(now) {
  paintCache();
  for (let p = 0; p < 2; p++) {
    const ctx = ctxs[p];
    ctx.drawImage(cache[p], 0, 0);
    hunt.scene.diffs.forEach((d, i) => {
      if (hunt.found.has(i)) drawMarker(ctx, d, now, 'found');
      else if (hunt.phase === 'over') drawMarker(ctx, d, now, 'missed');
      else if (hunt.hintIndex === i) drawMarker(ctx, d, now, 'hint');
    });
    // A wrong guess leaves a fading red cross where it landed.
    const g = hunt.lastGuess;
    if (g && !g.ok && now - g.at < 750) {
      const a = 1 - (now - g.at) / 750;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = '#ff4757';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(g.x - 15, g.y - 15); ctx.lineTo(g.x + 15, g.y + 15);
      ctx.moveTo(g.x + 15, g.y - 15); ctx.lineTo(g.x - 15, g.y + 15);
      ctx.stroke();
      ctx.restore();
    }
    if (crosshair.visible && crosshair.panel === p && hunt.phase === 'playing') {
      ctx.save();
      ctx.strokeStyle = '#ffcf6e';
      ctx.lineWidth = 3;
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(crosshair.x, crosshair.y, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(crosshair.x - 26, crosshair.y); ctx.lineTo(crosshair.x - 8, crosshair.y);
      ctx.moveTo(crosshair.x + 8, crosshair.y); ctx.lineTo(crosshair.x + 26, crosshair.y);
      ctx.moveTo(crosshair.x, crosshair.y - 26); ctx.lineTo(crosshair.x, crosshair.y - 8);
      ctx.moveTo(crosshair.x, crosshair.y + 8); ctx.lineTo(crosshair.x, crosshair.y + 26);
      ctx.stroke();
      ctx.restore();
    }
  }
  // Sparkles and floating points live on both panels at once.
  particles = particles.filter((pt) => now - pt.born < 700);
  floaters = floaters.filter((f) => now - f.born < 1100);
  for (const ctx of ctxs) {
    for (const pt of particles) {
      const t = (now - pt.born) / 700;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = pt.colour;
      ctx.beginPath();
      ctx.arc(pt.x + pt.vx * t, pt.y + pt.vy * t - 26 * t, 4.5 * (1 - t) + 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (const f of floaters) {
      const t = (now - f.born) / 1100;
      ctx.save();
      ctx.globalAlpha = 1 - t * t;
      ctx.font = '800 27px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(30,16,40,0.75)';
      ctx.strokeText(f.text, f.x, f.y - 46 * t);
      ctx.fillStyle = '#ffe9b0';
      ctx.fillText(f.text, f.x, f.y - 46 * t);
      ctx.restore();
    }
  }
}

function fmtTime(s) {
  const v = Math.max(0, Math.ceil(s));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
}

function syncHud() {
  $('scene-name').textContent =
    `Scene ${hunt.sceneIndex + 1} of ${SCENES.length} — ${hunt.scene.title}`;
  $('remaining').textContent = hunt.remaining;
  $('found').textContent = `${hunt.foundCount}/${hunt.total}`;
  $('score').textContent = hunt.score;
  $('streak').textContent = `×${hunt.streak}`;
  $('hints').textContent = hunt.hintsLeft;
  $('clock').textContent = fmtTime(hunt.timeLeft);
  $('clock').parentElement.classList.toggle('low', hunt.timeLeft <= 15);
  const fill = $('timefill');
  fill.style.width = `${Math.max(0, (hunt.timeLeft / hunt.timeTotal) * 100)}%`;
  fill.classList.toggle('low', hunt.timeLeft <= 15);
  $('message').textContent = hunt.message;
  $('btn-hint').disabled = hunt.phase !== 'playing' || hunt.hintsLeft <= 0;
  $('btn-pause').textContent = hunt.phase === 'paused' ? 'Resume (P)' : 'Pause (P)';
  const pips = $('pips');
  if (pips.childElementCount !== hunt.total) {
    pips.innerHTML = '';
    for (let i = 0; i < hunt.total; i++) {
      const pip = document.createElement('span');
      pip.className = 'pip';
      pips.appendChild(pip);
    }
  }
  [...pips.children].forEach((pip, i) => pip.classList.toggle('on', hunt.found.has(i)));
}

function burst(x, y) {
  const colours = ['#ffcf6e', '#57e6c9', '#ff8fa0', '#fff7e0'];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 34 + Math.random() * 62;
    particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
      colour: colours[i % colours.length], born: performance.now(),
    });
  }
}

function doGuess(x, y) {
  if (hunt.phase !== 'playing') return;
  sound.unlock();
  const result = hunt.guess(x, y, performance.now());
  if (!result) return;
  if (result.ok) {
    const d = hunt.scene.diffs[result.index];
    burst(d.x, d.y);
    floaters.push({ x: d.x, y: d.y - 24, text: `+${result.points}`, born: performance.now() });
    if (result.timeBonus) {
      floaters.push({ x: d.x, y: d.y + 22, text: '+3s streak!', born: performance.now() });
    }
    sound.found(result.streak);
    if (hunt.phase === 'clear' || hunt.phase === 'done') {
      sound.clear();
      setTimeout(showOverlay, 650);
    }
  } else if (result.already) {
    sound.click();
  } else {
    sound.mistake();
    floaters.push({ x, y: y - 18, text: `−${result.penalty}s`, born: performance.now() });
  }
  syncHud();
}

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 560,
    y: ((event.clientY - rect.top) / rect.height) * 420,
  };
}
panels.forEach((canvas, p) => {
  canvas.addEventListener('pointerdown', (event) => {
    const pt = panelPoint(event, canvas);
    crosshair = { panel: p, x: pt.x, y: pt.y, visible: false };
    doGuess(pt.x, pt.y);
  });
});

function doHint() {
  const idx = hunt.hint(performance.now());
  if (idx !== null) { sound.hint(); syncHud(); }
}
function doPause() {
  if (hunt.phase === 'playing' || hunt.phase === 'paused') {
    hunt.pauseToggle();
    sound.click();
    if (hunt.phase === 'paused') showOverlay(); else hideOverlay();
    syncHud();
  }
}
function doRestart() {
  sound.click();
  hideOverlay();
  hunt.startRun(hunt.sceneIndex);
  cachedScene = -1;
  particles = []; floaters = [];
  syncHud();
}
$('btn-hint').addEventListener('click', doHint);
$('btn-pause').addEventListener('click', doPause);
$('btn-restart').addEventListener('click', doRestart);
$('btn-mute').addEventListener('click', () => {
  $('btn-mute').textContent = sound.toggleMute() ? 'Muted (M)' : 'Sound (M)';
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 4 : 16;
  if (key === 'arrowleft') { crosshair.x = Math.max(8, crosshair.x - step); crosshair.visible = true; }
  else if (key === 'arrowright') { crosshair.x = Math.min(552, crosshair.x + step); crosshair.visible = true; }
  else if (key === 'arrowup') { crosshair.y = Math.max(8, crosshair.y - step); crosshair.visible = true; }
  else if (key === 'arrowdown') { crosshair.y = Math.min(412, crosshair.y + step); crosshair.visible = true; }
  else if (key === 'tab') { crosshair.panel = 1 - crosshair.panel; crosshair.visible = true; }
  else if (key === 'enter' || key === ' ') {
    if (hunt.phase === 'playing' && crosshair.visible) doGuess(crosshair.x, crosshair.y);
    else if (hunt.phase !== 'playing') return;
  }
  else if (key === 'h') doHint();
  else if (key === 'p' || key === 'escape') doPause();
  else if (key === 'r') doRestart();
  else if (key === 'm') $('btn-mute').click();
  else return;
  event.preventDefault();
});

// ---- Overlays: title, pause, scene clear, time up, the whole hunt done.
function hideOverlay() { $('overlay').hidden = true; }

function card(html) {
  $('card').innerHTML = html;
  $('overlay').hidden = false;
}

function showTitle() {
  const diffButtons = Object.entries(DIFFICULTIES).map(([key, d]) =>
    `<button type="button" class="choice diff ${key === hunt.difficultyKey ? 'picked' : ''}"
      data-diff="${key}">${d.label}</button>`).join('');
  const sceneButtons = SCENES.map((s, i) =>
    `<button type="button" class="choice scene" data-scene="${i}">
      ${i + 1}. ${s.title} (${s.diffs.length})</button>`).join('');
  card(`
    <h2>Twin Postcards</h2>
    <p class="sub">Four hand-painted postcards, each printed twice — almost.</p>
    <p>Click every difference between the twins before the clock runs out.
       Finds ring in red on <b>both</b> postcards, streaks pay extra points
       and bonus seconds, and a wrong click costs time.</p>
    <div class="row">${diffButtons}</div>
    <div class="row">${sceneButtons}</div>
    <div class="row"><button type="button" class="big" id="ov-start">Start the hunt</button></div>
    <p class="sub">39 differences in all · mouse, touch or keyboard</p>`);
  $('card').querySelectorAll('.diff').forEach((btn) => {
    btn.addEventListener('click', () => {
      hunt.setDifficulty(btn.dataset.diff);
      hunt.resetScene(hunt.sceneIndex);
      sound.click();
      showTitle();
      syncHud();
    });
  });
  $('card').querySelectorAll('.scene').forEach((btn) => {
    btn.addEventListener('click', () => startAt(Number(btn.dataset.scene)));
  });
  $('ov-start').addEventListener('click', () => startAt(0));
}

function startAt(index) {
  sound.unlock();
  sound.click();
  hideOverlay();
  hunt.startRun(index);
  cachedScene = -1;
  particles = []; floaters = [];
  syncHud();
}

function starsHtml(n) {
  return `<div class="stars">${'★'.repeat(n)}<span class="dim">${'★'.repeat(3 - n)}</span></div>`;
}

function showOverlay() {
  if (hunt.phase === 'paused') {
    card(`<h2>Paused</h2>
      <p class="sub">${hunt.scene.title} — ${hunt.remaining} still hiding.</p>
      <div class="row"><button type="button" class="big" id="ov-resume">Keep hunting</button></div>
      <div class="row"><button type="button" class="choice" id="ov-title">Back to title</button></div>`);
    $('ov-resume').addEventListener('click', doPause);
    $('ov-title').addEventListener('click', () => { hunt.phase = 'title'; showTitle(); });
  } else if (hunt.phase === 'clear') {
    card(`<h2>Postcard solved!</h2>
      <p class="sub">${hunt.scene.title} — every difference found.</p>
      ${starsHtml(hunt.stars)}
      <p class="tally">Time bonus +${hunt.bonus} · Score ${hunt.score}</p>
      <p>${hunt.mistakes} wrong click${hunt.mistakes === 1 ? '' : 's'} ·
         best streak ×${hunt.bestStreak} · ${hunt.hintsLeft} hint${hunt.hintsLeft === 1 ? '' : 's'} to spare</p>
      <div class="row"><button type="button" class="big" id="ov-next">
        Next: ${SCENES[hunt.sceneIndex + 1].title}</button></div>`);
    $('ov-next').addEventListener('click', () => {
      hideOverlay();
      hunt.nextScene();
      cachedScene = -1;
      sound.click();
      syncHud();
    });
  } else if (hunt.phase === 'over') {
    card(`<h2>Time up</h2>
      <p class="sub">${hunt.foundCount} of ${hunt.total} found in ${hunt.scene.title}.
         The ones that got away are ringed in blue.</p>
      <p class="tally">Score ${hunt.score}</p>
      <div class="row"><button type="button" class="big" id="ov-again">Try this postcard again</button></div>
      <div class="row"><button type="button" class="choice" id="ov-title">Back to title</button></div>`);
    $('ov-again').addEventListener('click', doRestart);
    $('ov-title').addEventListener('click', () => { hunt.phase = 'title'; showTitle(); });
  } else if (hunt.phase === 'done') {
    const rows = hunt.cleared.map((c, i) =>
      `<li>${SCENES[i].title}: ${c.found}/${c.total} found ${'★'.repeat(c.stars)}</li>`).join('');
    card(`<h2>The hunt is done</h2>
      <p class="sub">All four postcards, both twins, every lie spotted.</p>
      ${starsHtml(Math.min(3, hunt.stars))}
      <ul class="scene-list">${rows}</ul>
      <p class="tally">Final score ${hunt.score}</p>
      <div class="row"><button type="button" class="big" id="ov-again">Hunt again</button></div>`);
    $('ov-again').addEventListener('click', () => startAt(0));
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!frozen) {
    const event = hunt.tick(dt, now);
    if (event === 'tick') sound.tick();
    if (event === 'over') { sound.over(); setTimeout(showOverlay, 900); }
    if (hunt.phase === 'playing') syncHud();
  }
  draw(now);
  requestAnimationFrame(frame);
}

// Screenshot staging (?shot=cover|desert|reef|clear) freezes a mid-hunt
// moment; a plain visit starts at the title over the first postcard.
const shot = new URLSearchParams(location.search).get('shot');
if (shot && stageShot(hunt, shot)) {
  frozen = true;
  cachedScene = -1;
  if (hunt.phase === 'clear' || hunt.phase === 'done') showOverlay();
} else {
  showTitle();
}
syncHud();
requestAnimationFrame(frame);

// A small handle for automated play-testing in a headless browser.
window.__twinPostcards = { hunt, doGuess, doHint, startAt };
