// Black Friday Ledger — hand-in program (Node 22, standard library only).
//
// The entry is the static site in app/ plus the screenshots in screenshots/.
// This program copies both into the output directory and writes the dossier
// the judge reads, using the vendored make.fun library. It runs twice in the
// grader and must write the same bytes both times, so it does nothing that
// depends on the clock, the network or the environment beyond the output
// directory: MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps below mirror the sealed scorer's limits for this bounty, so a
// local run fails the same way the gate would: at most 4 screenshots, each
// at most 256 KiB; at most 993 entries and 16 MiB in app/.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, dossierCaps));
