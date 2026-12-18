# Hosting Apatte62

Setelah mengubah situs, buat ulang paket dari folder proyek di PowerShell Windows. Pastikan folder `assets/` hanya berisi aset publik yang digunakan situs.

```powershell
tar.exe -a -c -f apatte62-hosting.zip index.html styles.css main.js oprec.js server.mjs assets
```

Ekstrak paket di direktori aplikasi, lalu hapus ZIP dari hosting. Simpan `source-images/`, `.git/`, dan berkas tes di komputer pengembang.

## Menjalankan OPREC

- Jalankan `node server.mjs` dengan Node.js 22 atau lebih baru. Tidak perlu memasang dependensi npm.
- Untuk uji lokal, buka `http://127.0.0.1:3000/#oprec`. Hosting statis dan Live Server hanya mendukung pratinjau formulir.
- Untuk menerima berkas, hosting perlu menjalankan satu proses Node.js dan meneruskan permintaan situs ke proses tersebut, termasuk halaman utama dan `POST /api/oprec`. Server mendengarkan di `127.0.0.1` pada port `PORT` atau 3000. Atur batas ukuran permintaan pada proxy agar cukup untuk 25 MiB ditambah data formulir.
- Atur `OPREC_STORAGE` ke direktori persisten khusus unggahan di luar area publik. Lokasi bawaan adalah `apatte62-oprec` di direktori home akun yang menjalankan Node.js. Jangan jalankan beberapa proses penulis untuk direktori yang sama.
- Sebelum dibuka ke publik, siapkan HTTPS, pembatasan permintaan pada hosting, dan cadangan terpisah. Jangan memakai folder sementara untuk pendaftaran sungguhan.

## Anggaran disk 2 GB

Kuota bawaan `OPREC_QUOTA_BYTES=1500000000` mencakup berkas dan metadata pendaftaran. Sisanya sekitar 500 MB untuk situs, log, dan kebutuhan akun lain. Sesuaikan kuota jika akun juga dipakai untuk email, basis data, atau cadangan. Pantau pemakaian total melalui panel hosting.

Server menghitung ulang ukuran direktori pada unggahan pertama setelah mulai dan saat kuota tidak mencukupi. Server menolak unggahan baru jika kuota terlampaui atau sisa disk yang dilaporkan sistem akan turun di bawah 64 MB. Data lama tetap tersimpan. Setelah memindahkan arsip atau mengubah kuota, mulai ulang proses.

Setiap pendaftaran berisi `pendaftaran.json` dan berkas bernomor. Pengiriman ulang dengan data, urutan, nama, dan isi berkas identik mendapatkan kode yang sama. Perubahan berkas atau data membuat pendaftaran baru. Dokumen peserta disimpan dalam bentuk asli.

Jalankan `node --test server.test.mjs` dari folder pengembangan untuk menguji kuota, pengiriman ulang, dan cache aset.
