// Run with Node.js 22+ for local upload testing. No dependencies required.
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readdir, readFile, rename, rm, stat, statfs, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const maxBytes = 5 * 1024 * 1024;
const maxFiles = 5;
const maxBody = maxFiles * maxBytes + 64 * 1024;
const defaultQuota = 1_500_000_000; // Leave 500 MB of the 2 GB plan for the site, logs and other data.
const spaceError = 'Ruang penyimpanan pendaftaran tidak cukup. Hubungi panitia OPREC.';
const signatures = {
  pdf: Buffer.from('%PDF-'),
  jpg: Buffer.from([0xff, 0xd8, 0xff]),
  png: Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
};

function reply(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function directoryBytes(directory) {
  let bytes = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) bytes += await directoryBytes(path);
    if (entry.isFile()) bytes += (await stat(path)).size;
  }
  return bytes;
}

// One writer per storage directory. Serialize the quota check and commit, including retries.
function createStore(storage, quota) {
  if (!Number.isSafeInteger(quota) || quota < 0) throw new Error('Invalid OPREC_QUOTA_BYTES');
  let used;
  let pending = Promise.resolve();

  async function save(record, files) {
    const destination = join(storage, record.id);
    try {
      await stat(join(destination, 'pendaftaran.json'));
      return 200; // The same data and files have already been saved.
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }
    await mkdir(storage, { recursive: true, mode: 0o700 });
    const metadata = JSON.stringify({ ...record, submittedAt: new Date() });
    const size = files.reduce((sum, file) => sum + file.size, Buffer.byteLength(metadata));
    if (used === undefined || used + size > quota) used = await directoryBytes(storage);
    const disk = await statfs(storage);
    if (used + size > quota || disk.bavail * disk.bsize < size + 64_000_000) return 507;

    const temp = await mkdtemp(join(storage, '.upload-'));
    try {
      for (const [index, file] of files.entries()) {
        await writeFile(join(temp, record.documents[index].path), file.stream());
      }
      await writeFile(join(temp, 'pendaftaran.json'), metadata);
      await rename(temp, destination);
      used += size;
      return 201;
    } catch (err) {
      await rm(temp, { recursive: true, force: true });
      throw err;
    }
  }

  return (record, files) => {
    const result = pending.then(() => save(record, files));
    pending = result.catch(() => {}); // A failed write must not block later submissions.
    return result;
  };
}

async function upload(req, res, save) {
  if (req.headers['x-oprec'] !== '1' || !req.headers['content-type']?.startsWith('multipart/form-data;')) {
    return reply(res, 400, { error: 'Format permintaan tidak sesuai.' });
  }
  const length = Number(req.headers['content-length']);
  if (!length || length > maxBody) return reply(res, 413, { error: 'Ukuran unggahan tidak sesuai.' });

  let form;
  try {
    const request = new Request('http://localhost/api/oprec', {
      method: 'POST', headers: { 'Content-Type': req.headers['content-type'] }, body: req, duplex: 'half'
    });
    form = await request.formData();
  } catch {
    return reply(res, 400, { error: 'Berkas tidak terbaca. Silakan coba lagi.' });
  }
  const [fullName, nim, email] = ['fullName', 'nim', 'email'].map(key => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  });
  if (!fullName || fullName.length > 120 || !/^\d{1,30}$/.test(nim) ||
      !/^[^@\s]+@[^@\s]+$/.test(email) || email.length > 254) {
    return reply(res, 400, { error: 'Periksa kembali nama, NIM, dan email.' });
  }
  const files = form.getAll('files');
  if (!files.length || files.length > maxFiles) return reply(res, 400, { error: 'Pilih 1 hingga 5 berkas.' });

  const documents = [];
  for (const file of files) {
    const ext = file.name?.match(/\.(pdf|jpe?g|png)$/i)?.[1].toLowerCase().replace('jpeg', 'jpg');
    const signature = signatures[ext];
    if (!signature || !file.size || file.size > maxBytes ||
        !Buffer.from(await file.slice(0, signature.length).arrayBuffer()).equals(signature)) {
      return reply(res, 400, { error: 'Pastikan tiap berkas berupa PDF, JPG, atau PNG hingga 5 MB.' });
    }
    documents.push({ name: file.name, path: (documents.length + 1) + '.' + ext });
  }

  const record = { fullName, nim, email, documents };
  const hash = createHash('sha256').update(JSON.stringify(record));
  for (const file of files) {
    hash.update(':' + file.size + ':');
    for await (const chunk of file.stream()) hash.update(chunk);
  }
  const id = hash.digest('hex').slice(0, 32);
  const code = await save({ id, ...record }, files);
  if (code === 507) return reply(res, code, { error: spaceError });
  reply(res, code, { id });
}

const types = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', png: 'image/png', webp: 'image/webp', webm: 'video/webm',
  jpeg: 'image/jpeg', woff: 'font/woff', txt: 'text/plain; charset=utf-8'
};
const carAssets = /^\/assets\/our-car\/(garage\.(css|js)|images\/[\w-]+\.webp|fonts\/[\w-]+\.(woff|txt))$/;
const studioAssets = /^\/assets\/our-car\/studio\/(studio\.(css|js)|[\w-]+-OFL\.txt|media\/(local-masks\.js|[\w-]+\.(webp|jpeg|woff)))$/;

export function createPortal(storage, quota = defaultQuota) {
  const save = createStore(storage, quota);
  return createServer(async (req, res) => {
    try {
      const path = req.url.split('?')[0];
      if (req.method === 'POST' && path === '/api/oprec') {
        return await upload(req, res, save);
      }
      const page = path === '/' ? '/index.html' : path;
      const publicFile = /^\/(index\.html|styles\.css|main\.js|oprec\.js|assets\/[\w-]+\.(png|webp|webm))$/.test(page);
      if (req.method !== 'GET' || !(publicFile || carAssets.test(page) || studioAssets.test(page))) {
        return reply(res, 404, { error: 'Halaman tidak tersedia.' });
      }
      const source = new URL('.' + page, import.meta.url);
      if (page.startsWith('/assets/')) {
        const info = await stat(source);
        const tag = `W/"${info.size}-${info.mtimeMs}"`;
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('ETag', tag);
        if (req.headers['if-none-match'] === tag) {
          res.writeHead(304);
          return res.end();
        }
      }
      let content = await readFile(source);
      if (page === '/index.html') {
        content = content.toString().replace('data-upload=""', 'data-upload="/api/oprec"');
      }
      res.writeHead(200, { 'Content-Type': types[page.split('.').pop()] });
      res.end(content);
    } catch (err) {
      if (err.code === 'ENOENT' && req.method === 'GET') return reply(res, 404, { error: 'Berkas tidak ditemukan.' });
      if (err.code === 'ENOSPC' || err.code === 'EDQUOT') return reply(res, 507, { error: spaceError });
      console.error(err);
      reply(res, 500, { error: 'Server gagal menyimpan berkas. Silakan coba lagi.' });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const storage = process.env.OPREC_STORAGE || join(homedir(), 'apatte62-oprec');
  const quota = Number(process.env.OPREC_QUOTA_BYTES ?? defaultQuota);
  const port = Number(process.env.PORT || 3000);
  createPortal(storage, quota).listen(port, '127.0.0.1', () => {
    console.log(`OPREC berjalan di http://127.0.0.1:${port}/#oprec`);
    console.log('Lokasi pendaftaran:', storage);
    console.log('Kuota OPREC:', quota / 1_000_000, 'MB');
  });
}
