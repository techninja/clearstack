/**
 * Factory for local filesystem doc sources.
 * Used by projects in their docs.sources.js config.
 *
 * @module lib/docs-local-source
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parseSections, printMarkdown, resolveHeading, printPage } from './docs-utils.js';

/**
 *
 */
function walk(dir, base = dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walk(full, base));
    else if (entry.endsWith('.md')) results.push(relative(base, full));
  }
  return results;
}

/**
 *
 */
function resolvePath(docsDir, slug) {
  const files = walk(docsDir);
  const norm = slug.toLowerCase().replace(/\\/g, '/');
  return (
    files.find((f) => f.toLowerCase() === norm) ||
    files.find((f) => f.toLowerCase() === norm + '.md') ||
    files.find((f) => f.toLowerCase().includes(norm))
  );
}

/**
 * Build a local docs/ source for a given directory.
 * @param {string} docsDir  absolute path to the docs directory
 * @param {string} [label]  display name (default: 'local')
 * @returns {{ name: string, desc: string, cmd: (args: string[]) => Promise<void> }}
 */
export function makeLocalSource(docsDir, label = 'local') {
  return {
    name: label,
    desc: `Browse / search ${label} docs`,
    async cmd([sub, ...rest]) {
      if (!sub || sub === 'list') {
        console.log(`\n${label} docs:\n`);
        for (const f of walk(docsDir)) console.log(`  ${f}`);
        console.log();
        return;
      }
      if (sub === 'search') {
        const term = rest.join(' ').toLowerCase();
        if (!term) { console.error(`Usage: docs ${label} search <term>`); process.exit(1); }
        console.log(`\nSearching ${label} docs for "${term}"...\n`);
        for (const f of walk(docsDir)) {
          const md = readFileSync(join(docsDir, f), 'utf8');
          const sections = parseSections(md);
          const hits = Object.keys(sections).filter(
            (k) => k.includes(term) || sections[k].toLowerCase().includes(term),
          );
          if (hits.length) {
            console.log(`  ${f}`);
            for (const h of hits) if (h !== '__top__') console.log(`    #${h}`);
          }
        }
        console.log();
        return;
      }
      const file = resolvePath(docsDir, sub);
      if (!file) { console.error(`Doc not found: "${sub}". Run: docs ${label} list`); process.exit(1); }
      const md = readFileSync(join(docsDir, file), 'utf8');
      if (rest[0]) {
        const sections = parseSections(md);
        const key = resolveHeading(sections, rest[0], file);
        console.log(`\n# ${file} › ${key}\n`);
        printMarkdown(sections[key]);
        console.log();
      } else {
        printPage(file, `${label}/${file}`, md);
      }
    },
  };
}
