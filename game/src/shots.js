// shots.js — staged moments for the entry screenshots. Each ?shot= name
// puts the hunt in a real mid-game state (found rings, a live hint, the
// scene-clear card) so the screenshots are honest renders of the game.

export function stageShot(hunt, name) {
  if (name === 'cover') {
    // Observatory, 3 of 7 ringed, 4 remaining, clock mid-hunt.
    hunt.resetScene(0);
    hunt.stage(3, 96, 375);
    hunt.message = 'The owl left its pine. 4 to go.';
    return true;
  }
  if (name === 'desert') {
    // Caravan, 4 of 9 ringed, a gold hint pulsing on the saddle blanket.
    hunt.resetScene(1);
    hunt.stage(4, 121, 700);
    hunt.found = new Set([0, 1, 2, 4]); // saddle blanket stays unfound…
    hunt.hintIndex = 3;                 // …so the gold hint can pulse on it
    hunt.hintUntil = performance.now() + 60_000;
    hunt.hintsLeft = 2;
    hunt.message = 'A gold pulse marks one difference. 5 to go.';
    return true;
  }
  if (name === 'reef') {
    // Sunken library, 6 of 11 ringed, 5 remaining.
    hunt.resetScene(2);
    hunt.stage(6, 143, 1250);
    hunt.found = new Set([0, 1, 2, 3, 4, 7]); // spread the rings out
    hunt.message = 'The treasure chest shut. 5 to go.';
    return true;
  }
  if (name === 'clear') {
    // Alpine solved: all 12 ringed behind the scene-clear card.
    hunt.resetScene(3);
    hunt.stage(12, 88, 2400);
    hunt.found = new Set(hunt.scene.diffs.map((d, i) => i));
    hunt.mistakes = 1;
    hunt.bestStreak = 8;
    hunt.hintsLeft = 1;
    hunt.bonus = 440;
    hunt.stars = 2;
    hunt.cleared = [
      { scene: 'observatory', found: 7, total: 7, stars: 3 },
      { scene: 'desert', found: 9, total: 9, stars: 2 },
      { scene: 'reef', found: 11, total: 11, stars: 3 },
      { scene: 'alpine', found: 12, total: 12, stars: 2 },
    ];
    hunt.phase = 'done';
    hunt.message = 'The sled and its cat slid off. That was the last one!';
    return true;
  }
  return false;
}
