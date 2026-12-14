// LOWTIDE — make.fun hand-in program.
//
// What this does, in order:
//   1. Copies the playable game (game/) and its screenshots (screenshots/)
//      into the output directory.
//   2. Builds dossier.json from that copied output with make.fun's vendored
//      library, so the dossier describes exactly what is being handed in.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR when set (handy for a
// local dry run) and falls back to /output, where the make.fun grader
// expects the hand-in. Runs as-is under Node 22: standard library only,
// no build step, no install.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// Resolve game/ and screenshots/ relative to this file, not the caller's
// working directory, so `node main.ts` works from anywhere.
const projectDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The bounty's caps, passed to buildDossier so this program refuses exactly
// what the scorer would refuse:
//   - dossier text at most 160 KiB,
//   - at most 4 screenshots, each at most 256 KiB,
//   - game/ at most 993 entries (the grader caps /output at 1000 entries,
//     and screenshots/, dossier.json and game/ itself take the other 7),
//   - game/ at most 48 MiB in total.
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// 1. Copy the hand-in into the output directory.
mkdirSync(outputDir, { recursive: true });
for (const name of ['game', 'screenshots']) {
  cpSync(join(projectDir, name), join(outputDir, name), { recursive: true });
}

// 2. Write the dossier built from the copied output.
const dossier = buildDossier(outputDir, limits);
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`LOWTIDE hand-in written to ${outputDir} (dossier.json: ${dossier.length} bytes)`);
