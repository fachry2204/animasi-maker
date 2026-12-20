# Master proyek Tukang Ngonten

Dokumen ini merangkum percakapan dan status yang diketahui. Baca juga `AGENTS.md`, yang menjadi sumber instruksi proyek. Status lama yang belum diverifikasi perlu diperiksa kembali sebelum dinyatakan selesai. Jangan simpan kata sandi, API key, cookie, atau data sesi di dokumen ini.

## Identitas dan aturan proyek

- Nama tampilan: **Tukang Ngonten**, tema hijau dan tata letak editor yang ada tetap dipertahankan.
- Versi tampilan **1.0.0**; jangan naikkan tanpa instruksi pengguna.
- Proyek adalah aplikasi web lokal; alamat yang digunakan sebelumnya `http://127.0.0.1:8088/app.html`.
- Simpan data proyek dan media di disk melalui `api/storage.php`; jangan diam-diam beralih ke penyimpanan browser saja.
- Jangan ubah desain halaman tanpa persetujuan pengguna. Ikuti instruksi UI/UX dan QA di `AGENTS.md` saat berlaku.
- Kredensial Gemini hanya di `data/private/gemini.json`. Profil browser terpisah berada di `data/private/browser-profiles`; jaga kerahasiaan sesi.
- Chrome aktif menggunakan remote debugging dengan izin pengguna. Jangan menyetujui izin secara otomatis atau menutup browser biasa pengguna.

## Alur yang diinginkan pengguna

- Ide, judul, naskah, karakter, audio, adegan, gambar, dan video harus saling sesuai dengan cerita.
- Format konten dan gaya narasi otomatis secara default sesuai judul/cerita, tetapi tetap dapat dipilih manual.
- Durasi mencakup pilihan dua menit; naskah menyesuaikan batas durasi yang dipilih. Durasi aktual audio perlu diperiksa karena jumlah kata hanya perkiraan.
- Pengguna dapat memilih suara Google AI Studio, termasuk Fola. Preview menggunakan satu tombol putar/jeda tanpa player yang terlihat. Voice-over otomatis masuk ke editor tanpa dialog simpan atau unggah manual, dengan progres yang jelas. Jangan otomatis mengulang generasi yang gagal.
- Audio hasil naskah aplikasi seharusnya memakai jalur cepat untuk pembuatan adegan sambil menjaga kesesuaian waktu dengan audio. Progres harus menunjukkan keadaan nyata, bukan angka yang dibuat-buat.
- Karakter dapat ditambahkan, dibuat, atau diunggah sebagai referensi/character sheet, dengan jenis peran seperti utama dan pembantu. Jangan membatasi thumbnail hanya tiga referensi. Jumlah yang benar-benar dapat dikirim tetap mengikuti kemampuan dan batas layanan; laporkan kendala secara jujur.
- Rebuild prompt harus mengikuti cerita serta menyertakan karakter yang relevan sesuai perannya dan referensinya, termasuk adegan kelompok. Jangan mengada-ada atau selalu fokus pada satu tokoh. Nama Vray/Why dan adegan 25 pernah menjadi kasus yang perlu diperiksa di proyek asli; status penerapannya belum diverifikasi pada ringkasan ini.
- Generasi gambar sebelumnya memakai Gemini/Canvas melalui profil Chrome yang dipilih, dengan dukungan antrean dan generasi bersamaan. Aplikasi harus mendeteksi tab yang benar, menampilkan kegagalan yang berguna, mengambil hasil ke sistem, serta menghentikan proses saat akses Google ditolak.
- Pengguna meminta gambar video bergerak dan animasi yang lebih kaya, bukan sekadar gambar diam sebagai slide. Gerakan tubuh nyata memerlukan klip bergerak atau aset karakter yang dapat dianimasikan; Remotion tidak otomatis membuat gerakan tubuh dari satu gambar.

## Status teknis yang terakhir diverifikasi

- Render aplikasi yang ada menggunakan `lib/render.js` dan MediaBunny di browser. Alur ini memiliki audio, musik, subtitle, watermark, efek, preview, dan penyimpanan bertahap. `lib/scene-media.js` dapat membaca gambar dan klip video; klip yang lebih pendek menahan frame terakhir.
- Remotion `4.0.550`, bundler, renderer, React, dan React DOM telah dipasang melalui npm. Komposisi awal ada di `remotion/index.js` dan pengujian mandiri di `tools/test-remotion.mjs` berhasil membuat MP4 uji 10 frame.
- Dependensi aktif dipusatkan di `D:\remotion\node_modules`; `node_modules` proyek adalah junction ke lokasi tersebut. Cadangan lama `node_modules-before-centralization` masih ada karena penghapusan ditolak peninjauan otomatis. Build dan uji gerakan serta render contoh berhasil melalui lokasi terpusat. Menjalankan npm install dari proyek dapat memodifikasi folder bersama.
- **Migrasi renderer ke Remotion belum selesai.** Render nyata masih memakai MediaBunny. Jalur preview dan render memakai perhitungan gerak kamera per frame di `lib/motion-runtime-source.js`: Remotion spring, GSAP dan Anime.js easing, serta Three.js Vector3. Ini bukan render 3D atau animasi tubuh tokoh. Uji sintetik satu detik pada renderer aplikasi menghasilkan MP4 dengan audio, subtitle, dan efek teks; proyek asli, video panjang, klip, watermark dan penyimpanan belum diuji end-to-end.
- Uji terpisah `tools/test-remotion-project.mjs` berhasil merender sekitar 3,5 detik adegan pertama proyek asli D'MASIV dengan Remotion, gambar dan narasi asli, subtitle dari kata bertimestamp, dan watermark uji. Hasil disimpan di `qa/` tanpa mengubah proyek asli. Ini bukan render melalui tombol aplikasi, belum menggunakan setelan subtitle/watermark aplikasi sepenuhnya, dan belum menguji klip karakter; proyek tersimpan yang diperiksa tidak memiliki klip karakter.
- Komposisi Remotion sekarang mendukung penahanan frame terakhir klip jika `videoDuration` disediakan. `tools/test-remotion-clip.mjs` lulus menggunakan klip sintetis yang bergerak dan adegan yang lebih panjang. Belum terhubung ke tombol render, belum diuji bersama klip karakter asli, narasi, dan watermark proyek dalam satu render.
- Uji gabungan terpisah `node tools/test-remotion-project.mjs p_mxuqutbp --synthetic-clip` telah menghasilkan video dengan klip sintetis, narasi dan subtitle proyek, serta watermark uji. Bukan klip karakter asli, bukan watermark proyek, dan efek aplikasi serta integrasi ke tombol render belum diuji. Pembuatan gerak tubuh dari gambar memerlukan penyedia image-to-video atau aset tubuh terpisah; pilihan penyedia masih menunggu pengguna.
- FFmpeg dan FFprobe versi 8.0 sudah tersedia melalui PATH dan perintah versinya berhasil dijalankan. Integrasi FFmpeg ke render aplikasi belum diuji.
- Percobaan LTX-Video 2B lokal dipindahkan ke `D:\remotion\ltx`: kode `source`, lingkungan aktif `env-new`, model `models`, dan cache. Hash model cocok dengan sumber. PyTorch CUDA mendeteksi RTX 3060 6 GB. Generasi belum berhasil: crash scheduler awal dihindari dengan membaca metadata tanpa memuat seluruh tensor; percobaan sesudahnya dihentikan ketika ruang drive C turun hingga sekitar 2,4 GB walaupun cache diarahkan ke D. Belum ada video hasil LTX dan belum ada integrasi LTX ke Remotion atau aplikasi. Jangan menganggap proses stabil dengan memori saat ini.
- Komponen encoder PixArt kini terunduh di `D:\remotion\ltx\hf-cache`, menggunakan hf-xet dan tanpa memuat model bersamaan. Percobaan offline tetap gagal dengan Windows access violation saat PyTorch memuat encoder; kebutuhan memorinya besar (dua file total sekitar 19 GB). Windows memakai `C:\pagefile.sys`; cache di D tidak memindahkan pagefile. Belum dibuktikan penyebab crash secara pasti. Jangan ubah pagefile global atau restart tanpa keputusan pengguna.
- Atas izin pengguna, pengaturan pagefile otomatis dimatikan dan `D:\pagefile.sys` dikonfigurasi 32768–49152 MB. D terlihat aktif; pagefile C masih digunakan dalam sesi saat ini dan perubahan penghapusannya memerlukan restart. Setelah ini pengujian LTX melewati pembacaan encoder, tetapi gagal CUDA out-of-memory saat `text_encoder.to(device)` pada GPU 6 GB. Belum ada klip hasil atau integrasi LTX ke aplikasi. D menyisakan sekitar 96 GB setelah pagefile dibuat.
- Percobaan LTX berikutnya berhasil dengan encoder T5 bfloat16 di CPU dan pemuatan transformer bertahap ke GPU. Uji pada salinan gambar D'MASIV menghasilkan klip 25 frame, 224×384, 8 fps di `D:\remotion\ltx\test-output\video_output_0_five-indonesian-men-sitting_171198_384x224x25_0.mp4`; tokoh tampak tetapi visual rendah dan terdapat distorsi. Ini uji terpisah, belum terintegrasi ke tombol aplikasi atau renderer Remotion. Perubahan offload ada pada salinan kode di `D:\remotion\ltx\source`; belum diuji untuk berbagai adegan atau resolusi.
- Tombol `Buat gerak lokal (LTX)` kini tersedia di panel Karakter & Video. `tools/ltx-worker.mjs` diaktifkan `start-local.ps1`, membuat klip dari gambar scene secara lokal dan menyimpan salinan gambar sebelum klip diterapkan. Antrean diuji dengan adegan asli D'MASIV tanpa menimpa proyek; hasil berhasil dirender pada komposisi uji Remotion dengan narasi, subtitle, dan watermark uji (`qa/remotion-proyek-asli-uji-1797715014590.mp4`). Penerapan dan backup dari tombol diuji dengan data tiruan, bukan dengan menimpa proyek asli. Tombol render utama masih memakai MediaBunny, bukan Remotion. Klip LTX masih 224×384, 8 fps dan distorsi wajah belum teratasi.
- Nama tombol panel diperjelas menjadi `Buat video · Gemini` dan `Buat video · Lokal (LTX)`, serta `Buat gambar karakter · Gemini`. Pengguna meminta menghapus model dan tombol pembuat gambar lokal: tombol dan kode antrean gambar lokal sudah dihapus; folder model `D:\remotion\image-model` belum terhapus karena peninjauan otomatis menolak penghapusan rekursif dengan pesan `blocked by policy`. Jangan hapus LTX untuk video sebagai bagian dari permintaan ini.
- GSAP 3.15.1, Anime.js 5.1.0, dan Three.js 0.187.0 terpasang dan dipakai dalam perhitungan gerak kamera tersebut. Bundle browser dibuat dengan `npm run build:motion` dan diuji dengan `npm run test:motion`.
- OpenAI Whisper 20250625 terpasang; perintah bantuan berhasil dengan `PYTHONUTF8=1`. Transkripsi nyata, model, dan integrasinya ke aplikasi belum diverifikasi.
- Skill `cinematic-director` dan `remotion-motion-designer` sudah ada di folder skill Codex. Skill merupakan panduan bagi asisten, bukan fitur otomatis di aplikasi; ketersediaannya pada sesi Codex perlu dimuat ulang.
- Pemeriksaan npm melaporkan tiga temuan tingkat sedang dalam rantai dependensi Remotion; jangan menjalankan perbaikan paksa yang mengubah versi tanpa menguji kompatibilitas.
- Pengguna meminta Imagen untuk generasi gambar. Pemeriksaan dokumentasi sebelumnya menunjukkan Imagen tidak lagi tersedia melalui Gemini API; Google mendokumentasikan Imagen 4 pada Vertex AI, dengan kebutuhan proyek Google Cloud dan biaya, serta keterbatasan referensi tokoh pada model generasi yang diperiksa. Belum ada persetujuan memilih jalur Vertex AI dan belum ada perubahan implementasi; periksa kembali dokumentasi dan akses aktual sebelum memutuskan.

## Preferensi pembuatan desain dengan AI

Saat pengguna meminta desain gambar, gunakan skill `imagegen` dan built-in `image_gen` seperti fitur gambar di ChatGPT. Jangan memakai Python, Pillow, SVG, HTML, CSS, atau Canvas untuk menggambar desain. Jika built-in `image_gen` tidak tersedia, beri tahu pengguna; jangan beralih diam-diam ke CLI atau API. Untuk aset proyek, simpan hasil terpilih di workspace tanpa menimpa aset yang sudah ada, kecuali diminta.

Pengguna belum memberikan subjek, gaya, atau rasio untuk gambar baru yang diminta pada akhir percakapan. Permintaan menggunakan tool gambar ini belum sama dengan persetujuan mengintegrasikan tool internal ke aplikasi pengguna.

## Cara melanjutkan

1. Periksa keadaan aktual file dan pekerjaan pengguna sebelum mengubahnya; jangan menghapus atau menimpa data proyek.
2. Lanjutkan integrasi Remotion bila diminta, sambil mempertahankan kemampuan render yang ada dan menjelaskan secara jujur batas animasi dari gambar diam.
3. Uji dengan proyek nyata hanya setelah memastikan data aman; laporkan pengujian yang benar-benar dilakukan dan yang belum dilakukan.
4. Perbarui dokumen ini ketika keputusan atau status pekerjaan berubah. Riwayat chat lengkap tidak digantikan oleh ringkasan ini.

## Alur awal proyek, folder, dan ekspor ZIP

- Halaman awal meminta nama proyek dan lokasi folder, atau membuka folder/ZIP yang ada; proyek terakhir tetap dapat dilanjutkan. Proyek baru dibuat di subfolder unik pada lokasi pilihan.
- Perubahan tetap disimpan ke data aplikasi melalui `api/storage.php`, lalu disinkronkan otomatis ke folder pilihan setelah jeda 10 detik. Folder memiliki `tukang-ngonten.json` dan subfolder naskah, audio, musik, gambar, video, karakter, aset, dan lainnya. Media yang tidak berubah tidak disalin ulang. File tidak dikenal tidak ditimpa; file lama yang tidak lagi dirujuk tidak otomatis dihapus. Jika beberapa salinan proyek menunjuk ke folder yang sama, penyimpanan yang akan menimpa salinan lain ditolak; gunakan Ganti folder.
- ZIP hanya dibuat ketika pengguna memilih Ekspor ZIP. Untuk impor ZIP dari halaman awal, pengguna memilih folder tujuan dahulu. Handle folder disimpan di IndexedDB browser; data proyek dan media utama tetap disimpan melalui backend lokal. Jika izin menulis Chrome hilang atau penyimpanan gagal, status aplikasi memberi tahu pengguna; `Simpan proyek` dapat dipakai untuk memberi izin dan mencoba lagi.
- Batas yang sudah diketahui: ekspor ZIP tidak mencakup watermark/aset efek global; bagian seri yang diimpor menjadi proyek terpisah. Impor ZIP maksimal 4 GB. Cache preview suara dan transfer sementara lama dapat dibersihkan dari Riwayat.
- QA folder, pembaruan otomatis, impor dan ekspor dilakukan dengan browser serta penyimpanan simulasi; belum ada uji penuh dengan dialog folder asli dan proyek pengguna.
