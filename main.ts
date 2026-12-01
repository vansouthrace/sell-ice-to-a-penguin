// Sell Ice to a Penguin in One Line (make.fun, program/v1).
// Writes the single pitch line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Your feet are freezing on free ice. Imagine premium ice: hand-polished cubes, served on a silver tray by a butler who respects the waddle. First cube free.';

// The gate accepts 1 to 199 characters: refuse to write anything over the limit
// rather than hand in an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`pitch line is ${LINE.length} characters, outside the 1-199 gate`);
}
if (LINE.trim() !== LINE) throw new Error('pitch line has leading or trailing whitespace');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n');
console.log(`wrote entry.txt (${LINE.length} characters)`);
