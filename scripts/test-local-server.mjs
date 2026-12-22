import assert from 'node:assert/strict';
import { request as httpRequest } from 'node:http';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { createLocalServer } from './serve-local.mjs';

const index = '<!doctype html><title>Local preview fixture</title>';
const pdf = Buffer.from('%PDF-1.7\nFixture\n%%EOF');
const audio = Buffer.from([0x49, 0x44, 0x33, 0x04, 0, 0, 0, 0, 0, 4, 1, 2, 3, 4]);
const lessonKey = 'y1-beginner-1-l01';
const invalidLessonKey = 'y1-beginner-1-l02';

function request(server, path, { method = 'GET', headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const req = httpRequest({ hostname: '127.0.0.1', port: server.address().port, path, method, headers }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('error', reject);
      response.on('end', () => resolve({
        status: response.statusCode,
        headers: response.headers,
        body: Buffer.concat(chunks)
      }));
    });
    req.on('error', reject);
    req.setTimeout(5000, () => req.destroy(new Error('Local preview request timed out')));
    req.end();
  });
}

function close(server) {
  return new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
}

test('local preview serves only its public files and registered private media', async t => {
  const fixture = await mkdtemp(join(tmpdir(), 'japanese-study-server-test-'));
  const root = join(fixture, 'public');
  const privateRoot = join(fixture, 'private');
  const outside = join(fixture, 'outside');
  const privateFiles = join(privateRoot, 'files');
  let server;
  t.after(async () => {
    try {
      if (server) await close(server);
    } finally {
      await rm(fixture, { recursive: true, force: true });
    }
  });
  await Promise.all([
    mkdir(join(root, 'data'), { recursive: true }),
    mkdir(join(root, '.git'), { recursive: true }),
    mkdir(join(root, 'docs'), { recursive: true }),
    mkdir(privateFiles, { recursive: true }),
    mkdir(outside, { recursive: true })
  ]);
  // Directory junctions on Windows require no elevated symbolic-link privileges.
  const directoryLink = process.platform === 'win32' ? 'junction' : 'dir';
  await Promise.all([
    writeFile(join(root, 'index.html'), index),
    writeFile(join(root, 'data', 'manifest.json'), '{"lessons":[]}'),
    writeFile(join(root, 'docs', 'scratch.txt'), 'not public'),
    writeFile(join(root, '.git', 'config'), 'not public'),
    writeFile(join(privateFiles, 'fixture-original.pdf'), pdf),
    writeFile(join(privateFiles, 'fixture-audio.mp3'), audio),
    writeFile(join(privateFiles, 'mislabeled.mp3'), Buffer.from('0000ftypM4A ')),
    writeFile(join(privateFiles, 'fixture-aac.m4a'), audio),
    writeFile(join(privateFiles, 'fixture-page.png'), Buffer.from([137, 80, 78, 71])),
    writeFile(join(privateFiles, 'fixture-reader.json'), '{}'),
    writeFile(join(privateFiles, 'fixture-study.json'), '{"version":1}'),
    writeFile(join(privateFiles, 'unregistered.pdf'), pdf),
    writeFile(join(outside, 'outside.pdf'), 'outside both serving roots'),
    symlink(outside, join(privateRoot, 'linked'), directoryLink),
    symlink(outside, join(root, 'data', 'linked'), directoryLink)
  ]);
  await writeFile(join(privateRoot, 'manifest.json'), JSON.stringify({
    version: 1,
    revision: 'fixture-1',
    privateRoot,
    assets: {
      'fixture-pdf': { file: 'files/fixture-original.pdf' },
      'fixture-audio': { file: 'files/fixture-audio.mp3' },
      'mislabeled': { file: 'files/mislabeled.mp3' },
      'fixture-aac': { file: 'files/fixture-aac.m4a' },
      'page-one': { file: 'files/fixture-page.png' },
      'reader-one': { file: 'files/fixture-reader.json' },
      'dialogue-one': { path: 'files/fixture-reader.json', contentType: 'application/json' },
      'study-one': { file: 'files/fixture-study.json' },
      'linked-copy': { file: 'linked/outside.pdf' },
      'parent-copy': { file: '../outside/outside.pdf' },
      'absolute-copy': { file: join(outside, 'outside.pdf') },
      'manifest-copy': { file: 'manifest.json' },
      'manifest-alias': { file: 'MANIFEST.JSON' }
    },
    lessons: {
      [lessonKey]: {
        dialogueAudioId: 'fixture-audio',
        reading: {
          assetId: 'fixture-pdf',
          audioId: 'mislabeled',
          review: 'verified',
          evidence: 'Synthetic evidence.',
          file: 'files/fixture-original.pdf',
          source: { root: privateRoot },
          pages: [{
            page: 2,
            printedPage: 1,
            label: 'Fixture page',
            assetId: 'page-one',
            readerId: 'reader-one',
            studyId: 'study-one',
            file: 'files/fixture-page.png'
          }, {
            page: 3, printedPage: 2, assetId: 'page-one', studyId: 'study-one'
          }, {
            page: 4, printedPage: 3, assetId: 'page-one', readerId: 'reader-one', studyId: 'fixture-pdf'
          }]
        },
        listening: { audioId: 'fixture-audio', review: 'verified', file: 'files/fixture-audio.mp3' },
        guide: { assetId: 'fixture-pdf', sourcePath: privateRoot }
      },
      'y4-intermediate-1-l05': { listening: { audioId: 'fixture-aac', dialogueId: 'dialogue-one', review: 'verified', file: 'files/fixture-aac.m4a' } },
      [invalidLessonKey]: { reading: { assetId: '../files/fixture-original.pdf' } }
    }
  }));
  server = await createLocalServer({ root, privateRoot, port: 0 });

  await t.test('binds to IPv4 loopback and serves GET and HEAD with no-store', async () => {
    assert.equal(server.address().address, '127.0.0.1');
    assert.equal(server.address().family, 'IPv4');
    const page = await request(server, '/');
    assert.equal(page.status, 200);
    assert.equal(page.body.toString(), index);
    assert.match(page.headers['content-type'], /^text\/html/);
    assert.equal(page.headers['cache-control'], 'no-store');
    assert.equal(page.headers['cross-origin-resource-policy'], 'same-origin');
    assert.equal(page.headers['x-content-type-options'], 'nosniff');
    const head = await request(server, '/?v=1', { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(head.headers['content-length'], String(Buffer.byteLength(index)));
    assert.equal(head.body.length, 0);
    const data = await request(server, '/data/manifest.json');
    assert.equal(data.status, 200);
    assert.deepEqual(JSON.parse(data.body), { lessons: [] });
    const runtime = await request(server, '/__local/runtime.json');
    assert.equal(runtime.status, 200);
    assert.deepEqual(JSON.parse(runtime.body), { local: true, syncEnabled: false });
    const post = await request(server, '/', { method: 'POST' });
    assert.equal(post.status, 405);
    assert.equal(post.body.length, 0);
  });

  await t.test('denies other hosts and cross-origin requests', async () => {
    const path = '/__local/asset/fixture-pdf';
    const origin = `http://127.0.0.1:${server.address().port}`;
    for (const headers of [
      { Host: 'fixture.invalid' },
      { Host: `localhost:${server.address().port}` },
      { Origin: 'https://fixture.invalid' },
      { Origin: 'null' },
      { 'Sec-Fetch-Site': 'cross-site' },
      { 'Sec-Fetch-Site': 'same-site' }
    ]) {
      const response = await request(server, path, { headers });
      assert.equal(response.status, 403, JSON.stringify(headers));
      assert.equal(response.body.length, 0);
    }
    const response = await request(server, path, { headers: { Origin: origin, 'Sec-Fetch-Site': 'same-origin' } });
    assert.equal(response.status, 200);
    assert.equal(response.headers['access-control-allow-origin'], undefined);
  });

  await t.test('keeps directories, private filenames and linked files out of the serving roots', async () => {
    for (const [path, status] of [
      ['/data/../index.html', 403],
      ['/data/%2e%2e/index.html', 403],
      ['/data/%252e%252e/index.html', 403],
      ['/data%5c..%5cindex.html', 403],
      ['/data/manifest.json%00', 403],
      ['/data/%zz', 400],
      ['/.git/config', 404],
      ['/docs/scratch.txt', 404],
      ['/manifest.json', 404],
      ['/files/fixture-original.pdf', 404],
      ['/files/fixture-study.json', 404],
      ['/data/linked/outside.pdf', 404],
      ['/__local/asset/unregistered', 404],
      ['/__local/asset/linked-copy', 404],
      ['/__local/asset/parent-copy', 404],
      ['/__local/asset/absolute-copy', 404],
      ['/__local/asset/manifest-copy', 404],
      ['/__local/asset/manifest-alias', 404]
    ]) {
      const response = await request(server, path);
      assert.equal(response.status, status, path);
      assert.equal(response.body.length, 0, path);
    }
  });

  await t.test('projects catalog metadata to types and opaque identifiers', async () => {
    const response = await request(server, '/__local/catalog.json');
    assert.equal(response.status, 200);
    const catalog = JSON.parse(response.body);
    assert.equal(catalog.version, 1);
    assert.equal(catalog.revision, 'fixture-1');
    assert.equal(catalog.assets, undefined);
    assert.equal(catalog.privateRoot, undefined);
    const lesson = catalog.lessons[lessonKey];
    assert.equal(lesson.reading.assetId, 'fixture-pdf');
    assert.equal(lesson.reading.audioId, 'mislabeled');
    assert.equal(lesson.dialogueAudioId, 'fixture-audio');
    assert.equal(lesson.reading.review, 'verified');
    assert.equal(lesson.reading.evidence, 'Synthetic evidence.');
    assert.equal(lesson.listening.audioId, 'fixture-audio');
    assert.equal(lesson.listening.review, 'unverified');
    assert.equal(catalog.lessons['y4-intermediate-1-l05'].listening.review, 'verified');
    assert.equal(catalog.lessons['y4-intermediate-1-l05'].listening.dialogueId, 'dialogue-one');
    assert.equal((await request(server, '/__local/asset/dialogue-one')).body.toString(), '{}');
    assert.equal(catalog.lessons['y4-intermediate-1-l05'].listening.audioId, 'fixture-aac');
    assert.equal(lesson.guide.assetId, 'fixture-pdf');
    assert.deepEqual(lesson.reading.pages, [{
      page: 2,
      printedPage: 1,
      label: 'Fixture page',
      assetId: 'page-one',
      readerId: 'reader-one',
      studyId: 'study-one'
    }, {
      page: 3, printedPage: 2, label: '原頁', assetId: 'page-one'
    }, {
      page: 4, printedPage: 3, label: '原頁', assetId: 'page-one', readerId: 'reader-one'
    }]);
    assert.equal(catalog.lessons[invalidLessonKey]?.reading?.assetId, undefined);
    assert.doesNotMatch(response.body.toString(), /"(?:file|source|sourcePath|privateRoot)"|files\/|fixture-(?:original\.pdf|audio\.mp3|page\.png|study\.json)/);
    const study = await request(server, '/__local/asset/study-one');
    assert.equal(study.status, 200);
    assert.match(study.headers['content-type'], /^application\/json/);
    assert.deepEqual(JSON.parse(study.body), { version: 1 });
  });

  await t.test('serves PDF, MP3 and M4A bytes with single byte ranges', async () => {
    for (const [id, bytes, mime] of [
      ['fixture-pdf', pdf, 'application/pdf'],
      ['fixture-audio', audio, 'audio/mpeg'],
      ['mislabeled', Buffer.from('0000ftypM4A '), 'audio/mp4'],
      ['fixture-aac', audio, 'audio/mp4']
    ]) {
      const path = `/__local/asset/${id}`;
      const full = await request(server, path);
      assert.equal(full.status, 200);
      assert.equal(full.headers['content-type'], mime);
      assert.equal(full.headers['accept-ranges'], 'bytes');
      assert.deepEqual(full.body, bytes);
      for (const [range, start, end] of [
        ['bytes=1-4', 1, 4],
        ['bytes=4-', 4, bytes.length - 1],
        ['bytes=-3', bytes.length - 3, bytes.length - 1],
        ['bytes=2-999', 2, bytes.length - 1]
      ]) {
        const part = await request(server, path, { headers: { Range: range } });
        assert.equal(part.status, 206, `${mime} ${range}`);
        assert.equal(part.headers['content-range'], `bytes ${start}-${end}/${bytes.length}`);
        assert.equal(part.headers['content-length'], String(end - start + 1));
        assert.equal(part.headers['accept-ranges'], 'bytes');
        assert.deepEqual(part.body, bytes.subarray(start, end + 1));
      }
      const head = await request(server, path, { method: 'HEAD', headers: { Range: 'bytes=0-0' } });
      assert.equal(head.status, 206);
      assert.equal(head.headers['content-range'], `bytes 0-0/${bytes.length}`);
      assert.equal(head.headers['content-length'], '1');
      assert.equal(head.body.length, 0);
      for (const range of ['bytes=5-4', 'bytes=999-', 'bytes=-0', 'bytes=word', 'bytes=0-1,3-4']) {
        const response = await request(server, path, { headers: { Range: range } });
        assert.equal(response.status, 416, `${mime} ${range}`);
        assert.equal(response.headers['content-range'], `bytes */${bytes.length}`);
        assert.equal(response.body.length, 0);
      }
    }
  });

  await t.test('runs without a private media directory', async subtest => {
    const publicServer = await createLocalServer({ root, port: 0 });
    subtest.after(() => close(publicServer));
    const catalog = await request(publicServer, '/__local/catalog.json');
    assert.equal(catalog.status, 200);
    assert.equal(JSON.parse(catalog.body).version, 1);
    assert.deepEqual(JSON.parse(catalog.body).lessons, {});
    assert.equal((await request(publicServer, '/')).status, 200);
    assert.equal((await request(publicServer, '/__local/asset/fixture-pdf')).status, 404);
  });
});
