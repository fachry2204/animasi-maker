/**
 * Memecah narasi jadi scene pendek. Input: daftar kata { w, s, e } (detik pada audio bersih).
 * Scene saling menyambung tanpa celah (scene berikut mulai di akhir scene sebelumnya),
 * jadi video tidak pernah menampilkan layar kosong.
 */

import { splitWords, joinWords } from "./languages.js";

const END_PUNCT = /[.!?…。！？؟।]["')\]]?$/;
const SOFT_PUNCT = /[,;:—\-、，،؛]["')\]]?$/;

export function wordsToScenes(words, duration, { target = 2.6, min = 1.2, max = 4.2 } = {}) {
  const clean = words.filter((w) => w.w && w.w.trim());
  if (!clean.length) return [];
  const groups = [];
  let cur = [];
  for (let i = 0; i < clean.length; i++) {
    const w = clean[i];
    cur.push(w);
    const len = w.e - cur[0].s;
    const next = clean[i + 1];
    const text = w.w.trim();
    const wouldOverflow = next && next.e - cur[0].s > max;
    const speakerChange = next && w.sp && next.sp && next.sp !== w.sp; // drama 2 suara: 1 scene = 1 pembicara
    const breakHere =
      !next ||
      speakerChange ||
      (len >= min && END_PUNCT.test(text)) ||
      (len >= target && SOFT_PUNCT.test(text)) ||
      (len >= target * 1.25) ||
      wouldOverflow;
    if (breakHere) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);

  // Scene terakhir yang terlalu pendek digabung ke sebelumnya
  if (groups.length > 1) {
    const last = groups[groups.length - 1];
    const prev = groups[groups.length - 2];
    if (last[last.length - 1].e - last[0].s < min * 0.6 && majoritySpeaker(last) === majoritySpeaker(prev)) prev.push(...groups.pop());
  }

  return groups.map((g, i) => {
    const start = i === 0 ? 0 : g[0].s;
    const speaker = majoritySpeaker(g);
    return {
      n: i + 1,
      start,
      end: 0,
      text: joinWords(g.map((w) => w.w.trim())).replace(/\s+([,.!?;:])/g, "$1"),
      // waktu tiap kata: efek otomatis (lib/director.js) jatuh tepat di kata yang diucapkan
      words: g.map((w) => [w.w.trim(), Math.round(w.s * 100) / 100, Math.round((w.e ?? w.s) * 100) / 100]),
      kind: "image",
      prompt: "",
      cardText: "",
      status: "",
      ...(speaker ? { speaker } : {})
    };
  }).map((sc, i, arr) => ({ ...sc, end: i < arr.length - 1 ? arr[i + 1].start : duration }));
}

function majoritySpeaker(group) {
  const count = {};
  for (const w of group) if (w.sp) count[w.sp] = (count[w.sp] || 0) + 1;
  const best = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
  return best ? Number(best[0]) : 0;
}

// ---------------------------------------------------------------------
// Drama 2 suara: siapa yang bicara diambil dari label "Speaker 1:/Speaker 2:" di naskah,
// lalu dicocokkan ke kata hasil transkrip (tanpa analisis suara).
// ---------------------------------------------------------------------
const norm = (w) => String(w).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]/gu, "");

// Naskah berlabel -> token { w, sp } berurutan. Baris tanpa label ikut pembicara sebelumnya.
export function parseDialog(script) {
  const tokens = [];
  let sp = 1;
  for (const raw of String(script || "").split(/\r?\n/)) {
    const m = raw.match(/^\s*Speaker\s*([12])\s*:\s*(.*)$/i);
    if (m) sp = Number(m[1]);
    const text = (m ? m[2] : raw).replace(/<[^<>\n]{1,30}>/g, " ");
    for (const w of splitWords(text)) tokens.push({ w, sp });
  }
  return tokens;
}

function close(a, b) {
  if (a === b) return true;
  if (a.length < 4 || b.length < 4) return false;
  if (a.startsWith(b) || b.startsWith(a)) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let diff = 0;
  for (let i = 0, j = 0; i < a.length && j < b.length; i++, j++) {
    if (a[i] === b[j]) continue;
    if (++diff > 1) return false;
    if (a.length > b.length) j--;
    else if (b.length > a.length) i--;
  }
  return true;
}

// Tiap kata transkrip mencari pasangannya beberapa kata ke depan di naskah; pembicaranya ikut terbawa.
// Kata yang tidak ketemu (salah dengar Whisper) memakai pembicara posisi naskah saat itu.
export function assignSpeakers(words, scriptTokens) {
  const toks = scriptTokens.map((t) => ({ t: norm(t.w), sp: t.sp })).filter((t) => t.t);
  if (!toks.length) return words;
  let j = 0;
  let misses = 0;
  return words.map((w) => {
    const t = norm(w.w);
    if (t) {
      const reach = misses >= 6 ? 80 : 12;
      let hit = -1;
      for (let k = j; k < Math.min(toks.length, j + reach); k++) if (close(t, toks[k].t)) { hit = k; break; }
      if (hit >= 0) {
        j = hit + 1;
        misses = 0;
        return { ...w, sp: toks[hit].sp };
      }
      misses++;
    }
    return { ...w, sp: toks[Math.min(j, toks.length - 1)].sp };
  });
}

// Tempel naskah sendiri: urutan kata sama persis dengan naskah, jadi pembicara cukup disalin per posisi
export function speakersFromTokens(words, scriptTokens) {
  return words.map((w, i) => (scriptTokens[i] ? { ...w, sp: scriptTokens[i].sp } : w));
}

/**
 * Cadangan tanpa transkrip: naskah ditempel manual, waktu tiap kata ditaksir dari
 * bagian bersuara di audio bersih (dibagi rata menurut panjang huruf).
 */
export function alignScript(script, speechRegions) {
  const tokens = splitWords(script);
  const totalSpeech = speechRegions.reduce((n, r) => n + (r.end - r.start), 0);
  const totalChars = tokens.reduce((n, t) => n + t.length + 1, 0);
  if (!tokens.length || !totalSpeech) return [];
  const toTime = (speechPos) => {
    let acc = 0;
    for (const r of speechRegions) {
      const len = r.end - r.start;
      if (speechPos <= acc + len) return r.start + (speechPos - acc);
      acc += len;
    }
    return speechRegions[speechRegions.length - 1].end;
  };
  let chars = 0;
  return tokens.map((t) => {
    const s = toTime((chars / totalChars) * totalSpeech);
    chars += t.length + 1;
    const e = toTime((chars / totalChars) * totalSpeech);
    return { w: t, s, e };
  });
}

// Huruf non-Latin: tiap huruf Jepang, China, dan Korea kira-kira satu suku kata; Arab, Hindi, dan Thai sekitar dua huruf per suku kata
function otherScriptSyllables(word) {
  const blocks = (word.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g) || []).length;
  return blocks || (word.match(/\p{L}/gu) || []).length / 2;
}

// Bobot ucapan satu kata: jumlah suku kata, angka dihitung lebih panjang karena dibaca lengkap ("70%" = tujuh puluh persen)
function spokenWeight(word) {
  const t = word.toLowerCase();
  const digits = t.replace(/[^0-9]/g, "").length;
  const vowels = (t.replace(/[0-9%]/g, "").normalize("NFD").match(/[aiueoyаеёиоуыэюя]+/g) || []).length;
  return Math.max(digits * 2.2 + (t.includes("%") ? 2 : 0) + (vowels || otherScriptSyllables(t)), 1) + 0.25;
}

function placeByWeight(tokens, regions) {
  const total = regions.reduce((n, r) => n + (r.end - r.start), 0);
  const weights = tokens.map(spokenWeight);
  const sum = weights.reduce((a, b) => a + b, 0);
  const toTime = (pos) => {
    let acc = 0;
    for (const r of regions) {
      const len = r.end - r.start;
      if (pos <= acc + len) return r.start + (pos - acc);
      acc += len;
    }
    return regions[regions.length - 1].end;
  };
  let done = 0;
  return tokens.map((w, i) => {
    const s = toTime((done / sum) * total);
    done += weights[i];
    return { w, s, e: toTime((done / sum) * total) };
  });
}

const PAUSE = { minGap: 0.1, comma: 0.5, skip: 1, bonus: 1, maxGapBonus: 0.5, maxRate: 1.6, badRate: 1, window: 4 };

/**
 * Teks tanpa waktu (mis. dari Canvas) ke waktu kata. Tanda baca dicocokkan ke jeda di audio, memilih pasangan yang
 * membuat kecepatan bicara tiap segmen paling mendekati rata-rata potongan ini, lalu kata dibagi per suku kata di dalam segmen.
 * speechRegions harus memuat jeda pendek, jadi deteksinya memakai maxGap kecil.
 */
export function alignToPauses(script, speechRegions) {
  const tokens = splitWords(script);
  if (!tokens.length || !speechRegions.length) return [];
  const gaps = [];
  for (let i = 1; i < speechRegions.length; i++) {
    const d = speechRegions[i].start - speechRegions[i - 1].end;
    if (d >= PAUSE.minGap) gaps.push({ from: speechRegions[i - 1].end, to: speechRegions[i].start, d, region: i });
  }
  const wordsUpTo = [0];
  tokens.forEach((t) => wordsUpTo.push(wordsUpTo[wordsUpTo.length - 1] + spokenWeight(t)));
  const speechUpTo = [0];
  speechRegions.forEach((r) => speechUpTo.push(speechUpTo[speechUpTo.length - 1] + r.end - r.start));
  const totalWords = wordsUpTo[tokens.length];
  const totalSpeech = speechUpTo[speechRegions.length];
  const rate = totalSpeech / totalWords;
  const marks = [];
  tokens.forEach((t, i) => {
    if (i === tokens.length - 1) return;
    const strength = END_PUNCT.test(t) ? 1 : /[,;:—、，،؛]["')\]]?$/.test(t) ? PAUSE.comma : 0;
    if (strength) marks.push({ i, strength, at: wordsUpTo[i + 1] });
  });
  if (!marks.length || !gaps.length) return placeByWeight(tokens, speechRegions);

  const segmentCost = (w0, s0, w1, s1) => {
    const spoken = s1 - s0;
    if (spoken <= 0) return Infinity;
    const expected = (w1 - w0) * rate;
    const ratio = spoken / expected;
    return Math.abs(spoken - expected) + (ratio > PAUSE.maxRate || 1 / ratio > PAUSE.maxRate ? PAUSE.badRate : 0);
  };
  const skipped = (a, b) => {
    let cost = 0;
    for (let k = a; k < b; k++) cost += PAUSE.skip * marks[k].strength;
    return cost;
  };
  const speechAt = (g) => speechUpTo[g.region];
  const best = marks.map(() => new Float64Array(gaps.length).fill(Infinity));
  const prev = marks.map(() => new Int32Array(gaps.length).fill(-1));
  marks.forEach((m, i) => gaps.forEach((g, j) => {
    if (Math.abs(speechAt(g) - m.at * rate) > PAUSE.window) return;
    const gain = PAUSE.bonus * Math.min(g.d, PAUSE.maxGapBonus) * m.strength;
    let cost = segmentCost(0, 0, m.at, speechAt(g)) + skipped(0, i) - gain;
    for (let pi = 0; pi < i; pi++) {
      for (let pj = 0; pj < j; pj++) {
        if (best[pi][pj] === Infinity) continue;
        const c = best[pi][pj] + segmentCost(marks[pi].at, speechAt(gaps[pj]), m.at, speechAt(g)) + skipped(pi + 1, i) - gain;
        if (c < cost) { cost = c; prev[i][j] = pi * gaps.length + pj; }
      }
    }
    best[i][j] = cost;
  }));
  let last = null;
  let lastCost = segmentCost(0, 0, totalWords, totalSpeech) + skipped(0, marks.length);
  marks.forEach((m, i) => gaps.forEach((g, j) => {
    if (best[i][j] === Infinity) return;
    const c = best[i][j] + segmentCost(m.at, speechAt(g), totalWords, totalSpeech) + skipped(i + 1, marks.length);
    if (c < lastCost) { lastCost = c; last = [i, j]; }
  }));
  const anchors = [];
  while (last) {
    const [i, j] = last;
    anchors.unshift({ word: marks[i].i, gap: gaps[j] });
    const p = prev[i][j];
    last = p < 0 ? null : [Math.floor(p / gaps.length), p % gaps.length];
  }
  const clip = (a, b) => {
    const r = speechRegions.map((x) => ({ start: Math.max(x.start, a), end: Math.min(x.end, b) })).filter((x) => x.end > x.start);
    return r.length ? r : [{ start: a, end: Math.max(b, a + 0.01) }];
  };
  const out = [];
  let firstWord = 0;
  let start = speechRegions[0].start;
  for (const a of anchors) {
    out.push(...placeByWeight(tokens.slice(firstWord, a.word + 1), clip(start, a.gap.from)));
    firstWord = a.word + 1;
    start = a.gap.to;
  }
  out.push(...placeByWeight(tokens.slice(firstWord), clip(start, speechRegions[speechRegions.length - 1].end)));
  return out;
}

export function sceneLabel(sc) {
  const f = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  return `#${String(sc.n).padStart(2, "0")} ${f(sc.start)}-${f(sc.end)}`;
}
