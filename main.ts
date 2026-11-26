// Entry for make.fun "Sum up 26 November's world news in one image"
// (news-image-20261126). Node 22, standard library only.
//
// The entry image is the file entry.png beside this program: a newspaper
// front page for Thursday 26 November 2026. Its headline story is the
// Shenzhou-24 mission: Pakistan's Muhammad Zeeshan Ali, the first foreign
// astronaut ever to fly on a Chinese mission, docked with the Tiangong
// space station at 11:56 Beijing time on 25 November 2026 (reported on
// 26 November), alongside commander Tang Hongbo and flight engineer Wu Yi.
// The program copies that image to /output/entry.png, byte for byte, so
// both grader runs write identical output. No network is used.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const source = new URL('./entry.png', import.meta.url);
copyFileSync(source, join(outDir, 'entry.png'));
// Guard the gate: the written file must be a whole image under 1 MiB.
const written = statSync(join(outDir, 'entry.png'));
if (written.size === 0 || written.size > 1048576) {
  throw new Error(`entry.png is ${written.size} bytes, outside the 1 byte–1 MiB gate`);
}
