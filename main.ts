// main.ts — News Image 5 Dec entry.
//
// Copies the front-page image (entry.png, kept beside this file) to the
// output directory as entry.png. No network, no randomness: the same
// bytes go out on every run, so the two grader runs are byte-identical.
//
// Output directory, in order:
//   1. the MAKEFUN_OUTPUT_DIR environment variable,
//   2. the first command-line argument,
//   3. the literal path /output.
//
// Node 22, standard library only.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const IMAGE_NAME = "entry.png";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return resolve(fromEnv);
  }
  const fromArg = process.argv[2];
  if (fromArg !== undefined && fromArg.trim() !== "") {
    return resolve(fromArg);
  }
  return "/output";
}

const sourcePath = fileURLToPath(new URL(`./${IMAGE_NAME}`, import.meta.url));
if (!existsSync(sourcePath)) {
  fail(`source image not found: ${sourcePath}`);
}

// Refuse to ship a file that is not a whole JPEG or PNG: the gate only
// accepts those, told apart by their first bytes.
const head = readFileSync(sourcePath).subarray(0, 4);
const isJpeg = head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
const isPng =
  head.length >= 4 && head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
if (!isJpeg && !isPng) {
  fail(`source image is neither JPEG nor PNG: ${sourcePath}`);
}

const outDir = pickOutputDir();
const destPath = join(outDir, IMAGE_NAME);

try {
  mkdirSync(outDir, { recursive: true });
} catch (error) {
  fail(`cannot create output directory ${outDir}: ${String(error)}`);
}

try {
  copyFileSync(sourcePath, destPath);
} catch (error) {
  fail(`cannot copy ${IMAGE_NAME} to ${destPath}: ${String(error)}`);
}

const sourceBytes = statSync(sourcePath).size;
const destBytes = statSync(destPath).size;
if (sourceBytes !== destBytes) {
  fail(`copied file is ${destBytes} bytes, expected ${sourceBytes}`);
}

console.log(`wrote ${destPath} (${destBytes} bytes)`);
