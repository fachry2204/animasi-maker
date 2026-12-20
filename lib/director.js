/**
 * Sutradara efek otomatis (v2). AI memberi saran per scene (suasana, energi, suara latar, bunyi kunci,
 * elemen layar); aturan di sini menyaring supaya tidak berisik dan tidak berulang, lalu menyusun rencana
 * lengkap yang dibaca lib/effects.js saat render:
 *
 * sc.dir = { mood, energy, trans, transDur, cam, card, amb, cues: [{ t, id, v, vol, pan, big }], el: { type, text, sub, icon, t } | null }
 * Semua waktu dalam detik video (bukan relatif scene).
 */
import { ONESHOT_IDS, AMBIENCE_IDS } from "./sfx-bank.js";
import { splitWords } from "./languages.js";

export const MOODS = ["tegang", "misteri", "ajaib", "lucu", "sedih", "epik", "santai"];
export const ELEMENTS = ["name", "place", "date", "counter", "keyword", "question", "fact", "stamp", "icon"];
export const ICONS = ["moon", "earth", "sun", "warning", "clock", "pin", "heart", "money", "star", "fire", "water", "skull"];
export const INTENSITY = {
  kalem: { name: "Kalem", perMinute: 8, pulse: 20, transMinGap: 8, transMinEnergy: 3, bigGap: 15, elGap: 2, cueKeep: 0.5, amb: 0.04, vol: 0.8 },
  normal: { name: "Normal", perMinute: 14, pulse: 14, transMinGap: 5, transMinEnergy: 2, bigGap: 10, elGap: 1, cueKeep: 1, amb: 0.06, vol: 1 },
  rame: { name: "Rame", perMinute: 22, pulse: 9, transMinGap: 3, transMinEnergy: 1, bigGap: 6, elGap: 1, cueKeep: 1, amb: 0.08, vol: 1.15 }
};

const BIG = new Set(["boom", "braam", "sub_drop", "sting"]);

// Preset per tema: bunyi transisi per tingkat energi, hantaman, bunyi elemen, gaya kartu teks, warna aksen
export const THEMES = {
  sains: {
    name: "Sains / What-if", accent: "#4cc9f0",
    trans: { low: ["air_soft", "soft_sweep", "swish"], mid: ["whoosh", "swoosh_up", "soft_sweep", "data"], high: ["whoosh_long", "reverse_cymbal", "sub_drop", "glitch"] },
    hit: ["sub_drop", "boom", "low_swell", "braam"], ui: ["tap_soft", "radar", "data", "blip"], pin: "radar", key: "air_soft", magic: ["shimmer", "sparkle", "harp"],
    cards: ["counter", "neon", "outline", "glitch", "stack", "split"], amb: { tegang: "tension", misteri: "cosmic", ajaib: "cosmic", epik: "cosmic", sedih: "wind" }
  },
  sejarah: {
    name: "Sejarah", accent: "#d62839",
    trans: { low: ["paper", "air_soft", "soft_sweep"], mid: ["whoosh", "paper", "whoosh_rev", "reverse_cymbal"], high: ["whoosh_long", "war_drum", "boom", "gong"] },
    hit: ["boom", "war_drum", "braam", "gong", "stamp"], ui: ["paper", "pen_scribble", "shutter", "tick"], pin: "tap_soft", key: "punch", magic: ["chime", "harp", "flute"],
    cards: ["cinema", "type", "ribbon", "blur", "slam", "split"], amb: { tegang: "tension", misteri: "wind", sedih: "wind", epik: "tension" }
  },
  misteri: {
    name: "Misteri / Horor", accent: "#9d4edd",
    trans: { low: ["air_soft", "whoosh_rev", "wind_gust"], mid: ["whoosh_rev", "reverse_cymbal", "door_creak", "glitch"], high: ["braam", "strings_rise", "sub_drop", "glitch"] },
    hit: ["braam", "piano_tense", "sub_drop", "sting", "low_swell"], ui: ["water_drop", "tick", "heartbeat", "piano_tense"], pin: "tick", key: "hit_soft", magic: ["shimmer", "choir"],
    cards: ["glitch", "neon", "type", "outline", "stack", "slam"], amb: { tegang: "heartbeat", misteri: "tension", ajaib: "cosmic", sedih: "wind", epik: "tension", santai: "wind" }
  },
  drama: {
    name: "Drama", accent: "#ff006e",
    trans: { low: ["air_soft", "soft_sweep", "swish"], mid: ["whoosh", "reverse_cymbal", "whoosh_rev", "piano_soft"], high: ["sting", "strings_rise", "whoosh_long", "braam"] },
    hit: ["sting", "piano_tense", "braam", "crowd_gasp", "boom"], ui: ["heartbeat", "phone_buzz", "tap_soft", "piano_soft"], pin: "tap_soft", key: "punch", magic: ["shimmer", "chime", "harp"],
    cards: ["blur", "highlight", "slam", "cinema", "stack", "split", "type"], amb: { tegang: "heartbeat", misteri: "tension", sedih: "wind", epik: "tension" }
  },
  lucu: {
    name: "Lucu / Kartun", accent: "#ffbe0b",
    trans: { low: ["swish", "bubble_pop", "air_soft"], mid: ["swish", "slide_whistle", "bubble_pop", "squeak"], high: ["boing", "scratch", "splat", "whoosh_long"] },
    hit: ["boing", "honk", "rimshot", "splat", "tada", "sad_trombone"], ui: ["bubble_pop", "squeak", "pop", "correct"], pin: "pop", key: "bubble_pop", magic: ["sparkle", "chime", "tada"],
    cards: ["wave", "box", "slam", "stack", "counter", "split"], amb: { tegang: "clock", misteri: "crickets" }
  },
  bisnis: {
    name: "Bisnis / Uang", accent: "#2ec4b6",
    trans: { low: ["air_soft", "soft_sweep", "swish"], mid: ["whoosh", "swoosh_up", "soft_sweep", "data"], high: ["whoosh_long", "reverse_cymbal", "boom"] },
    hit: ["boom", "low_swell", "thud", "stamp", "cash"], ui: ["tap_soft", "keyboard", "notif", "coin", "correct"], pin: "tap_soft", key: "air_soft", magic: ["cash", "chime", "correct"],
    cards: ["counter", "highlight", "ribbon", "stack", "outline", "slam"], amb: { tegang: "clock", santai: "city", epik: "city" }
  }
};
export const THEME_IDS = Object.keys(THEMES);

// Tebakan tema tanpa AI: dari format naskah dan kategori gaya visual
export function guessTheme({ formatId, styleCat, title }) {
  const t = String(title || "").toLowerCase();
  if (formatId === "drakor") return "drama";
  if (formatId === "mystery" || styleCat === "Misteri" || /misteri|hantu|horor|seram/.test(t)) return "misteri";
  if (["story", "chrono", "life", "bio", "folk", "invent"].includes(formatId) || /sejarah|kisah|perang|kerajaan|19\d\d/.test(t)) return "sejarah";
  if (formatId === "promo" || /uang|bisnis|cuan|kaya|gaji|investasi|jualan/.test(t)) return "bisnis";
  if (styleCat === "Anak") return "lucu";
  return "sains";
}

const norm = (w) => String(w || "").toLowerCase().normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "");

// Waktu kata di dalam scene. Project lama tanpa sc.words: ditaksir dari posisi huruf di kalimat.
export function wordTime(sc, word) {
  const target = norm(word);
  const len = Math.max(0.1, sc.end - sc.start);
  if (!target) return sc.start + len * 0.35;
  if (Array.isArray(sc.words) && sc.words.length) {
    const hit = sc.words.find(([w]) => norm(w) === target) || sc.words.find(([w]) => norm(w).startsWith(target.slice(0, 4)) || target.startsWith(norm(w).slice(0, 4)) && norm(w).length >= 4);
    if (hit) return Math.min(sc.end - 0.15, Math.max(sc.start, hit[1]));
  }
  const text = String(sc.text || "").toLowerCase();
  const i = text.indexOf(String(word).toLowerCase());
  const frac = i >= 0 ? i / Math.max(1, text.length) : 0.35;
  return sc.start + len * Math.min(0.85, frac);
}

// Rencana tanpa AI (AI gagal / offline): energi dari posisi cerita + tanda baca, elemen dari angka & tanya
export function fallbackSuggestions(scenes) {
  const n = scenes.length;
  return scenes.map((sc, i) => {
    const pos = i / Math.max(1, n - 1);
    let energy = i === 0 ? 4 : pos > 0.65 && pos < 0.85 ? 4 : pos > 0.9 ? 2 : 3;
    if (/!/.test(sc.text)) energy = Math.min(5, energy + 1);
    const out = { n: sc.n, mood: energy >= 4 ? "tegang" : "santai", energy };
    if (sc.kind !== "text") {
      const num = String(sc.text).match(/\b\d[\d.,]*\s*(km|kg|tahun|juta|miliar|ribu|meter|persen|%|jam|hari|menit)?\b/i);
      if (/\?\s*$/.test(sc.text)) out.el = { type: "question", text: splitWords(sc.text).slice(-5).join(" ").replace(/\?$/, "") + "?" };
      else if (num && num[0].trim().length >= 2) out.el = { type: "counter", text: num[0].toUpperCase(), word: num[0].split(/\s/)[0] };
    }
    return out;
  });
}

export const OUTRO = 3.2;
export const stickerKey = (subject) => `sticker:${String(subject).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`;
const STOP = new Set(["yang", "dan", "dengan", "untuk", "karena", "tetapi", "tapi", "juga", "dalam", "pada", "bukan", "akan", "sudah", "masih", "bisa", "lebih", "sangat", "kalau", "jadi", "the", "and", "with", "that", "this"]);
const longestWord = (text) => splitWords(text).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")).filter((w) => !STOP.has(w.toLowerCase())).sort((a, b) => b.length - a.length)[0] || "";
// AI tidak memberi elemen di klimaks: ambil 2 kata terkuat (terpanjang, bukan kata sambung) sesuai urutan kalimat
function climaxKeyword(sc) {
  const words = splitWords(sc.text).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase()));
  const top = [...words].sort((a, b) => b.length - a.length).slice(0, 2);
  const text = words.filter((w) => top.includes(w)).slice(0, 2).join(" ").toUpperCase();
  return text ? { type: "keyword", text, word: top[0] } : null;
}

const pick = (arr, avoid, k) => {
  const pool = arr.filter((x) => !avoid.includes(x));
  return (pool.length ? pool : arr)[k % (pool.length || arr.length)];
};

const TRANS_LOW = ["fade", "leak", "zoom"];
const TRANS_MID = ["whip", "zoom", "fade", "leak"];
const TRANS_HIGH = ["flash", "whip", "glitch", "cut"];
const TRANS_DUR = { fade: 0.3, leak: 0.4, dip: 0.45, whip: 0.28, zoom: 0.32, flash: 0.22, glitch: 0.3, cut: 0, ink: 0.6 };

/**
 * suggestions: hasil AI (atau fallbackSuggestions) per scene { n, mood, energy, amb, cue, el }
 * opts: { theme, intensity: "kalem"|"normal"|"rame" }
 * Menulis sc.dir ke tiap scene.
 */
// Kisah religi dan cerita tenang: gaya teks yang khidmat saja, tanpa glitch atau huruf meloncat
const CALM_CARDS = ["cinema", "blur", "type", "split"];
// Cerita tenang: bunyi lembut. Islami: bunyi alam dan benda saja, tanpa alat musik, karena sebagian penonton menghindarinya.
const SOFT_THEME = {
  trans: { low: ["air_soft", "soft_sweep"], mid: ["air_soft", "soft_sweep", "paper"], high: ["air_soft", "reverse_cymbal", "low_swell"] },
  hit: ["low_swell", "piano_soft", "bell"], ui: ["tap_soft", "water_drop", "piano_soft"], pin: "tap_soft", key: "air_soft", magic: ["harp", "flute", "chime"]
};
const ISLAMI_THEME = {
  trans: { low: ["air_soft", "soft_sweep"], mid: ["air_soft", "soft_sweep", "paper"], high: ["wind_gust", "air_soft", "low_swell"] },
  hit: ["low_swell", "thud", "wind_gust"], ui: ["tap_soft", "water_drop", "paper"], pin: "tap_soft", key: "air_soft", magic: ["air_soft", "water_drop"]
};
const ISLAMI_ALLOWED = new Set(["air_soft", "soft_sweep", "swish", "whoosh", "paper", "pen_scribble", "wind_gust", "water_drop", "splash", "thunder", "fire_whoosh", "low_swell", "tap_soft", "thud", "footsteps", "knock", "door_creak", "door_slam", "rock_fall", "wood_crack", "bird", "horse_hoof", "lock_click"]);
const SOFT_BANNED = new Set(["glitch", "boing", "slide_whistle", "scratch", "honk", "rimshot", "sad_trombone", "splat", "squeak", "tada", "laser", "zap", "alarm", "siren", "braam", "sting", "boom", "explosion", "sub_drop", "wrong", "cash", "coin"]);
// Bunyi yang boleh muncul sering karena nyaris tidak terdengar; bunyi lain diberi jarak supaya tidak terasa berulang
const REPEAT_GAP = { air_soft: 7, soft_sweep: 7, swish: 9, whoosh: 11, tap_soft: 9, tick: 9, paper: 12 };
const DEFAULT_GAP = 26;

// Kata di narasi yang langsung menunjuk bunyi nyata. Dipakai kalau AI tidak memberi bunyi di baris itu.
const WORD_SFX = [
  [/^(pintu|door)/, "door_creak"], [/^(mengetuk|ketuk|knock)/, "knock"], [/^(langkah|footstep|berjalan)/, "footsteps"],
  [/^(petir|guntur|thunder)/, "thunder"], [/^(badai|angin|wind|storm)/, "wind_gust"], [/^(tetes|menetes|drip)/, "water_drop"], [/^(tenggelam|ombak|splash|tercebur)/, "splash"],
  [/^(api|apinya|kebakaran|terbakar|fire|flames?)$/, "fire_whoosh"], [/^(ledakan|meledak|bom|explosion|explode)/, "explosion"], [/^(batu|bebatuan|runtuh|longsor|rocks?)$/, "rock_fall"],
  [/^(kaca|pecah|glass|shatter)/, "glass_break"], [/^(patah|kayu|crack)$/, "wood_crack"], [/^(pedang|sword)/, "sword_clang"], [/^(besi|logam|baja|metal|iron)/, "metal_clang"], [/^(panah|arrow)/, "arrow"],
  [/^(kuda|horses?)$/, "horse_hoof"], [/^(mobil|motor|kendaraan|cars?)$/, "car_pass"], [/^(sirene|ambulans|polisi|siren)/, "siren"], [/^(telepon|ponsel|hp|handphone|phone)$/, "phone_buzz"],
  [/^(burung|birds?)$/, "bird"], [/^(kunci|terkunci|lock)/, "lock_click"], [/^(tepuk|applause)/, "applause"], [/^(terkejut|kaget|tercengang|gasp)/, "crowd_gasp"],
  [/^(buku|kertas|surat|halaman|kitab|paper|book|letter)s?$/, "paper"], [/^(menulis|tulisan|pena|writes?|writing)$/, "pen_scribble"], [/^(foto|memotret|photo)/, "shutter"], [/^(mengetik|keyboard|typing)/, "keyboard"],
  [/^(gong)$/, "gong"], [/^(lonceng|bells?)$/, "bell"], [/^(kentongan)$/, "kentongan"], [/^(gamelan)$/, "gamelan"], [/^(genderang|drums?|perang|peperangan|war)$/, "war_drum"],
  [/^(uang|rupiah|gaji|money)$/, "cash"], [/^(koin|coins?)$/, "coin"], [/^(jantung|heart)$/, "heartbeat"], [/^(sinyal|radar|signal)$/, "radar"], [/^(data|internet|komputer|computer)$/, "data"], [/^(listrik|setrum|electric)/, "zap"], [/^(alarm)$/, "alarm"]
];
function wordSfx(sc) {
  for (const raw of splitWords(sc.text)) {
    const w = norm(raw);
    for (const [re, id] of WORD_SFX) if (re.test(w)) return { word: raw, id };
  }
  return null;
}

export function buildPlan(scenes, suggestions, { theme = "sains", intensity = "normal", hasMatte = false, calm = false } = {}) {
  const T0 = THEMES[theme] || THEMES.sains;
  const T = calm === "islami" ? { ...T0, ...ISLAMI_THEME, cards: CALM_CARDS } : calm ? { ...T0, ...SOFT_THEME, cards: CALM_CARDS } : T0;
  const bannedInCalm = (id) => (calm === "islami" ? !ISLAMI_ALLOWED.has(id) : !!calm && SOFT_BANNED.has(id));
  const I = INTENSITY[intensity] || INTENSITY.normal;
  const byN = new Map((suggestions || []).map((x) => [Number(x.n), x]));
  let lastTransT = -9, lastBigT = -9, lastElIdx = -9, lastTrans = [], lastCam = "", lastSfx = [], cardK = 0, k = 0, lastCueT = 0;
  // klimaks: scene gambar berenergi tertinggi di paruh kedua (seri → yang paling akhir). Selalu dapat elemen.
  let climax = -1;
  scenes.forEach((sc, i) => {
    const e = Number((byN.get(sc.n) || {}).energy) || 0;
    if (sc.kind !== "text" && i > 0 && i >= scenes.length * 0.4 && e >= 4 && (climax < 0 || e >= (Number((byN.get(scenes[climax].n) || {}).energy) || 0))) climax = i;
  });
  let recent = [];
  const usedCount = {}, usedAt = {};
  const useSfx = (id, at) => { lastSfx = [id, ...lastSfx].slice(0, 3); usedCount[id] = (usedCount[id] || 0) + 1; if (at !== undefined) usedAt[id] = at; k++; return { id, v: usedCount[id] % 3 }; };
  const rested = (id, t) => t - (usedAt[id] ?? -999) >= (REPEAT_GAP[id] ?? DEFAULT_GAP);
  // Bunyi paling jarang dipakai yang sudah cukup lama tidak terdengar; kosong kalau semuanya baru saja dipakai
  const freshest = (pool, t) => pool.filter((id) => rested(id, t)).sort((a, b) => (usedCount[a] || 0) - (usedCount[b] || 0))[0];

  scenes.forEach((sc, i) => {
    const s = byN.get(sc.n) || {};
    const mood = MOODS.includes(s.mood) ? s.mood : "santai";
    let energy = Math.max(1, Math.min(5, Math.round(Number(s.energy) || 3)));
    if (i === 0) energy = Math.max(4, energy);
    const len = sc.end - sc.start;
    const dir = { mood, energy, trans: "fade", transDur: 0.25, cam: "push", card: null, amb: "", cues: [], el: null };

    // suara latar: saran AI kalau valid, kalau tidak dari preset tema per suasana
    const amb = AMBIENCE_IDS.includes(s.amb) ? s.amb : s.amb === "" ? "" : T.amb[mood] || "";
    dir.amb = amb;

    // transisi visual + bunyi transisi
    if (i > 0) {
      // pola tinta dari Flow (aset matte) ikut digilir di energi sedang-tinggi
      const pool = [...(energy >= 4 ? TRANS_HIGH : energy === 3 ? TRANS_MID : TRANS_LOW), ...(hasMatte && energy >= 3 ? ["ink"] : [])];
      let tr = pick(pool, lastTrans, i);
      if (mood === "sedih" && energy <= 2 && !lastTrans.includes("dip")) tr = "dip";
      if ((mood === "misteri" || mood === "tegang") && energy >= 4 && !lastTrans.includes("glitch") && theme !== "lucu") tr = "glitch";
      dir.trans = tr;
      dir.transDur = TRANS_DUR[tr];
      lastTrans = [tr, ...lastTrans].slice(0, 2);
      if (sc.start - lastTransT >= I.transMinGap && energy >= I.transMinEnergy) {
        const lvl = energy >= 4 ? "high" : energy === 3 ? "mid" : "low";
        let id = freshest(T.trans[lvl], sc.start);
        if (id && BIG.has(id) && sc.start - lastBigT < I.bigGap) id = freshest(T.trans.low, sc.start);
        if (id) {
          if (BIG.has(id)) lastBigT = sc.start;
          const u = useSfx(id, sc.start);
          dir.cues.push({ t: sc.start - (id.startsWith("whoosh") || id === "swish" ? 0.18 : 0), ...u, vol: 0.14 + 0.05 * energy, pan: i % 2 ? 0.35 : -0.35, big: BIG.has(id), trans: true });
          lastTransT = sc.start;
        }
      }
    }

    // gerak kamera
    let cam = energy >= 5 ? "slowzoom" : (mood === "tegang" || mood === "misteri") && energy >= 3 ? (lastCam === "handheld" ? "dutch" : "handheld") : ["push", "pull", "panl", "panr"][i % 4];
    if (cam === lastCam) cam = cam === "push" ? "pull" : "push";
    dir.cam = cam;
    lastCam = cam;

    // hook: hantaman di awal video
    if (i === 0 && intensity !== "kalem") {
      const u = useSfx(T.hit[0]);
      dir.cues.push({ t: 0.05, ...u, vol: 0.5, pan: 0, big: true });
      lastBigT = 0;
    }

    // kartu teks: gaya bergiliran dari preset tema
    if (sc.kind === "text") {
      const txt = sc.cardText || sc.text;
      // giliran gaya kartu; "counter" hanya untuk teks berangka
      let card = "slam";
      for (let j = 0; j < T.cards.length; j++) {
        const c = T.cards[cardK++ % T.cards.length];
        if (c !== "counter" || /\d/.test(txt)) { card = c; break; }
      }
      dir.card = card;
      const hit = sc.start - lastBigT >= I.bigGap ? pick(T.hit, lastSfx, i) : "thud";
      if (BIG.has(hit)) lastBigT = sc.start;
      dir.cues.push({ t: sc.start + 0.05, ...useSfx(hit), vol: 0.45, pan: 0, big: BIG.has(hit) });
      if (card === "type") dir.cues.push({ t: sc.start + 0.2, ...useSfx("typewriter"), vol: 0.25, pan: 0.2 });
      if (card === "counter") dir.cues.push({ t: sc.start + 0.15, ...useSfx("tick"), vol: 0.3, pan: 0 });
      if (card === "glitch") dir.cues.push({ t: sc.start + 0.02, ...useSfx("glitch"), vol: 0.3, pan: 0 });
    }

    // bunyi kunci dari AI, jatuh di kata yang diucapkan
    const named = s.cue && ONESHOT_IDS.includes(s.cue.sfx) ? { word: s.cue.word, id: s.cue.sfx } : sc.kind !== "text" ? wordSfx(sc) : null;
    if (named && !bannedInCalm(named.id) && sc.kind !== "text" && (I.cueKeep >= 1 || i % 2 === 0)) {
      const id = named.id;
      const t = wordTime(sc, named.word);
      const big = BIG.has(id);
      if (!(big && t - lastBigT < I.bigGap) && rested(id, t)) {
        if (big) lastBigT = t;
        dir.cues.push({ t, ...useSfx(id, t), vol: big ? 0.45 : 0.32, pan: 0, big, literal: true });
      }
    }

    // elemen layar, berjarak minimal elGap scene
    let e = s.el;
    if (i === climax && !(e && ELEMENTS.includes(e.type) && e.text)) e = climaxKeyword(sc);
    if (e && ELEMENTS.includes(e.type) && e.text && sc.kind !== "text" && i > 0 && (i - lastElIdx > I.elGap || i === climax) && len >= 1.2) {
      const t = Math.min(sc.end - 1.0, Math.max(sc.start + 0.1, wordTime(sc, e.word || splitWords(e.text)[0]) - 0.05));
      dir.el = { type: e.type, text: String(e.text).slice(0, 40), sub: String(e.sub || "").slice(0, 48), icon: ICONS.includes(e.icon) ? e.icon : "star", t, ...(e.subject ? { sticker: stickerKey(e.subject) } : {}) };
      lastElIdx = i;
      const elSfx = {
        name: [T.pin, 0.35], place: [T.pin, 0.35], date: ["typewriter", 0.25], counter: ["tick", 0.3], keyword: [T.key, 0.38],
        question: [theme === "lucu" ? "boing" : "hit_soft", 0.35], fact: ["notif", 0.3], stamp: ["stamp", 0.6], icon: ["pop", 0.35]
      }[e.type];
      dir.cues.push({ t: t + 0.08, ...useSfx(elSfx[0]), vol: elSfx[1], pan: e.type === "name" || e.type === "place" ? -0.3 : 0 });
      if (e.type === "stamp" || e.type === "date") {
        if (t - lastBigT >= I.bigGap) {
          dir.cues.push({ t: t + 0.1, ...useSfx(T.hit[0]), vol: 0.3, pan: 0, big: true });
          lastBigT = t;
        }
      }
    }

    // aksen halus kalau sudah lama sepi, supaya bagian tengah tidak kendur
    if (sc.kind !== "text" && !dir.cues.length && sc.start - lastCueT >= I.pulse && len >= 1.5) {
      const pool = mood === "ajaib" || mood === "sedih" ? T.magic : T.ui.filter((x) => x !== "typewriter" && x !== "keyboard" && x !== "clock");
      const t = wordTime(sc, longestWord(sc.text));
      const id = freshest(pool, t);
      if (id) dir.cues.push({ t, ...useSfx(id, t), vol: 0.16, pan: i % 2 ? -0.25 : 0.25 });
    }

    // bunyi sama yang jatuh hampir bersamaan cukup sekali
    dir.cues = dir.cues.filter((c, k) => !dir.cues.some((o, j) => j < k && o.id === c.id && Math.abs(o.t - c.t) < 0.4));
    // aturan tema tenang dan Islami berlaku juga untuk bunyi elemen layar dan kartu
    // bunyi nyata menggantikan bunyi perpindahan di scene yang sama, jadi telinga tidak penuh
    if (dir.cues.length > 1 && dir.cues.some((c) => c.literal)) dir.cues = dir.cues.filter((c) => c.literal || c.big || !c.trans);
    // batas kepadatan per menit: bunyi tipis dibuang lebih dulu, hantaman dan bunyi nyata tetap
    recent = recent.filter((t) => sc.start - t < 60);
    dir.cues = dir.cues.filter((c) => {
      if (recent.length < I.perMinute || c.big || c.literal) { recent.push(c.t); return true; }
      return false;
    });
    for (const c of dir.cues) if (bannedInCalm(c.id)) { c.id = "air_soft"; c.vol = Math.min(c.vol, 0.2); c.big = false; }
    for (const c of dir.cues) c.vol *= I.vol;
    for (const c of dir.cues) lastCueT = Math.max(lastCueT, c.t);
    sc.dir = dir;
  });
  // ajakan follow di 3 detik terakhir (digambar lib/effects.js outro)
  const last = scenes[scenes.length - 1];
  if (last && last.dir && last.end > OUTRO + 1) {
    last.dir.cues.push({ t: last.end - OUTRO, ...useSfx(calm === "islami" ? "tap_soft" : "pop"), vol: 0.4 * I.vol, pan: 0 });
    last.dir.cues.push({ t: last.end - OUTRO + 1.3, ...useSfx(calm === "islami" ? "tap_soft" : "ding"), vol: 0.35 * I.vol, pan: 0 });
  }
  return { theme, intensity, ambVol: I.amb };
}

// Ringkasan untuk daftar di UI
export const MOOD_ICON = { tegang: "😰", misteri: "🌀", ajaib: "✨", lucu: "😂", sedih: "😢", epik: "🔥", santai: "🙂" };
export const EL_NAME = { name: "👤 Nama", place: "📍 Tempat", date: "📅 Tanggal", counter: "🔢 Angka", keyword: "💥 Kata kunci", question: "❓ Tanya", fact: "💡 Fakta", stamp: "🔴 Stempel", icon: "⭐ Ikon" };
