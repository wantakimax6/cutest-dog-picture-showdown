// Cutest Dog Picture Showdown — make.fun entry (Node 22, standard library only).
// The entry is one AI-generated picture of a cute dog, shipped in this repo as
// assets/entry.png. This program hands it in: it copies that picture to
// /output/entry.png, the single artifact the house judge compares, after
// checking it is a whole PNG within the gate (at most 1 MiB, at most
// 1024 x 1024 pixels). Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(here, 'assets', 'entry.png');
const bytes = readFileSync(src);

// A whole PNG starts with the 8-byte PNG signature.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('assets/entry.png is not a whole PNG file');
}

// IHDR chunk: width and height are big-endian uint32 at offsets 16 and 20.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}

mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));

console.log(`Wrote ${join(out, 'entry.png')}: ${width}x${height} PNG, ${bytes.length} bytes`);
