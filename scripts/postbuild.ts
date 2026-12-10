// Runs after `next build` and Pagefind:
// 1. Flattens Next.js 16 RSC segment prefetch folders (a static host has no rewrite for them).
// 2. Checks that no HTML page links an unprefixed /_next/ URL (basePath must be /blog/learn).
// 3. Fails when out/ holds more than 19,000 files (Workers free plan cap is 20,000 per version).
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const MAX_FILES = 19_000;
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function allFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? allFiles(full) : [full];
  });
}

const flattened = flattenSegments(out);
const files = allFiles(out);
const html = files.filter((file) => file.endsWith('.html'));
const bad = html.filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`Unprefixed /_next/ URLs in: ${bad.join(', ')}`);
  process.exit(1);
}
if (!existsSync(join(out, 'pagefind', 'pagefind.js'))) {
  console.error('Missing out/pagefind/pagefind.js. Pagefind did not run.');
  process.exit(1);
}
console.log(`postbuild: flattened ${flattened} RSC segment files.`);
console.log(`postbuild: ${files.length} files (${html.length} HTML pages), limit ${MAX_FILES}.`);
if (files.length > MAX_FILES) {
  console.error(`postbuild: FAILED, ${files.length} files is above the ${MAX_FILES} file limit.`);
  process.exit(1);
}
console.log('postbuild: OK');
