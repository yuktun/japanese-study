import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const manifestUrl = new URL('../data/manifest.json', import.meta.url);
const bundleUrl = new URL('../data/course-boot.json', import.meta.url);
const publicDataPath = /^\.\/data\/(?:year[1-4]|reading)\/[a-z0-9/-]+\.json$/;
const readJson = async url => JSON.parse(await readFile(url, 'utf8'));

export async function buildCourseBoot() {
  const manifest = await readJson(manifestUrl);
  const paths = manifest.lessons.flatMap(lesson =>
    ['vocabulary', 'grammar', 'reference', 'reading'].map(type => lesson[type]).filter(Boolean));
  const groups = await Promise.all([...new Set(paths)].map(async path => {
    if (!publicDataPath.test(path)) throw new Error(`Invalid public lesson path: ${path}`);
    return [path, await readJson(new URL(path, new URL('../', import.meta.url)))];
  }));
  return `${JSON.stringify({ version: 1, manifest, groups: Object.fromEntries(groups) })}\n`;
}

export async function checkCourseBoot() {
  const [expected, saved] = await Promise.all([
    buildCourseBoot(), readFile(bundleUrl, 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return '';
    })
  ]);
  if (saved.trimEnd() !== expected.trimEnd()) {
    throw new Error('Course boot bundle is out of date. Run node scripts/build-course-boot.mjs.');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--check')) await checkCourseBoot();
  else await writeFile(bundleUrl, await buildCourseBoot());
  console.log('Public course boot bundle is current.');
}
