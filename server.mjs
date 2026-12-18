// Run with Node.js 22+ for local upload testing. No dependencies required.
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const maxBytes = 5 * 1024 * 1024;
const maxFiles = 5;
const maxBody = maxFiles * maxBytes + 64 * 1024;
const signatures = {
  pdf: Buffer.from('%PDF-'),
  jpg: Buffer.from([0xff, 0xd8, 0xff]),
  png: Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
};

function reply(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function upload(req, res, storage) {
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

  // Only server-generated names are used on disk. Never serve the upload directory.
  const id = randomUUID();
  const directory = join(storage, id);
  await mkdir(storage, { recursive: true, mode: 0o700 });
  await mkdir(directory, { mode: 0o700 });
  try {
    for (const [index, file] of files.entries()) {
      await writeFile(join(directory, documents[index].path), file.stream());
    }
    const record = { id, submittedAt: new Date(), fullName, nim, email, documents };
    await writeFile(join(directory, 'pendaftaran.json'), JSON.stringify(record, null, 2));
  } catch (err) {
    await rm(directory, { recursive: true, force: true });
    throw err;
  }
  reply(res, 201, { id });
}

const types = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', png: 'image/png', webm: 'video/webm'
};

export function createPortal(storage) {
  return createServer(async (req, res) => {
    try {
      const path = req.url.split('?')[0];
      if (req.method === 'POST' && path === '/api/oprec') {
        return await upload(req, res, storage);
      }
      const page = path === '/' ? '/index.html' : path;
      if (req.method !== 'GET' || !/^\/(index\.html|styles\.css|main\.js|oprec\.js|assets\/[\w-]+\.(png|webm))$/.test(page)) {
        return reply(res, 404, { error: 'Halaman tidak tersedia.' });
      }
      let content = await readFile(new URL('.' + page, import.meta.url));
      if (page === '/index.html') {
        content = content.toString().replace('data-upload=""', 'data-upload="/api/oprec"');
      }
      res.writeHead(200, { 'Content-Type': types[page.split('.').pop()] });
      res.end(content);
    } catch (err) {
      if (err.code === 'ENOENT' && req.method === 'GET') return reply(res, 404, { error: 'Berkas tidak ditemukan.' });
      console.error(err);
      reply(res, 500, { error: 'Server gagal menyimpan berkas. Silakan coba lagi.' });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const storage = process.env.OPREC_STORAGE || join(homedir(), 'apatte62-oprec');
  createPortal(storage).listen(3000, '127.0.0.1', () => {
    console.log('OPREC berjalan di http://127.0.0.1:3000/#oprec');
    console.log('Lokasi pendaftaran:', storage);
  });
}
