// The bus explains itself — one sentence, in the bus's own voice,
// for the make.fun bounty "Your Bus Drove Right Past Your Stop".
// Writes the excuse to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  "I saw you waving, but a stroller blocked my door, my fare box jammed, " +
  "and dispatch was yelling 'on time,' so I pretended you were scenery.";

// Guard the gate locally: exactly one sentence, within the limit,
// so a future tweak to the line can never grade as an invalid entry.
const sentenceEnders = EXCUSE.match(/[.!?]/g) ?? [];
if (EXCUSE.length < 1 || EXCUSE.length > 140 || sentenceEnders.length !== 1 || !EXCUSE.endsWith('.')) {
  console.error(`Excuse must be one sentence of at most 140 characters; got ${EXCUSE.length} chars, ${sentenceEnders.length} enders.`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE, 'utf8');
console.log(`Wrote ${EXCUSE.length}-character excuse to ${OUTPUT_DIR}/entry.txt`);
