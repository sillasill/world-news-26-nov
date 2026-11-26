// World News 26 November 2026 — make.fun entry program.
//
// Reads the entry.png beside this file (a JPEG stored under the .png name,
// told apart by its first bytes), validates it, and writes it to the output
// directory. Standard library only; no network, no clock, no randomness.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_DIMENSION = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

function fail(message: string): never {
  throw new Error(message);
}

function parsePngDimensions(bytes: Buffer): { width: number; height: number } {
  // PNG: 8-byte signature, then IHDR chunk (length 4, type 4, width 4, height 4).
  if (bytes.length < 24) fail("PNG too short to hold an IHDR chunk");
  if (bytes.toString("ascii", 12, 16) !== "IHDR") fail("PNG has no IHDR chunk");
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function parseJpegDimensions(bytes: Buffer): { width: number; height: number } {
  // Walk JPEG segments until a Start Of Frame marker (0xC0-0xCF except
  // 0xC4, 0xC8, 0xCC) gives height then width as big-endian 16-bit values.
  let offset = 2; // skip SOI (FF D8)
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) fail("JPEG segment does not start with 0xFF");
    const marker = bytes[offset + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    if (marker === 0xda) fail("JPEG reached SOS before any SOF marker");
    const length = bytes.readUInt16BE(offset + 2);
    if (length < 2) fail("JPEG segment has an invalid length");
    const isSof =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSof) {
      return {
        height: bytes.readUInt16BE(offset + 5),
        width: bytes.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + length;
  }
  fail("JPEG has no Start Of Frame marker");
}

function main(): void {
  const bytes = readFileSync(sourcePath);

  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, over the 1048576 byte limit`);
  }

  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
  const isJpeg =
    bytes.length >= 4 &&
    bytes[0] === 0xff && bytes[1] === 0xd8 &&
    bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9;

  if (!isPng && !isJpeg) {
    fail("entry.png is neither a whole PNG nor a whole JPEG");
  }

  const { width, height } = isPng ? parsePngDimensions(bytes) : parseJpegDimensions(bytes);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  }
  if (width === 0 || height === 0) fail("entry.png has a zero dimension");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  copyFileSync(sourcePath, outPath);

  const written = readFileSync(outPath);
  const sourceHash = createHash("sha256").update(bytes).digest("hex");
  const writtenHash = createHash("sha256").update(written).digest("hex");
  if (sourceHash !== writtenHash) {
    fail("written entry.png does not match the source sha256");
  }

  const format = isPng ? "PNG" : "JPEG";
  console.log(
    `Wrote ${format} ${width}x${height} entry.png (${bytes.length} bytes, sha256 ${sourceHash}) to ${outPath}`,
  );
}

main();
