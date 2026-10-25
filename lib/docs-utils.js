/**
 * Shared utilities for the docs browser — fetch, markdown parsing, printing.
 * @module lib/docs-utils
 */

/**
 * @param {string} url
 * @returns {Promise<string>}
 */
export async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.text();
}

/**
 * Split markdown into sections keyed by heading slug.
 * Content before the first heading is stored under '__top__'.
 * @param {string} md
 * @returns {Record<string, string>}
 */
export function parseSections(md) {
  const sections = {};
  let current = '__top__';
  let buf = [];
  for (const line of md.split('\n')) {
    const h = line.match(/^#{1,4}\s+(.+)/);
    if (h) {
      sections[current] = buf.join('\n').trim();
      current = h[1]
        .toLowerCase()
        .replace(/[^\w]+/g, '-')
        .replace(/(^-|-$)/g, '');
      buf = [line];
    } else {
      buf.push(line);
    }
  }
  sections[current] = buf.join('\n').trim();
  return sections;
}

/** @param {string} md */
export function printMarkdown(md) {
  console.log(
    md
      .replace(/<[^>]+>/g, '')
      .replace(/```[\s\S]*?```/g, (m) => m)
      .trim(),
  );
}

/**
 * Resolve a heading arg to a section key; print available sections and exit if not found.
 * @param {Record<string, string>} sections
 * @param {string} heading
 * @param {string} context
 * @returns {string}
 */
export function resolveHeading(sections, heading, context) {
  const norm = heading
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const key = Object.keys(sections).find((k) => k === norm || k.includes(norm));
  if (!key) {
    console.log(`\nAvailable sections in "${context}":\n`);
    Object.keys(sections)
      .filter((k) => k !== '__top__')
      .forEach((k) => console.log(`  #${k}`));
    console.log();
    process.exit(1);
  }
  return key;
}

/**
 * Print section list + full content for a page.
 * @param {string} title
 * @param {string} url
 * @param {string} md
 */
export function printPage(title, url, md) {
  const sections = parseSections(md);
  console.log(`\n# ${title}  (${url})\n`);
  console.log('Sections:');
  Object.keys(sections)
    .filter((k) => k !== '__top__')
    .forEach((k) => console.log(`  #${k}`));
  console.log('\n---\n');
  printMarkdown(md);
  console.log();
}
