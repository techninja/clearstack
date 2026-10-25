/**
 * Docs browser runner — loads the hybrids built-in plus any project-defined
 * sources from `docs.sources.js` at the project root.
 *
 * Project config shape (docs.sources.js):
 * ```js
 * import { makeLocalSource } from '@techninja/clearstack/lib/docs-sources.js';
 *
 * export default [
 *   makeLocalSource(new URL('docs', import.meta.url).pathname, 'local'),
 * ];
 * ```
 *
 * @module lib/docs
 */

import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { hybridsSource } from './docs-sources.js';

const BUILTINS = [hybridsSource];

/**
 * @param {string} projectDir
 * @returns {Promise<Array<{name: string, desc: string, cmd: Function}>>}
 */
async function loadProjectSources(projectDir) {
  const configPath = resolve(projectDir, 'docs.sources.js');
  if (!existsSync(configPath)) return [];
  const mod = await import(pathToFileURL(configPath).href);
  return Array.isArray(mod.default) ? mod.default : [];
}

/**
 * @param {string[]} args
 * @param {string} [projectDir]
 */
export async function docs(args, projectDir = process.cwd()) {
  const projectSources = await loadProjectSources(projectDir);
  const sources = [...BUILTINS, ...projectSources];
  const byName = Object.fromEntries(sources.map((s) => [s.name, s]));

  const [sub, ...rest] = args;

  if (!sub || !byName[sub]) {
    console.log('\nUsage: clearstack docs <source> [subcommand] [args]\n');
    for (const { name, desc } of sources) console.log(`  ${name.padEnd(12)} ${desc}`);
    console.log('\nExamples:');
    console.log('  clearstack docs hybrids list');
    console.log('  clearstack docs hybrids store');
    console.log('  clearstack docs hybrids store "store-api"');
    console.log('  clearstack docs hybrids search "connect"');
    for (const { name } of projectSources) {
      console.log(`  clearstack docs ${name} list`);
      console.log(`  clearstack docs ${name} search "term"`);
    }
    console.log();
    if (sub) { console.error(`Unknown source: ${sub}`); process.exit(1); }
    process.exit(0);
  }

  await byName[sub].cmd(rest);
}
