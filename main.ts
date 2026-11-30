// Cutest Dog Picture Showdown — make.fun entry (Node 22, standard library only).
// The entry is one AI-generated picture of a cute dog, shipped in this repo as
// assets/entry.png. This program hands it in: it copies that picture to
// /output/entry.png, the single artifact the house judge compares, after
// checking it is a whole, uncorrupted PNG of exactly 1024 x 1024 pixels and
// at most 1 MiB. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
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

// CRC-32 (IEEE 802.3, the checksum PNG chunks carry) over a chunk's type
// bytes plus its data bytes.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// Walk every chunk: each one must fit inside the file, and its stored CRC
// must match the CRC of its type + data, so a truncated or corrupted chunk
// is caught instead of being handed to the judge.
let offset = 8;
let sawIend = false;
let idatBytes = 0;
while (offset + 8 <= bytes.length) {
  const length = bytes.readUInt32BE(offset);
  const type = bytes.subarray(offset + 4, offset + 8).toString('latin1');
  const dataStart = offset + 8;
  const dataEnd = dataStart + length;
  if (dataEnd + 4 > bytes.length) {
    throw new Error(`PNG chunk ${type} at offset ${offset} runs past the end of the file`);
  }
  const storedCrc = bytes.readUInt32BE(dataEnd);
  const actualCrc = crc32(
    Buffer.concat([bytes.subarray(offset + 4, offset + 8), bytes.subarray(dataStart, dataEnd)]),
  );
  if (storedCrc !== actualCrc) {
    throw new Error(`PNG chunk ${type} at offset ${offset} fails its CRC check`);
  }
  if (type === 'IHDR' && offset !== 8) throw new Error('IHDR is not the first PNG chunk');
  if (type === 'IDAT') idatBytes += length;
  offset = dataEnd + 4;
  if (type === 'IEND') {
    sawIend = true;
    break;
  }
}
if (!sawIend) throw new Error('PNG has no IEND chunk');
if (offset !== bytes.length) throw new Error('trailing bytes after the PNG IEND chunk');
if (idatBytes === 0) throw new Error('PNG carries no image data (no IDAT chunk)');

// IHDR chunk: width and height are big-endian uint32 at offsets 16 and 20.
// The house gate is at most 1024 x 1024; this picture is made at exactly
// 1024 x 1024, so require the exact size rather than only the ceiling.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected exactly 1024x1024`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}

const dest = join(out, 'entry.png');
mkdirSync(out, { recursive: true });
copyFileSync(src, dest);

// Read-back self-check: prove the file that actually landed in the output
// is the same whole picture, not a short or garbled copy.
const written = readFileSync(dest);
if (
  written.length !== bytes.length ||
  !written.subarray(0, 8).equals(PNG_SIGNATURE) ||
  written.readUInt32BE(16) !== 1024 ||
  written.readUInt32BE(20) !== 1024
) {
  throw new Error('read-back check failed: /output/entry.png does not match assets/entry.png');
}

console.log(`Wrote ${dest}: ${width}x${height} PNG, ${bytes.length} bytes (CRC-checked, read-back verified)`);
