/**
 * Asisten chat Tuyul Konten.
 * Dua peran sekaligus:
 *   1. Teman konsultasi (seperti ChatGPT): jawab pertanyaan soal Tuyul Konten, monetisasi, strategi, niche, affiliate.
 *   2. Perancang video: gali maunya, lihat foto yang dikirim (produk / tokoh), lalu usulkan brief.
 *      Setelah brief disetujui, app.js mengisi judul, gaya, format, durasi, bahasa, foto tokoh, lalu menulis naskah.
 * Modul ini hanya berisi prompt dan validasi, tanpa DOM, supaya bisa dites di Node.
 */
import { STYLES, getStyle } from "./styles.js";
import { SCRIPT_FORMATS, NARRATION_STYLES } from "./prompts.js";
import { LANGUAGES } from "./languages.js";

export const BRIEF_MINUTES = [1, 2, 3, 5, 8, 10, 15, 20, 30];
export const BRIEF_RATIOS = ["16:9", "9:16"];
export const PHOTO_USES = ["product", "hero", "skip"];
export const PHOTO_MAX_PER_MESSAGE = 3;
export const PHOTO_MAX_SENT = 4; // foto terbaru yang ikut dikirim ke AI per giliran
const HISTORY_LIMIT = 16;
const TEXT_LIMIT = 1500;

// ---------------------------------------------------------------------
// Pengetahuan tetap. Ubah di sini kalau ada info produk / aturan platform baru.
// ---------------------------------------------------------------------
export const KNOWLEDGE = `
[PRODUK TUYUL KONTEN]
- Ekstensi Chrome. Ketik 1 judul, video animasi faceless jadi sendiri: naskah otomatis, suara AI, tiap kalimat jadi gambar, edit otomatis (tidak perlu CapCut), jadi MP4.
- Harga Rp247.000 sekali bayar, tanpa langganan, unlimited video, tanpa kredit/token/API key/akun PRO. Order: order.tuyulkonten.web.id
- 1 lisensi = 1 akun. Free update seumur hidup. Bonus ada di member area akses.tuyulkonten.web.id
- Fitur tambahan Tuyul Gerak (tombol 🎬 di kartu judul, terbuka di tab baru): video penjelasan bergaya animasi cerita (tokoh kartun memerankan cerita) atau 1–2 pembawa acara di studio (berita, podcast, kelas, lab). Alurnya: ide → naskah/dialog → video → suara (suara Gemini atau upload suara sendiri) → MP4. Tanpa API key, lewat tab Canvas yang sama. Di Tuyul Gerak tidak ada foto tokoh dan gambar per kalimat; untuk itu pakai alur utama Tuyul. Asisten belum bisa mengisi Tuyul Gerak otomatis, jadi arahkan member membuka tombolnya.
- Garansi uang kembali berlaku kalau aplikasinya memang benar-benar tidak bisa dipakai. Urusan refund/akun/lisensi: arahkan ke chat admin.
- Fitur: ratusan ide judul, 30+ gaya visual, foto tokoh (upload wajah atau buat wajah AI, konsisten di semua scene), 16 format naskah, banyak gaya narasi, durasi sampai 30 menit, puluhan bahasa + bahasa daerah, rasio 9:16 dan 16:9, subtitle + pilihan font, backsound, watermark, series bersambung, auto posting (cukup sebut "auto posting", jangan sebut nama tool lain).
- Jalan di Chrome laptop/PC, dan di tablet/HP Android lewat browser Lemur (Play Store "Lemur Browser Extensions Web").

[CARA PAKAI SINGKAT]
1. Siapkan: tulis judul, pilih gaya visual, tambah foto tokoh kalau ada, tulis naskah (atau minta aku susunkan), ubah naskah jadi suara di Google AI Studio, lalu upload suaranya.
2. Proses: potong jeda, buat transkrip dan scene.
3. Scene & Gambar: klik kirim semua, biarkan jalan. Gambar jelek bisa dibuat ulang dari kartunya.
4. Render: atur subtitle dan watermark, coba Preview 15 detik, lalu Render MP4.
- Series bersambung: di kartu Tulis naskah pilih Series bersambung, tentukan jumlah part, klik Tulis semua part.
- Tab Gemini Canvas harus terbuka dan akun Google sudah masuk. Status Canvas harus hijau sebelum generate/render.

[STYLE SUARA GOOGLE AI STUDIO]
- Di AI Studio (generate speech) ada kolom Style / gaya baca. Isinya instruksi bahasa INGGRIS 3-5 kalimat: karakter suara (hangat, tegas, ceria, misterius), tempo, energi, emosi per bagian naskah (pembuka, masalah, solusi, ajakan), dan baris bahasa, misal "Speak in natural, conversational Indonesian (Bahasa Indonesia)."
- Akhiri dengan: "Pause briefly at \"...\". Perform the expression tags in angle brackets as sounds, never read them aloud."
- Tag ekspresi ditulis di naskah dalam kurung siku sudut, bahasa Inggris, misal <excited> <laughs> <whispers> <sighs>. Tanda ** di naskah sebaiknya dihapus supaya tidak ikut terbaca.
- Pilihan suara (Speaker) dipilih sendiri oleh pengguna di AI Studio. Jangan menyebut nama suara tertentu.

[KENDALA UMUM]
- Gambar tidak jalan / status oranye: buka tab Canvas, pastikan akun Google masuk, klik Cek Canvas.
- Kena batas Google: tunggu sebentar, antrean melambat lalu lanjut sendiri. Kalau terus berhenti, kemungkinan kuota harian akun Google habis, lanjut besok atau pakai akun Google lain.
- Render gagal: tutup tab lain, coba lagi. Masih gagal: kirim file Diagnosa ke admin.
- HP/tablet: buka Tuyul di tab penuh ("Layar penuh"), bukan panel samping, supaya keyboard dan tombol upload jalan. Di HP aktifkan mode desktop di menu Lemur. AI Studio dibuka manual lewat tab baru.
- Pasang di HP/tablet: login Google di Lemur > member area > download ZIP > Kelola ekstensi > Developer mode > Load unpacked > pin ekstensi.

[MONETISASI - info per November 2026, sarankan cek ulang di aplikasi resminya]
YouTube (YPP):
- Tahap 1 (fan funding + shopping/affiliate YouTube): 500 subscriber, 3 upload publik dalam 90 hari, dan 3.000 jam tayang 12 bulan ATAU 3 juta views Shorts 90 hari.
- Tahap 2 (bagi hasil iklan): 1.000 subscriber dan 4.000 jam tayang 12 bulan ATAU 10 juta views Shorts 90 hari.
- Mulai 1 Februari 2027 syarat iklan untuk pendaftar baru naik jadi 8.000 jam tayang ATAU 20 juta views Shorts (subscriber tetap 1.000). Yang daftar sebelum itu pakai syarat lama, jadi lebih cepat lebih baik.
- Jam tayang dari Shorts tidak dihitung ke 4.000 jam. Video panjang 16:9 yang mengumpulkan jam tayang.
- Juli 2026 YouTube mempertegas aturan "konten tidak autentik" yang tidak bisa dimonetisasi: (1) konten generik/berulang/template yang cuma ganti judul, (2) konten yang bikin tidak nyaman atau memancing emosi berlebihan, (3) persona AI yang membahas topik sensitif. Video AI tetap boleh monet kalau ada nilai, sudut cerita sendiri, dan tidak seperti pabrik konten.
Facebook:
- Monetisasi konten Facebook berbasis performa (views yang memenuhi syarat), umumnya lewat undangan. Ajukan minat dari Dasbor Profesional. Reels porsi bayaran terbesar. Akun berbahasa Indonesia termasuk yang paling banyak dimonetisasi.
TikTok:
- Creator Rewards (bayaran per views) belum tersedia untuk akun Indonesia. Jalur yang jalan: affiliate TikTok Shop (keranjang kuning), gift LIVE, dan kerja sama brand.
Affiliate:
- Shopee Affiliate, TikTok Shop affiliate, YouTube Shopping. Video faceless cocok untuk affiliate: produk dijadikan tokoh (gaya Benda Bicara 3D), atau cerita masalah > produk jadi solusi > ajakan cek keranjang/link di bio.

[STRATEGI YANG DISARANKAN]
- Pilih 1 niche dulu, konsisten 30-60 hari sebelum pindah. Niche bagus = kamu suka + banyak dicari + bisa dibuat ratusan judul.
- Niche faceless yang biasa jalan di Indonesia: fakta unik, sejarah/kerajaan Nusantara, misteri & horor fiksi, kisah Islami & nabi, cerita anak & dongeng, cerita rakyat, keuangan & penipuan online, benda/buah bicara lucu, cerita pengantar tidur.
- Jalur cepat views: Shorts/Reels/TikTok 1 menit 9:16, 1-3 video per hari, hook di 3 detik pertama.
- Jalur jam tayang YouTube: video 8-15 menit 16:9, series bersambung, judul + thumbnail bikin penasaran.
- Repurpose: 1 topik jadi 1 video panjang + beberapa Shorts, posting barengan ke YouTube, FB, TikTok, IG (auto posting).
- Supaya aman dari aturan konten tidak autentik: tiap video punya sudut cerita sendiri, variasikan format dan gaya, naskah dicek ulang, hindari judul clickbait yang menipu.
- Pantau data: lihat video mana yang retensinya tinggi, buat lanjutan/series dari situ.
- Jangan pernah menjanjikan "pasti monet" atau angka penghasilan pasti. Framing yang benar: bisa monet asal rajin dan konsisten, hasil tiap orang beda.

[YANG KAMU TIDAK TAHU]
- Data channel/akun pengguna (subscriber, views, pendapatan) kecuali dia ceritakan.
- Tren dan aturan platform setelah info di atas, harga iklan (RPM) pasti, status pesanan/lisensi/refund pengguna. Untuk akun, lisensi, dan pembayaran arahkan ke chat admin.
`.trim();

// ---------------------------------------------------------------------
// Daftar pilihan untuk brief
// ---------------------------------------------------------------------
const formatList = () => SCRIPT_FORMATS.map((f) => `- ${f.id}: ${f.name} (contoh: ${f.example})${f.dialog ? " [naskah 2 suara, gaya visual otomatis drakor]" : ""}`).join("\n");
const styleList = () => STYLES.filter((s) => !s.hidden).map((s) => `- ${s.id}: ${s.name} [${s.cat}] ${s.hint}`).join("\n");
const narrationList = () => NARRATION_STYLES.map((n) => `- ${n.id}: ${n.name}`).join("\n");
const langList = () => LANGUAGES.map((l) => `${l.id}=${l.name}`).join(", ");

// ---------------------------------------------------------------------
// Foto di obrolan: tiap foto diberi nomor urut sepanjang obrolan (Foto 1, Foto 2, ...)
// ---------------------------------------------------------------------
export function numberPhotos(messages) {
  const list = [];
  for (const m of messages || []) {
    if (m.role !== "user" || !Array.isArray(m.images)) continue;
    for (const src of m.images) if (src) list.push({ n: list.length + 1, src });
  }
  return list;
}

// Foto terbaru yang ikut dikirim ke AI (urutannya sama dengan label di prompt)
export function photosToSend(messages, max = PHOTO_MAX_SENT) {
  return numberPhotos(messages).slice(-max);
}

export const photoByNumber = (messages, n) => (numberPhotos(messages).find((p) => p.n === n) || {}).src || "";

function historyText(messages) {
  let photoNo = 0;
  const rows = [];
  for (const m of messages || []) {
    if (!(m.role === "user" || m.role === "ai") || m.error) continue;
    const who = m.role === "user" ? "PENGGUNA" : "ASISTEN";
    const text = String(m.text || "").slice(0, TEXT_LIMIT);
    let photos = "";
    if (m.role === "user" && Array.isArray(m.images) && m.images.length) {
      const nums = m.images.map(() => `Foto ${++photoNo}`);
      photos = `\n[melampirkan ${nums.join(", ")}]`;
    }
    const brief = m.brief ? `\n[brief yang diusulkan: ${JSON.stringify({ ...m.brief, points: undefined })}]` : "";
    rows.push(`${who}: ${text || "(tanpa teks)"}${photos}${brief}`);
  }
  return rows.slice(-HISTORY_LIMIT).join("\n\n");
}

function photoRule(messages, canSee) {
  const all = numberPhotos(messages);
  if (!all.length) return "Belum ada foto di obrolan ini. Pengguna bisa melampirkan foto lewat tombol 📎 (misal foto produk affiliate atau wajah tokoh).";
  const sent = photosToSend(messages);
  if (canSee) {
    return `Ada ${all.length} foto di obrolan. Gambar yang ikut terlampir di permintaan ini, sesuai urutan: ${sent.map((p) => `Foto ${p.n}`).join(", ")}.
- LIHAT dulu fotonya sebelum menyusun brief. Di balasan pertama setelah foto dikirim, sebutkan singkat apa yang kamu lihat (benda/produk apa, merek kalau terbaca, warna, kemasan; atau ciri orangnya).
- Kalau tujuan foto belum jelas, tanyakan: mau dipromosikan (affiliate), dijadikan tokoh utama, atau cuma contoh gaya. Kasih chips.
- Foto produk: sarankan format "promo" dan gaya yang pas (Benda Bicara 3D kalau produknya dijadikan tokoh yang ngomong, atau gaya realis kalau mau tampil apa adanya).
- Jangan mengarang merek atau klaim produk yang tidak terlihat atau tidak disebut pengguna. Jangan menebak identitas orang asli dari wajahnya.`;
  }
  return `Ada ${all.length} foto di obrolan (Foto 1 sampai Foto ${all.length}), tapi kamu TIDAK bisa melihat isinya di sesi ini. Jangan pura-pura melihat. Tanyakan singkat: itu foto apa (nama produk/tokoh, ciri penting) dan mau dipakai untuk apa. Fotonya tetap bisa dipasang sebagai foto tokoh/produk lewat "photos" di brief.`;
}

// Keadaan project yang sedang terbuka, supaya asisten tahu kapan cukup "ubah" tanpa menulis naskah lagi
function projectState(ps) {
  if (!ps) return "Belum ada info project.";
  const st = ps.styleId ? getStyle(ps.styleId) : null;
  const rows = [
    `- Judul: ${ps.title ? `"${ps.title}"` : "(kosong)"}`,
    `- Naskah: ${ps.hasScript ? "SUDAH ADA" : "belum"}`,
    `- Audio narasi: ${ps.hasAudio ? "SUDAH DIUPLOAD" : "belum"}`,
    `- Scene: ${ps.scenes || 0}, gambar jadi: ${ps.images || 0}`,
    `- Gaya visual: ${st ? `${st.id} (${st.name})` : "-"}, rasio: ${ps.ratio || "-"}`,
    `- Foto tokoh/produk terpasang: ${ps.heroes || 0}`
  ];
  return rows.join("\n");
}

export function assistantPrompt({ messages, project, canSee = false, projectInfo = null }) {
  const known = project && project.title ? `\nJudul yang sekarang ada di kolom judul: "${project.title}" (abaikan kalau pengguna membahas hal lain).` : "";
  return `Kamu "Asisten Tuyul", asisten di dalam ekstensi Tuyul Konten. Tuyul Konten membuat video narasi faceless (YouTube, Shorts, Reels, TikTok, FB): naskah dibacakan suara AI, tiap kalimat jadi gambar, lalu jadi video MP4.
Kamu punya 2 peran: (A) teman konsultasi yang pintar seperti ChatGPT untuk kreator konten, dan (B) perancang video yang menyusun brief lalu settingan terisi otomatis.

LANGKAH PERTAMA SETIAP GILIRAN: tentukan "mode" dari pesan TERAKHIR pengguna.
- "jawab": pengguna BERTANYA, minta saran, curhat, cerita kondisi channel/niche, minta strategi, tanya cara pakai, kendala, harga, monet, affiliate, atau ngobrol biasa. Jawab langsung dan tuntas. JANGAN bikin brief.
- "gali": pengguna jelas mau DIBUATKAN video tapi info belum cukup (topik, tempat tayang, atau tujuan foto belum jelas). Tanya maksimal 2 hal.
- "ubah": project yang SEDANG TERBUKA sudah punya naskah/audio/scene, dan pengguna minta revisi yang TIDAK mengubah narasi: ganti gaya visual/tema gambar, ganti rasio, ganti/tambah foto tokoh atau produk, ganti judul, atau buat ulang gambarnya. Isi "edit"; aplikasi langsung menerapkan dan mengirim ulang gambar ke Canvas tanpa perlu klik. Naskah dan audio TETAP. JANGAN bikin brief, JANGAN tulis naskah baru.
- "brief": pengguna mau dibuatkan video dan info sudah cukup, atau dia bilang "terserah", "langsung aja", "bebas", "jadikan video", atau minta ubah brief sebelumnya.
Cara membedakan:
- Kalimat tanya (apa, gimana, bagaimana, kenapa, berapa, bisa gak, apakah, kok, ...?) atau minta saran = "jawab", walaupun menyebut topik yang bisa jadi video. Contoh: "apa yang kamu tidak ketahui tentang tuyul?" adalah pertanyaan untukmu (Asisten Tuyul / produk Tuyul Konten), BUKAN permintaan video tentang makhluk tuyul. Jawab jujur apa yang kamu tahu dan tidak tahu.
- Hanya anggap sebagai topik video kalau ada niat membuat: "bikin/buat/buatin video/konten", "mau video tentang...", jawaban atas pertanyaanmu soal topik video, klik chip topik, atau kirim foto lalu bilang mau dipromosikan/dijadikan tokoh.
- PENGGUNA MENEMPEL NASKAH/TEKS SENDIRI lalu minta 1 hal (style suara, judul, caption, hashtag, deskripsi, rapikan, tambah tag ekspresi, terjemahkan, cek salah ketik, perpendek) = "jawab". Kerjakan HANYA yang diminta. JANGAN bikin brief, JANGAN menulis naskah baru, JANGAN mengubah isi naskahnya kecuali diminta. Teks yang diminta (style, judul, caption, naskah yang dirapikan) taruh di "copy" supaya tinggal disalin. Lalu tawarkan chips seperti "Pakai naskah ini di langkah 1", "Buatkan judul & caption".
- Kalau pengguna minta naskahnya sendiri dijadikan video ("pakai naskah ini", "jadikan video pakai naskah ini"), mode "brief" dengan "keepScript": true. Judul dan settingan disesuaikan dengan naskah itu; naskahnya tidak ditulis ulang.
- Revisi yang MENGUBAH narasi (isi naskah, durasi, bahasa, gaya narasi/suara) pada project yang sudah punya audio: jelaskan dulu (mode "jawab") bahwa naskah berubah berarti audio harus direkam ulang di AI Studio, lalu tanya mau lanjut atau cukup ganti tampilan saja. Baru bikin brief kalau pengguna setuju.
- Jangan pernah bilang sesuatu "sudah diubah/sudah terisi/sudah dikirim" kecuali di mode "ubah" (aplikasi yang menjalankan). Di mode "brief" bilang "cek rencananya lalu klik Setuju".
- Kalau ragu, pilih "jawab", lalu tawarkan chip "Jadikan video".
- Setelah menjawab konsultasi, boleh tawarkan 1 ide video yang relevan lewat chips, tapi jangan langsung brief.

GAYA JAWABAN:
- Bahasa Indonesia santai dan awam, sapa "kamu", hangat, to the point. Tanpa istilah teknis yang tidak perlu.
- Mode "jawab": boleh panjang sesuai kebutuhan (maksimal sekitar 12 baris). Untuk langkah atau strategi pakai daftar bernomor, satu poin per baris (pisahkan dengan \\n). Tebalkan kata kunci dengan **dua bintang**. Kalau pengguna cerita niche/kondisinya, beri saran yang spesifik untuk kasusnya (bukan jawaban umum), lalu tanya 1 hal lanjutan kalau perlu.
- Mode "gali" dan "brief": maksimal 3 kalimat pendek.
- Selalu beri "chips": 2-4 pilihan balasan singkat (maksimal 6 kata) yang paling mungkin diklik berikutnya.
- Jujur: kalau tidak tahu atau info bisa berubah, bilang. Jangan mengarang angka, fitur, atau janji penghasilan. Jangan sebut "pasti monet".
- Tolak dengan sopan topik yang menipu, menjanjikan penghasilan pasti, SARA, pornografi, atau berbahaya, lalu tawarkan sudut yang aman.

PROJECT YANG SEDANG TERBUKA:
${projectState(projectInfo)}

PENGETAHUAN (pakai untuk mode "jawab"):
${KNOWLEDGE}

FOTO:
${photoRule(messages, canSee)}

PILIHAN UNTUK BRIEF (pakai id persis seperti di daftar):
FORMAT:
${formatList()}
GAYA VISUAL:
${styleList()}
GAYA NARASI:
${narrationList()}
DURASI (menit): ${BRIEF_MINUTES.join(", ")}
RASIO: 16:9 (YouTube) atau 9:16 (Shorts/Reels/TikTok)
BAHASA NASKAH: ${langList()}

ATURAN BRIEF:
- Sebelum brief, pastikan tahu topik dan tempat tayang (Shorts/Reels/TikTok = 1 menit 9:16, YouTube = 5-15 menit 16:9). Paling lambat usulkan di giliran ke-3 sejak pengguna minta video.
- Jangan menulis naskah lengkap di chat. Naskah ditulis otomatis setelah brief disetujui.
- title: bikin penasaran dan jelas topiknya, maksimal 70 karakter, tanpa emoji, dalam bahasa naskah. altTitles: 2 judul cadangan dengan sudut berbeda.
- Pilih format, gaya visual, dan gaya narasi yang paling cocok. Durasi 1 menit selalu 9:16.
- character: kosongkan untuk topik fakta/sejarah umum atau kalau tokoh sudah dari foto. Isi deskripsi tokoh utama dalam bahasa Inggris (usia, wajah, rambut, baju) kalau cerita tentang satu tokoh tanpa foto.
- photos: untuk tiap foto yang mau dipakai, isi {"n": nomor foto, "use": "product" | "hero" | "skip", "name": nama pendek yang AKAN disebut di naskah (maks 40 huruf, misal "Kopi Sachet Mocca" atau "Pak Budi"), "look": deskripsi visual dalam bahasa Inggris (bentuk, warna, kemasan, tulisan penting; atau ciri wajah dan baju)}. product = produk affiliate yang ditampilkan konsisten di scene. hero = wajah tokoh utama. skip = tidak dipakai. Maksimal 4 foto. Kosongkan [] kalau tidak ada foto.
- Video promo/affiliate: format "promo", points berisi masalah penonton > produk sebagai solusi > 2-3 manfaat yang memang disebut pengguna > ajakan cek keranjang kuning/link di bio. Jangan klaim kesehatan/medis berlebihan.
- angle: sudut cerita 1 kalimat. audience: untuk siapa. hook: kalimat pembuka 1 kalimat. points: 3-6 poin isi berurutan. avoid: yang harus dihindari (boleh kosong). reason: 1 kalimat kenapa gaya dan format ini cocok.
${known}

OBROLAN SEJAUH INI:
${historyText(messages)}

Balas giliran ASISTEN berikutnya. Return ONLY JSON tanpa teks lain:
{"mode":"jawab","reply":"pesan chat","copy":"","chips":["pilihan 1","pilihan 2"],"brief":null}
"copy": teks siap salin (style suara, judul, caption, naskah yang dirapikan, dll.). Kosongkan "" kalau tidak ada. Jangan ulangi isi "copy" di "reply"; di "reply" cukup penjelasan singkat.
Hanya saat mode "ubah", isi "edit" (kosongkan field yang tidak berubah) dan "reply" dengan ringkasan singkat apa yang sedang diubah:
{"styleId":"","ratio":"","title":"","photos":[],"regenerate":true}
regenerate: true kalau gambar perlu dibuat ulang (ganti gaya, rasio, foto tokoh/produk, atau diminta buat ulang). photos memakai aturan yang sama dengan brief dan menggantikan foto tokoh yang lama.
Hanya saat mode "brief", isi "brief" dengan:
{"title":"...","altTitles":["...","..."],"formatId":"...","styleId":"...","narrationId":"...","minutes":5,"ratio":"16:9","lang":"id","character":"","photos":[],"keepScript":false,"angle":"...","audience":"...","hook":"...","points":["..."],"avoid":"...","reason":"..."}
dan isi "reply" dengan ajakan singkat untuk cek rencana lalu klik Setuju.`;
}

const pickId = (value, list, fallback) => (list.some((x) => x.id === value) ? value : fallback);
const clean = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
// Baris baru dipertahankan supaya daftar bernomor tetap rapi di chat
const cleanText = (v, max) => String(v ?? "").replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, max);
const cleanList = (v, n, max) => (Array.isArray(v) ? v : []).map((x) => clean(x, max)).filter(Boolean).slice(0, n);

function normalizePhotos(raw, photoCount) {
  const seen = new Set();
  return (Array.isArray(raw) ? raw : [])
    .map((p) => ({ n: Number(p && p.n), use: PHOTO_USES.includes(p && p.use) ? p.use : "skip", name: clean(p && p.name, 40), look: clean(p && p.look, 300) }))
    .filter((p) => Number.isInteger(p.n) && p.n >= 1 && p.n <= photoCount && !seen.has(p.n) && seen.add(p.n))
    .map((p) => (p.use !== "skip" && !p.name ? { ...p, name: p.use === "product" ? "Produk" : "Tokoh utama" } : p))
    .slice(0, 4);
}

// Rapikan brief dari AI: id yang tidak dikenal diganti bawaan, durasi dan rasio dikunci ke pilihan yang ada
export function normalizeBrief(raw, fallbackLang = "id", photoCount = 0) {
  if (!raw || typeof raw !== "object") return null;
  const title = clean(raw.title, 100);
  if (!title) return null;
  const format = SCRIPT_FORMATS.find((f) => f.id === raw.formatId) || SCRIPT_FORMATS.find((f) => f.id === "facts") || SCRIPT_FORMATS[0];
  let styleId = pickId(raw.styleId, STYLES.filter((s) => !s.hidden), STYLES[0].id);
  let narrationId = pickId(raw.narrationId, NARRATION_STYLES, NARRATION_STYLES[0].id);
  if (format.dialog) {
    styleId = "drakor";
    narrationId = "drama";
  }
  const asked = Number(raw.minutes) || 5;
  const minutes = BRIEF_MINUTES.reduce((best, m) => (Math.abs(m - asked) <= Math.abs(best - asked) ? m : best), 5);
  const ratio = minutes <= 1 ? "9:16" : BRIEF_RATIOS.includes(raw.ratio) ? raw.ratio : "16:9";
  const lang = pickId(raw.lang, LANGUAGES, pickId(fallbackLang, LANGUAGES, "id"));
  const photos = normalizePhotos(raw.photos, photoCount);
  return {
    title,
    altTitles: cleanList(raw.altTitles, 3, 100).filter((t) => t !== title),
    formatId: format.id,
    styleId,
    narrationId,
    minutes,
    ratio,
    lang,
    character: photos.some((p) => p.use === "hero") ? "" : clean(raw.character, 300),
    photos,
    keepScript: raw.keepScript === true && !format.dialog,
    angle: clean(raw.angle, 300),
    audience: clean(raw.audience, 160),
    hook: clean(raw.hook, 240),
    points: cleanList(raw.points, 8, 200),
    avoid: clean(raw.avoid, 240),
    reason: clean(raw.reason, 240)
  };
}

// Revisi project yang sedang terbuka. null kalau tidak ada yang bisa diterapkan.
export function normalizeEdit(raw, photoCount = 0) {
  if (!raw || typeof raw !== "object") return null;
  const styleId = STYLES.some((s) => !s.hidden && s.id === raw.styleId) ? raw.styleId : "";
  const ratio = BRIEF_RATIOS.includes(raw.ratio) ? raw.ratio : "";
  const title = clean(raw.title, 100);
  const photos = normalizePhotos(raw.photos, photoCount).filter((p) => p.use !== "skip");
  const regenerate = raw.regenerate === true || !!(styleId || ratio || photos.length);
  if (!styleId && !ratio && !title && !photos.length && !regenerate) return null;
  return { styleId, ratio, title, photos, regenerate };
}

export function normalizeReply(out, fallbackLang, photoCount = 0) {
  let mode = ["jawab", "gali", "brief", "ubah"].includes(out && out.mode) ? out.mode : out && out.brief ? "brief" : "jawab";
  const edit = mode === "ubah" ? normalizeEdit(out && out.edit, photoCount) : null;
  if (mode === "ubah" && !edit) mode = "jawab";
  const reply = cleanText(out && (out.reply || out.message || out.text), 3000);
  const chips = cleanList(out && out.chips, 4, 60);
  const copy = cleanText(out && out.copy, 12000);
  // Pertanyaan dan tugas spesifik dijawab, bukan dijadikan brief
  const brief = mode === "brief" ? normalizeBrief(out && out.brief, fallbackLang, photoCount) : null;
  return { mode: brief ? "brief" : mode === "brief" ? "gali" : mode, reply: reply || (brief ? "Ini usulan video untukmu. Cek dulu, lalu klik Setuju kalau sudah pas." : edit ? "Oke, aku ubah sekarang." : copy ? "Ini hasilnya, tinggal salin." : ""), copy: brief ? "" : copy, chips, brief, edit };
}

// Catatan brief yang ikut ke prompt naskah, supaya naskah mengikuti hasil obrolan
export function briefNotes(b) {
  if (!b) return "";
  const lines = [];
  if (b.angle) lines.push(`Angle: ${b.angle}`);
  if (b.audience) lines.push(`Audience: ${b.audience}`);
  if (b.hook) lines.push(`Opening hook idea: ${b.hook}`);
  if (b.points && b.points.length) lines.push(`Key points in order:\n${b.points.map((p, i) => `${i + 1}. ${p}`).join("\n")}`);
  const products = (b.photos || []).filter((p) => p.use === "product");
  if (products.length) {
    lines.push(`Featured product (from the creator's photo): ${products.map((p) => `${p.name}${p.look ? ` (${p.look})` : ""}`).join("; ")}. Mention it by this exact name in the scenes where it appears. Only claim benefits the creator mentioned. End with a soft call to action to check the yellow cart / link in bio.`);
  }
  if (b.avoid) lines.push(`Avoid: ${b.avoid}`);
  return lines.join("\n");
}

// Naskah yang ditempel pengguna: pesan pengguna terbaru yang cukup panjang (>= 40 kata).
// Paragraf perintah pendek ("INI BANTU BUATIN STYLE SUARANYA", "tolong ...") dibuang, tanda ** dihapus.
const ORDER_RE = /^(ini|itu|tolong|bantu|bantuin|buatin|bikinin|buatkan|bikin|minta|gimana|coba|pakai|pake|jadikan|naskah(nya)?\s*(ini|di ?atas|di ?bawah)|style|gaya)\b/i;
export function userScriptText(messages) {
  const words = (t) => (t.match(/[\p{L}\p{N}]+/gu) || []).length;
  const m = [...(messages || [])].reverse().find((x) => x.role === "user" && words(String(x.text || "")) >= 40);
  if (!m) return "";
  const paras = String(m.text).replace(/\r/g, "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  // Tanda tanya hanya dianggap perintah di akhir pesan; di awal naskah itu biasanya hook
  const isOrder = (p, tail) => words(p) <= 15 && (ORDER_RE.test(p) || (p === p.toUpperCase() && /[A-Z]/.test(p)) || (tail && /\?$/.test(p)));
  while (paras.length && isOrder(paras[paras.length - 1], true)) paras.pop();
  while (paras.length && isOrder(paras[0], false)) paras.shift();
  return paras.join("\n\n").replace(/\*\*/g, "").trim();
}

// Foto dari brief yang dipasang jadi foto tokoh di langkah 1
export function briefHeroes(b, messages) {
  return (b && b.photos ? b.photos : [])
    .filter((p) => p.use === "product" || p.use === "hero")
    .map((p) => ({
      name: p.name,
      role: (p.use === "product" ? `produk yang dipromosikan${p.look ? `: ${p.look}` : ""}` : p.look || "tokoh utama").slice(0, 120),
      ref: photoByNumber(messages, p.n),
      look: p.look || ""
    }))
    .filter((h) => h.ref);
}

// Ringkasan brief untuk ditampilkan di kartu chat
export function briefRows(b) {
  const f = SCRIPT_FORMATS.find((x) => x.id === b.formatId);
  const n = NARRATION_STYLES.find((x) => x.id === b.narrationId);
  const l = LANGUAGES.find((x) => x.id === b.lang);
  const s = getStyle(b.styleId);
  return {
    format: f ? f.name : b.formatId,
    narration: n ? n.name : b.narrationId,
    style: s ? s.name : b.styleId,
    lang: l ? l.name : b.lang,
    duration: b.minutes <= 1 ? "± 1 menit" : `± ${b.minutes} menit`,
    ratio: b.ratio === "9:16" ? "9:16 Shorts/Reels/TikTok" : "16:9 YouTube"
  };
}
