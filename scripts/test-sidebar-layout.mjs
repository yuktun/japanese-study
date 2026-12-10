import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const landmarks = [...html.matchAll(/<nav\b[^>]*\bclass="[^"]*\bprimary-nav\b[^"]*"[^>]*>[\s\S]*?<\/nav>/g)];
assert.equal(landmarks.length, 1, 'all viewport widths share one primary navigation landmark');

const navigation = landmarks[0][0];
assert.match(navigation, /class="[^"]*\bprimary-nav\b/);
const destinations = [...navigation.matchAll(/\bdata-view="([^"]+)"/g)].map(([, view]) => view);
assert.deepEqual(destinations, ['courses', 'remedial', 'review', 'library', 'conjugation']);

const toolsButton = html.match(/<button\b[^>]*\bid="tools-button"[^>]*>/)?.[0] ?? '';
assert.match(toolsButton, /\baria-controls="tools-dialog"/);
const toolsDialog = html.match(/<dialog\b[^>]*\bid="tools-dialog"[^>]*>[\s\S]*?<\/dialog>/)?.[0] ?? '';
for (const control of ['google-login-button', 'offline-download', 'offline-cancel', 'offline-remove', 'install-app-button', 'check-for-update-button']) {
  assert.ok(toolsDialog.includes(`id="${control}"`), `${control} belongs to the tools dialog`);
}
assert.match(toolsDialog, /<progress\b[^>]*\bid="offline-progress"[^>]*\baria-label="[^"]+"/);
assert.doesNotMatch(toolsDialog, /\bdata-view=/);

console.log('Navigation and tools markup tests passed.');
