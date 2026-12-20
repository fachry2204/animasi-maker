/**
 * Bank suara sintetis (efek otomatis v2). Semua bunyi dibuat dari rumus: aman hak cipta, 0 KB di ZIP.
 * ONESHOT[id](sr, v) -> Float32Array mono, v = varian 0..2 (nada, panjang, acak sedikit beda).
 * AMBIENCE[id](sr, seconds, seed) -> Float32Array mono, suara latar suasana yang bisa diulang.
 */

const TAU = Math.PI * 2;

export function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 4294967296) * 2 - 1;
  };
}
const env = (t, a, d) => (t < a ? t / a : Math.exp(-(t - a) / d));
const buf = (sr, sec) => new Float32Array(Math.max(1, Math.floor(sr * sec)));

// Biquad RBJ: bandpass / lowpass / highpass, frekuensi boleh berubah per sampel
function biquad(type) {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x, f, q, sr) => {
    const w = (TAU * Math.min(f, sr * 0.45)) / sr, cw = Math.cos(w), al = Math.sin(w) / (2 * q);
    let b0, b1, b2;
    if (type === "bp") { b0 = al; b1 = 0; b2 = -al; }
    else if (type === "lp") { b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = b0; }
    else { b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = b0; }
    const a0 = 1 + al, a1 = -2 * cw, a2 = 1 - al;
    const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

// noise yang disaring bandpass dengan frekuensi menyapu: dasar semua whoosh
function sweep(sr, sec, f0, f1, shape, q, seed) {
  const o = buf(sr, sec), r = rng(seed), bp = biquad("bp");
  for (let i = 0; i < o.length; i++) {
    const p = i / o.length;
    o[i] = bp(r(), f0 * Math.pow(f1 / f0, p), q, sr) * shape(p);
  }
  return o;
}
const bell = (p) => Math.sin(Math.PI * p) ** 2;

function tone(sr, sec, fn) {
  const o = buf(sr, sec);
  for (let i = 0; i < o.length; i++) o[i] = fn(i / sr, i / o.length);
  return o;
}

const saw = (ph) => 2 * (ph - Math.floor(ph + 0.5));

// Beberapa pukulan pada waktu yang ditentukan; one(jarak dari pukulan, urutan pukulan)
function strikes(sr, sec, times, one) {
  const o = buf(sr, sec);
  times.forEach((at, k) => {
    const a = Math.floor(at * sr);
    for (let i = a; i < o.length; i++) {
      const d = (i - a) / sr;
      if (d > 1.2) break;
      o[i] += one(d, k);
    }
  });
  return o;
}

// Logam dan lonceng: nada-nada tidak selaras yang meredup, nada tinggi lebih cepat hilang
function partials(sr, sec, freqs, decay, seed) {
  const r = seed ? rng(seed) : null, hp = biquad("hp");
  return tone(sr, sec, (t) => freqs.reduce((s, f, k) => s + Math.sin(TAU * f * t) * Math.exp(-t / (decay / (1 + k * 0.3))) / (1 + k * 0.25), 0) + (r ? hp(r(), 3000, 0.7, sr) * Math.exp(-t / 0.012) : 0));
}

export const ONESHOT = {
  // ── transisi ────────────────────────────────────────────────────────
  whoosh: (sr, v) => sweep(sr, 0.4 + 0.08 * v, 300 + 80 * v, 3500 - 400 * v, bell, 0.9, 11 + v),
  whoosh_long: (sr, v) => sweep(sr, 0.9 + 0.15 * v, 200, 5000 - 600 * v, (p) => Math.sin(Math.PI * p) ** 1.5, 0.7, 21 + v),
  whoosh_rev: (sr, v) => sweep(sr, 0.6 + 0.1 * v, 600, 4500, (p) => p ** 2.5 * (p > 0.96 ? (1 - p) * 25 : 1), 0.8, 31 + v),
  swish: (sr, v) => sweep(sr, 0.2 + 0.04 * v, 1800 + 300 * v, 7000, bell, 1.4, 41 + v),
  swoosh_up: (sr, v) => {
    const n = sweep(sr, 0.5, 400, 6000, (p) => p * bell(p) * 2, 0.8, 51 + v);
    for (let i = 0; i < n.length; i++) { const t = i / sr; n[i] += Math.sin(TAU * (300 + 1200 * t * t) * t * (1 + 0.1 * v)) * 0.25 * bell(i / n.length); }
    return n;
  },
  glitch: (sr, v) => {
    const o = buf(sr, 0.35), r = rng(61 + v);
    let hold = 0, cnt = 0;
    for (let i = 0; i < o.length; i++) {
      if (cnt-- <= 0) { hold = r() * (Math.abs(r()) > 0.3 ? 1 : 0.1); cnt = Math.floor(sr * (0.002 + 0.01 * Math.abs(r()))); }
      const t = i / sr;
      o[i] = (hold * 0.7 + Math.sign(Math.sin(TAU * (220 + 330 * v) * t)) * 0.25 * (Math.floor(t * 40) % 2)) * (1 - i / o.length);
    }
    return o;
  },
  tape_stop: (sr, v) => {
    const sec = 0.7, o = buf(sr, sec);
    let ph = 0;
    for (let i = 0; i < o.length; i++) {
      const p = i / o.length, f = (180 + 40 * v) * (1 - p) ** 2;
      ph += f / sr;
      o[i] = (saw(ph) * 0.6 + Math.sin(TAU * ph * 0.5) * 0.4) * (1 - p);
    }
    return o;
  },
  riser: (sr, v) => {
    const sec = 1.4 + 0.3 * v, n = sweep(sr, sec, 200, 6000, (p) => p ** 2 * (p > 0.97 ? (1 - p) * 33 : 1), 0.6, 71 + v);
    for (let i = 0; i < n.length; i++) { const t = i / sr, p = i / n.length; n[i] += Math.sin(TAU * (150 + 700 * p * p) * t) * 0.3 * p * p; }
    return n;
  },
  sub_drop: (sr, v) => tone(sr, 1.6, (t) => Math.sin(TAU * (110 * Math.exp(-t * 3) + 28 + 4 * v) * t) * env(t, 0.005, 0.55)),

  // ── hantaman ────────────────────────────────────────────────────────
  boom: (sr, v) => {
    const o = buf(sr, 2.2), r = rng(81 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      o[i] = Math.sin(TAU * (70 * Math.exp(-t * 2.2) + 30 + 4 * v) * t) * env(t, 0.004, 0.6) + lp(r(), 300, 0.7, sr) * env(t, 0.005, 0.5) * 2.5;
    }
    return o;
  },
  braam: (sr, v) => {
    const o = buf(sr, 2.6), f = [55, 55.4, 82.4, 110.3].map((x) => x * (1 + 0.06 * v)), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      let s = 0;
      for (const ff of f) s += saw(ff * t);
      o[i] = lp(s / 3, 300 + 1800 * env(t, 0.05, 0.4), 0.9, sr) * env(t, 0.03, 1.1);
    }
    return o;
  },
  thud: (sr, v) => tone(sr, 0.5, (t) => Math.sin(TAU * (120 * Math.exp(-t * 25) + 50 + 8 * v) * t) * env(t, 0.002, 0.08)),
  hit_soft: (sr, v) => {
    const o = buf(sr, 0.5), r = rng(91 + v), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = bp(r(), 900 + 300 * v, 1.2, sr) * env(t, 0.001, 0.05) * 2 + Math.sin(TAU * 90 * t) * env(t, 0.002, 0.07); }
    return o;
  },
  punch: (sr, v) => {
    const o = buf(sr, 0.35), r = rng(101 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = lp(r(), 2500, 0.7, sr) * env(t, 0.001, 0.02) * 2 + Math.sin(TAU * (160 * Math.exp(-t * 30) + 60) * t) * env(t, 0.001, 0.06); }
    return o;
  },
  stamp: (sr, v) => {
    const o = buf(sr, 0.6), r = rng(111 + v);
    let lp = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      lp += 0.25 * (r() - lp);
      o[i] = Math.sin(TAU * (90 * Math.exp(-t * 18) + 45 + 6 * v) * t) * env(t, 0.002, 0.09) + lp * env(t, 0.001, 0.025) * 1.4;
    }
    return o;
  },

  // ── antarmuka ───────────────────────────────────────────────────────
  pop: (sr, v) => tone(sr, 0.15, (t) => Math.sin(TAU * (500 + 200 * v) * (1 + 6 * Math.exp(-t * 60)) * t) * env(t, 0.001, 0.03)),
  // sinus + sedikit harmonik (versi kotak terlalu menusuk)
  blip: (sr, v) => tone(sr, 0.12, (t) => { const f = [880, 1175, 1568][v]; return (Math.sin(TAU * f * t) + 0.15 * Math.sin(TAU * 2 * f * t)) * env(t, 0.001, 0.04); }),
  tick: (sr, v) => {
    const o = buf(sr, 0.06), r = rng(121 + v), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) o[i] = hp(r(), 3000 + 1000 * v, 0.7, sr) * env(i / sr, 0.0005, 0.006);
    return o;
  },
  ding: (sr, v) => tone(sr, 1.2, (t) => { const f = [1318, 1568, 1760][v]; return (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2.76 * t)) * env(t, 0.002, 0.35); }),
  typewriter: (sr, v) => {
    const hits = [0, 0.1, 0.19, 0.3, 0.38, 0.5].map((h, k) => h * (1 + 0.1 * v) + (k % 2) * 0.01 * v);
    const o = buf(sr, 0.7), r = rng(131 + v), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      let s = 0;
      for (const h of hits) { const d = t - h; if (d >= 0 && d < 0.05) s += r() * Math.exp(-d / 0.006) + Math.sin(TAU * 1800 * d) * Math.exp(-d / 0.01) * 0.3; }
      o[i] = hp(s, 400, 0.7, sr);
    }
    return o;
  },
  keyboard: (sr, v) => {
    const r0 = rng(141 + v), hits = [];
    for (let t = 0; t < 0.9; t += 0.06 + Math.abs(r0()) * 0.08) hits.push(t);
    const o = buf(sr, 1.0), r = rng(151 + v), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      let s = 0;
      for (const h of hits) { const d = t - h; if (d >= 0 && d < 0.03) s += r() * Math.exp(-d / 0.004); }
      o[i] = bp(s, 2500, 0.8, sr) * 2;
    }
    return o;
  },
  shutter: (sr, v) => {
    const o = buf(sr, 0.25), r = rng(161 + v), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = hp(r(), 1500, 0.7, sr) * (env(t, 0.001, 0.012) + (t > 0.07 + 0.01 * v ? env(t - 0.07 - 0.01 * v, 0.001, 0.015) : 0)); }
    return o;
  },
  notif: (sr, v) => tone(sr, 0.5, (t) => { const f = t < 0.1 ? [988, 1046, 880][v] : [1318, 1568, 1318][v]; return Math.sin(TAU * f * t) * env(t < 0.1 ? t : t - 0.1, 0.002, 0.12) * 0.8; }),

  // ── ajaib ───────────────────────────────────────────────────────────
  shimmer: (sr, v) => {
    const fr = [1046, 1318, 1568, 2093, 2637].map((f) => f * (1 + 0.05 * v));
    return tone(sr, 1.6, (t) => fr.reduce((s, f, k) => s + Math.sin(TAU * f * t + k) * (0.5 + 0.5 * Math.sin(TAU * (3 + k) * t)), 0) / fr.length * env(t, 0.15, 0.5));
  },
  sparkle: (sr, v) => {
    const r = rng(171 + v), notes = [...Array(8)].map(() => ({ t: Math.abs(r()) * 0.6, f: 2000 + Math.abs(r()) * 3000 }));
    return tone(sr, 1.0, (t) => notes.reduce((s, n) => (t >= n.t ? s + Math.sin(TAU * n.f * (t - n.t)) * env(t - n.t, 0.001, 0.08) : s), 0) * 0.5);
  },
  chime: (sr, v) => tone(sr, 1.8, (t) => [523, 659, 784].reduce((s, f, k) => (t >= k * 0.09 ? s + Math.sin(TAU * f * (1 + 0.12 * v) * (t - k * 0.09)) * env(t - k * 0.09, 0.003, 0.5) : s), 0) / 2),

  // ── lucu ────────────────────────────────────────────────────────────
  boing: (sr, v) => {
    let ph = 0;
    return tone(sr, 0.7, (t) => { const f = (180 + 60 * v) * (1 + 0.6 * Math.sin(TAU * 12 * t) * Math.exp(-t * 4)); ph += f / sr; return Math.sin(TAU * ph) * env(t, 0.003, 0.25); });
  },
  slide_whistle: (sr, v) => {
    let ph = 0;
    const up = v !== 1;
    return tone(sr, 0.8, (t, p) => { const f = up ? 500 + 1300 * p : 1800 - 1300 * p; ph += f / sr; return Math.sin(TAU * ph) * Math.sin(Math.PI * p) * (1 + 0.05 * Math.sin(TAU * 6 * t)); });
  },
  scratch: (sr, v) => {
    const o = buf(sr, 0.45), r = rng(181 + v), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const p = i / o.length, sp = Math.sin(TAU * (1.5 + 0.5 * v) * p); o[i] = bp(r(), 600 + 2400 * Math.abs(sp), 2, sr) * Math.abs(sp) * 3 * (1 - p * 0.5); }
    return o;
  },

  // ── dramatis ────────────────────────────────────────────────────────
  sting: (sr, v) => {
    const chord = [[146.8, 174.6, 220, 293.7], [138.6, 164.8, 207.7, 277.2], [155.6, 185, 233.1, 311.1]][v];
    const lp = biquad("lp");
    return tone(sr, 1.8, (t) => lp(chord.reduce((s, f) => s + saw(f * t) + saw(f * 1.004 * t), 0) / 8, 600 + 3000 * env(t, 0.01, 0.3), 0.8, sr) * env(t, 0.01, 0.7));
  },
  heartbeat: (sr, v) => tone(sr, 0.9, (t) => Math.sin(TAU * (50 + 4 * v) * t) * env(t, 0.005, 0.07) + (t > 0.22 ? Math.sin(TAU * 46 * (t - 0.22)) * env(t - 0.22, 0.005, 0.06) * 0.7 : 0)),
  clock: (sr, v) => {
    const o = buf(sr, 2.05), r = rng(191 + v), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, d = t % 0.5; o[i] = hp(r(), 2500, 1, sr) * env(d, 0.0005, 0.008) * (Math.floor(t / 0.5) % 2 ? 0.6 : 1); }
    return o;
  },

  // ── bisnis ──────────────────────────────────────────────────────────
  cash: (sr, v) => {
    const o = buf(sr, 1.1), r = rng(201 + v), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      const rattle = t < 0.25 ? hp(r(), 3000, 0.7, sr) * (Math.floor(t * 60) % 2) * 0.5 : 0;
      const d = t - 0.25;
      o[i] = rattle + (d > 0 ? (Math.sin(TAU * 2093 * d) + 0.5 * Math.sin(TAU * 3136 * d)) * env(d, 0.002, 0.3) : 0);
    }
    return o;
  },
  coin: (sr, v) => tone(sr, 0.6, (t) => { const f = t < 0.08 ? 988 * (1 + 0.1 * v) : 1318 * (1 + 0.1 * v); return Math.sign(Math.sin(TAU * f * t)) * 0.3 * env(t < 0.08 ? t : t - 0.08, 0.001, 0.15); }),

  // ── suara cerita ────────────────────────────────────────────────────
  knock: (sr, v) => strikes(sr, 0.65, [0, 0.17 + 0.02 * v, 0.34 + 0.04 * v], (d) => (Math.sin(TAU * 190 * d) + 0.6 * Math.sin(TAU * 410 * d)) * Math.exp(-d / 0.028)),
  door_creak: (sr, v) => {
    const o = buf(sr, 1.2), r = rng(211 + v), bp = biquad("bp");
    let next = 0, kick = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr, p = i / o.length;
      if (t >= next) { kick = 1; next = t + 1 / (24 + 34 * Math.sin(Math.PI * p) + 5 * r()); }
      kick *= 0.992;
      o[i] = bp(kick * (0.6 + 0.4 * r()), 780 + 420 * p + 110 * v, 7, sr) * Math.sin(Math.PI * p) ** 0.6;
    }
    return o;
  },
  door_slam: (sr, v) => {
    const o = buf(sr, 0.9), r = rng(221 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = Math.sin(TAU * (95 * Math.exp(-t * 14) + 48) * t) * env(t, 0.001, 0.09) + lp(r(), 1400, 0.7, sr) * env(t, 0.001, 0.03) * 2 + (t > 0.12 ? lp(r(), 700, 1, sr) * env(t - 0.12, 0.002, 0.07) * 0.6 : 0); }
    return o;
  },
  footsteps: (sr, v) => {
    const o = buf(sr, 1.75), r = rng(231 + v), lp = biquad("lp");
    const at = [0, 0.43, 0.84, 1.28];
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      let hit = 0;
      for (const h of at) { const d = t - h; if (d >= 0 && d < 0.2) hit += Math.sin(TAU * (85 + 12 * v) * d) * Math.exp(-d / 0.035) + r() * Math.exp(-d / 0.012) * 0.45; }
      o[i] = lp(hit, 2200, 0.7, sr);
    }
    return o;
  },
  paper: (sr, v) => {
    const o = buf(sr, 0.42 + 0.06 * v), r = rng(241 + v), r2 = rng(245 + v), hp = biquad("hp");
    let flut = 0, cnt = 0;
    for (let i = 0; i < o.length; i++) {
      if (cnt-- <= 0) { flut = 0.35 + 0.65 * Math.abs(r2()); cnt = Math.floor(sr * 0.012); }
      o[i] = hp(r(), 1800, 0.7, sr) * flut * bell(i / o.length);
    }
    return o;
  },
  pen_scribble: (sr, v) => {
    const o = buf(sr, 0.65), r = rng(251 + v), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = bp(r(), 2600 + 700 * Math.sin(TAU * (9 + v) * t), 2.5, sr) * Math.abs(Math.sin(TAU * (9 + v) * t)) ** 1.5 * bell(i / o.length) ** 0.4; }
    return o;
  },
  glass_break: (sr, v) => {
    const o = buf(sr, 1.3), r = rng(261 + v), hp = biquad("hp"), shards = [...Array(26)].map(() => ({ t: Math.abs(r()) * 0.75, f: 2300 + Math.abs(r()) * 5200 }));
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      let s = hp(r(), 2500, 0.8, sr) * env(t, 0.001, 0.06) * 1.3;
      for (const n of shards) if (t >= n.t) s += Math.sin(TAU * n.f * (t - n.t)) * Math.exp(-(t - n.t) / 0.05) * 0.2;
      o[i] = s;
    }
    return o;
  },
  water_drop: (sr, v) => tone(sr, 0.32, (t) => Math.sin(TAU * (520 + 90 * v + 900 * Math.min(1, t / 0.07) ** 2) * t) * env(t, 0.002, 0.05)),
  splash: (sr, v) => {
    const o = buf(sr, 1.0), r = rng(271 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, p = i / o.length; o[i] = lp(r(), 6000 * Math.exp(-p * 2.5) + 500, 0.7, sr) * env(t, 0.006, 0.22) + Math.sin(TAU * (300 + 800 * p) * t) * (Math.sin(TAU * 17 * t) > 0.75 ? 0.25 : 0) * (1 - p); }
    return o;
  },
  thunder: (sr, v) => {
    const o = buf(sr, 3.0), r = rng(281 + v), r2 = rng(285 + v), lp = biquad("lp");
    let crack = 1, cnt = 0, hold = 1;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      if (cnt-- <= 0) { hold = 0.35 + 0.65 * Math.abs(r2()); cnt = Math.floor(sr * 0.05); }
      crack *= 0.9995;
      o[i] = lp(r(), 170 + 1500 * crack ** 3, 0.7, sr) * hold * env(t, 0.008, 1.0);
    }
    return o;
  },
  wind_gust: (sr, v) => sweep(sr, 1.5 + 0.2 * v, 260, 980 - 90 * v, (p) => Math.sin(Math.PI * p) ** 1.6, 0.9, 291 + v),
  fire_whoosh: (sr, v) => {
    const o = buf(sr, 0.9), r = rng(301 + v), r2 = rng(305 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const p = i / o.length, c = Math.abs(r2()) > 0.998 ? r() * 2.4 : 0; o[i] = lp(r(), 300 + 1900 * Math.sin(Math.PI * p), 0.7, sr) * Math.sin(Math.PI * p) ** 1.2 + c * (1 - p); }
    return o;
  },
  sword_clang: (sr, v) => partials(sr, 0.95, [1760, 2480, 3190, 4270, 5510].map((f) => f * (1 + 0.04 * v)), 0.24, 311 + v),
  metal_clang: (sr, v) => partials(sr, 1.2, [410, 702, 1124, 1693, 2380].map((f) => f * (1 + 0.05 * v)), 0.34, 321 + v),
  arrow: (sr, v) => {
    const n = sweep(sr, 0.42, 5200, 900, (p) => (p < 0.8 ? p / 0.8 : 0), 2 + v * 0.3, 331 + v);
    const at = Math.floor(0.33 * sr);
    for (let i = at; i < n.length; i++) { const d = (i - at) / sr; n[i] += Math.sin(TAU * 170 * d) * Math.exp(-d / 0.03); }
    return n;
  },
  horse_hoof: (sr, v) => strikes(sr, 1.7, [0, 0.11, 0.3, 0.42, 0.72, 0.83, 1.02, 1.14, 1.36], (d, k) => (Math.sin(TAU * (330 + 20 * v) * d) + 0.7 * Math.sin(TAU * 820 * d)) * Math.exp(-d / 0.022) * (k % 2 ? 0.7 : 1)),
  car_pass: (sr, v) => {
    const o = buf(sr, 2.3), r = rng(341 + v), lp = biquad("lp");
    let ph = 0;
    for (let i = 0; i < o.length; i++) {
      const p = i / o.length, d = p - 0.5;
      ph += (92 + 10 * v - 34 * Math.tanh(d * 7)) / sr;
      o[i] = lp(saw(ph) * 0.55 + r() * 0.4, 750, 0.8, sr) * Math.exp(-d * d * 15);
    }
    return o;
  },
  siren: (sr, v) => {
    let ph = 0;
    return tone(sr, 2.0, (t, p) => { ph += (820 + 260 * Math.sin(TAU * (1.2 + 0.2 * v) * t)) / sr; return Math.sin(TAU * ph) * Math.sin(Math.PI * p) ** 0.5; });
  },
  phone_buzz: (sr, v) => tone(sr, 0.95, (t) => { const on = t < 0.36 || (t > 0.5 && t < 0.86); return on ? (Math.sin(TAU * (165 + 8 * v) * t) + 0.45 * Math.sin(TAU * 330 * t)) * (0.6 + 0.4 * Math.sin(TAU * 31 * t)) : 0; }),
  phone_ring: (sr, v) => tone(sr, 1.15, (t) => (t < 0.55 || t > 0.72 ? (Math.sin(TAU * 950 * t) + Math.sin(TAU * (1320 + 40 * v) * t)) * (Math.sin(TAU * 21 * t) > 0 ? 0.5 : 0.08) : 0)),
  applause: (sr, v) => {
    const o = buf(sr, 2.2), r = rng(351 + v), bp = biquad("bp"), claps = [...Array(150)].map(() => Math.abs(r()) * 2.05);
    for (const at of claps) { const a = Math.floor(at * sr), g = 0.35 + 0.65 * Math.abs(r()); for (let i = 0; i < sr * 0.03 && a + i < o.length; i++) o[a + i] += r() * Math.exp(-i / sr / 0.006) * g; }
    for (let i = 0; i < o.length; i++) o[i] = bp(o[i], 1700, 0.5, sr) * Math.sin(Math.PI * i / o.length) ** 0.5;
    return o;
  },
  crowd_gasp: (sr, v) => {
    const o = buf(sr, 0.75), r = rng(361 + v), a = biquad("bp"), b = biquad("bp");
    for (let i = 0; i < o.length; i++) { const p = i / o.length, x = r(); o[i] = (a(x, 620 + 420 * p, 3, sr) + b(x, 1420 + 560 * p, 3, sr)) * (p < 0.7 ? (p / 0.7) ** 1.5 : (1 - p) / 0.3); }
    return o;
  },
  bird: (sr, v) => {
    const notes = [[0, 3400], [0.17, 4300], [0.33, 3700], [0.52, 4700]].map(([t, f]) => [t, f * (1 + 0.06 * v)]);
    return tone(sr, 0.85, (t) => { let s = 0; for (const [a, f] of notes) { const d = t - a; if (d >= 0 && d < 0.12) s += Math.sin(TAU * (f + 900 * Math.sin(TAU * 24 * d)) * d) * Math.sin(Math.PI * d / 0.12); } return s; });
  },
  lock_click: (sr, v) => strikes(sr, 0.3, [0, 0.09 + 0.015 * v], (d) => (Math.sin(TAU * 2300 * d) + Math.sin(TAU * 3600 * d)) * Math.exp(-d / 0.007)),
  rock_fall: (sr, v) => {
    const r = rng(371 + v), at = [...Array(15)].map(() => Math.abs(r()) * 1.25).sort((a, b) => a - b);
    return strikes(sr, 1.6, at, (d, k) => Math.sin(TAU * (75 + (k * 37) % 125) * d) * Math.exp(-d / 0.05) * (1 - k / 22));
  },
  wood_crack: (sr, v) => {
    const o = buf(sr, 0.45), r = rng(381 + v), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = bp(r(), 1500 + 300 * v, 1.2, sr) * env(t, 0.0005, 0.02) * 3 + Math.sin(TAU * 130 * t) * env(t, 0.001, 0.07) + (t > 0.07 ? bp(r(), 900, 2, sr) * env(t - 0.07, 0.001, 0.025) : 0); }
    return o;
  },
  explosion: (sr, v) => {
    const o = buf(sr, 2.4), r = rng(391 + v), lp = biquad("lp"), r2 = rng(395 + v);
    for (let i = 0; i < o.length; i++) { const t = i / sr, debris = t > 0.25 && Math.abs(r2()) > 0.9986 ? r() * 1.5 : 0; o[i] = lp(r(), 1800 * Math.exp(-t * 2.6) + 110, 0.7, sr) * env(t, 0.003, 0.65) * 2 + Math.sin(TAU * (58 * Math.exp(-t * 1.6) + 26) * t) * env(t, 0.004, 0.5) + debris * Math.exp(-t * 1.1); }
    return o;
  },

  // ── alat musik pendek ───────────────────────────────────────────────
  gong: (sr, v) => partials(sr, 3.2, [108, 163.5, 219, 331, 447].map((f) => f * (1 + 0.07 * v)), 1.25, 0),
  bell: (sr, v) => partials(sr, 2.6, [220, 441, 527, 662, 879, 1323].map((f) => f * (1 + 0.12 * v)), 0.8, 0),
  kentongan: (sr, v) => strikes(sr, 0.75, [0, 0.21, 0.42], (d) => (Math.sin(TAU * (430 + 45 * v) * d) + 0.55 * Math.sin(TAU * (880 + 60 * v) * d)) * Math.exp(-d / 0.05)),
  gamelan: (sr, v) => {
    const f = [587, 659, 784][v];
    return tone(sr, 1.5, (t) => (Math.sin(TAU * f * t) + Math.sin(TAU * f * 1.006 * t) + 0.3 * Math.sin(TAU * f * 2.74 * t) * Math.exp(-t * 6)) * env(t, 0.002, 0.5));
  },
  drum_roll: (sr, v) => {
    const o = buf(sr, 1.5), r = rng(401 + v), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, p = i / o.length, d = t % (0.05 - 0.006 * v); const end = p > 0.9 ? 1.5 : 0.3 + 0.7 * p; o[i] = bp(r(), 1800, 0.7, sr) * Math.exp(-d / 0.018) * end * (p > 0.97 ? (1 - p) * 33 : 1); }
    return o;
  },
  war_drum: (sr, v) => strikes(sr, 1.15, [0, 0.42 + 0.05 * v], (d, k) => Math.sin(TAU * (66 + 58 * Math.exp(-d * 22)) * d) * Math.exp(-d / 0.17) * (k ? 0.75 : 1)),
  harp: (sr, v) => {
    const scale = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880, 1046.5].map((f) => f * (1 + 0.06 * v));
    return tone(sr, 1.9, (t) => scale.reduce((s, f, k) => { const d = t - k * 0.065; return d >= 0 ? s + (Math.sin(TAU * f * d) + 0.3 * Math.sin(TAU * 2 * f * d)) * Math.exp(-d / 0.42) : s; }, 0) * 0.3);
  },
  pluck: (sr, v) => tone(sr, 1.2, (t) => { const f = [196, 220, 246.9][v]; return (Math.sin(TAU * f * t) + 0.55 * Math.sin(TAU * 2 * f * t) + 0.3 * Math.sin(TAU * 3 * f * t) * Math.exp(-t * 7)) * env(t, 0.002, 0.34); }),
  piano_soft: (sr, v) => tone(sr, 2.0, (t) => { const f = [220, 261.6, 329.6][v]; return (Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * 2 * f * t) * Math.exp(-t * 2) + 0.18 * Math.sin(TAU * 3 * f * t) * Math.exp(-t * 4)) * env(t, 0.006, 0.7); }),
  piano_tense: (sr, v) => tone(sr, 2.0, (t) => { const f = [110, 116.5, 123.5][v]; return (Math.sin(TAU * f * t) + Math.sin(TAU * f * 1.0595 * t) + 0.4 * Math.sin(TAU * 2 * f * t)) * env(t, 0.005, 0.72); }),
  strings_rise: (sr, v) => {
    const lp = biquad("lp"), f = [146.8, 147.5, 220, 293.7].map((x) => x * (1 + 0.06 * v));
    return tone(sr, 2.1, (t, p) => lp(f.reduce((s, x) => s + saw(x * (1 + 0.012 * p) * t), 0) / 4, 300 + 2900 * p * p, 0.8, sr) * p ** 2 * (p > 0.95 ? (1 - p) * 20 : 1));
  },
  flute: (sr, v) => {
    const r = rng(411 + v), notes = [[0, 523.3], [0.42, 587.3], [0.82, 659.3]].map(([a, f]) => [a, f * (1 - 0.07 * v)]);
    return tone(sr, 1.6, (t, p) => { let f = notes[0][1]; for (const [a, x] of notes) if (t >= a) f = x; return (Math.sin(TAU * f * t + 0.3 * Math.sin(TAU * 5 * t)) + r() * 0.05) * Math.min(1, t / 0.1) * Math.min(1, (1 - p) * 5); });
  },
  choir: (sr, v) => {
    const a = biquad("bp"), b = biquad("bp"), f = [196, 246.9, 293.7].map((x) => x * (1 + 0.05 * v));
    return tone(sr, 2.3, (t, p) => { const x = f.reduce((s, y) => s + saw(y * t) + saw(y * 1.005 * t), 0) / 6; return (a(x, 740, 5, sr) + b(x, 1120, 5, sr)) * Math.sin(Math.PI * p) ** 0.8; });
  },
  low_swell: (sr, v) => tone(sr, 1.7, (t, p) => (Math.sin(TAU * (55 + 5 * v) * t) + 0.5 * Math.sin(TAU * (82.4 + 5 * v) * t) + 0.16 * Math.sin(TAU * 220 * t)) * Math.sin(Math.PI * p) ** 1.5),
  reverse_cymbal: (sr, v) => {
    const o = buf(sr, 1.1 + 0.15 * v), r = rng(421 + v), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) { const p = i / o.length; o[i] = hp(r(), 3200, 0.7, sr) * p ** 3 * (p > 0.98 ? (1 - p) * 50 : 1); }
    return o;
  },

  // ── pelan dan halus: untuk perpindahan yang tidak ingin terdengar ───
  air_soft: (sr, v) => sweep(sr, 0.5 + 0.08 * v, 420, 1500 + 200 * v, (p) => Math.sin(Math.PI * p) ** 2.2, 0.55, 431 + v),
  soft_sweep: (sr, v) => {
    const o = buf(sr, 0.36 + 0.05 * v), r = rng(441 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const p = i / o.length; o[i] = lp(r(), 2600 - 1900 * p, 0.6, sr) * Math.sin(Math.PI * p) ** 2; }
    return o;
  },
  tap_soft: (sr, v) => tone(sr, 0.16, (t) => Math.sin(TAU * (290 + 55 * v) * t) * env(t, 0.002, 0.03)),
  bubble_pop: (sr, v) => tone(sr, 0.17, (t) => Math.sin(TAU * (280 + 60 * v + 1300 * t) * t) * env(t, 0.002, 0.04)),

  // ── layar dan teknologi ─────────────────────────────────────────────
  radar: (sr, v) => strikes(sr, 1.15, [0, 0.33, 0.66], (d, k) => Math.sin(TAU * (1180 + 90 * v) * d) * Math.exp(-d / 0.09) * [1, 0.45, 0.2][k]),
  data: (sr, v) => {
    const r = rng(451 + v), notes = [...Array(11)].map(() => 900 + Math.floor(Math.abs(r()) * 6) * 310);
    return tone(sr, 0.5, (t) => { const k = Math.floor(t / 0.045); return k < notes.length ? (Math.sin(TAU * notes[k] * t) + 0.25 * Math.sin(TAU * 2 * notes[k] * t)) * Math.exp(-(t % 0.045) / 0.018) : 0; });
  },
  zap: (sr, v) => {
    const r = rng(461 + v), hp = biquad("hp");
    let ph = 0;
    return tone(sr, 0.45, (t, p) => { ph += (150 + 70 * Math.abs(r())) / sr; return (saw(ph) * 0.5 + hp(r(), 2200, 0.8, sr) * (Math.sin(TAU * 110 * t) > 0 ? 0.7 : 0.1)) * (1 - p) ** 1.3; });
  },
  laser: (sr, v) => {
    let ph = 0;
    return tone(sr, 0.32, (t, p) => { ph += ((2500 - 400 * v) * Math.exp(-p * (3.2 + v * 0.6)) + 120) / sr; return Math.sin(TAU * ph) * (1 - p); });
  },
  alarm: (sr, v) => {
    const lp = biquad("lp");
    return tone(sr, 1.2, (t) => lp(saw((Math.floor(t * 4) % 2 ? 720 : 930 + 30 * v) * t), 1900, 0.7, sr) * (0.6 + 0.4 * Math.sin(TAU * 4 * t)));
  },
  correct: (sr, v) => tone(sr, 0.55, (t) => { const f = t < 0.11 ? 660 * (1 + 0.1 * v) : 990 * (1 + 0.1 * v); return (Math.sin(TAU * f * t) + 0.2 * Math.sin(TAU * 2 * f * t)) * env(t < 0.11 ? t : t - 0.11, 0.002, 0.14); }),
  wrong: (sr, v) => {
    const lp = biquad("lp");
    return tone(sr, 0.6, (t) => (t < 0.22 || t > 0.28 ? lp(saw((140 - 10 * v) * t), 650, 0.7, sr) * Math.min(1, (0.6 - t) * 14) : 0));
  },

  // ── lucu tambahan ───────────────────────────────────────────────────
  splat: (sr, v) => {
    const o = buf(sr, 0.38), r = rng(471 + v), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, p = i / o.length; o[i] = lp(r(), 2600 * Math.exp(-p * 3.5) + 180, 2.2, sr) * env(t, 0.002, 0.09) + Math.sin(TAU * (190 - 110 * p) * t) * env(t, 0.002, 0.06); }
    return o;
  },
  squeak: (sr, v) => {
    let ph = 0;
    return tone(sr, 0.26, (t, p) => { ph += (1400 + 950 * Math.sin(Math.PI * p) + 150 * v) / sr; return Math.sin(TAU * ph) * Math.sin(Math.PI * p); });
  },
  tada: (sr, v) => {
    const lp = biquad("lp"), k = 1 + 0.06 * v;
    return tone(sr, 1.05, (t) => { const on = t < 0.11 || t > 0.15, c = (t < 0.15 ? [349, 440, 523] : [392, 494, 587]).map((f) => f * k); return on ? lp(c.reduce((s, f) => s + saw(f * t), 0) / 3, 2800, 0.8, sr) * (t < 0.15 ? 0.8 : env(t - 0.15, 0.01, 0.34)) : 0; });
  },
  honk: (sr, v) => {
    const lp = biquad("lp");
    return tone(sr, 0.36, (t, p) => lp(saw((262 + 22 * v) * t) + saw((330 + 22 * v) * t), 1300, 2, sr) * Math.min(1, p * 22) * Math.min(1, (1 - p) * 9));
  },
  rimshot: (sr, v) => {
    const o = strikes(sr, 0.95, [0, 0.14], (d, k) => Math.sin(TAU * (k ? 118 : 158) * d) * Math.exp(-d / 0.07));
    const r = rng(481 + v), hp = biquad("hp"), at = Math.floor(0.36 * sr);
    for (let i = at; i < o.length; i++) { const d = (i - at) / sr; o[i] += hp(r(), 6000, 0.7, sr) * Math.exp(-d / 0.17) * 0.7; }
    return o;
  },
  sad_trombone: (sr, v) => {
    const lp = biquad("lp"), notes = [233, 220, 207.7, 196].map((f) => f * (1 + 0.05 * v));
    let ph = 0;
    return tone(sr, 1.9, (t, p) => { const k = Math.min(3, Math.floor(t / 0.38)), last = k === 3, d = t - k * 0.38; ph += notes[k] * (last ? 1 + 0.025 * Math.sin(TAU * 6 * d) : 1) / sr; return lp(saw(ph), 950, 1.3, sr) * Math.min(1, d * 24) * (last ? (1 - p) * 2.4 : Math.min(1, (0.38 - d) * 18)); });
  }
};

export const ONESHOT_IDS = Object.keys(ONESHOT);

// ── suara latar (diulang di bawah narasi, volume kecil) ───────────────
export const AMBIENCE = {
  forest(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), bp = biquad("bp"), r2 = rng(seed + 5);
    let chirp = -1, f = 3000;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      if (chirp <= 0 && Math.abs(r2()) > 0.99993) { chirp = 0.16; f = 2600 + Math.abs(r2()) * 2400; }
      let s = bp(r(), 500 + 200 * Math.sin(TAU * 0.11 * t), 0.7, sr) * 0.6;
      if (chirp > 0) { s += Math.sin(TAU * (f + 700 * Math.sin(TAU * 22 * t)) * t) * Math.sin(Math.PI * chirp / 0.16) * 0.22; chirp -= 1 / sr; }
      o[i] = s;
    }
    return o;
  },
  cave(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp"), r2 = rng(seed + 9);
    let at = -9, f = 900;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      if (t - at > 1.2 && Math.abs(r2()) > 0.99997) { at = t; f = 650 + Math.abs(r2()) * 800; }
      const d = t - at;
      o[i] = lp(r(), 160, 0.7, sr) * 0.8 + (d < 0.7 ? Math.sin(TAU * f * d) * Math.exp(-d / 0.05) * 0.5 + Math.sin(TAU * f * (d - 0.16)) * (d > 0.16 ? Math.exp(-(d - 0.16) / 0.08) * 0.2 : 0) : 0);
    }
    return o;
  },
  storm(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), hp = biquad("hp"), lp = biquad("lp"), r2 = rng(seed + 2);
    let roll = 0;
    for (let i = 0; i < o.length; i++) {
      if (Math.abs(r2()) > 0.99999) roll = 1;
      roll *= 0.99997;
      o[i] = hp(r(), 1300, 0.7, sr) * 0.5 + lp(r(), 120 + 200 * roll, 0.7, sr) * (0.3 + 1.4 * roll);
    }
    return o;
  },
  desert(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), bp = biquad("bp"), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, g = 0.55 + 0.45 * Math.sin(TAU * 0.07 * t); o[i] = bp(r(), 300 + 180 * Math.sin(TAU * 0.05 * t), 0.5, sr) * g + hp(r(), 4200, 0.7, sr) * 0.1 * g; }
    return o;
  },
  crowd(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), a = biquad("bp"), b = biquad("bp"), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, x = r(); o[i] = (a(x, 480 + 110 * Math.sin(TAU * 1.7 * t), 3, sr) * (0.65 + 0.35 * Math.sin(TAU * 2.3 * t)) + b(x, 1080 + 200 * Math.sin(TAU * 2.9 * t), 4, sr) * (0.5 + 0.5 * Math.sin(TAU * 1.3 * t)) * 0.7) + lp(x, 180, 0.7, sr) * 0.4; }
    return o;
  },
  room(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = lp(r(), 260, 0.7, sr) * 0.8 + Math.sin(TAU * 60 * t) * 0.05 + Math.sin(TAU * 120 * t) * 0.02; }
    return o;
  },
  underwater(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp"), r2 = rng(seed + 11);
    let b = -1, f = 500;
    for (let i = 0; i < o.length; i++) {
      const t = i / sr;
      if (b <= 0 && Math.abs(r2()) > 0.99985) { b = 0.09; f = 280 + Math.abs(r2()) * 650; }
      let s = lp(r(), 230 + 80 * Math.sin(TAU * 0.2 * t), 1.4, sr);
      if (b > 0) { s += Math.sin(TAU * (f + 4200 * (0.09 - b)) * t) * Math.sin(Math.PI * b / 0.09) * 0.35; b -= 1 / sr; }
      o[i] = s;
    }
    return o;
  },
  wind(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = bp(r(), 400 + 300 * Math.sin(TAU * 0.13 * t) + 150 * Math.sin(TAU * 0.31 * t), 0.8, sr) * (0.6 + 0.4 * Math.sin(TAU * 0.09 * t)); }
    return o;
  },
  ocean(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, w = (Math.sin(TAU * t / 6.5) + 1) / 2; o[i] = lp(r(), 400 + 2200 * w ** 3, 0.6, sr) * (0.25 + 0.75 * w ** 2); }
    return o;
  },
  rain(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), hp = biquad("hp"), r2 = rng(seed + 7);
    for (let i = 0; i < o.length; i++) { const drop = Math.abs(r2()) > 0.9995 ? r2() * 3 : 0; o[i] = hp(r() * 0.6 + drop, 1200, 0.7, sr); }
    return o;
  },
  fire(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp"), r2 = rng(seed + 3);
    let crack = 0;
    for (let i = 0; i < o.length; i++) {
      if (Math.abs(r2()) > 0.9993) crack = 1;
      crack *= 0.995;
      o[i] = lp(r(), 500, 0.7, sr) * 0.7 + r() * crack * 0.8;
    }
    return o;
  },
  crickets(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp");
    for (let i = 0; i < o.length; i++) {
      const t = i / sr, chirp = (Math.floor(t * 3.3) % 4 < 2 ? 1 : 0) * (Math.sin(TAU * 40 * t) > 0 ? 1 : 0);
      o[i] = Math.sin(TAU * 4400 * t) * chirp * 0.25 + Math.sin(TAU * 3900 * (t + 0.37)) * ((Math.floor(t * 2.7 + 0.5) % 5 < 2 ? 1 : 0) * (Math.sin(TAU * 36 * t) > 0 ? 1 : 0)) * 0.15 + lp(r(), 200, 0.7, sr) * 0.3;
    }
    return o;
  },
  heartbeat(sr, sec) {
    return tone(sr, sec, (t) => { const b = t % 1.05; return Math.sin(TAU * 50 * b) * env(b, 0.005, 0.07) + (b > 0.22 ? Math.sin(TAU * 46 * (b - 0.22)) * env(b - 0.22, 0.005, 0.06) * 0.7 : 0); });
  },
  clock(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), hp = biquad("hp");
    for (let i = 0; i < o.length; i++) { const t = i / sr, d = t % 0.5; o[i] = hp(r(), 2500, 1, sr) * env(d, 0.0005, 0.008) * (Math.floor(t / 0.5) % 2 ? 0.6 : 1) * 1.5; }
    return o;
  },
  cosmic(sr, sec) {
    return tone(sr, sec, (t) => (Math.sin(TAU * 55 * t) * 0.5 + Math.sin(TAU * 82.4 * t + Math.sin(TAU * 0.1 * t)) * 0.3 + Math.sin(TAU * 220 * t) * 0.08 * (1 + Math.sin(TAU * 0.07 * t)) + Math.sin(TAU * 329.6 * t) * 0.05 * (1 + Math.sin(TAU * 0.11 * t))) * 0.8);
  },
  tension(sr, sec) {
    return tone(sr, sec, (t) => (Math.sin(TAU * 36.7 * t) + 0.5 * Math.sin(TAU * 38.9 * t) + 0.3 * Math.sin(TAU * 73.4 * t) + 0.12 * Math.sin(TAU * 587 * t) * (0.5 + 0.5 * Math.sin(TAU * 0.2 * t))) * 0.6);
  },
  city(sr, sec, seed) {
    const o = buf(sr, sec), r = rng(seed), lp = biquad("lp"), bp = biquad("bp");
    for (let i = 0; i < o.length; i++) { const t = i / sr; o[i] = lp(r(), 350, 0.7, sr) * 0.8 + bp(r(), 900 + 400 * Math.sin(TAU * 0.05 * t), 3, sr) * 0.15; }
    return o;
  }
};

export const AMBIENCE_IDS = Object.keys(AMBIENCE);

const cache = new Map();
// Bunyi siap pakai, dinormalisasi ke puncak 1
export function oneShot(id, sr, v = 0) {
  const key = `${id}|${sr}|${v}`;
  if (cache.has(key)) return cache.get(key);
  const s = (ONESHOT[id] || ONESHOT.whoosh)(sr, v % 3);
  normalize(s);
  cache.set(key, s);
  return s;
}

export function normalize(s) {
  let peak = 0;
  for (let i = 0; i < s.length; i++) peak = Math.max(peak, Math.abs(s[i]));
  if (peak > 0) for (let i = 0; i < s.length; i++) s[i] /= peak;
  return s;
}
