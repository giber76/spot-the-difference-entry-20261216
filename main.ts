// Twin Postcards — entrypoint. Hands the game to the grader: copies the
// static game/ folder and the screenshots/ folder beside this file into
// the output directory (/output in the grader, $MAKEFUN_OUTPUT_DIR outside
// it) and writes dossier.json there with the vendored make.fun library.
// The game itself is plain HTML/CSS/JS under game/ — no build step, no
// network, every scene painted in code. Run locally with `node serve.ts`.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirror the scorer's: dossier text, screenshot count/size, game size.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function preflight(): void {
  // Fail loudly here, where the maker can see it, rather than in the grader:
  // the game page and 3–4 screenshots must sit beside this file.
  if (!existsSync(join(here, 'game', 'index.html'))) {
    throw new Error('game/index.html is missing beside main.ts');
  }
  const shots = existsSync(join(here, 'screenshots'))
    ? ['1-cover-observatory.jpg', '2-desert-hint.jpg', '3-reef-library.jpg', '4-hunt-done.jpg']
        .filter((name) => existsSync(join(here, 'screenshots', name)))
    : [];
  if (shots.length < 3) throw new Error(`only ${shots.length} screenshots beside main.ts`);
}

function handIn(): void {
  preflight();
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
}

try {
  handIn();
  console.log(`Twin Postcards handed in: game, screenshots and dossier.json in ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
