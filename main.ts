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
import { DEALS } from './app/data.js';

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

// Pre-flight: every deal link must be a direct https link to a store product
// page. A search-results page or a short-redirect host fails the build
// loudly here, naming the deal, instead of shipping a weak link in the site.
const STORE_HOSTS = new Set([
  'www.bestbuy.com',
  'www.target.com',
  'www.walmart.com',
  'www.amazon.com',
]);

// The link's host must also be the deal's own store: a Best Buy deal linked
// to Target (or the reverse) is a wrong link even when it is a product page.
const HOST_BY_STORE = {
  'Best Buy': 'www.bestbuy.com',
  Target: 'www.target.com',
  Walmart: 'www.walmart.com',
  Amazon: 'www.amazon.com',
};

for (const deal of DEALS) {
  const url = new URL(deal.link);
  if (url.protocol !== 'https:') {
    throw new Error(`deal ${deal.id} (${deal.name}): link is not https: ${deal.link}`);
  }
  if (!STORE_HOSTS.has(url.hostname)) {
    throw new Error(`deal ${deal.id} (${deal.name}): link host is not a store product host: ${deal.link}`);
  }
  if (url.pathname === '/s' || url.pathname.startsWith('/search') || url.searchParams.has('searchTerm')) {
    throw new Error(`deal ${deal.id} (${deal.name}): link is a search-results page, not a product page: ${deal.link}`);
  }
  if (url.hostname !== HOST_BY_STORE[deal.store]) {
    throw new Error(`deal ${deal.id} (${deal.name}): link host ${url.hostname} does not match its store ${deal.store}: ${deal.link}`);
  }
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, dossierCaps));
