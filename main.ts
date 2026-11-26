// RumaKas — household budget site entry (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser opens
// at app/index.html (ES modules, CSS, no build step), its content held in its
// own files, nothing loaded over the network. This program hands it in: it
// copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library, as the kit asks.
// Leave vendor/makefun-frontend.ts as it is: the scorer requires dossier.json
// to be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pre-flight guard: fail fast with a clear error if the inputs this entry
// hands in are not exactly as expected. It only validates inputs that are
// already valid, so it never changes the output bytes.
function validatePreflight(): void {
  const indexPath = join(here, 'app', 'index.html');
  if (!existsSync(indexPath) || !statSync(indexPath).isFile()) {
    throw new Error(`pre-flight: app/index.html is missing or not a regular file: ${indexPath}`);
  }
  const shotsDir = join(here, 'screenshots');
  if (!existsSync(shotsDir) || !statSync(shotsDir).isDirectory()) {
    throw new Error(`pre-flight: screenshots/ is missing: ${shotsDir}`);
  }
  const images = readdirSync(shotsDir).filter((f) => /\.(jpg|jpeg|png)$/i.test(f));
  if (images.length < 3 || images.length > 4) {
    throw new Error(`pre-flight: screenshots/ must hold 3-4 image files, found ${images.length}`);
  }
  for (const f of images) {
    const size = statSync(join(shotsDir, f)).size;
    if (size > 262144) {
      throw new Error(`pre-flight: screenshot ${f} is ${size} bytes, over the 262144 byte limit`);
    }
  }
}

validatePreflight();

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
  { mode: 0o644 },
);
chmodSync(join(out, 'dossier.json'), 0o644);
