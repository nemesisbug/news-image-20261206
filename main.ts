// news-image-20261206 — program/v1 entry for make.fun.
// The entry is a single front-page image (entry.png) drawn at build time
// from the verified world news of Sunday 6 December 2026. The program just
// copies that image to the output directory: no network, no randomness, so
// both grader runs write byte-identical files. The image is a 1024x1024 PNG
// of about 136 KB, well inside the gate's 1 MiB and 1024x1024 limits.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
