/**
 * Musik latar: campur narasi + lagu upload jadi 1 AudioBuffer sebelum render.
 * Lagu lebih pendek dari video diulang dari awal dengan crossfade (tidak di-reverse).
 * Auto-ducking: musik turun saat narator bicara, naik lagi di jeda.
 */
import { detectSpeech } from "./audio.js";

const XFADE = 1.5;      // dtk crossfade di sambungan loop
const FADE_IN = 2;
const FADE_OUT = 3;
const DUCK_TO = 0.4;    // saat bicara musik tinggal 40% (turun 60%)
const DUCK_ATTACK = 0.25;
const DUCK_RELEASE = 0.6;
const DUCK_MERGE = 0.8; // jeda < 0,8 dtk tidak menaikkan musik (biar tidak naik-turun terus)
const STEP = 0.01;      // resolusi kurva volume

// Bagian bicara digabung supaya ducking tidak "memompa" di jeda pendek antar kata
export function duckRegions(voice) {
  const out = [];
  for (const r of detectSpeech(voice, { maxGap: 0.3, keepGap: 0 })) {
    const last = out[out.length - 1];
    if (last && r.start - last.end < DUCK_MERGE) last.end = r.end;
    else out.push({ ...r });
  }
  return out;
}

// Kurva volume musik per 10 ms: volume × fade awal/akhir × ducking
function gainCurve(total, volume, regions) {
  const n = Math.max(2, Math.ceil(total / STEP) + 1);
  const curve = new Float32Array(n);
  const duck = new Float32Array(n).fill(1);
  for (const r of regions || []) {
    const a = r.start - DUCK_ATTACK, b = r.end + DUCK_RELEASE;
    for (let i = Math.max(0, Math.floor(a / STEP)); i < n && i * STEP <= b; i++) {
      const t = i * STEP;
      const k = t < r.start ? 1 - (1 - DUCK_TO) * ((t - a) / DUCK_ATTACK)
        : t <= r.end ? DUCK_TO
          : DUCK_TO + (1 - DUCK_TO) * ((t - r.end) / DUCK_RELEASE);
      if (k < duck[i]) duck[i] = k;
    }
  }
  const fin = Math.min(FADE_IN, total / 2), fout = Math.min(FADE_OUT, total / 2);
  for (let i = 0; i < n; i++) {
    const t = Math.min(i * STEP, total);
    const fade = Math.min(1, t / fin, (total - t) / fout);
    curve[i] = volume * Math.max(0, fade) * duck[i];
  }
  return curve;
}

/**
 * voice: AudioBuffer narasi. music: AudioBuffer lagu.
 * opts: { volume 0..1, duck (bool), regions? (hasil duckRegions, untuk cache), seconds? (batasi durasi, untuk preview) }
 */
export async function mixMusic(voice, music, { volume = 0.15, duck = true, regions = null, seconds = null } = {}) {
  const sr = voice.sampleRate;
  const total = seconds ? Math.min(seconds, voice.duration) : voice.duration;
  // Ikut jumlah channel narasi: video 30 menit stereo bisa makan ratusan MB RAM, narasi mono cukup mono
  const channels = Math.min(2, voice.numberOfChannels);
  const ctx = new OfflineAudioContext(channels, Math.ceil(total * sr), sr);

  const v = ctx.createBufferSource();
  v.buffer = voice;
  v.connect(ctx.destination);
  v.start(0);

  const bus = ctx.createGain();
  bus.connect(ctx.destination);
  bus.gain.setValueCurveAtTime(gainCurve(total, volume, duck ? regions || duckRegions(voice) : null), 0, total);

  // Loop dengan crossfade: tiap putaran mulai XFADE dtk sebelum putaran sebelumnya habis
  const xf = Math.min(XFADE, music.duration / 4);
  const step = music.duration - xf;
  for (let i = 0, t = 0; t < total; i++, t += step) {
    const src = ctx.createBufferSource();
    src.buffer = music;
    const env = ctx.createGain();
    env.gain.setValueAtTime(i > 0 ? 0 : 1, t);
    if (i > 0) env.gain.linearRampToValueAtTime(1, t + xf);
    if (t + music.duration < total) {
      env.gain.setValueAtTime(1, t + step);
      env.gain.linearRampToValueAtTime(0, t + music.duration);
    }
    src.connect(env).connect(bus);
    src.start(t);
  }

  const out = await ctx.startRendering();
  // Cegah pecah (clipping) kalau puncak narasi + musik lewat 1,0
  let peak = 0;
  for (let c = 0; c < out.numberOfChannels; c++) {
    const d = out.getChannelData(c);
    for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; }
  }
  if (peak > 0.99) {
    const k = 0.99 / peak;
    for (let c = 0; c < out.numberOfChannels; c++) {
      const d = out.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] *= k;
    }
  }
  return out;
}
