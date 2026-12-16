// engine.js — the hunt itself: state, timer, scoring, streaks, hints.
// It knows nothing about the DOM; main.js feeds it guesses and paints what
// it reports. A guess lands on either panel — the panels are twins, so the
// same coordinates mean the same difference.
import { SCENES, TOTAL_DIFFS } from './scenes.js';

export const DIFFICULTIES = {
  relaxed: { label: 'Relaxed', timeScale: 1.6, hints: 5, penalty: 3 },
  standard: { label: 'Standard', timeScale: 1, hints: 3, penalty: 5 },
  expert: { label: 'Expert', timeScale: 0.65, hints: 1, penalty: 8 },
};

export class Hunt {
  constructor() {
    this.difficultyKey = 'standard';
    this.score = 0;
    this.sceneIndex = 0;
    this.cleared = [];
    this.resetScene(0);
    this.phase = 'title'; // title | playing | paused | clear | over | done
  }

  get difficulty() { return DIFFICULTIES[this.difficultyKey]; }
  get scene() { return SCENES[this.sceneIndex]; }
  get total() { return this.scene.diffs.length; }
  get foundCount() { return this.found.size; }
  get remaining() { return this.total - this.found.size; }
  get grandFound() {
    return this.cleared.reduce((n, c) => n + c.found, 0) +
      (this.phase === 'clear' || this.phase === 'done' ? 0 : this.foundCount);
  }
  get grandTotal() { return TOTAL_DIFFS; }

  setDifficulty(key) {
    if (DIFFICULTIES[key]) this.difficultyKey = key;
  }

  startRun(sceneIndex = 0) {
    this.score = 0;
    this.cleared = [];
    this.resetScene(sceneIndex);
    this.phase = 'playing';
  }

  resetScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.mistakes = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.hintsLeft = this.difficulty.hints;
    this.hintIndex = null;
    this.hintUntil = 0;
    this.timeLeft = Math.round(this.scene.seconds * this.difficulty.timeScale);
    this.timeTotal = this.timeLeft;
    this.elapsed = 0;
    this.message = `${this.total} differences hide in this postcard.`;
    this.lastGuess = null; // {x, y, ok, at}
    this.bonus = 0;
    this.stars = 0;
  }

  nextScene() {
    if (this.sceneIndex + 1 >= SCENES.length) {
      this.phase = 'done';
      return false;
    }
    this.resetScene(this.sceneIndex + 1);
    this.phase = 'playing';
    return true;
  }

  pauseToggle() {
    if (this.phase === 'playing') this.phase = 'paused';
    else if (this.phase === 'paused') this.phase = 'playing';
    return this.phase;
  }

  // Advance the clock. Returns 'tick' in the final seconds, 'over' at zero.
  tick(dt, now) {
    if (this.phase !== 'playing') return null;
    const before = Math.ceil(this.timeLeft);
    this.timeLeft -= dt;
    this.elapsed += dt;
    if (this.hintIndex !== null && now > this.hintUntil) this.hintIndex = null;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.phase = 'over';
      this.message = 'Time up — the missed differences are ringed in blue.';
      this.cleared.push({ scene: this.scene.id, found: this.foundCount, total: this.total, stars: 0 });
      return 'over';
    }
    const after = Math.ceil(this.timeLeft);
    if (after !== before && after <= 10) return 'tick';
    return null;
  }

  // One guess at panel coordinates (x, y). Nearest unfound difference wins,
  // so two close changes never steal each other's clicks.
  guess(x, y, now) {
    if (this.phase !== 'playing') return null;
    let best = -1;
    let bestDist = Infinity;
    this.scene.diffs.forEach((d, i) => {
      if (this.found.has(i)) return;
      const dist = Math.hypot(d.x - x, d.y - y);
      if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best === -1) {
      // Clicking a difference already ringed is a nudge, not a mistake.
      const already = this.scene.diffs.some((d, i) =>
        this.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r);
      if (already) {
        this.message = 'Already ringed — that one is found.';
        return { ok: false, already: true, penalty: 0 };
      }
      this.mistakes += 1;
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - this.difficulty.penalty);
      this.message = `Nothing there. −${this.difficulty.penalty}s, streak lost.`;
      this.lastGuess = { x, y, ok: false, at: now };
      return { ok: false, penalty: this.difficulty.penalty };
    }
    this.found.add(best);
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    if (this.hintIndex === best) this.hintIndex = null;
    const points = 100 + (this.streak - 1) * 25;
    this.score += points;
    let timeBonus = 0;
    if (this.streak > 0 && this.streak % 5 === 0) {
      timeBonus = 3;
      this.timeLeft += timeBonus;
    }
    const left = this.remaining;
    this.message = left === 0
      ? `${this.scene.diffs[best].note} That was the last one!`
      : `${this.scene.diffs[best].note} ${left} to go.`;
    this.lastGuess = { x, y, ok: true, at: now, index: best };
    const result = { ok: true, index: best, points, timeBonus, streak: this.streak };
    if (left === 0) this.finishScene();
    return result;
  }

  finishScene() {
    this.bonus = Math.ceil(this.timeLeft) * 5;
    this.score += this.bonus;
    this.stars = this.mistakes === 0 ? 3 : this.mistakes <= 3 ? 2 : 1;
    this.cleared.push({
      scene: this.scene.id, found: this.foundCount, total: this.total, stars: this.stars,
    });
    this.phase = this.sceneIndex + 1 >= SCENES.length ? 'done' : 'clear';
  }

  // Spend a hint: pulse one unfound difference for a few seconds.
  hint(now) {
    if (this.phase !== 'playing' || this.hintsLeft <= 0) return null;
    const open = this.scene.diffs.map((d, i) => i).filter((i) => !this.found.has(i));
    if (!open.length) return null;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - 50);
    this.hintIndex = open[Math.floor(Math.random() * open.length)];
    this.hintUntil = now + 3600;
    this.message = 'A gold pulse marks one difference. −50 pts.';
    return this.hintIndex;
  }

  // Screenshot staging: mark the first n differences found without scoring
  // theatrics, freeze the clock at a photogenic value.
  stage(foundCount, timeLeft, score) {
    this.phase = 'playing';
    this.found = new Set();
    for (let i = 0; i < Math.min(foundCount, this.total); i++) this.found.add(i);
    this.streak = Math.min(foundCount, 4);
    this.timeLeft = timeLeft;
    this.timeTotal = Math.max(timeLeft, this.scene.seconds);
    this.score = score;
    this.message = `${this.remaining} differences still hide in this postcard.`;
  }
}
