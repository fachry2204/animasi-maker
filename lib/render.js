/**
 * Render MP4 langsung di browser (WebCodecs lewat Mediabunny).
 * Gambar scene diberi gerak zoom/geser pelan dan crossfade, kartu teks digambar di canvas.
 * Hasil ditulis bertahap ke file pilihan pengguna, jadi video 15 menit tidak menghabiskan RAM.
 */
import { drawWatermark } from "./watermark.js";
import { splitWords, joinWords } from "./languages.js";
import {
  Output, Mp4OutputFormat, BufferTarget, StreamTarget, CanvasSource, AudioBufferSource,
  getFirstEncodableVideoCodec, getFirstEncodableAudioCodec
} from "../vendor/mediabunny.min.mjs";
import { createFx, sceneWords } from "./effects.js";
import { drawSubtitles, normSub } from "./subtitle.js";
import { motionCamera } from "../vendor/motion-runtime.mjs";

const FADE = 0.25;

function coverRect(iw, ih, w, h) {
  const s = Math.max(w / iw, h / ih);
  return { dw: iw * s, dh: ih * s };
}

// Gerakan dihitung per frame agar preview dan render menghasilkan posisi yang sama.
function motion(n, p) { return motionCamera(n, p, 30); }

function layeredCamera(n, p, fps, director) {
  const movement = motionCamera(n, p, fps);
  if (!director) return movement;
  return { ...director, z: Math.max(director.z, movement.z), x: director.x + movement.x * 0.2, y: director.y + movement.y * 0.2 };
}

// cam: gerak dari efek otomatis { z, x, y, rot } (null = gerak bawaan)
function drawImageScene(ctx, bmp, n, p, W, H, punch = 1, cam = null) {
  const { dw, dh } = coverRect(bmp.width, bmp.height, W, H);
  const m = cam || motion(n, p);
  const w = dw * m.z * punch;
  const h = dh * m.z * punch;
  if (m.rot) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(m.rot);
    ctx.drawImage(bmp, -w / 2 + m.x * W, -h / 2 + m.y * H, w, h);
    ctx.restore();
  } else ctx.drawImage(bmp, (W - w) / 2 + m.x * W, (H - h) / 2 + m.y * H, w, h);
}

function wrap(ctx, text, maxW) {
  const words = splitWords(text);
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = joinWords([line, w]);
    if (ctx.measureText(t).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function drawTextCard(ctx, text, card, p, W, H) {
  ctx.fillStyle = card.bg;
  ctx.fillRect(0, 0, W, H);
  const pop = 0.92 + 0.08 * Math.min(1, p * 5);
  let size = Math.round(Math.min(W, H) * (String(text).length > 14 ? 0.11 : 0.15));
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(pop, pop);
  ctx.fillStyle = card.ink;
  ctx.font = `700 ${size}px ${card.font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let lines = wrap(ctx, text, W * 0.8);
  // Satu kata panjang tidak bisa dipecah: hurufnya dikecilkan sampai muat
  while (size > 14 && (Math.max(...lines.map((l) => ctx.measureText(l).width)) > W * 0.8 || lines.length * size * 1.15 > H * 0.8)) {
    size = Math.floor(size * 0.93);
    ctx.font = `700 ${size}px ${card.font}`;
    lines = wrap(ctx, text, W * 0.8);
  }
  lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.15));
  ctx.restore();
}

/**
 * opts: { scenes, audio (AudioBuffer atau fxAudioStream dari lib/effects.js), getBitmap(scene) -> Promise<ImageBitmap>, textCard,
 *         width, height, fps, subtitles, fileHandle?, onProgress(p), signal,
 *         intro?: { bitmap (ImageBitmap), seconds },  -> thumbnail tampil di detik awal, audio tetap jalan
 *         fx?: efek otomatis (lib/effects.js DEFAULT_FX); kosong / fx.on false = render seperti biasa,
 *         theme?: id tema dari lib/director.js (warna aksen), lang?: "id" | "en" (teks ajakan follow),
 *         assets?: aset Flow { stickers, light, particle, matte } (lib/assets.js),
 *         watermark?: { wm, logo } dari lib/watermark.js (logo ImageBitmap ditutup setelah render),
 *         onRetry?(pesan): render gagal, diulang dengan setelan lain,
 *         onAttempt?(info): hasil tiap percobaan untuk file Diagnosa,
 *         onAudioProgress?(0..1): audio dicampur + di-encode sebelum gambar pertama,
 *         onBrokenImages?([n]): scene yang gambarnya rusak lalu diganti kartu teks }
 * Mengembalikan Blob bila tanpa fileHandle, atau null bila sudah ditulis ke file.
 */
export async function renderMp4(opts) {
  // Gambar yang gagal dibuka tidak lagi menghentikan render: scene itu digambar sebagai kartu teks
  const broken = new Set();
  const getBitmap = (sc) => Promise.resolve()
    .then(() => opts.getBitmap(sc))
    .catch((e) => {
      console.warn(`[Tuyul v2] Gambar scene #${sc.n} rusak, diganti kartu teks:`, e);
      broken.add(sc.n);
      return null;
    });
  let lastErr = null;
  let lastKind = "";
  try {
    for (let i = 0; i < RENDER_ATTEMPTS.length; i++) {
      const a = RENDER_ATTEMPTS[i];
      let { width: W, height: H } = opts;
      if (a.maxShort) {
        const short = Math.min(W, H);
        if (short <= a.maxShort) continue;
        W = Math.round((W * a.maxShort) / short / 2) * 2;
        H = Math.round((H * a.maxShort) / short / 2) * 2;
      }
      if (lastErr && opts.onRetry) opts.onRetry(RETRY_NOTE[lastKind](a));
      const track = { progress: 0 };
      const started = Date.now();
      const report = (extra) => { if (opts.onAttempt) opts.onAttempt({ width: W, height: H, hw: a.hw, progress: Math.round(track.progress * 100), seconds: Math.round((Date.now() - started) / 1000), ...extra }); };
      try {
        const out = await renderOnce({ ...opts, width: W, height: H, getBitmap, track }, a.hw);
        report({ ok: true });
        if (broken.size && opts.onBrokenImages) opts.onBrokenImages([...broken].sort((x, y) => x - y));
        return out;
      } catch (e) {
        if (opts.signal && opts.signal.aborted) throw e;
        lastKind = errorKind(e);
        report({ ok: false, kind: lastKind, name: e && e.name, message: e && e.message });
        console.warn(`[Tuyul v2] Render percobaan ${i + 1} gagal (${W}x${H}, ${a.hw}, ${lastKind}):`, e);
        lastErr = e;
        if (lastKind === "file") break;
        // Memori penuh tidak tertolong encoder lain: langsung turun ke resolusi rendah
        if (lastKind === "memory") while (i + 1 < RENDER_ATTEMPTS.length && !RENDER_ATTEMPTS[i + 1].maxShort) i++;
      }
    }
    throw new Error(`Render gagal: ${lastErr && lastErr.message}. ${FAIL_TIP[lastKind] || FAIL_TIP.other}`);
  } finally {
    const { intro } = opts;
    if (intro && intro.bitmap) intro.bitmap.close();
    if (opts.watermark && opts.watermark.logo && opts.watermark.logo.close) opts.watermark.logo.close();
    const A = opts.assets;
    if (A) for (const b of [A.light, A.particle, A.matte, ...Object.values(A.stickers || {})]) if (b) b.close();
  }
}

// Urutan percobaan. Encoder kartu grafis di sebagian laptop Windows mengaku sanggup lalu gagal
// di tengah render (sering di 1080x1920), jadi ulang pakai encoder software, lalu turun ke 720p.
const RENDER_ATTEMPTS = [
  { hw: "no-preference" },
  { hw: "prefer-software" },
  { hw: "prefer-software", maxShort: 720 }
];
const retryTarget = (a) => (a.maxShort ? `di ${a.maxShort}p` : "pakai encoder software");
const RETRY_NOTE = {
  encoder: (a) => `Encoder video gagal. Mengulang render ${retryTarget(a)}…`,
  memory: (a) => `Memori laptop penuh. Mengulang render ${retryTarget(a)}…`,
  other: (a) => `Render terhenti. Mengulang ${retryTarget(a)}…`
};
const FAIL_TIP = {
  file: "File video tidak bisa ditulis: pastikan disk masih lega dan file itu tidak sedang dibuka aplikasi lain, lalu render lagi.",
  memory: "Memori laptop penuh: tutup Chrome sepenuhnya, buka lagi hanya halaman ini tanpa tab lain, lalu render lagi.",
  encoder: "Encoder video di laptop ini gagal: perbarui Chrome, lalu coba resolusi 720p.",
  other: "Tutup tab lain lalu coba lagi, atau pakai Chrome versi terbaru."
};

function errorKind(e) {
  if (e && e.tkKind) return e.tkKind;
  const t = `${e && e.name} ${e && e.message}`;
  if (/createBuffer|allocation failed|out of memory|memory/i.test(t)) return "memory";
  if (/encod|codec/i.test(t)) return "encoder";
  return "other";
}

const fileError = (e) => { try { e.tkKind = "file"; } catch { /* objek error beku: tetap dilempar apa adanya */ } return e; };

// Penulisan lewat pembungkus supaya render gagal atau dibatalkan tidak meninggalkan MP4 setengah jadi
function fileStream(fw) {
  const s = { failed: false };
  s.stream = new WritableStream({
    write: (chunk) => fw.write(chunk).catch((e) => { throw fileError(e); }),
    close: () => (s.failed ? fw.abort() : fw.close()).catch((e) => { throw fileError(e); }),
    abort: () => fw.abort().catch(() => {})
  });
  return s;
}

// Audio dikirim per potongan; AudioBuffer biasa cukup satu kali
async function* audioPieces(audio) {
  if (typeof audio.chunks === "function") yield* audio.chunks();
  else yield audio;
}

async function renderOnce(opts, hw) {
  const { scenes, audio, getBitmap, textCard, width: W, height: H, fps = 30, subtitles, fileHandle, onProgress, signal, intro } = opts;
  const subStyle = normSub(opts.subtitleStyle);
  const fxOn = opts.fx && opts.fx.on ? opts.fx : null;
  const fx = fxOn ? createFx(W, H, fxOn, opts.theme, opts.assets) : null;
  const videoCodec = await getFirstEncodableVideoCodec(["avc", "vp9", "av1"], { width: W, height: H, hardwareAcceleration: hw });
  const audioCodec = await getFirstEncodableAudioCodec(["aac", "opus"], { numberOfChannels: audio.numberOfChannels, sampleRate: audio.sampleRate });
  if (!videoCodec) throw new Error("Browser ini tidak bisa encode video. Pakai Chrome versi terbaru di laptop/PC.");

  let file = null;
  let target;
  if (fileHandle) {
    file = fileStream(await fileHandle.createWritable().catch((e) => { throw fileError(e); }));
    target = new StreamTarget(file.stream, { chunked: true });
  } else {
    target = new BufferTarget();
  }
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: fileHandle ? false : "in-memory" }), target });

  const canvas = new OffscreenCanvas(W, H);
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) {
    if (file) await file.stream.abort().catch(() => {});
    throw new Error("Out of memory: kanvas video tidak bisa dibuat.");
  }
  // 2 lapisan untuk transisi efek otomatis (scene lama + scene baru digambar terpisah lalu digabung)
  const layers = fx ? [new OffscreenCanvas(W, H), new OffscreenCanvas(W, H)].map((c) => c.getContext("2d", { alpha: false })) : null;
  const video = new CanvasSource(canvas, { codec: videoCodec, bitrate: Math.round(W * H * 2.2), keyFrameInterval: 4, hardwareAcceleration: hw });
  output.addVideoTrack(video, { frameRate: fps });
  let audioSrc = null;
  if (audioCodec) {
    audioSrc = new AudioBufferSource({ codec: audioCodec, bitrate: 160_000 });
    output.addAudioTrack(audioSrc);
  }
  const total = scenes[scenes.length - 1].end;
  const frames = Math.ceil(total * fps);
  const cache = new Map();
  const bitmapFor = async (i) => {
    const sc = scenes[i];
    if (!sc || sc.kind === "text") return null;
    if (!cache.has(i)) cache.set(i, getBitmap(sc));
    return cache.get(i);
  };

  // latar kartu teks = gambar scene sebelah yang diburamkan, dibuat sekali per kartu
  const backdrops = new Map();
  const backdropFor = async (idx) => {
    if (!fx || !fxOn.cards) return null;
    if (backdrops.has(idx)) return backdrops.get(idx);
    const job = (async () => {
      for (const j of [idx - 1, idx + 1, idx - 2, idx + 2]) {
        const s = scenes[j];
        if (!s || s.kind === "text") continue;
        const b = await getBitmap(s).catch(() => null);
        if (!b) continue;
        if (b.frame) { b.close(); continue; }
        const c = fx.makeBackdrop(b);
        b.close();
        return c;
      }
      return null;
    })();
    backdrops.set(idx, job);
    return job;
  };

  let si = 0;
  try {
    await output.start();
    if (audioSrc) {
      let sent = 0;
      for await (const piece of audioPieces(audio)) {
        if (signal && signal.aborted) throw new Error("Render dihentikan.");
        await audioSrc.add(piece);
        sent += piece.duration;
        if (opts.onAudioProgress) opts.onAudioProgress(Math.min(1, sent / audio.duration));
      }
    }
    for (let f = 0; f < frames; f++) {
      if (signal && signal.aborted) throw new Error("Render dihentikan.");
      const t = f / fps;
      while (si < scenes.length - 1 && t >= scenes[si].end) {
        const old = cache.get(si - 1);
        cache.delete(si - 1);
        backdrops.delete(si - 1);
        if (old) old.then((b) => b && b.close()).catch(() => {});
        si++;
      }
      const sc = scenes[si];
      bitmapFor(si + 1);
      const len = Math.max(0.01, sc.end - sc.start);
      const p = Math.min(1, (t - sc.start) / len);

      const drawScene = async (idx, prog, g = ctx) => {
        const s = scenes[idx];
        const slen = Math.max(0.01, s.end - s.start);
        const st = s.start + prog * slen;
        if (s.kind === "text") {
          if (fx && fxOn.cards) fx.textCard(g, s, s.cardText || s.text, textCard, prog * slen, slen, await backdropFor(idx));
          else drawTextCard(g, s.cardText || s.text, textCard, prog, W, H);
        } else {
          const bmp = await bitmapFor(idx);
          if (bmp) drawImageScene(g, bmp.frame ? await bmp.frame(Math.max(0, prog * slen)) : bmp, s.n, Math.min(1, prog), W, H, fx ? fx.punch(s, st, idx) : 1, bmp.frame ? { z: 1, x: 0, y: 0 } : layeredCamera(s.n, Math.min(1, prog), fps, fx ? fx.camera(s, Math.min(1, prog), st) : null));
          else drawTextCard(g, s.text, textCard, prog, W, H);
          if (fx) fx.grade(g, s);
        }
      };

      ctx.globalAlpha = 1;
      const shake = fx && fx.shake(sc, t, f);
      ctx.save();
      if (shake) {
        // geser + sedikit zoom supaya tepi hitam tidak kelihatan
        ctx.translate(W / 2 + shake.x, H / 2 + shake.y);
        ctx.scale(1.04, 1.04);
        ctx.translate(-W / 2, -H / 2);
      }
      const tdur = fx ? fx.transDur(sc, si) : FADE;
      const fadeIn = si > 0 && tdur > 0 ? Math.min(1, (t - sc.start) / tdur) : 1;
      const prev = scenes[si - 1];
      const prevProg = prev ? 1 + (t - prev.end) / Math.max(0.01, prev.end - prev.start) : 0;
      if (fadeIn < 1 && fx) {
        await drawScene(si - 1, prevProg, layers[0]);
        await drawScene(si, p, layers[1]);
        fx.compose(ctx, layers[0].canvas, layers[1].canvas, fadeIn, sc, si);
      } else {
        if (fadeIn < 1) {
          await drawScene(si - 1, prevProg);
          ctx.globalAlpha = fadeIn;
        }
        await drawScene(si, p);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      const inIntroFx = intro && intro.bitmap && t < intro.seconds;
      if (fx && !inIntroFx) {
        fx.ambient(ctx, sc, t);
        fx.overlay(ctx, sc, t);
      }
      const inIntro = intro && intro.bitmap && t < intro.seconds;
      if (inIntro) {
        // Thumbnail di atas scene pertama, memudar di 0,15 dtk terakhir
        const b = intro.bitmap;
        const { dw, dh } = coverRect(b.width, b.height, W, H);
        ctx.globalAlpha = Math.min(1, (intro.seconds - t) / 0.15);
        ctx.drawImage(b, (W - dw) / 2, (H - dh) / 2, dw, dh);
        ctx.globalAlpha = 1;
      }
      if (subtitles && sc.kind !== "text" && !inIntro) {
        if (fx) fx.subtitle(ctx, sc, t, subStyle);
        else drawSubtitles(ctx, sceneWords(sc), t, W, H, subStyle, "#facc15");
      }
      if (fx) {
        fx.outro(ctx, t, total, opts.lang, opts.nextPart);
        fx.finish(ctx, t, total, f);
      }
      // Watermark (teks/logo) selalu di lapisan paling atas
      if (opts.watermark) drawWatermark(ctx, opts.watermark.wm, W, H, opts.watermark.logo);

      await video.add(t, 1 / fps);
      if (opts.track) opts.track.progress = f / frames;
      if (onProgress && f % fps === 0) onProgress(f / frames);
    }
    video.close();
    if (audioSrc) audioSrc.close();
    await output.finalize();
  } catch (e) {
    if (file) file.failed = true;
    await output.cancel().catch(() => {});
    throw e;
  } finally {
    for (const b of cache.values()) b.then((x) => x && x.close()).catch(() => {});
  }
  if (onProgress) onProgress(1);
  if (fileHandle) return null;
  return new Blob([target.buffer], { type: "video/mp4" });
}
