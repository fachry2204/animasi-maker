/**
 * Bahasa naskah dan narasi, plus pemotong kata untuk bahasa yang ditulis tanpa spasi (Jepang, China, Thai).
 * perWord: berapa huruf setara 1 kata, supaya panjang naskah bahasa tanpa spasi dihitung per huruf.
 * daerah: bahasa daerah Indonesia, ditulis dengan huruf Latin. whisper: kode untuk transkrip cadangan, yang tidak mengenal sebagian besar bahasa daerah.
 */
export const LANGUAGES = [
  { id: "id", name: "Indonesia", en: "Indonesian" },
  { id: "en", name: "English", en: "English" },
  { id: "ms", name: "Malaysia", en: "Malay (Malaysia)" },
  { id: "ar", name: "Arab", en: "Arabic" },
  { id: "ja", name: "Jepang", en: "Japanese", perWord: 2.2 },
  { id: "zh", name: "China (Mandarin)", en: "Simplified Chinese (Mandarin)", perWord: 1.7 },
  { id: "ko", name: "Korea", en: "Korean" },
  { id: "hi", name: "Hindi", en: "Hindi" },
  { id: "th", name: "Thailand", en: "Thai", perWord: 3.5 },
  { id: "vi", name: "Vietnam", en: "Vietnamese" },
  { id: "tl", name: "Filipina (Tagalog)", en: "Filipino (Tagalog)" },
  { id: "es", name: "Spanyol", en: "Spanish" },
  { id: "pt", name: "Portugis", en: "Portuguese" },
  { id: "fr", name: "Prancis", en: "French" },
  { id: "de", name: "Jerman", en: "German" },
  { id: "tr", name: "Turki", en: "Turkish" },
  { id: "ru", name: "Rusia", en: "Russian" },
  { id: "jv", name: "Jawa", en: "Javanese (casual everyday ngoko)", daerah: true, whisper: "jw" },
  { id: "su", name: "Sunda", en: "Sundanese (casual everyday loma)", daerah: true, whisper: "su" },
  { id: "mad", name: "Madura", en: "Madurese", daerah: true, whisper: "id" },
  { id: "ban", name: "Bali", en: "Balinese", daerah: true, whisper: "id" },
  { id: "min", name: "Minang", en: "Minangkabau", daerah: true, whisper: "id" },
  { id: "bew", name: "Betawi", en: "Betawi (Jakarta Malay)", daerah: true, whisper: "id" },
  { id: "bbc", name: "Batak Toba", en: "Toba Batak", daerah: true, whisper: "id" },
  { id: "bjn", name: "Banjar", en: "Banjarese", daerah: true, whisper: "id" },
  { id: "bug", name: "Bugis", en: "Buginese", daerah: true, whisper: "id" },
  { id: "ace", name: "Aceh", en: "Acehnese", daerah: true, whisper: "id" }
];

export const pickLang = (id) => LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
export const whisperLang = (id) => pickLang(id).whisper || id;

const NO_SPACE = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\u0e00-\u0e7f]/;
const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/;
export const hasNoSpaceScript = (text) => NO_SPACE.test(String(text));
export const isRtl = (text) => RTL.test(String(text));

let segmenters = null;
function segmentsOf(part) {
  segmenters ||= { cjk: new Intl.Segmenter("ja", { granularity: "word" }), th: new Intl.Segmenter("th", { granularity: "word" }) };
  const seg = /[\u0e00-\u0e7f]/.test(part) ? segmenters.th : segmenters.cjk;
  const out = [];
  for (const s of seg.segment(part)) {
    if (s.isWordLike || !out.length) out.push(s.segment);
    else out[out.length - 1] += s.segment; // tanda baca menempel ke kata sebelumnya
  }
  return out;
}

// Teks ke daftar kata. Bahasa berspasi dipotong per spasi, bahasa tanpa spasi per kata lewat Intl.Segmenter.
export function splitWords(text) {
  const parts = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (!NO_SPACE.test(String(text))) return parts;
  return parts.flatMap((p) => (NO_SPACE.test(p) ? segmentsOf(p) : [p]));
}

// Kebalikan splitWords: spasi hanya dipasang kalau bukan di antara huruf bahasa tanpa spasi
export function joinWords(words) {
  let out = "";
  for (const w of words) {
    if (!w) continue;
    const glue = out && !(NO_SPACE.test(out[out.length - 1]) || NO_SPACE.test(w[0]) || /[。！？、，]$/.test(out));
    out += (glue ? " " : "") + w;
  }
  return out;
}

// Petunjuk panjang naskah untuk AI: kata, atau huruf untuk bahasa tanpa spasi
export function lengthHint(language, words) {
  const l = pickLang(language);
  return l.perWord ? `about ${Math.round((words * l.perWord) / 10) * 10} ${l.id === "th" ? "Thai characters" : "characters"}` : `about ${words} words`;
}
