import { createServer } from 'node:http';
import { readFile, realpath, lstat } from 'node:fs/promises';
import { resolve, relative, sep, extname, join, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hasGrammarNotes, isBeginner } from '../src/grammar-context.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4'
};
const STATIC = /^(?:index\.html|app\.js|styles\.css|sw\.js|manifest\.webmanifest|(?:src|data|assets)\/[a-zA-Z0-9_./-]+)$/;
const ASSET_ID = /^[a-z0-9-]{1,120}$/;
const LESSON_ID = /^y[1-4]-(?:beginner-[12]|intermediate-1)-l\d{2}$/;
const PRIVATE_TYPES = new Set(['.pdf', '.png', '.jpg', '.mp3', '.m4a', '.json']);
const withinRoot = path => path && path !== '..' && !path.startsWith(`..${sep}`) && !isAbsolute(path);

export async function safeFile(root, file) {
  if (typeof file !== 'string' || isAbsolute(file) || /[\0\\:]/.test(file)
    || file.split('/').some(part => !part || /[.\s]$/.test(part))) throw new Error('Invalid path');

  const absolute = resolve(root, file);
  const rel = relative(root, absolute);
  if (!withinRoot(rel)) throw new Error('Outside root');
  let current = root;
  for (const part of rel.split(sep)) {
    current = join(current, part);
    if ((await lstat(current)).isSymbolicLink()) throw new Error('Symlinks are not served');
  }
  const actual = await realpath(absolute);
  if (!withinRoot(relative(await realpath(root), actual))) throw new Error('Outside root');
  if (!(await lstat(actual)).isFile()) throw new Error('File expected');
  return actual;
}

function assetFile(entry) {
  // Earlier listening indexes register dialogue JSON under "path".
  return entry?.file ?? (entry?.contentType === 'application/json'
    && typeof entry.path === 'string' && entry.path.endsWith('.json') ? entry.path : undefined);
}

function assetId(manifest, id, types) {
  if (typeof id !== 'string' || !ASSET_ID.test(id) || !Object.hasOwn(manifest.assets ?? {}, id)) return undefined;
  const file = assetFile(manifest.assets[id]);
  return typeof file === 'string' && types.includes(extname(file).toLowerCase()) ? id : undefined;
}

function plainText(value) {
  return typeof value === 'string' && value.length <= 400 && !/[\\]|https?:\/\//i.test(value)
    ? value : undefined;
}

function displayFields(module) {
  return {
    title: plainText(module.title),
    evidence: plainText(module.evidence),
    review: module.review === 'verified' ? 'verified' : 'unverified'
  };
}

function projectCatalog(manifest) {
  const lessons = {};
  for (const [key, lesson] of Object.entries(manifest.lessons ?? {})) {
    if (!LESSON_ID.test(key) || !lesson || typeof lesson !== 'object') continue;
    const reading = assetId(manifest, lesson.reading?.assetId, ['.pdf']);
    const guide = assetId(manifest, lesson.guide?.assetId, ['.pdf']);
    const audio = assetId(manifest, lesson.listening?.audioId, ['.mp3', '.m4a']);
    const dialogueId = assetId(manifest, lesson.listening?.dialogueId, ['.json']);
    const result = {};
    // A listening dialogue and a reading narration are distinct recordings.
    const dialogueAudio = assetId(manifest, lesson.dialogueAudioId, ['.mp3', '.m4a']);
    if (dialogueAudio) result.dialogueAudioId = dialogueAudio;
    if (reading) {
      const pages = Array.isArray(lesson.reading.pages) ? lesson.reading.pages.flatMap(page => {
        const id = assetId(manifest, page?.assetId, ['.png', '.jpg']);
        const readerId = assetId(manifest, page?.readerId, ['.json']);
        if ((!id && !readerId) || !Number.isSafeInteger(page.page) || page.page < 1
          || !Number.isSafeInteger(page.printedPage) || page.printedPage < 1) return [];
        return [{
          assetId: id, readerId,
          studyId: readerId && page.studyId !== readerId ? assetId(manifest, page.studyId, ['.json']) : undefined,
          page: page.page, printedPage: page.printedPage, label: plainText(page.label) || '原頁'
        }];
      }) : [];
      const learningId = assetId(manifest, lesson.reading.learningId, ['.json']);
      result.reading = { assetId: reading, ...displayFields(lesson.reading), pages, learningId,
        audioId: assetId(manifest, lesson.reading.audioId, ['.mp3', '.m4a']),
        kind: lesson.reading.kind === 'dialogue' ? 'dialogue' : undefined };
      if (!pages.length) result.reading.review = 'unverified';
    }
    if (guide) result.guide = { assetId: guide, ...displayFields(lesson.guide), review: 'unverified' };
    if (audio || dialogueId) result.listening = { audioId: audio, dialogueId, ...displayFields(lesson.listening),
      ...(!audio || !dialogueId ? { review: 'unverified' } : {}),
      kind: lesson.listening.kind === 'dialogue' ? 'dialogue' : undefined };
    if (Object.keys(result).length) lessons[key] = result;
  }
  const revision = typeof manifest.revision === 'string' && /^[a-z0-9-]{1,80}$/i.test(manifest.revision)
    ? manifest.revision : undefined;
  return { version: 1, revision, lessons };
}

function partialRange(value, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2]) || size === 0) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return Number.isSafeInteger(start) && start <= end && start < size ? { start, end } : null;
}

export async function createLocalServer({
  root = fileURLToPath(new URL('..', import.meta.url)), privateRoot, dialogueRoot, port = 8765
} = {}) {
  const publicRoot = resolve(root);
  const sourceRoot = privateRoot && resolve(privateRoot);
  const readManifest = async () => {
    if (!sourceRoot) return {};
    try {
      const filename = await safeFile(sourceRoot, 'manifest.json');
      const manifest = JSON.parse(await readFile(filename, 'utf8'));
      return manifest?.version === 1 ? manifest : {};
    } catch {
      return {};
    }
  };
  const server = createServer(async (request, response) => {
    const host = `127.0.0.1:${server.address().port}`;
    const origin = `http://${host}`;
    const deny = (code, headers) => response.writeHead(code, { 'Cache-Control': 'no-store', ...headers }).end();
    if (request.headers.host !== host || (request.headers.origin && request.headers.origin !== origin)) return deny(403);
    if (request.method !== 'GET' && request.method !== 'HEAD') return deny(405, { Allow: 'GET, HEAD' });

    let path;
    try {
      path = decodeURIComponent(request.url.split('?')[0]);
    } catch {
      return deny(400);
    }
    if (!path.startsWith('/') || /[\\\0%]/.test(path) || path.split('/').includes('..')) return deny(403);
    if (path.startsWith('/__local/') && ['cross-site', 'same-site'].includes(request.headers['sec-fetch-site'])) {
      return deny(403);
    }

    try {
      let data;
      let type;
      let asset = false;
      if (path === '/__local/runtime.json') {
        data = Buffer.from(JSON.stringify({ local: true, syncEnabled: false }));
        type = TYPES['.json'];
      } else if (path.startsWith('/__local/dialogue/')) {
        const match = /^\/__local\/dialogue\/(y(?:[123]-beginner-[12]|[34]-intermediate-1)-l(\d{2}))\.json$/.exec(path);
        if (!match) return deny(404);
        if (!hasGrammarNotes(match[1]) || !(dialogueRoot || sourceRoot)) return deny(404);
        const year = match[1][1];
        const beginner = isBeginner(match[1]);
        const name = `lesson-${match[2]}-${beginner ? 'dialogue' : 'listening'}.json`;
        const localPath = beginner ? `year${year}/${year === '3' ? 'b2' : 'dialogues'}/${name}`
          : `year${year}/l${match[2]}/listening-v1.json`;
        const file = dialogueRoot
          ? await safeFile(resolve(dialogueRoot), name)
          : await safeFile(sourceRoot, localPath);
        data = await readFile(file);
        const payload = JSON.parse(data);
        if ((payload.key ?? payload.lessonKey) !== match[1]) return deny(404);
        type = TYPES['.json'];
      } else if (path === '/__local/catalog.json') {
        data = Buffer.from(JSON.stringify(projectCatalog(await readManifest())));
        type = TYPES['.json'];
      } else if (path.startsWith('/__local/asset/')) {
        const id = path.slice('/__local/asset/'.length);
        if (!ASSET_ID.test(id)) return deny(404);
        const { assets } = await readManifest();
        if (!Object.hasOwn(assets ?? {}, id)) return deny(404);
        const file = await safeFile(sourceRoot, assetFile(assets[id]));
        const extension = extname(file).toLowerCase();
        if (!PRIVATE_TYPES.has(extension) || relative(sourceRoot, file) === 'manifest.json') return deny(404);
        data = await readFile(file);
        // Some local narration files have an .mp3 name but an M4A container.
        // Use the same MIME type on full responses and on byte-range requests.
        type = extension === '.mp3' && data.toString('ascii', 4, 12) === 'ftypM4A '
          ? TYPES['.m4a'] : TYPES[extension];
        asset = true;
      } else {
        const name = path === '/' ? 'index.html' : path.slice(1);
        if (!STATIC.test(name) || name.split('/').some(part => part.startsWith('.'))) return deny(404);
        const file = await safeFile(publicRoot, name);
        data = await readFile(file);
        type = TYPES[extname(file)];
        if (!type) return deny(404);
      }
      const headers = {
        'Content-Type': type,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Cross-Origin-Resource-Policy': 'same-origin',
        'Referrer-Policy': 'no-referrer'
      };
      if (asset) headers['Accept-Ranges'] = 'bytes';
      if (asset && request.headers.range) {
        const range = partialRange(request.headers.range, data.length);
        if (!range) return deny(416, { 'Content-Range': `bytes */${data.length}`, 'Accept-Ranges': 'bytes' });
        const { start, end } = range;
        headers['Content-Range'] = `bytes ${start}-${end}/${data.length}`;
        const length = end - start + 1;
        response.writeHead(206, { ...headers, 'Content-Length': length });
        response.end(request.method === 'HEAD' ? undefined : data.subarray(start, end + 1));
        return;
      }
      response.writeHead(200, { ...headers, 'Content-Length': data.length });
      response.end(request.method === 'HEAD' ? undefined : data);
    } catch {
      deny(404);
    }
  });
  await new Promise((accept, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', accept);
  });
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = name => {
    const index = process.argv.indexOf(name);
    return index < 0 ? undefined : process.argv[index + 1];
  };
  const privateRoot = arg('--private-root') || process.env.JP_STUDY_PRIVATE_ROOT
    || (process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'JapaneseStudy', 'private') : undefined);
  const server = await createLocalServer({ privateRoot, dialogueRoot: arg('--dialogue-root'), port: Number(arg('--port') || 8765) });
  console.log(`Japanese Study local preview: http://127.0.0.1:${server.address().port}/#/courses`);
  console.log('Local preview: account sync disabled; private sources remain outside the repository.');
}
