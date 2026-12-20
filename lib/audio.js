/**
 * Audio: decode, potong jeda diam, encode WAV, pecah per potongan untuk transkrip.
 * Semua jalan di browser (Web Audio), tidak ada upload kecuali potongan 16 kHz untuk transkrip.
 */

export async function decodeFile(file) {
  const ctx = new AudioContext();
  try {
    return await ctx.decodeAudioData(await file.arrayBuffer());
  } finally {
    ctx.close();
  }
}

function mixMono(buf) {
  if (buf.numberOfChannels === 1) return buf.getChannelData(0);
  const out = new Float32Array(buf.length);
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < d.length; i++) out[i] += d[i] / buf.numberOfChannels;
  }
  return out;
}

/**
 * Cari bagian bersuara. Jeda lebih panjang dari maxGap dipendekkan jadi keepGap.
 * threshold dalam dBFS, relatif ke level puncak audio supaya rekaman pelan tetap terbaca.
 * Hasil: daftar { start, end } dalam detik pada audio asli.
 */
export function detectSpeech(buf, { thresholdDb = -38, maxGap = 0.35, keepGap = 0.12, minSpeech = 0.08 } = {}) {
  const mono = mixMono(buf);
  const sr = buf.sampleRate;
  const win = Math.round(sr * 0.01);
  const frames = Math.floor(mono.length / win);
  const rms = new Float32Array(frames);
  let peak = 1e-9;
  for (let f = 0; f < frames; f++) {
    let sum = 0;
    for (let i = f * win; i < (f + 1) * win; i++) sum += mono[i] * mono[i];
    rms[f] = Math.sqrt(sum / win);
    if (rms[f] > peak) peak = rms[f];
  }
  const gate = peak * Math.pow(10, thresholdDb / 20);
  const regions = [];
  let cur = null;
  for (let f = 0; f < frames; f++) {
    const t = f * 0.01;
    if (rms[f] >= gate) {
      if (!cur) cur = { start: t, end: t + 0.01 };
      else cur.end = t + 0.01;
    } else if (cur && t - cur.end > maxGap) {
      regions.push(cur);
      cur = null;
    }
  }
  if (cur) regions.push(cur);
  const pad = keepGap / 2;
  return regions
    .filter((r) => r.end - r.start >= minSpeech)
    .map((r) => ({ start: Math.max(0, r.start - pad), end: Math.min(buf.duration, r.end + pad) }));
}

// Gabungkan potongan bersuara jadi AudioBuffer baru, dengan fade 5 ms di sambungan supaya tidak "klik"
export function buildCleanBuffer(buf, regions) {
  const sr = buf.sampleRate;
  const total = regions.reduce((n, r) => n + Math.round((r.end - r.start) * sr), 0);
  const out = new AudioBuffer({ length: Math.max(1, total), numberOfChannels: buf.numberOfChannels, sampleRate: sr });
  const fade = Math.round(sr * 0.005);
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const src = buf.getChannelData(c);
    const dst = out.getChannelData(c);
    let pos = 0;
    for (const r of regions) {
      const a = Math.round(r.start * sr);
      const len = Math.round((r.end - r.start) * sr);
      for (let i = 0; i < len; i++) {
        let g = 1;
        if (i < fade) g = i / fade;
        else if (i > len - fade) g = (len - i) / fade;
        dst[pos + i] = (src[a + i] || 0) * g;
      }
      pos += len;
    }
  }
  return out;
}

export async function resample(buf, rate, channels = 1) {
  const len = Math.ceil(buf.duration * rate);
  const ctx = new OfflineAudioContext(channels, len, rate);
  const node = ctx.createBufferSource();
  node.buffer = buf;
  node.connect(ctx.destination);
  node.start();
  return ctx.startRendering();
}

export function encodeWav(buf, from = 0, to = buf.duration) {
  const sr = buf.sampleRate;
  const ch = buf.numberOfChannels;
  const a = Math.floor(from * sr);
  const b = Math.min(buf.length, Math.floor(to * sr));
  const n = Math.max(0, b - a);
  const view = new DataView(new ArrayBuffer(44 + n * ch * 2));
  const str = (o, s) => [...s].forEach((c, i) => view.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  view.setUint32(4, 36 + n * ch * 2, true);
  str(8, "WAVE");
  str(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, ch, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * ch * 2, true);
  view.setUint16(32, ch * 2, true);
  view.setUint16(34, 16, true);
  str(36, "data");
  view.setUint32(40, n * ch * 2, true);
  const chans = [...Array(ch)].map((_, c) => buf.getChannelData(c));
  let o = 44;
  for (let i = a; i < b; i++) {
    for (let c = 0; c < ch; c++) {
      const v = Math.max(-1, Math.min(1, chans[c][i]));
      view.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true);
      o += 2;
    }
  }
  return new Blob([view.buffer], { type: "audio/wav" });
}

/**
 * Titik potong untuk transkrip: tiap ~maxLen detik, digeser ke jeda terdekat
 * supaya kata tidak terbelah di tengah.
 */
export function chunkPoints(buf16k, maxLen = 55) {
  const speech = detectSpeech(buf16k, { maxGap: 0.15, keepGap: 0 });
  const points = [0];
  let last = 0;
  while (buf16k.duration - last > maxLen) {
    const target = last + maxLen;
    const gaps = [];
    for (let i = 1; i < speech.length; i++) {
      const mid = (speech[i - 1].end + speech[i].start) / 2;
      if (mid > last + maxLen * 0.5 && mid <= target) gaps.push(mid);
    }
    const cut = gaps.length ? gaps[gaps.length - 1] : target;
    points.push(cut);
    last = cut;
  }
  points.push(buf16k.duration);
  return points;
}

export function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result).split(",")[1]);
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });
}

export function fmtTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}
