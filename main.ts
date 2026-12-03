// News-image entry for make.fun news-image-20261203 (Node 22, stdlib only).
// The image is the entry.png beside this file: a newspaper front page summing
// up Thursday 3 December 2026. The program copies it to /output/entry.png
// (or $MAKEFUN_OUTPUT_DIR when run locally). The copy is byte for byte, so
// two runs always write the same bytes.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), target);
console.error(`copied entry.png (${statSync(target).size} bytes) to ${target}`);
