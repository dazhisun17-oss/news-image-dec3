// News-image entry for make.fun news-image-20261203 (Node 22, stdlib only).
// The image is the entry.jpg beside this file: a 12-panel "World News in
// Brief" summary of Thursday 3 December 2026, 1024x1024 JPEG under 1 MiB.
// The program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when run locally). Per the
// competition RULES the file may be a PNG or a JPEG, told apart by its first
// bytes, and the name stays entry.png either way. The copy is byte for byte,
// so two runs always write the same bytes.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.jpg', import.meta.url), target);
console.error(`copied entry.jpg (${statSync(target).size} bytes) to ${target}`);
