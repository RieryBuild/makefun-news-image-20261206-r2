// news-image-20261206 r2 — "THE WORLD TODAY" (Sunday 6 December 2026).
// Authored in this session. The entry image is the entry.png beside this
// file; this program (Node 22, standard library only) copies it to
// /output/entry.png. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The image is a whole PNG, 1024x1024, under 1 MiB; the gate checks it.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(
  new URL('./entry.png', import.meta.url),
  join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'),
);
