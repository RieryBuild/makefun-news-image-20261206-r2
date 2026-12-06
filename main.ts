// news-image-20261206 r2 — "THE WORLD TODAY" (Sunday 6 December 2026).
// Authored in this session. The entry image is the entry.png beside this
// file; this program (Node 22, standard library only) copies it to
// /output/entry.png. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The image is a whole PNG, 1024x1024, under 1 MiB; the gate checks it.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.png');
const srcPath = new URL('./entry.png', import.meta.url);

function die(reason) {
  console.error('main.ts: entry.png rejected: ' + reason);
  process.exit(1);
}

// Read the source image and validate it before anything is written:
// a blind copy would happily ship a corrupt or wrong-size file.
const png = readFileSync(srcPath);
if (png.length === 0) die('empty file');
if (png.length > 1024 * 1024) die('too large: ' + png.length + ' bytes (limit 1 MiB)');

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!signature.every((byte, i) => png[i] === byte)) die('not a PNG (bad signature)');
// The first chunk must be IHDR (type at bytes 12..16); only then are
// bytes 16..20 the width and 20..24 the height (big-endian uint32).
if (png.toString('ascii', 12, 16) !== 'IHDR') die('first chunk is not IHDR');
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width === 0 || height === 0) die('zero width or height');
if (width > 1024 || height > 1024) die('dimensions ' + width + 'x' + height + ' exceed 1024x1024');

// Write the exact bytes, then verify the write is byte-identical.
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, png);
const written = readFileSync(outPath);
if (!written.equals(png)) die('written file differs from source');

const sha256 = createHash('sha256').update(png).digest('hex');
console.log('entry.png ' + width + 'x' + height + ' ' + png.length + ' bytes sha256=' + sha256 + ' -> ' + outPath);
