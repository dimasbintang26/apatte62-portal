import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createPortal } from './server.mjs';

async function start(t, storage, quota) {
  const server = createPortal(storage, quota);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  return 'http://127.0.0.1:' + server.address().port;
}

async function submit(url, text) {
  const form = new FormData();
  form.set('fullName', 'Tes OPREC');
  form.set('nim', '00123');
  form.set('email', 'test@example.test');
  form.set('files', new Blob([text]), 'contoh.pdf');
  const response = await fetch(url + '/api/oprec', {
    method: 'POST', body: form, headers: { 'X-Oprec': '1' }
  });
  return { status: response.status, ...await response.json() };
}

test('identical requests share one copy, quota survives restart', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'oprec-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const url = await start(t, dir, 1500);
  const pdf = '%PDF-' + 'a'.repeat(1000);
  const responses = await Promise.all([submit(url, pdf), submit(url, pdf)]);
  assert.deepEqual(responses.map(r => r.status).sort(), [200, 201]);
  const id = responses[0].id;
  assert.equal(id, responses[1].id);
  assert.equal((await submit(url, 'invalid')).status, 400);
  const restarted = await start(t, dir, 1500);
  assert.equal((await submit(restarted, pdf)).id, id);
  assert.equal((await submit(restarted, pdf + 'b')).status, 507);
  assert.deepEqual(await readdir(dir), [id]);
  assert.equal(await readFile(join(dir, id, '1.pdf'), 'utf8'), pdf);
  assert.equal((await fetch(url + '/' + id + '/1.pdf')).status, 404);
});

test('concurrent distinct submissions cannot exceed the quota', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'oprec-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const url = await start(t, dir, 1500);
  const results = await Promise.all(['a', 'b'].map(c => submit(url, '%PDF-' + c.repeat(1000))));
  assert.deepEqual(results.map(r => r.status).sort(), [201, 507]);
  assert.equal((await readdir(dir)).length, 1);
});

test('only public assets are served and WebP cache revalidation works', async t => {
  const url = await start(t, null, 0);
  const image = url + '/assets/car-home-1.webp';
  const response = await fetch(image);
  assert.equal(response.headers.get('content-type'), 'image/webp');
  const cached = await fetch(image, { headers: { 'If-None-Match': response.headers.get('etag') } });
  assert.equal(cached.status, 304);
  assert.equal((await fetch(url + '/source-images/car-home-1.png')).status, 404);
  for (const [file, type] of [
    ['garage.css?v=1', 'text/css'], ['garage.js', 'text/javascript'],
    ['images/marsela-ice-ethanol.webp', 'image/webp'], ['fonts/Display.woff', 'font/woff'],
    ['studio/studio.css?v=mist1', 'text/css'], ['studio/studio.js?v=mist1', 'text/javascript'],
    ['studio/media/car-1-lite.webp', 'image/webp'], ['studio/media/race-4.jpeg', 'image/jpeg'],
    ['studio/media/font-344.woff', 'font/woff'], ['studio/inter-OFL.txt', 'text/plain']
  ]) {
    const asset = await fetch(url + '/assets/our-car/' + file);
    assert.equal(asset.status, 200);
    assert.equal(asset.headers.get('content-type').split(';')[0], type);
  }
  assert.equal((await fetch(url + '/assets/our-car/index.html')).status, 404);
  assert.equal((await fetch(url + '/assets/our-car/studio/media/Preview.html')).status, 404);
});
