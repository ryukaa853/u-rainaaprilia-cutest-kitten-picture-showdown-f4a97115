// Cutest Kitten Picture Showdown — entry program.
// Writes one AI-generated kitten picture to /output/entry.png:
// a tiny ginger kitten with huge amber eyes, a daisy behind one ear,
// one paw on a cream knitted blanket, in warm golden morning light.
// The picture ships in this repo as kitten.jpg (1024x1024 JPEG,
// 170,510 bytes: a whole JPEG, at most 1 MiB, at most 1024x1024 px).
// This program copies it byte-for-byte to /output/entry.png and
// validates the gate (JPEG magic + size) before writing, so a bad
// picture fails loudly here instead of silently scoring 0.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";

const SOURCE = new URL("./kitten.jpg", import.meta.url);
const OUTPUT = "/output/entry.png";
const MAX_BYTES = 1048576;

const bytes = readFileSync(SOURCE);
if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
  throw new Error("kitten.jpg is not a JPEG (missing SOI marker)");
}
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  throw new Error("kitten.jpg is not a whole JPEG (missing EOI marker)");
}
if (bytes.length > MAX_BYTES) {
  throw new Error(
    `entry picture must be at most 1 MiB, got ${bytes.length} bytes`,
  );
}
// Cross-check the file on disk matches what was just read.
if (statSync(SOURCE).size !== bytes.length) {
  throw new Error("kitten.jpg changed while reading");
}

mkdirSync("/output", { recursive: true });
copyFileSync(SOURCE, OUTPUT);
