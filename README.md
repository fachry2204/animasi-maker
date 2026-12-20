# Tukang Ngonten lokal

Salinan aplikasi web dari ekstensi 5.6.0. Sumber di Downloads tidak diubah.

## Buka aplikasi

Jalankan Apache dari XAMPP, lalu buka `http://localhost/Tuyul%20konten/`.
Aplikasi langsung membuka editor tanpa akun atau lisensi.

Alternatif: jalankan `start-local.ps1` dengan PowerShell, lalu buka `http://127.0.0.1:8088/`.
Tutup terminal server untuk menghentikan aplikasi.

## Lokasi data

- `data/projects/`: JSON proyek dan series.
- `data/settings/`: daftar proyek, proyek aktif, pengaturan.
- `data/media/`: audio, gambar, musik, dan logo berupa file `.bin` dengan metadata JSON.

File media mempertahankan byte asli. Nama berupa hash kunci aset; metadata berisi kunci dan MIME type.
Cadangkan seluruh folder `data` saat aplikasi tidak sedang dipakai. Data tetap di komputer ini,
meskipun cache browser dibersihkan. Data ekstensi lama tidak otomatis diimpor.
Pengaturan tampilan tertentu di Tuyul Gerak masih memakai localStorage bawaan modul itu.

## Batas versi lokal

Editor utama dan penyimpanan lokal tidak memerlukan login. Server lisensi dan proxy AI
milik pembuat tidak digunakan. Naskah, perencanaan scene, dan transkripsi memakai Gemini
melalui backend PHP lokal. Otomasi gambar Gemini Canvas masih belum tersedia;
pembukaan link Gemini tidak memberi akses otomatis ke tabnya.
Gunakan materi sendiri pada fitur impor yang tersedia. Render menggunakan kode browser
bawaan; perlu browser yang mendukung codec terkait. Render MP4 penuh belum divalidasi.

Backend hanya menerima akses loopback dari localhost/127.0.0.1. Ini aplikasi komputer
lokal, bukan layanan publik. Folder data ditutup melalui `.htaccess` untuk Apache dan
`router.php` untuk server PHP bawaan. Jalankan server alternatif selalu dengan router itu.

## Gemini API

Klik **Pengaturan Gemini** untuk menyimpan atau mengganti API key, memilih model naskah
dan model transkripsi, serta menguji koneksi. Kolom key kosong mempertahankan key tersimpan.
Konfigurasi privat berada di `data/private/gemini.json`; key tidak dikembalikan ke browser.
Default saat ini `gemini-3.6-flash`, dapat diganti dengan model yang tersedia pada akun Anda.
Model 3.8 sempat memberikan respons sibuk saat diuji; model 3.6 berhasil pada tes koneksi.

PHP memerlukan ekstensi cURL dan sertifikat TLS yang valid. Naskah, foto referensi yang
dilampirkan pada permintaan teks, dan audio untuk transkripsi dikirim ke Google Gemini.
Pemakaian mengikuti biaya/kuota akun API Anda. Aplikasi tidak mengulang otomatis ketika
Gemini gagal, sehingga pesan kuota/model dapat diperiksa sebelum mencoba kembali.

Audio dipotong menjadi WAV maksimal sekitar 55 detik per permintaan dan dikirim berurutan.
Gemini menghasilkan teks asli; waktu kata/subtitle diperkirakan dari jeda suara oleh
algoritme lokal, bukan timestamp kata yang dijamin akurat oleh Gemini.
Pembuatan suara (TTS), gambar otomatis, dan integrasi tambahan Tuyul Gerak belum termasuk.

Dokumentasi integrasi: [Generate content](https://ai.google.dev/api/generate-content),
[audio](https://ai.google.dev/gemini-api/docs/audio),
[model](https://ai.google.dev/gemini-api/docs/models).

## Karakter dan video bergerak
Buka tombol **Karakter & Video**. Isi identitas karakter, buat character sheet atau impor
PNG/JPEG/WebP (maksimal 4 MB), pilih scene dan isi aksi tubuh/ekspresi/kamera.
Buat klip dengan model video atau impor MP4 (maksimal 100 MB). Klip menggantikan media
scene tersebut; pratinjau dan ekspor memakai frame video, dengan narasi dan musik editor.
Audio asli klip tidak dicampur. Scene yang lebih panjang menahan frame terakhir.
Referensi tersimpan per proyek di MediaStore melalui api/storage.php.
Model gambar/video dapat diganti di panel sesuai akses akun. Generasi memakai Interactions
API Google, key privat yang sama, tanpa pengulangan otomatis. Jika koneksi terputus,
periksa pemakaian akun sebelum mencoba ulang. Generasi langsung dan ekspor penuh belum divalidasi.


## Voice over otomatis lewat AI Studio
Jalankan `start-local.ps1` agar server PHP dan penghubung suara aktif.
Chrome harus terbuka, terhubung ke Browse, dan sudah login ke AI Studio.
Pilih suara (Fola, Lumi, Koda, Nika, Brio, Enzo, Arlo, Cleo), lalu klik
**Generate voice over otomatis**. Generasi memakai kuota situs.
Audio dibaca dari pemutar AI Studio dan masuk ke editor tanpa Save As atau upload.
Data media tetap disimpan melalui `api/storage.php`. Transfer memakai berkas sementara
yang langsung dibersihkan setelah masuk ke media aplikasi. Tidak mengubah pengaturan unduhan Chrome.
Generasi mendukung satu narator; dialog dua suara masih menggunakan alur manual.
Jangan tutup tab aplikasi saat proses berlangsung. Jika gagal, periksa tab AI Studio
sebelum mencoba lagi. Penghubung tidak mengulang Run otomatis.
