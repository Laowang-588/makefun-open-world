// Golden Delta 喜坤记 — make.fun entry builder.
//
// Copies the playable game and its screenshots into MAKEFUN_OUTPUT_DIR
// (default /output) and writes dossier.json describing the entry, using
// the make.fun game kit in ./vendor/makefun-game.ts.
//
// Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node standard library only. Requires a Node version that can run
// TypeScript directly (Node >= 22.6 with type stripping, default in 23+).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

// Caps for the "Make the best open world game" bounty gate.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function main(): void {
  for (const required of ['game/index.html', 'screenshots']) {
    if (!existsSync(join(here, required))) {
      throw new Error(`missing ${required} next to main.ts; run from the entry root`);
    }
  }

  mkdirSync(outDir, { recursive: true });

  // The playable game, exactly as authored (single-file, offline).
  cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
  // Cover + gameplay screenshots for the listing.
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

  // Dossier: source text + embedded screenshots, capped by the gate.
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);

  console.log(`Golden Delta -> ${outDir}`);
  console.log(`  game/         copied`);
  console.log(`  screenshots/  copied`);
  console.log(`  dossier.json  ${dossier.length} bytes`);
}

main();
