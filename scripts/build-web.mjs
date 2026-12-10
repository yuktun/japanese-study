import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build, transform } from 'esbuild';

const root = resolve(import.meta.dirname, '..');
const target = ['es2020', 'safari16.4'];
const options = { target, charset: 'utf8', minify: true, legalComments: 'none' };
const stylesheets = ['styles.css', 'src/lesson-reader.css', 'src/reading-practice.css'];
const readSource = async path => (await readFile(resolve(root, path), 'utf8')).replaceAll('\r\n', '\n');
const bundleScript = build({
  ...options,
  absWorkingDir: root,
  entryPoints: ['app.js'],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  write: false,
  plugins: [{
    name: 'versioned-module-imports',
    setup(context) {
      context.onResolve({ filter: /^\.\.?\/.*\?v=/ }, args => ({
        path: resolve(args.resolveDir, args.path.split('?')[0])
      }));
    }
  }]
});
const bundleStyles = Promise.all(stylesheets.map(readSource))
  .then(contents => transform(contents.join('\n'), { ...options, loader: 'css' }));
const [script, styles] = await Promise.all([bundleScript, bundleStyles]);
const outputs = [
  ['assets/app.bundle.js', script.outputFiles[0].text],
  ['assets/app.bundle.css', styles.code]
];

for (const [path, source] of outputs) {
  if (process.argv.includes('--check')) {
    const saved = await readSource(path).catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return '';
    });
    if (saved !== source) throw new Error(`${path} is out of date. Run npm run build:web.`);
  } else {
    await writeFile(resolve(root, path), source);
  }
}
console.log('Browser bundles are current.');
