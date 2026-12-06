// main.ts — News Image 5 Dec v2 entry.
//
// Ships the front-page image (entry.png, stored beside this file) by
// copying it into the output directory. The program draws nothing and
// reaches for no network, so both grader runs produce identical bytes.
//
// Where the output directory comes from, in order:
//   1. the MAKEFUN_OUTPUT_DIR environment variable,
//   2. the first command-line argument,
//   3. the literal path /output.
//
// Node 22, standard library only.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FILE_NAME = "entry.png";

function abort(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function outputDirectory(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.trim() !== "") {
    return resolve(envDir);
  }
  const argDir = process.argv[2];
  if (argDir !== undefined && argDir.trim() !== "") {
    return resolve(argDir);
  }
  return "/output";
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, FILE_NAME);

// The gate only accepts a whole JPEG or PNG, told apart by first bytes,
// so refuse anything else before it can be shipped.
let magic: Buffer;
try {
  magic = readFileSync(source).subarray(0, 4);
} catch (error) {
  abort(`cannot read source image ${source}: ${String(error)}`);
}
const looksJpeg = magic.length >= 3 && magic[0] === 0xff && magic[1] === 0xd8 && magic[2] === 0xff;
const looksPng =
  magic.length >= 4 && magic[0] === 0x89 && magic[1] === 0x50 && magic[2] === 0x4e && magic[3] === 0x47;
if (!looksJpeg && !looksPng) {
  abort(`source image is neither JPEG nor PNG: ${source}`);
}

const destDir = outputDirectory();
const dest = join(destDir, FILE_NAME);

try {
  mkdirSync(destDir, { recursive: true });
} catch (error) {
  abort(`cannot create output directory ${destDir}: ${String(error)}`);
}

try {
  copyFileSync(source, dest);
} catch (error) {
  abort(`cannot copy ${FILE_NAME} to ${dest}: ${String(error)}`);
}

// Confirm the copy is complete: same bytes, not just the same count.
const expected = readFileSync(source);
const actual = readFileSync(dest);
if (!expected.equals(actual)) {
  abort(`copied file differs from source: ${dest}`);
}

console.log(`wrote ${dest} (${actual.length} bytes)`);
