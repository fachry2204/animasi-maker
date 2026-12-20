/**
 * Efek otomatis v2 (BETA 4.9.0). Membaca rencana sc.dir dari lib/director.js:
 * transisi (8 jenis), gerak kamera (6), warna per suasana, kartu teks (5 gaya), elemen layar (9 jenis),
 * grain + vignette, progress bar, dan campuran SFX + suara latar dari lib/sfx-bank.js.
 *
 * fx = { on, sfx, punch, grain, cards, progress, labels, intensity, theme, sfxLevel }  (lihat DEFAULT_FX)
 *   punch  = transisi + gerak kamera + goyang, grain = efek film + warna suasana, labels = elemen layar
 */
import { oneShot, AMBIENCE, normalize, rng } from "./sfx-bank.js";
import { splitWords, joinWords, isRtl, hasNoSpaceScript } from "./languages.js";
import { drawSubtitles, pickSubFont, loadSubFont } from "./subtitle.js";
import { THEMES, OUTRO } from "./director.js";

export const DEFAULT_FX = { on: true, sfx: true, punch: true, grain: true, cards: true, progress: true, labels: true, loud: true, outro: true, assets: true, intensity: "normal", theme: "auto", sfxLevel: 1 };

const RED = "#d62839";
const CREAM = "#f3e7cb";
const INK = "#24180f";
const GOLD = "#f2c14e";
const BOLD = "Impact, 'Arial Black', 'Helvetica Neue', sans-serif";
const TYPE = "'Courier New', Courier, monospace";
const TAU = Math.PI * 2;

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const easeOut = (x) => 1 - (1 - clamp01(x)) ** 3;
const easeInOut = (x) => { const t = clamp01(x); return t * t * (3 - 2 * t); };
const backOut = (x) => {
  const t = clamp01(x) - 1;
  return 1 + 2.7 * t ** 3 + 1.7 * t ** 2;
};

// ---------------------------------------------------------------------
// Audio: SFX satuan + suara latar per suasana, dicampur ke salinan stereo
// ---------------------------------------------------------------------
/**
 * opts: { level (pengali volume SFX), ambVol, regions: bagian bicara [{start,end}] untuk menurunkan suara latar & SFX }
 * SFX dicampur di "bus" sendiri lalu diatur otomatis supaya selalu ± 12 dB di bawah narasi (level 1),
 * berapa pun banyaknya bunyi. Saat narator bicara, SFX turun lagi supaya kata tidak tertutup.
 */
const SFX_UNDER_VOICE_DB = -12;
const SFX_PEAK = 0.45; // ± -7 dBFS: hantaman tidak pernah lebih keras dari puncak suara
// Bunyi bernada tinggi / kotak terdengar lebih keras di telinga walau puncaknya sama: dikurangi
const SFX_TRIM = { glitch: 0.45, blip: 0.5, tick: 0.55, keyboard: 0.55, typewriter: 0.65, notif: 0.55, ding: 0.55, scratch: 0.45, slide_whistle: 0.55, boing: 0.65, cash: 0.55, coin: 0.5, sparkle: 0.65, shimmer: 0.75, chime: 0.7, braam: 0.7, sting: 0.7, sub_drop: 0.8, boom: 0.8, stamp: 0.8, punch: 0.8, tape_stop: 0.7, clock: 0.6, heartbeat: 0.8, pop: 0.7, knock: 0.8, door_creak: 0.6, door_slam: 0.75, footsteps: 0.8, paper: 0.65, pen_scribble: 0.5, glass_break: 0.5, water_drop: 0.7, splash: 0.65, thunder: 0.75, wind_gust: 0.7, fire_whoosh: 0.7, sword_clang: 0.42, metal_clang: 0.5, arrow: 0.6, horse_hoof: 0.65, car_pass: 0.7, siren: 0.35, phone_buzz: 0.6, phone_ring: 0.4, applause: 0.5, crowd_gasp: 0.6, bird: 0.42, lock_click: 0.55, rock_fall: 0.75, wood_crack: 0.6, explosion: 0.75, gong: 0.6, bell: 0.5, kentongan: 0.6, gamelan: 0.5, drum_roll: 0.5, war_drum: 0.8, harp: 0.6, pluck: 0.65, piano_soft: 0.7, piano_tense: 0.75, strings_rise: 0.6, flute: 0.45, choir: 0.6, low_swell: 0.8, reverse_cymbal: 0.45, air_soft: 0.75, soft_sweep: 0.8, tap_soft: 0.7, bubble_pop: 0.65, radar: 0.42, data: 0.42, zap: 0.4, laser: 0.4, alarm: 0.32, correct: 0.5, wrong: 0.45, splat: 0.6, squeak: 0.42, tada: 0.45, honk: 0.45, rimshot: 0.6, sad_trombone: 0.5 };
const CHUNK_SECONDS = 5;
// Suara latar bisa diulang: segmen panjang dibuat sekali lalu disambung crossfade, jadi tidak memakan RAM sepanjang video
const AMB_MAX_SECONDS = 40;
const AMB_XFADE_SECONDS = 2;

// Memberi napas ke halaman tanpa setTimeout, yang diperlambat Chrome saat tab tidak dilihat
function breathe() {
  return new Promise((resolve) => {
    const ch = new MessageChannel();
    ch.port1.onmessage = () => { ch.port1.close(); resolve(); };
    ch.port2.postMessage(0);
  });
}

function ambienceSource(id, sr, dur, seed) {
  const total = Math.max(1, Math.floor(sr * dur));
  if (dur <= AMB_MAX_SECONDS) {
    const s = normalize(AMBIENCE[id](sr, dur, seed));
    return { length: s.length, at: (i) => s[i] };
  }
  const period = Math.floor(sr * AMB_MAX_SECONDS), xf = Math.floor(sr * AMB_XFADE_SECONDS);
  const s = normalize(AMBIENCE[id](sr, AMB_MAX_SECONDS + AMB_XFADE_SECONDS, seed));
  return {
    length: total,
    at: (i) => {
      const pos = i % period;
      if (i < period || pos >= xf) return s[pos];
      const k = pos / xf;
      return s[pos] * Math.sqrt(k) + s[period + pos] * Math.sqrt(1 - k);
    }
  };
}

/**
 * Audio akhir (SFX, suara latar, volume standar) dihitung per potongan 5 detik saat dikirim ke encoder,
 * jadi video panjang tidak membutuhkan satu blok RAM sepanjang video.
 * opts: { sfx, loud, level (pengali volume SFX), ambVol, regions: bagian bicara [{start,end}] }
 * SFX dicampur di "bus" sendiri lalu diatur otomatis supaya selalu ± 12 dB di bawah narasi (level 1),
 * berapa pun banyaknya bunyi. Saat narator bicara, SFX turun lagi supaya kata tidak tertutup.
 * Hasil: { numberOfChannels, sampleRate, duration, length, prepare(), chunks() }. chunks() bisa diulang untuk retry render.
 */
export function fxAudioStream(audio, scenes, { sfx = true, loud = true, level = 1, ambVol = 0.06, regions = [], target = -14 } = {}) {
  const sr = audio.sampleRate, len = audio.length;
  const channels = sfx ? 2 : audio.numberOfChannels;
  const chunkLen = Math.round(CHUNK_SECONDS * sr);
  const ch0 = () => audio.getChannelData(0);
  const ch1 = () => audio.getChannelData(audio.numberOfChannels > 1 ? 1 : 0);

  const speaking = new Uint8Array(Math.ceil(len / sr * 20) + 1); // per 50 ms
  for (const r of regions) for (let k = Math.floor(r.start * 20); k <= Math.ceil(r.end * 20) && k < speaking.length; k++) speaking[k] = 1;
  const talkingAt = (t) => speaking[Math.max(0, Math.min(speaking.length - 1, Math.floor(t * 20)))] === 1;

  const cues = [];
  const segs = [];
  if (sfx) {
    for (const sc of scenes) {
      for (const c of (sc.dir && sc.dir.cues) || []) {
        const s = oneShot(c.id, sr, c.v);
        const g = c.vol * (SFX_TRIM[c.id] ?? 1) * (talkingAt(c.t + 0.05) ? 0.6 : 1);
        const pan = c.pan || 0;
        cues.push({ s, at: Math.round(c.t * sr), gl: g * Math.min(1, 1 - pan), gr: g * Math.min(1, 1 + pan) });
      }
    }
    cues.sort((x, y) => x.at - y.at);
    // suara latar: scene berurutan dengan suara sama digabung jadi 1 segmen, fade 0,8 dtk
    if (ambVol > 0) {
      for (const sc of scenes) {
        const a = sc.dir && sc.dir.amb;
        const last = segs[segs.length - 1];
        if (!a) continue;
        if (last && last.id === a && Math.abs(last.end - sc.start) < 0.05) last.end = sc.end;
        else segs.push({ id: a, start: sc.start, end: sc.end });
      }
    }
  }

  const bL = new Float32Array(cues.length ? chunkLen : 0), bR = new Float32Array(cues.length ? chunkLen : 0);
  function fillBus(state, pos, n) {
    bL.fill(0, 0, n);
    bR.fill(0, 0, n);
    while (state.next < cues.length && cues[state.next].at < pos + n) state.active.push(cues[state.next++]);
    state.active = state.active.filter((c) => c.at + c.s.length > pos);
    for (const c of state.active) {
      const from = Math.max(pos, c.at), to = Math.min(pos + n, c.at + c.s.length);
      for (let j = from; j < to; j++) {
        const x = c.s[j - c.at];
        bL[j - pos] += x * c.gl;
        bR[j - pos] += x * c.gr;
      }
    }
  }

  let prepared = null;
  async function prepare() {
    if (prepared) return prepared;
    const out = { sfxGain: 1, loudGain: 1, loudOn: false };
    if (!cues.length && !loud) return (prepared = out);
    const vm = lufsMeter(sr, audio.numberOfChannels);
    const vc = [...Array(audio.numberOfChannels)].map((_, c) => audio.getChannelData(c));
    for (let pos = 0; pos < len; pos += chunkLen) {
      vm.push(vc.map((d) => d.subarray(pos, Math.min(len, pos + chunkLen))));
      await breathe();
    }
    const voice = vm.result();
    if (cues.length) {
      // atur bus SFX relatif ke narasi; level (Pelan/Normal/Keras) menggeser targetnya
      const fm = lufsMeter(sr, 2), st = { next: 0, active: [] };
      for (let pos = 0; pos < len; pos += chunkLen) {
        const n = Math.min(chunkLen, len - pos);
        fillBus(st, pos, n);
        fm.push([bL.subarray(0, n), bR.subarray(0, n)]);
        await breathe();
      }
      const fx = fm.result();
      const want = voice + SFX_UNDER_VOICE_DB + 20 * Math.log10(Math.max(0.1, level));
      out.sfxGain = voice > -60 && fx > -69 ? Math.pow(10, (want - fx) / 20) : 0.35 * level;
    }
    // Volume diukur dari narasi + musik tanpa SFX, supaya SFX tidak ikut "didongkrak"
    if (loud && voice > -69) {
      out.loudOn = true;
      out.loudGain = Math.pow(10, Math.max(-6, Math.min(14, target - voice)) / 20);
    }
    return (prepared = out);
  }

  async function* chunks() {
    const { sfxGain, loudGain, loudOn } = await prepare();
    const st = { next: 0, active: [] };
    let duck = 1, segI = 0, seg = null;
    const openSeg = (gi) => {
      const g = segs[gi];
      if (!AMBIENCE[g.id]) return null;
      const dur = g.end - g.start;
      return { src: ambienceSource(g.id, sr, dur, 7 + gi), a0: Math.round(g.start * sr), fade: Math.min(0.8, dur / 3) * sr };
    };
    for (let pos = 0; pos < len; pos += chunkLen) {
      const n = Math.min(chunkLen, len - pos);
      const out = new AudioBuffer({ length: n, numberOfChannels: channels, sampleRate: sr });
      const L = out.getChannelData(0), R = channels > 1 ? out.getChannelData(1) : null;
      if (sfx) {
        L.set(ch0().subarray(pos, pos + n));
        R.set(ch1().subarray(pos, pos + n));
        while (segI < segs.length && Math.round(segs[segI].start * sr) < pos + n) {
          if (!seg) seg = openSeg(segI);
          if (!seg) { segI++; continue; }
          const { src, a0, fade } = seg;
          const to = Math.min(src.length, pos + n - a0);
          for (let i = Math.max(0, pos - a0); i < to; i++) {
            if (i % 512 === 0) {
              const tg = speaking[Math.floor((a0 + i) / sr * 20)] ? 0.5 : 1;
              duck += (tg - duck) * 0.15;
            }
            const f = Math.min(1, i / fade, (src.length - i) / fade);
            const x = src.at(i) * ambVol * f * duck;
            L[a0 + i - pos] += x * (1 + 0.15 * Math.sin(i / sr * 0.5));
            R[a0 + i - pos] += x * (1 - 0.15 * Math.sin(i / sr * 0.5));
          }
          if (a0 + src.length > pos + n) break;
          seg = null;
          segI++;
        }
        if (cues.length) {
          fillBus(st, pos, n);
          for (const [src, dst] of [[bL, L], [bR, R]]) {
            for (let i = 0; i < n; i++) {
              let x = src[i] * sfxGain;
              const a = Math.abs(x);
              if (a > SFX_PEAK * 0.7) x = Math.sign(x) * (SFX_PEAK * 0.7 + SFX_PEAK * 0.3 * Math.tanh((a - SFX_PEAK * 0.7) / (SFX_PEAK * 0.3)));
              dst[i] += x;
            }
          }
        }
        // soft limit hanya di atas 0,9 supaya narasi tidak berubah
        for (const c of [L, R]) {
          for (let i = 0; i < n; i++) {
            const x = c[i];
            if (x > 0.9) c[i] = 0.9 + 0.1 * Math.tanh((x - 0.9) / 0.1);
            else if (x < -0.9) c[i] = -0.9 - 0.1 * Math.tanh((-x - 0.9) / 0.1);
          }
        }
      } else {
        for (let c = 0; c < channels; c++) out.getChannelData(c).set(audio.getChannelData(c).subarray(pos, pos + n));
      }
      if (loudOn) {
        const ceil = 0.89; // ± -1 dBFS
        for (let c = 0; c < channels; c++) {
          const d = out.getChannelData(c);
          for (let i = 0; i < n; i++) {
            const x = d[i] * loudGain, a = Math.abs(x);
            d[i] = a <= 0.7 ? x : Math.sign(x) * (0.7 + (ceil - 0.7) * Math.tanh((a - 0.7) / (ceil - 0.7)));
          }
        }
      }
      yield out;
      await breathe();
    }
  }

  return { numberOfChannels: channels, sampleRate: sr, duration: audio.duration, length: len, prepare, chunks };
}

// Volume standar Shorts/TikTok: ukur loudness (perkiraan LUFS, K-weighting + gating BS.1770),
// naikkan/turunkan ke target, puncak dijaga di bawah -1 dBFS dengan limiter lembut.
function kFilter(sr) {
  // high-shelf +4 dB @ 1681 Hz lalu high-pass 38 Hz (RBJ)
  const shelf = (() => {
    const A = Math.pow(10, 4 / 40), w = (2 * Math.PI * 1681) / sr, cw = Math.cos(w), al = Math.sin(w) / (2 * 0.707), sa = 2 * Math.sqrt(A) * al;
    return [A * ((A + 1) + (A - 1) * cw + sa), -2 * A * ((A - 1) + (A + 1) * cw), A * ((A + 1) + (A - 1) * cw - sa), (A + 1) - (A - 1) * cw + sa, 2 * ((A - 1) - (A + 1) * cw), (A + 1) - (A - 1) * cw - sa];
  })();
  const hp = (() => {
    const w = (2 * Math.PI * 38) / sr, cw = Math.cos(w), al = Math.sin(w) / (2 * 0.5);
    return [(1 + cw) / 2, -(1 + cw), (1 + cw) / 2, 1 + al, -2 * cw, 1 - al];
  })();
  const run = ([b0, b1, b2, a0, a1, a2]) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
  const f1 = run(shelf), f2 = run(hp);
  return (x) => f2(f1(x));
}

export function lufsMeter(sr, channels) {
  const hop = Math.round(sr * 0.1);
  const filters = Array.from({ length: channels }, () => kFilter(sr));
  const hops = [];
  let pos = 0, sum = 0;
  return {
    push(chans) {
      const n = chans[0].length;
      for (let i = 0; i < n; i++) {
        for (let c = 0; c < channels; c++) { const y = filters[c](chans[c][i]); sum += y * y; }
        if (++pos === hop) { hops.push(sum); sum = 0; pos = 0; }
      }
    },
    result() {
      const block = hop * 4;
      const blocks = [];
      for (let k = 0; k + 4 <= hops.length; k++) blocks.push((hops[k] + hops[k + 1] + hops[k + 2] + hops[k + 3]) / block);
      // mono diputar di 2 speaker: dihitung seperti stereo kembar (+3 dB) supaya sebanding dengan hasil akhir stereo
      const dual = channels === 1 ? 2 : 1;
      const lk = (z) => -0.691 + 10 * Math.log10(z * dual + 1e-12);
      const abs = blocks.filter((z) => lk(z) > -70);
      if (!abs.length) return -70;
      const mean = abs.reduce((x, y) => x + y, 0) / abs.length;
      const rel = abs.filter((z) => lk(z) > lk(mean) - 10);
      return lk(rel.reduce((x, y) => x + y, 0) / rel.length);
    }
  };
}

export function measureLufs(buf) {
  const m = lufsMeter(buf.sampleRate, buf.numberOfChannels);
  m.push([...Array(buf.numberOfChannels)].map((_, c) => buf.getChannelData(c)));
  return m.result();
}

// ---------------------------------------------------------------------
// Visual
// ---------------------------------------------------------------------
const PUNCH = 0.33;
const SHAKE = 0.35;
const SHAKE_SFX = new Set(["boom", "braam", "sub_drop", "sting", "stamp", "punch", "thud"]);

/**
 * assets (opsional, dari Flow): { stickers: { [key]: ImageBitmap }, light, particle, matte: ImageBitmap }
 */
export function createFx(W, H, fx, themeId, assets = {}) {
  const base = Math.min(W, H);
  const portrait = H > W;
  const accent = (THEMES[themeId] || THEMES.sains).accent;
  // Partikel dan cahaya disiapkan sekali: butirannya diperkecil, dilembutkan, dan bagian tengah gambar dibiarkan bersih
  const softLayers = new Map();
  const softLayer = (bmp, tiles) => {
    if (softLayers.has(bmp)) return softLayers.get(bmp);
    const c = new OffscreenCanvas(W, H);
    const g = c.getContext("2d");
    g.fillStyle = "#000";
    g.fillRect(0, 0, W, H);
    g.filter = `blur(${Math.max(1, Math.round(base * 0.002))}px)`;
    const tw = W / tiles, th = H / tiles, s = Math.max(tw / bmp.width, th / bmp.height);
    for (let y = 0; y < tiles; y++) for (let x = 0; x < tiles; x++) {
      g.save();
      g.translate(tw * (x + 0.5), th * (y + 0.5));
      g.scale(x % 2 ? -s : s, y % 2 ? -s : s);
      g.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
      g.restore();
    }
    g.filter = "none";
    g.globalCompositeOperation = "multiply";
    const v = g.createRadialGradient(W / 2, H / 2, base * 0.12, W / 2, H / 2, Math.hypot(W, H) * 0.55);
    v.addColorStop(0, "#1a1a1a");
    v.addColorStop(0.55, "#777777");
    v.addColorStop(1, "#ffffff");
    g.fillStyle = v;
    g.fillRect(0, 0, W, H);
    softLayers.set(bmp, c);
    return c;
  };
  const A = assets || {};

  // pola tinta: kecerahan matte disimpan di resolusi kecil, tiap frame transisi jadi masker alfa
  let ink = null;
  if (A.matte) {
    const mw = 180, mh = Math.round((180 * H) / W);
    const c = new OffscreenCanvas(mw, mh);
    const g = c.getContext("2d", { willReadFrequently: true });
    const s = Math.max(mw / A.matte.width, mh / A.matte.height);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, mw, mh);
    g.drawImage(A.matte, (mw - A.matte.width * s) / 2, (mh - A.matte.height * s) / 2, A.matte.width * s, A.matte.height * s);
    const d = g.getImageData(0, 0, mw, mh).data;
    const dark = new Float32Array(mw * mh);
    for (let i = 0; i < dark.length; i++) dark[i] = 1 - (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
    const mask = new OffscreenCanvas(mw, mh);
    const temp = new OffscreenCanvas(W, H);
    ink = { mw, mh, dark, mask, mg: mask.getContext("2d"), img: mask.getContext("2d").createImageData(mw, mh), temp, tg: temp.getContext("2d") };
  }

  let tiles = [];
  let vignette = null;
  if (fx.grain) {
    tiles = [0, 1, 2].map((k) => {
      const c = new OffscreenCanvas(256, 256);
      const g = c.getContext("2d");
      const img = g.createImageData(256, 256);
      const r = rng(97 + k);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 128 + r() * 127;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
      return c;
    });
    vignette = new OffscreenCanvas(W, H);
    const g = vignette.getContext("2d");
    const grad = g.createRadialGradient(W / 2, H / 2, base * 0.35, W / 2, H / 2, Math.hypot(W, H) / 2);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(15,8,0,0.55)");
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
  }

  const dirOf = (sc) => sc.dir || {};

  return {
    // lama transisi di awal scene (0 = potong langsung)
    transDur(sc, i) {
      if (!fx.punch || i === 0) return 0.25;
      return dirOf(sc).transDur ?? 0.25;
    },

    // gabungkan scene lama (prev) dan baru (cur) selama transisi, k: 0 → 1
    compose(ctx, prev, cur, k, sc, i) {
      const type = fx.punch ? dirOf(sc).trans || "fade" : "fade";
      const e = easeInOut(k);
      ctx.save();
      switch (type) {
        case "whip": {
          const dir = i % 2 ? 1 : -1;
          const blurN = 5;
          for (let b = 0; b < blurN; b++) {
            const off = (e + b * 0.025) * W * dir;
            ctx.globalAlpha = b === 0 ? 1 : 0.25;
            ctx.drawImage(prev, -off, 0);
            ctx.drawImage(cur, W * dir - off, 0);
          }
          break;
        }
        case "zoom": {
          ctx.drawImage(cur, 0, 0);
          const s = 1 + 0.6 * e;
          ctx.globalAlpha = 1 - e;
          ctx.translate(W / 2, H / 2);
          ctx.scale(s, s);
          ctx.drawImage(prev, -W / 2, -H / 2);
          break;
        }
        case "flash": {
          ctx.drawImage(k < 0.5 ? prev : cur, 0, 0);
          ctx.globalAlpha = 1 - Math.abs(k - 0.5) * 2;
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, W, H);
          break;
        }
        case "dip": {
          ctx.fillStyle = "#000";
          ctx.fillRect(0, 0, W, H);
          ctx.globalAlpha = k < 0.5 ? 1 - k * 2 : (k - 0.5) * 2;
          ctx.drawImage(k < 0.5 ? prev : cur, 0, 0);
          break;
        }
        case "glitch": {
          ctx.drawImage(k < 0.6 ? prev : cur, 0, 0);
          const r = rng(Math.floor(k * 30) + i * 7);
          const strips = 9;
          for (let s = 0; s < strips; s++) {
            if (Math.abs(r()) < 0.35) continue;
            const y = Math.floor(Math.abs(r()) * H), h = Math.floor(H * (0.02 + 0.08 * Math.abs(r())));
            const dx = r() * W * 0.12;
            ctx.globalAlpha = 0.9;
            ctx.drawImage(Math.abs(r()) > 0.5 ? cur : prev, 0, y, W, h, dx, y, W, h);
          }
          ctx.globalAlpha = 0.35 * (1 - k);
          ctx.globalCompositeOperation = "screen";
          ctx.fillStyle = Math.floor(k * 20) % 2 ? "#ff0040" : "#00e5ff";
          ctx.fillRect(0, 0, W, H);
          break;
        }
        case "ink": {
          if (!ink) { ctx.drawImage(prev, 0, 0); ctx.globalAlpha = e; ctx.drawImage(cur, 0, 0); break; }
          ctx.drawImage(prev, 0, 0);
          const thr = 1 - k * 1.25;
          const px = ink.img.data;
          for (let p = 0; p < ink.dark.length; p++) px[p * 4 + 3] = Math.max(0, Math.min(255, ((ink.dark[p] - thr) / 0.12) * 255));
          ink.mg.putImageData(ink.img, 0, 0);
          ink.tg.globalCompositeOperation = "source-over";
          ink.tg.drawImage(cur, 0, 0);
          ink.tg.globalCompositeOperation = "destination-in";
          ink.tg.imageSmoothingEnabled = true;
          ink.tg.drawImage(ink.mask, 0, 0, W, H);
          ctx.drawImage(ink.temp, 0, 0);
          break;
        }
        case "leak": {
          ctx.drawImage(prev, 0, 0);
          ctx.globalAlpha = e;
          ctx.drawImage(cur, 0, 0);
          if (A.light) {
            // light leak asli dari Flow, menyapu dari kiri ke kanan
            ctx.globalAlpha = Math.sin(Math.PI * k) * 0.5;
            ctx.globalCompositeOperation = "screen";
            const s = Math.max(W / A.light.width, H / A.light.height) * 1.3;
            ctx.drawImage(A.light, (W - A.light.width * s) / 2 + (k - 0.5) * W * 0.4, (H - A.light.height * s) / 2, A.light.width * s, A.light.height * s);
            break;
          }
          ctx.globalAlpha = Math.sin(Math.PI * k) * 0.5;
          ctx.globalCompositeOperation = "screen";
          const g = ctx.createRadialGradient(W * (-0.2 + 1.4 * k), H * 0.3, 0, W * (-0.2 + 1.4 * k), H * 0.3, base * 0.9);
          g.addColorStop(0, "rgba(255,150,50,0.9)");
          g.addColorStop(0.4, "rgba(255,80,20,0.35)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);
          break;
        }
        default: {
          ctx.drawImage(prev, 0, 0);
          ctx.globalAlpha = e;
          ctx.drawImage(cur, 0, 0);
        }
      }
      ctx.restore();
    },

    // gerak kamera per scene, p = 0..1 dalam scene; null = pakai gerak bawaan render.js
    camera(sc, p, t) {
      if (!fx.punch || !sc.dir) return null;
      const e = p * p * (3 - 2 * p);
      switch (sc.dir.cam) {
        case "pull": return { z: 1.12 - 0.1 * e, x: 0, y: 0, rot: 0 };
        case "panl": return { z: 1.08, x: 0.035 - 0.07 * e, y: 0, rot: 0 };
        case "panr": return { z: 1.08, x: -0.035 + 0.07 * e, y: 0, rot: 0 };
        case "dutch": return { z: 1.12 + 0.04 * e, x: 0, y: 0, rot: (-2.5 + 1.5 * e) * Math.PI / 180 };
        case "handheld": return {
          z: 1.1 + 0.03 * e,
          x: 0.006 * Math.sin(t * 2.1) + 0.004 * Math.sin(t * 5.3),
          y: 0.006 * Math.sin(t * 1.7 + 1) + 0.003 * Math.sin(t * 4.1),
          rot: 0.004 * Math.sin(t * 1.3)
        };
        case "slowzoom": return { z: 1 + 0.16 * (1 - (1 - p) ** 3), x: 0, y: 0, rot: 0 };
        default: return { z: 1 + 0.09 * e, x: 0, y: 0, rot: 0 };
      }
    },

    // tambahan zoom di awal scene berenergi (1 = tanpa tambahan)
    punch(sc, t, i) {
      if (!fx.punch || i === 0 || sc.kind === "text" || dirOf(sc).energy < 3) return 1;
      const k = clamp01((t - sc.start) / PUNCH);
      return 1 + 0.06 * (1 - k) ** 2;
    },

    // goyang kamera: potong keras, hantaman besar, kartu teks berenergi, stempel
    shake(sc, t, f) {
      if (!fx.punch) return null;
      const d = dirOf(sc);
      const hits = [];
      if (d.trans === "cut") hits.push(sc.start);
      if (sc.kind === "text" && d.energy >= 3) hits.push(sc.start);
      for (const c of d.cues || []) if (SHAKE_SFX.has(c.id) && c.vol >= 0.3) hits.push(c.t);
      if (fx.labels && d.el && (d.el.type === "stamp" || d.el.type === "date")) hits.push(d.el.t + 0.12);
      const at = hits.filter((h) => t >= h && t <= h + SHAKE).pop();
      if (at === undefined) return null;
      const amp = base * 0.018 * (1 - (t - at) / SHAKE);
      const r = rng(f * 7 + 3);
      return { x: r() * amp, y: r() * amp };
    },

    // warna mengikuti suasana
    grade(ctx, sc) {
      if (!fx.grain || !sc.dir) return;
      const m = sc.dir.mood;
      const layer = (op, color, a) => {
        ctx.save();
        ctx.globalCompositeOperation = op;
        ctx.globalAlpha = a;
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      };
      if (m === "tegang") { layer("saturation", "#808080", 0.2); layer("soft-light", "#2a6f97", 0.35); }
      else if (m === "misteri") { layer("saturation", "#808080", 0.25); layer("soft-light", "#3c1e70", 0.45); }
      else if (m === "sedih") { layer("saturation", "#808080", 0.4); layer("soft-light", "#4a6fa5", 0.3); }
      else if (m === "ajaib") { layer("screen", "#ffcf70", 0.08); layer("soft-light", "#ff9e40", 0.25); }
      else if (m === "epik") { layer("soft-light", "#ff7b00", 0.3); layer("overlay", "#000000", 0.08); }
      else if (m === "lucu") layer("soft-light", "#ffe066", 0.2);
    },

    // backdrop: gambar scene sebelah yang sudah diburamkan (makeBackdrop), boleh null
    textCard(ctx, sc, text, card, t, len, backdrop) {
      drawCard(ctx, (sc.dir && sc.dir.card) || "slam", text, card, t, len, W, H, base, accent, backdrop, sc.dir && sc.dir.mood);
    },

    makeBackdrop(bmp) {
      const c = new OffscreenCanvas(W, H);
      const g = c.getContext("2d");
      const s = Math.max(W / bmp.width, H / bmp.height) * 1.12;
      g.filter = `blur(${Math.round(base * 0.028)}px) brightness(0.42) saturate(1.25)`;
      g.drawImage(bmp, (W - bmp.width * s) / 2, (H - bmp.height * s) / 2, bmp.width * s, bmp.height * s);
      g.filter = "none";
      return c;
    },

    // subtitle per kata, kata yang sedang diucapkan disorot warna aksen tema
    subtitle(ctx, sc, t, style) {
      drawSubtitles(ctx, sceneWords(sc), t, W, H, style, accent);
    },

    // ajakan follow di detik-detik terakhir
    outro(ctx, t, total, lang, nextPart) {
      if (!fx.outro) return;
      const lt = t - (total - OUTRO);
      if (lt < 0 || total < OUTRO + 1) return;
      drawFollow(ctx, lt, W, H, base, portrait, accent, lang, nextPart);
    },

    // lapisan cahaya & partikel dari Flow di scene bersuasana pas (blend screen, bergerak pelan)
    ambient(ctx, sc, t) {
      if (!fx.grain || !sc.dir || sc.kind === "text") return;
      const m = sc.dir.mood, amb = sc.dir.amb;
      const layer = (source, alpha, drift, tiles) => {
        const bmp = softLayer(source, tiles);
        const s = 1.15 + 0.05 * Math.sin(t * 0.3);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = alpha * clamp01((t - sc.start) / 0.4) * clamp01((sc.end - t) / 0.4);
        ctx.drawImage(bmp, (W - W * s) / 2 + Math.sin(t * drift) * W * 0.04, (H - H * s) / 2 - Math.sin(t * 0.2) * H * 0.02, W * s, H * s);
        ctx.restore();
      };
      if (A.particle && (["misteri", "ajaib", "sedih"].includes(m) || ["cosmic", "crickets", "wind", "fire"].includes(amb))) layer(A.particle, 0.3, 0.4, 2);
      if (A.light && (m === "ajaib" || m === "epik")) layer(A.light, 0.16, 0.25, 1);
    },

    overlay(ctx, sc, t) {
      const el = fx.labels && sc.dir && sc.dir.el;
      if (!el || sc.kind === "text") return;
      const lt = t - el.t;
      if (lt < 0) return;
      const out = clamp01((sc.end - t) / 0.2);
      ctx.save();
      ctx.globalAlpha = out;
      switch (el.type) {
        case "stamp": drawStamp(ctx, el.text, lt, W, H, base, portrait); break;
        case "date": drawDate(ctx, el.text, el.sub, lt, W, H, base, portrait); break;
        case "name": drawTag(ctx, el.text, el.sub, false, lt, W, H, base, portrait); break;
        case "place": drawTag(ctx, el.text, el.sub, true, lt, W, H, base, portrait); break;
        case "counter": drawCounter(ctx, el.text, el.sub, lt, W, H, base, portrait, accent); break;
        case "keyword": drawKeyword(ctx, el.text, lt, W, H, base, portrait, accent); break;
        case "question": drawQuestion(ctx, el.text, lt, W, H, base, portrait, accent); break;
        case "fact": drawFact(ctx, el.text, lt, W, H, base, portrait, accent); break;
        case "icon": drawIconEl(ctx, el.icon, el.text, lt, W, H, base, portrait, accent, (A.stickers || {})[el.sticker]); break;
      }
      ctx.restore();
    },

    finish(ctx, t, total, f) {
      if (fx.grain) {
        ctx.save();
        ctx.globalCompositeOperation = "overlay";
        ctx.globalAlpha = 0.09;
        const r = rng(f * 13 + 1);
        const pat = ctx.createPattern(tiles[f % 3], "repeat");
        ctx.translate(Math.floor((r() + 1) * 128), Math.floor((r() + 1) * 128));
        ctx.fillStyle = pat;
        ctx.fillRect(-256, -256, W + 256, H + 256);
        ctx.restore();
        ctx.drawImage(vignette, 0, 0);
      }
      if (fx.progress) {
        const h = Math.max(6, Math.round(H * 0.005));
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.fillRect(0, 0, W, h);
        ctx.fillStyle = accent;
        ctx.fillRect(0, 0, W * clamp01(t / total), h);
      }
    }
  };
}

function fitFont(ctx, text, weightFamily, size, maxW) {
  let s = size;
  ctx.font = weightFamily.replace("{s}", s);
  while (ctx.measureText(text).width > maxW && s > 12) {
    s = Math.floor(s * 0.92);
    ctx.font = weightFamily.replace("{s}", s);
  }
  return s;
}

// Ukuran huruf dikecilkan sampai semua baris muat, termasuk satu kata panjang yang tidak bisa dipecah
function fitText(ctx, text, face, start, maxW, maxH) {
  for (let s = start; ; s = Math.floor(s * 0.93)) {
    ctx.font = face.replace("{s}", s);
    const lines = wrapLines(ctx, text, maxW);
    const wide = Math.max(...lines.map((l) => ctx.measureText(l).width));
    if (s <= 14 || (wide <= maxW && lines.length * s * 1.18 <= maxH)) return { size: s, lines };
  }
}

function wrapLines(ctx, text, maxW) {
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

// ---------------------------------------------------------------------
// Kartu teks: slam, type, glitch, split, counter, ditambah 9 gaya di drawCardPlus
// ---------------------------------------------------------------------
function cardBackground(ctx, card, W, H, base) {
  ctx.fillStyle = card.bg;
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, base * 0.2, W / 2, H / 2, Math.hypot(W, H) / 2);
  g.addColorStop(0, "rgba(255,255,255,0.10)");
  g.addColorStop(1, "rgba(0,0,0,0.35)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

// angka di teks dihitung naik dari 0 ("60 KM" → "0 KM" … "60 KM")
function countText(text, p) {
  return String(text).replace(/\d[\d.,]*/, (num) => {
    const clean = num.replace(/\./g, "").replace(",", ".");
    const val = parseFloat(clean);
    if (!Number.isFinite(val)) return num;
    const dec = (clean.split(".")[1] || "").length;
    const cur = val * easeOut(p);
    const s = cur.toFixed(dec).replace(".", ",");
    return dec ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  });
}

// Gaya kartu tambahan: font sendiri (sudah ada di vendor/fonts/sub) dan hiasan sendiri, tanpa garis bawah
const CARD_FONTS = { stack: "bebas", highlight: "poppins", ribbon: "oswald", box: "lilita", outline: "archivo", neon: "orbitron", cinema: "cinzel", wave: "bangers", blur: "playfair" };
const POSTER_CARDS = new Set(["stack", "box"]);
const faceOf = (style) => { const f = pickSubFont(CARD_FONTS[style]); return `${f.weight} {s}px ${f.family}`; };
export const loadCardFonts = () => Promise.all(Object.values(CARD_FONTS).map(loadSubFont));

function drawCardPlus(ctx, style, raw, card, t, len, W, H, base, accent) {
  const face = faceOf(style);
  const upper = style !== "blur" && style !== "cinema" ? raw.toUpperCase() : raw;
  const single = /\s/.test(upper.trim()) ? 1 : 1.25;
  const start = Math.round(base * (upper.length > 14 ? 0.13 : 0.19) * single);
  const { size, lines } = fitText(ctx, upper, face, start, W * 0.82, H * 0.62);
  const lh = size * 1.18;
  const top = -((lines.length - 1) * lh) / 2;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  const widthOf = (l) => ctx.measureText(l).width;

  if (style === "stack") {
    // tiap baris selebar layar, naik bergantian
    const big = lines.map((l) => { ctx.font = face.replace("{s}", 100); return Math.min(W * 0.84 / Math.max(1, widthOf(l)) * 100, base * 0.34); });
    const total = big.reduce((a, b) => a + b * 1.02, 0);
    const k0 = Math.min(1, (H * 0.7) / total);
    let y = -(total * k0) / 2;
    lines.forEach((l, i) => {
      const s = big[i] * k0, k = easeOut((t - i * 0.1) / 0.3);
      ctx.font = face.replace("{s}", Math.round(s));
      ctx.globalAlpha = clamp01(k * 2);
      ctx.fillStyle = i % 2 ? accent : "#ffffff";
      ctx.fillText(l, 0, y + (s * 1.02) / 2 + (1 - k) * s * 0.6);
      y += s * 1.02;
    });
  } else if (style === "highlight") {
    // stabilo menyapu tiap baris, teks berubah gelap di atasnya
    lines.forEach((l, i) => {
      const w = widthOf(l), y = top + i * lh, k = easeOut((t - 0.08 - i * 0.16) / 0.32), pad = size * 0.18;
      ctx.fillStyle = "#ffffff";
      ctx.fillText(l, 0, y);
      if (k <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-w / 2 - pad, y - size * 0.6, (w + pad * 2) * k, size * 1.2);
      ctx.clip();
      ctx.fillStyle = accent;
      ctx.fillRect(-w / 2 - pad, y - size * 0.6, w + pad * 2, size * 1.2);
      ctx.fillStyle = "#111111";
      ctx.fillText(l, 0, y);
      ctx.restore();
    });
  } else if (style === "ribbon") {
    // pita miring masuk dari samping bergantian
    ctx.rotate(-0.035);
    lines.forEach((l, i) => {
      const w = widthOf(l), y = top + i * (lh * 1.08), k = easeOut((t - i * 0.1) / 0.3), dir = i % 2 ? 1 : -1, pad = size * 0.32;
      ctx.save();
      ctx.translate((1 - k) * W * dir, y);
      ctx.fillStyle = i % 2 ? "#111111" : accent;
      ctx.fillRect(-w / 2 - pad, -size * 0.62, w + pad * 2, size * 1.24);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(l, 0, size * 0.03);
      ctx.restore();
    });
  } else if (style === "box") {
    // tiap kata di kotak sendiri, meloncat masuk
    let n = 0;
    lines.forEach((l, i) => {
      const words = l.split(" "), pad = size * 0.2, gap = size * 0.16;
      const ws = words.map((w) => widthOf(w) + pad * 2);
      let x = -(ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1)) / 2;
      words.forEach((w, j) => {
        const k = backOut((t - n * 0.07) / 0.28), odd = (n + i) % 2;
        if (k > 0) {
          ctx.save();
          ctx.translate(x + ws[j] / 2, top + i * lh);
          ctx.rotate((n % 2 ? 1 : -1) * 0.025);
          ctx.scale(k, k);
          ctx.fillStyle = odd ? "#ffffff" : accent;
          ctx.beginPath();
          ctx.roundRect(-ws[j] / 2, -size * 0.58, ws[j], size * 1.14, size * 0.16);
          ctx.fill();
          ctx.fillStyle = odd ? "#111111" : "#ffffff";
          ctx.fillText(w, 0, size * 0.03);
          ctx.restore();
        }
        x += ws[j] + gap;
        n++;
      });
    });
  } else if (style === "outline") {
    // huruf berongga, isinya terisi dari kiri
    const k = easeOut((t - 0.15) / 0.7);
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(2, size * 0.035);
    lines.forEach((l, i) => {
      const w = widthOf(l), y = top + i * lh;
      ctx.strokeStyle = "#ffffff";
      ctx.strokeText(l, 0, y);
      ctx.save();
      ctx.beginPath();
      ctx.rect(-w / 2 - 4, y - size, (w + 8) * k, size * 2);
      ctx.clip();
      ctx.fillStyle = accent;
      ctx.fillText(l, 0, y);
      ctx.restore();
    });
  } else if (style === "neon") {
    // menyala tersendat lalu stabil
    const r = rng(Math.floor(t * 20));
    const on = t > 0.45 || r() > 0;
    ctx.globalAlpha = on ? 1 : 0.25;
    ctx.shadowColor = accent;
    ctx.shadowBlur = size * 0.45;
    ctx.lineWidth = Math.max(2, size * 0.05);
    ctx.strokeStyle = accent;
    lines.forEach((l, i) => ctx.strokeText(l, 0, top + i * lh));
    ctx.shadowBlur = size * 0.18;
    ctx.fillStyle = "#ffffff";
    lines.forEach((l, i) => ctx.fillText(l, 0, top + i * lh));
    ctx.shadowBlur = 0;
  } else if (style === "cinema") {
    // judul film: bar hitam, huruf renggang, muncul pelan
    const k = easeOut(t / 0.7), bar = H * 0.1 * easeOut(t / 0.4);
    ctx.fillStyle = "#000000";
    ctx.fillRect(-W, -H / 2 - 10, W * 2, bar + 10);
    ctx.fillRect(-W, H / 2 - bar, W * 2, bar + 10);
    ctx.globalAlpha = k;
    ctx.fillStyle = "#ffffff";
    lines.forEach((l, i) => ctx.fillText(l, 0, top + i * lh));
    const lw = Math.max(...lines.map(widthOf)) * 0.5 * k;
    ctx.fillStyle = accent;
    ctx.fillRect(-lw / 2, top - size * 0.95, lw, Math.max(2, size * 0.035));
    ctx.fillRect(-lw / 2, top + (lines.length - 1) * lh + size * 0.9, lw, Math.max(2, size * 0.035));
  } else if (style === "wave") {
    // huruf meloncat satu per satu. Tulisan yang hurufnya menyambung tampil utuh.
    const whole = isRtl(upper) || hasNoSpaceScript(upper);
    let n = 0;
    ctx.textAlign = "left";
    ctx.lineJoin = "round";
    lines.forEach((l, i) => {
      const y = top + i * lh;
      const parts = whole ? [l] : Array.from(l);
      let x = -widthOf(l) / 2;
      parts.forEach((ch) => {
        const k = clamp01((t - n * 0.025) / 0.22), w = widthOf(ch);
        if (k > 0) {
          const hop = Math.sin(k * Math.PI) * size * 0.3;
          ctx.globalAlpha = k;
          ctx.lineWidth = size * 0.12;
          ctx.strokeStyle = "#111111";
          ctx.strokeText(ch, x, y - hop);
          ctx.fillStyle = n % 5 === 2 ? accent : "#ffffff";
          ctx.fillText(ch, x, y - hop);
        }
        x += w;
        n++;
      });
    });
  } else {
    // blur: dari buram jadi tajam
    const k = easeOut(t / 0.55);
    ctx.globalAlpha = k;
    ctx.filter = `blur(${Math.round((1 - k) * size * 0.3)}px)`;
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = size * 0.25;
    lines.forEach((l, i) => ctx.fillText(l, 0, top + i * lh));
    ctx.filter = "none";
  }
  ctx.globalAlpha = 1;
}

function drawCard(ctx, style, text, card, t, len, W, H, base, accent, backdrop, mood) {
  if (backdrop) {
    // latar dari scene sebelah: diburamkan, bergerak pelan, teks putih bergaris gelap
    const z = 1 + 0.05 * clamp01(t / Math.max(0.5, len));
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(z, z);
    ctx.drawImage(backdrop, -W / 2, -H / 2);
    ctx.restore();
    const tint = { tegang: "#2a6f97", misteri: "#3c1e70", sedih: "#4a6fa5", ajaib: "#ff9e40", epik: "#ff7b00", lucu: "#ffd60a" }[mood];
    if (tint) {
      ctx.save();
      ctx.globalCompositeOperation = "soft-light";
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = tint;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    card = { ...card, ink: "#ffffff", glow: true };
  } else cardBackground(ctx, card, W, H, base);
  const raw = String(text);
  if (CARD_FONTS[style]) {
    if (backdrop && POSTER_CARDS.has(style)) {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    ctx.save();
    ctx.translate(W / 2, H / 2);
    drawCardPlus(ctx, style, raw, card, t, len, W, H, base, accent);
    ctx.restore();
    return;
  }
  const shown = style === "counter" ? countText(raw, t / Math.min(1.2, len * 0.6)) : style === "type" ? raw.slice(0, Math.floor(t * 18)) : raw;
  const { size, lines } = fitText(ctx, style === "type" ? raw : shown, `900 {s}px ${card.font}`, Math.round(base * (raw.length > 14 ? 0.115 : 0.16)), W * 0.8, H * 0.7);
  const breath = 1 + 0.03 * clamp01(t / Math.max(0.5, len));
  const lh = size * 1.12;
  const top = -((lines.length - 1) * lh) / 2;
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(breath, breath);
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  if (card.glow) {
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = size * 0.35;
    ctx.shadowOffsetY = size * 0.04;
  }

  if (style === "slam") {
    const words = splitWords(raw);
    const per = Math.min(0.12, 0.5 / Math.max(1, words.length));
    let wi = 0;
    ctx.textAlign = "left";
    lines.forEach((l, li) => {
      let x = -ctx.measureText(l).width / 2;
      for (const w of l.split(" ")) {
        const k = clamp01((t - wi * per) / 0.18);
        const ww = ctx.measureText(w).width;
        if (k > 0) {
          // loncatan awal tidak boleh membuat kata keluar layar
          const s = Math.min(1.8 - 0.8 * easeOut(k), Math.max(1, (W * 0.96) / ww));
          ctx.save();
          ctx.translate(x + ww / 2, top + li * lh);
          ctx.scale(s, s);
          ctx.globalAlpha = k;
          ctx.fillStyle = "rgba(0,0,0,0.25)";
          ctx.fillText(w, -ww / 2 + size * 0.04, size * 0.05);
          ctx.fillStyle = card.ink;
          ctx.fillText(w, -ww / 2, 0);
          ctx.restore();
        }
        x += ctx.measureText(w + " ").width;
        wi++;
      }
    });
  } else if (style === "type") {
    // mesin ketik: huruf muncul bergantian + kursor
    let left = Math.floor(t * 18);
    ctx.textAlign = "left";
    lines.forEach((l, li) => {
      const part = l.slice(0, Math.max(0, left));
      left -= l.length + 1;
      const x = -ctx.measureText(l).width / 2;
      ctx.fillStyle = card.ink;
      ctx.fillText(part, x, top + li * lh);
      if (left < 0 && left > -l.length - 2 && Math.floor(t * 3) % 2 === 0) {
        ctx.fillStyle = accent;
        ctx.fillRect(x + ctx.measureText(part).width + size * 0.05, top + li * lh - size * 0.4, size * 0.08, size * 0.8);
      }
    });
  } else if (style === "glitch") {
    const settle = clamp01(t / 0.5);
    const r = rng(Math.floor(t * 24));
    lines.forEach((l, li) => {
      const y = top + li * lh;
      const j = (1 - settle) * size * 0.25;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = "#ff0040";
      ctx.fillText(l, r() * j - j * 0.3, y + r() * j * 0.3);
      ctx.fillStyle = "#00e5ff";
      ctx.fillText(l, r() * j + j * 0.3, y + r() * j * 0.3);
      ctx.globalAlpha = 1;
      ctx.fillStyle = card.ink;
      ctx.fillText(l, 0, y);
    });
  } else if (style === "split") {
    // baris ganjil dari kiri, genap dari kanan
    lines.forEach((l, li) => {
      const k = easeOut((t - li * 0.12) / 0.35);
      const dx = (1 - k) * W * (li % 2 ? 1 : -1);
      ctx.globalAlpha = k;
      ctx.fillStyle = card.ink;
      ctx.fillText(l, dx, top + li * lh);
    });
  } else {
    // counter
    const k = easeOut(t / 0.2);
    ctx.globalAlpha = k;
    ctx.fillStyle = card.ink;
    lines.forEach((l, li) => ctx.fillText(l, 0, top + li * lh));
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  const lineK = easeOut((t - 0.45) / 0.3);
  const maxLw = Math.max(...lines.map((l) => ctx.measureText(l).width));
  ctx.fillStyle = accent;
  ctx.fillRect(-(maxLw * 0.6 * lineK) / 2, top + (lines.length - 1) * lh + size * 0.7, maxLw * 0.6 * lineK, Math.max(6, size * 0.08));
  ctx.restore();
}

// ---------------------------------------------------------------------
// Elemen layar baru: angka, kata kunci, tanya, fakta, ikon
// ---------------------------------------------------------------------
function strokeFill(ctx, text, x, y, fill, stroke, lw) {
  ctx.lineJoin = "round";
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

function drawCounter(ctx, text, sub, lt, W, H, base, portrait, accent) {
  const k = backOut(lt / 0.35);
  const label = countText(String(text).toUpperCase(), lt / 1.0);
  const size = fitFont(ctx, String(text).toUpperCase(), `900 {s}px ${BOLD}`, Math.round(base * 0.15), W * 0.85);
  ctx.save();
  ctx.translate(W / 2, topY(H, portrait) + size * 0.65);
  ctx.scale(k, k);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  strokeFill(ctx, label, 0, 0, "#fff", INK, size * 0.12);
  ctx.fillStyle = accent;
  const tw = Math.min(ctx.measureText(label).width, W * 0.6);
  ctx.fillRect(-tw / 2, size * 0.6, tw * clamp01(lt / 1.0), Math.max(6, size * 0.08));
  if (sub) {
    ctx.font = `700 ${Math.round(size * 0.3)}px ${TYPE}`;
    strokeFill(ctx, sub, 0, size * 1.0, CREAM, INK, size * 0.06);
  }
  ctx.restore();
}

function drawKeyword(ctx, text, lt, W, H, base, portrait, accent) {
  const label = String(text).toUpperCase();
  const size = fitFont(ctx, label, `900 {s}px ${BOLD}`, Math.round(base * 0.17), W * 0.86);
  const k = backOut(lt / 0.25);
  const wob = Math.sin(lt * 6) * Math.exp(-lt * 2) * 0.06;
  ctx.save();
  ctx.translate(W / 2, H * (portrait ? 0.3 : 0.28));
  ctx.rotate(-0.05 + wob);
  ctx.scale(k, k);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = size * 0.2;
  strokeFill(ctx, label, 0, 0, accent, "#111", size * 0.14);
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#fff";
  ctx.globalAlpha = 0.35;
  ctx.fillText(label, -size * 0.02, -size * 0.03);
  ctx.restore();
}

function drawQuestion(ctx, text, lt, W, H, base, portrait, accent) {
  const k = backOut(lt / 0.3);
  const r = base * 0.09;
  const cx = W / 2, cy = topY(H, portrait) + r * 1.1;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(lt * 5) * 0.12 * Math.exp(-lt));
  ctx.scale(k, k);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.lineWidth = r * 0.12;
  ctx.strokeStyle = "#fff";
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = `900 ${Math.round(r * 1.4)}px ${BOLD}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("?", 0, r * 0.06);
  ctx.restore();
  if (text) {
    const q = String(text).toUpperCase();
    const size = fitFont(ctx, q, `900 {s}px ${BOLD}`, Math.round(base * 0.06), W * 0.86);
    ctx.save();
    ctx.globalAlpha *= clamp01((lt - 0.15) / 0.2);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    strokeFill(ctx, q, cx, cy + r * 1.35, "#fff", "#111", size * 0.16);
    ctx.restore();
  }
}

function drawFact(ctx, text, lt, W, H, base, portrait, accent) {
  const k = easeOut(lt / 0.35);
  const pad = base * 0.035;
  const head = Math.round(base * 0.04);
  const body = Math.round(base * 0.048);
  ctx.font = `700 ${body}px ${TYPE}`;
  const lines = wrapLines(ctx, String(text), W * 0.8 - pad * 2).slice(0, 3);
  const bw = W * 0.86, bh = pad * 2 + head * 1.4 + lines.length * body * 1.25;
  const x = (W - bw) / 2, y = topY(H, portrait);
  ctx.save();
  ctx.translate(0, (1 - k) * -base * 0.15);
  ctx.globalAlpha *= k;
  ctx.fillStyle = "rgba(12,14,20,0.82)";
  ctx.fillRect(x, y, bw, bh);
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, bw, base * 0.008);
  ctx.font = `900 ${head}px ${BOLD}`;
  ctx.textBaseline = "top";
  ctx.fillText("💡 FAKTA", x + pad, y + pad);
  ctx.font = `700 ${body}px ${TYPE}`;
  ctx.fillStyle = "#fff";
  let left = Math.floor(Math.max(0, lt - 0.15) * 75);
  lines.forEach((l, i) => {
    ctx.fillText(l.slice(0, Math.max(0, left)), x + pad, y + pad + head * 1.4 + i * body * 1.25);
    left -= l.length;
  });
  ctx.restore();
}

// ikon vektor sederhana, digambar di (0,0) dengan jari-jari r
function drawIcon(ctx, id, r, accent) {
  ctx.lineWidth = r * 0.12;
  ctx.strokeStyle = "#111";
  const disc = (c) => { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = c; ctx.fill(); ctx.stroke(); };
  switch (id) {
    case "moon":
      disc("#f1f1e6");
      ctx.beginPath(); ctx.arc(r * 0.45, -r * 0.2, r * 0.85, 0, TAU); ctx.fillStyle = "#1b2440"; ctx.fill();
      break;
    case "earth":
      disc("#3a86ff");
      ctx.fillStyle = "#38b000";
      for (const [x, y, s] of [[-0.3, -0.3, 0.35], [0.35, 0.1, 0.3], [-0.1, 0.45, 0.22]]) { ctx.beginPath(); ctx.ellipse(x * r, y * r, s * r, s * r * 0.7, 0.5, 0, TAU); ctx.fill(); }
      break;
    case "sun":
      for (let a = 0; a < 8; a++) { ctx.save(); ctx.rotate((a * TAU) / 8); ctx.fillStyle = "#ffb703"; ctx.fillRect(-r * 0.1, -r * 1.45, r * 0.2, r * 0.45); ctx.restore(); }
      disc("#ffd60a");
      break;
    case "warning":
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r, r * 0.8); ctx.lineTo(-r, r * 0.8); ctx.closePath(); ctx.fillStyle = "#ffbe0b"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#111"; ctx.fillRect(-r * 0.08, -r * 0.4, r * 0.16, r * 0.7); ctx.fillRect(-r * 0.08, r * 0.45, r * 0.16, r * 0.16);
      break;
    case "clock":
      disc("#fff");
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.65); ctx.moveTo(0, 0); ctx.lineTo(r * 0.45, 0); ctx.stroke();
      break;
    case "pin":
      drawPin(ctx, 0, -r * 0.3, r * 0.75);
      break;
    case "heart":
      ctx.beginPath(); ctx.moveTo(0, r * 0.8);
      ctx.bezierCurveTo(-r * 1.4, -r * 0.2, -r * 0.6, -r * 1.2, 0, -r * 0.45);
      ctx.bezierCurveTo(r * 0.6, -r * 1.2, r * 1.4, -r * 0.2, 0, r * 0.8);
      ctx.fillStyle = "#ef233c"; ctx.fill(); ctx.stroke();
      break;
    case "money":
      ctx.fillStyle = "#2ec4b6"; ctx.fillRect(-r * 1.2, -r * 0.65, r * 2.4, r * 1.3); ctx.strokeRect(-r * 1.2, -r * 0.65, r * 2.4, r * 1.3);
      ctx.fillStyle = "#111"; ctx.font = `900 ${Math.round(r * 0.7)}px ${BOLD}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Rp", 0, r * 0.04);
      break;
    case "star":
      ctx.beginPath();
      for (let a = 0; a < 10; a++) { const rr = a % 2 ? r * 0.45 : r; const an = -Math.PI / 2 + (a * Math.PI) / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      ctx.closePath(); ctx.fillStyle = accent; ctx.fill(); ctx.stroke();
      break;
    case "fire":
      ctx.beginPath(); ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r * 0.9, -r * 0.1, r * 0.9, r, 0, r); ctx.bezierCurveTo(-r * 0.9, r, -r * 0.9, -r * 0.1, 0, -r);
      ctx.fillStyle = "#fb5607"; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, r * 0.45, r * 0.3, r * 0.45, 0, 0, TAU); ctx.fillStyle = "#ffbe0b"; ctx.fill();
      break;
    case "water":
      ctx.beginPath(); ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r, 0, r * 0.8, r, 0, r); ctx.bezierCurveTo(-r * 0.8, r, -r, 0, 0, -r);
      ctx.fillStyle = "#4cc9f0"; ctx.fill(); ctx.stroke();
      break;
    case "skull":
      disc("#eee");
      ctx.fillStyle = "#111";
      ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.05, r * 0.22, 0, TAU); ctx.arc(r * 0.35, -r * 0.05, r * 0.22, 0, TAU); ctx.fill();
      ctx.fillRect(-r * 0.3, r * 0.5, r * 0.6, r * 0.12);
      break;
    default:
      disc(accent);
  }
}

function drawIconEl(ctx, id, text, lt, W, H, base, portrait, accent, sticker) {
  const k = backOut(lt / 0.35);
  const r = base * (sticker ? 0.13 : 0.075);
  const cx = W / 2, cy = topY(H, portrait) + r * 1.3;
  ctx.save();
  ctx.translate(cx, cy + Math.sin(lt * 3) * r * 0.06);
  ctx.rotate(Math.sin(lt * 4) * 0.08 * Math.exp(-lt * 0.8));
  ctx.scale(k, k);
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = r * 0.4;
  if (sticker) {
    // stiker dari Flow (latar sudah dibuang) menggantikan ikon vektor
    const s = (r * 2) / Math.max(sticker.width, sticker.height);
    ctx.drawImage(sticker, (-sticker.width * s) / 2, (-sticker.height * s) / 2, sticker.width * s, sticker.height * s);
  } else drawIcon(ctx, id, r, accent);
  ctx.restore();
  if (text) {
    const label = String(text).toUpperCase();
    const size = fitFont(ctx, label, `900 {s}px ${BOLD}`, Math.round(base * 0.065), W * 0.8);
    ctx.save();
    ctx.globalAlpha *= clamp01((lt - 0.15) / 0.2);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    strokeFill(ctx, label, cx, cy + r * 1.6, "#fff", "#111", size * 0.16);
    ctx.restore();
  }
}

function topY(H, portrait) {
  return H * (portrait ? 0.13 : 0.1);
}

// Stempel karet merah miring. Digambar sekali ke kanvas sendiri (bercak tinta butuh alpha).
const stampCache = new Map();
function stampImage(label, size) {
  const key = label + "|" + size;
  if (stampCache.has(key)) return stampCache.get(key);
  const m = new OffscreenCanvas(8, 8).getContext("2d");
  m.font = `900 ${size}px ${BOLD}`;
  const tw = m.measureText(label).width;
  const pad = size * 0.35;
  const bw = Math.ceil(tw + pad * 2), bh = Math.ceil(size * 1.25);
  const c = new OffscreenCanvas(bw + 8, bh + 8);
  const g = c.getContext("2d");
  g.translate(4, 4);
  g.fillStyle = "rgba(243,231,203,0.85)";
  g.fillRect(0, 0, bw, bh);
  g.strokeStyle = RED;
  g.lineWidth = size * 0.07;
  g.strokeRect(0, 0, bw, bh);
  g.lineWidth = size * 0.03;
  const gap = size * 0.12;
  g.strokeRect(gap, gap, bw - gap * 2, bh - gap * 2);
  g.font = `900 ${size}px ${BOLD}`;
  g.fillStyle = RED;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(label, bw / 2, bh / 2 + size * 0.04);
  g.globalCompositeOperation = "destination-out";
  const r = rng(label.length * 31 + 5);
  for (let i = 0; i < 45; i++) {
    g.globalAlpha = 0.25 + 0.3 * Math.abs(r());
    g.beginPath();
    g.arc(bw / 2 + (r() * bw) / 2, bh / 2 + (r() * bh) / 2, size * (0.02 + 0.04 * Math.abs(r())), 0, TAU);
    g.fill();
  }
  stampCache.set(key, c);
  if (stampCache.size > 20) stampCache.delete(stampCache.keys().next().value);
  return c;
}

function drawStamp(ctx, text, lt, W, H, base, portrait) {
  const k = clamp01(lt / 0.12);
  if (k <= 0) return;
  const label = String(text).toUpperCase();
  const size = fitFont(ctx, label, `900 {s}px ${BOLD}`, Math.round(base * 0.12), W * 0.7);
  const img = stampImage(label, size);
  ctx.save();
  ctx.translate(W / 2, topY(H, portrait) + img.height * 0.9);
  ctx.rotate(-0.16);
  const s = 2.3 - 1.3 * k * k;
  ctx.scale(s, s);
  ctx.globalAlpha *= k;
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = size * 0.3;
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  ctx.restore();
}

// Tanggal besar emas, dibanting
function drawDate(ctx, text, sub, lt, W, H, base, portrait) {
  const k = clamp01(lt / 0.14);
  if (k <= 0) return;
  const label = String(text).toUpperCase();
  const size = fitFont(ctx, label, `900 {s}px ${BOLD}`, Math.round(base * 0.13), W * 0.88);
  ctx.save();
  ctx.translate(W / 2, topY(H, portrait) + size * 0.6);
  const s = 2.1 - 1.1 * k * k;
  ctx.scale(s, s);
  ctx.globalAlpha *= k;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = size * 0.12;
  ctx.strokeStyle = INK;
  ctx.strokeText(label, 0, 0);
  ctx.fillStyle = GOLD;
  ctx.fillText(label, 0, 0);
  const bar = Math.max(6, size * 0.1);
  const tw = Math.min(ctx.measureText(label).width, W * 0.5);
  ctx.fillStyle = RED;
  ctx.fillRect(-tw / 2, size * 0.62, tw / 2, bar);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, size * 0.62, tw / 2, bar);
  if (sub) {
    ctx.font = `700 ${Math.round(size * 0.32)}px ${TYPE}`;
    ctx.lineWidth = size * 0.06;
    ctx.strokeText(sub, 0, size * 1.05);
    ctx.fillStyle = CREAM;
    ctx.fillText(sub, 0, size * 1.05);
  }
  ctx.restore();
}

function drawPin(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, r * 1.6);
  ctx.bezierCurveTo(-r * 0.6, r * 0.9, -r, r * 0.4, -r, 0);
  ctx.arc(0, 0, r, Math.PI, 0);
  ctx.bezierCurveTo(r, r * 0.4, r * 0.6, r * 0.9, 0, r * 1.6);
  ctx.fillStyle = RED;
  ctx.fill();
  ctx.lineWidth = r * 0.15;
  ctx.strokeStyle = CREAM;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.38, 0, TAU);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.restore();
}

// Label kertas nama/tempat, meluncur dari kiri
function drawTag(ctx, text, sub, pin, lt, W, H, base, portrait) {
  const k = backOut(lt / 0.4);
  const x0 = W * 0.045;
  const y0 = topY(H, portrait);
  const pinR = pin ? base * 0.03 : 0;
  const left = x0 + (pin ? pinR * 2.6 : 0);
  const maxW = W - left - W * 0.06;
  const title = String(text).toUpperCase();
  const ts = fitFont(ctx, title, `900 {s}px ${BOLD}`, Math.round(base * 0.066), maxW - base * 0.06);
  const titleW = ctx.measureText(title).width;
  let ss = 0, subW = 0;
  if (sub) {
    ss = fitFont(ctx, sub, `700 {s}px ${TYPE}`, Math.round(base * 0.035), maxW - base * 0.06);
    subW = ctx.measureText(sub).width;
  }
  const bar = base * 0.014;
  const padX = base * 0.025;
  const bw = Math.max(titleW, subW) + padX * 2 + bar;
  const bh = ts * 1.25 + (sub ? ss * 1.35 : 0) + base * 0.012;
  ctx.save();
  ctx.translate((1 - k) * -(bw + left), 0);
  ctx.globalAlpha *= clamp01(lt / 0.15);
  ctx.translate(left, y0);
  ctx.rotate(-0.025);
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = base * 0.025;
  ctx.shadowOffsetY = base * 0.008;
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, bw, bh);
  ctx.shadowColor = "transparent";
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, bar, bh);
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = `900 ${ts}px ${BOLD}`;
  ctx.fillStyle = INK;
  ctx.fillText(title, bar + padX, base * 0.008);
  if (sub) {
    ctx.font = `700 ${ss}px ${TYPE}`;
    ctx.fillStyle = "#5b4632";
    ctx.fillText(sub, bar + padX, ts * 1.2 + base * 0.004);
  }
  ctx.restore();
  if (pin) {
    const drop = easeOut((lt - 0.15) / 0.3);
    if (drop > 0) {
      ctx.save();
      ctx.globalAlpha *= drop;
      drawPin(ctx, x0 + pinR, y0 + bh / 2 - pinR * 0.5 - (1 - drop) * base * 0.08, pinR);
      ctx.restore();
    }
  }
}

// Kata + waktu dalam scene. Project lama tanpa sc.words: waktu ditaksir dari panjang huruf.
export function sceneWords(sc) {
  if (Array.isArray(sc.words) && sc.words.length) return sc.words;
  const ws = splitWords(sc.text);
  const total = ws.reduce((a, w) => a + w.length + 1, 0) || 1;
  const len = sc.end - sc.start;
  let acc = 0;
  return (sc._words = sc._words || ws.map((w) => {
    const s = sc.start + (acc / total) * len;
    acc += w.length + 1;
    return [w, s, sc.start + (acc / total) * len];
  }));
}

function drawFollow(ctx, lt, W, H, base, portrait, accent, lang, nextPart) {
  const k = backOut(lt / 0.4);
  const out = clamp01((OUTRO - lt) / 0.25);
  const tapped = lt > 1.3;
  const label = tapped ? (lang === "en" ? "✓ FOLLOWING" : "✓ DIIKUTI") : "+ FOLLOW";
  const size = Math.round(base * 0.075);
  ctx.save();
  ctx.globalAlpha = out;
  ctx.translate(W / 2, H * (portrait ? 0.5 : 0.5));
  ctx.scale(k * (tapped ? 1 : 1 + 0.04 * Math.sin(lt * 9)), k * (tapped ? 1 : 1 + 0.04 * Math.sin(lt * 9)));
  ctx.font = `900 ${size}px ${BOLD}`;
  const tw = ctx.measureText(label).width;
  const bw = tw + size * 1.4, bh = size * 1.55;
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = size * 0.4;
  ctx.fillStyle = tapped ? "#555" : accent;
  ctx.beginPath();
  ctx.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 0, size * 0.05);
  const sub = nextPart ? (lang === "id" ? `jangan lewatkan part ${nextPart}` : `part ${nextPart} is next`) : lang === "en" ? "for the next story" : "biar gak ketinggalan video berikutnya";
  const ss = fitFont(ctx, sub, `900 {s}px ${BOLD}`, Math.round(size * 0.48), W * 0.86);
  ctx.font = `900 ${ss}px ${BOLD}`;
  ctx.lineWidth = ss * 0.28;
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(0,0,0,0.9)";
  ctx.strokeText(sub.toUpperCase(), 0, -bh * 0.95);
  ctx.fillText(sub.toUpperCase(), 0, -bh * 0.95);
  // jari mengetuk ujung kanan tombol
  const tap = easeOut((lt - 0.6) / 0.6);
  ctx.font = `${Math.round(size * 1.2)}px system-ui, sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("👆", bw * 0.3 + (1 - tap) * size * 1.4, bh * 0.05 + (1 - tap) * size * 1.4 + (tapped ? size * 0.08 : 0));
  ctx.restore();
}
