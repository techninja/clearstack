/**
 * Built-in doc sources for the clearstack docs browser.
 *
 * hybrids is the only built-in — it ships with every clearstack project to
 * compensate for hybrids.js.org being underrepresented in AI training data.
 * Projects add their own sources via docs.sources.js at the project root.
 *
 * makeLocalSource is re-exported here as the primary project-facing import.
 *
 * @module lib/docs-sources
 */

import { fetchText, parseSections, printMarkdown, resolveHeading, printPage } from './docs-utils.js';

export { makeLocalSource } from './docs-local-source.js';

const HYBRIDS_BASE = 'https://hybrids.js.org';

/**
 *
 */
async function fetchSidebar() {
  const text = await fetchText(`${HYBRIDS_BASE}/_sidebar.md`);
  const pages = [];
  for (const line of text.split('\n')) {
    const m = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
    if (m) pages.push({ label: m[1], path: m[2].replace(/^\//, '') });
  }
  return pages;
}

/**
 *
 */
async function resolvePage(slug) {
  const pages = await fetchSidebar();
  const norm = slug.toLowerCase().replace(/\s+/g, '-');
  return (
    pages.find((p) => p.path.toLowerCase() === norm) ||
    pages.find((p) => p.path.toLowerCase().includes(norm)) ||
    pages.find((p) => p.label.toLowerCase().includes(norm))
  );
}

export const hybridsSource = {
  name: 'hybrids',
  desc: 'Browse / search hybrids.js.org docs',
  async cmd([sub, ...rest]) {
    if (!sub || sub === 'list') {
      const pages = await fetchSidebar();
      console.log('\nHybrids.js.org pages:\n');
      for (const { label, path } of pages) console.log(`  ${path.padEnd(40)} ${label}`);
      console.log();
      return;
    }
    if (sub === 'search') {
      const term = rest.join(' ').toLowerCase();
      if (!term) { console.error('Usage: docs hybrids search <term>'); process.exit(1); }
      const pages = await fetchSidebar();
      console.log(`\nSearching hybrids docs for "${term}"...\n`);
      for (const { path } of pages) {
        try {
          const md = await fetchText(`${HYBRIDS_BASE}/${path.replace(/\.md$/, '')}.md`);
          const sections = parseSections(md);
          const hits = Object.keys(sections).filter(
            (k) => k.includes(term) || sections[k].toLowerCase().includes(term),
          );
          if (hits.length) { console.log(`  ${path}`); for (const h of hits) console.log(`    #${h}`); }
        } catch { /* skip unreachable */ }
      }
      console.log();
      return;
    }
    const page = await resolvePage(sub);
    if (!page) { console.error(`Page not found: "${sub}". Run: docs hybrids list`); process.exit(1); }
    const pagePath = page.path.replace(/\.md$/, '');
    const md = await fetchText(`${HYBRIDS_BASE}/${pagePath}.md`);
    if (rest[0]) {
      const sections = parseSections(md);
      const key = resolveHeading(sections, rest[0], page.path);
      console.log(`\n# ${page.label} › ${key}\n`);
      printMarkdown(sections[key]);
      console.log();
    } else {
      printPage(page.label, `${HYBRIDS_BASE}/${pagePath}`, md);
    }
  },
};
