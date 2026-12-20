/**
 * Permintaan ke AI (lewat Worker /v2/chat) dan perakit prompt gambar untuk Flow.
 * AI hanya menulis isi visual per scene. Gaya + tokoh ditempel oleh buildImagePrompt,
 * jadi semua gambar konsisten walau dibuat oleh panggilan AI yang berbeda.
 */
import { LANGUAGES, pickLang, splitWords } from "./languages.js";
import { getStyle } from "./styles.js";

// Format naskah yang terbukti dipakai channel faceless (dari riset NaraCut + pola YouTube)
export const SCRIPT_FORMATS = [
  { id: "invent", name: "Sejarah penemuan", example: "How Did Humans Invent Bread?", brief: "Explain step by step how early humans discovered or invented the topic, from the first accident to the modern version." },
  { id: "whatif", name: "Bagaimana jika", example: "Bagaimana Jika Kamu Tidak Tidur 7 Hari?", brief: "Walk through what would happen hour by hour or day by day, with escalating tension and simple science." },
  { id: "life", name: "Hidup di zaman dulu", example: "Seperti Apa Hidup Jadi Prajurit Majapahit?", brief: "Second-person tour of daily life in that era: morning, work, food, danger, night." },
  { id: "story", name: "Kisah tokoh", example: "Kisah Cut Nyak Dhien Melawan Belanda", brief: "Retell the story chronologically with clear scenes and a reflective ending." },
  { id: "facts", name: "Fakta aneh", example: "Hal Aneh yang Dilakukan Tubuhmu Setiap Hari", brief: "A list of 8-12 surprising facts, each with a short setup and a payoff." },
  { id: "mystery", name: "Misteri belum terpecahkan", example: "Misteri Hilangnya Pesawat MH370", brief: "Present the known facts, then the main theories one by one, then what is still unknown. Never present a theory as fact." },
  { id: "top", name: "Top / ranking", example: "7 Hewan Paling Mematikan di Indonesia", brief: "Count down from the lowest to number one. Each item: what it is, why it ranks here, one surprising detail." },
  { id: "howworks", name: "Cara kerja", example: "Bagaimana Pesawat Bisa Terbang?", brief: "Explain the mechanism from the simplest idea to the full picture, using everyday comparisons." },
  { id: "versus", name: "Perbandingan", example: "Manusia Purba vs Manusia Modern: Siapa Lebih Kuat?", brief: "Compare the two sides round by round (3-5 rounds), then give a fair verdict." },
  { id: "chrono", name: "Kronologi peristiwa", example: "Kronologi Letusan Krakatau 1883", brief: "Tell the event in strict time order with timestamps or dates, building to the peak moment, then the aftermath." },
  { id: "folk", name: "Cerita rakyat Nusantara", example: "Legenda Malin Kundang", brief: "Retell the folk tale faithfully with vivid scenes and dialogue in narration, end with the moral of the story." },
  { id: "bio", name: "Biografi singkat", example: "Perjalanan Hidup B.J. Habibie", brief: "Childhood, turning point, struggles, biggest achievement, legacy. Only widely documented facts." },
  { id: "islami", name: "Kisah & renungan Islami", example: "Kisah Nabi Yusuf: Dari Dasar Sumur ke Istana Mesir", brief: "Respectful Islamic storytelling based only on the Qur'an and well-known authentic narrations. Use the honorific for every prophet (Nabi Yusuf alaihissalam, Nabi Muhammad shallallahu alaihi wasallam). Never invent words for a prophet, never joke about sacred matters, never issue a fatwa. If narrations differ, say so and end that point with wallahu a'lam. Calm wonder instead of shock, no laughing tags. End with one lesson the viewer can practise today." },
  { id: "horor", name: "Horor cerita fiksi", example: "Penghuni Kamar Kos Nomor 13", brief: "An original fictional horror story told in first person. Slow dread, ordinary setting, small wrong details that grow, one final twist. Never claim it really happened and never name real people or real places as cursed. No gore." },
  { id: "sinetronlucu", name: "Drama buah & benda bicara", example: "Mangga Ditinggal Nikah Pisang", brief: "A funny soap opera starring talking fruits or everyday objects. Betrayal, dramatic reveal and a silly twist, all family friendly: no sexual jokes, no violence, no degrading any gender. Puns about the object's real life make it funnier." },
  { id: "tenang", name: "Cerita tenang pengantar tidur", example: "Hujan Malam di Desa Kakek", brief: "A slow soothing story to fall asleep to, with no conflict, no surprise and no call to action. Gentle sensory detail, long calm sentences, nothing that wakes the listener. Ignore any rule about hooks, fast rhythm or energy changes." },
  { id: "promo", name: "Promosi produk (affiliate)", example: "Kopi Sachet Ini Bikin Begadang Nggak Ngantuk", brief: "A short soft-selling story for affiliate marketing. Open with a relatable everyday problem, show the featured product as the natural solution, show 2-3 benefits the creator mentioned (never invent medical or exaggerated claims), keep it fun and honest, and end with a light call to action to check the yellow cart or the link in bio." },
  // id tetap "drakor" supaya project lama tetap terbaca; isinya sekarang pola drama pendek viral ala dracin
  { id: "drakor", hidden: true, name: "Drama viral ala dracin (2 suara)", example: "Suamiku yang Dihina Keluargaku Ternyata Pemilik Perusahaan", dialog: true, brief: "A viral short drama in the style of trending dracin micro-dramas, with Indonesian people in Indonesia: the heroine is underestimated or humiliated, a hidden identity or power is revealed, the tables turn fast, the people who looked down on her regret it, and every episode ends on a cliffhanger." }
];

// Gaya bertutur narator (dipakai saat menulis naskah)
export const NARRATION_STYLES = [
  { id: "santai", name: "Santai ngobrol", brief: "Casual and warm, like explaining to a friend over coffee. Light humor, everyday words.", voice: "Natural, conversational and clear. Lively, direct delivery with varied emphasis and a moderate pace; avoid an overly soft or breathy tone." },
  { id: "dokumenter", name: "Dokumenter serius", brief: "Calm, confident documentary narrator. Vivid sensory detail, no jokes.", voice: "Calm, deep and confident documentary narrator. Measured pace, clear diction, slight gravitas on key facts." },
  { id: "misteri", name: "Misteri menegangkan", brief: "Suspenseful and slow-burning. Short dramatic sentences, open questions, cliffhangers before each reveal.", voice: "Low, suspenseful and slow. Hushed tension, slight pauses before each reveal, rising intensity at the twists." },
  { id: "lucu", name: "Lucu / komedi", brief: "Funny and playful. Absurd comparisons, quick punchlines, self-aware jokes, but facts stay correct.", voice: "Playful and energetic with comic timing. Bright tone, quick punchlines, amused delivery." },
  { id: "pov", name: "POV kamu", brief: "Second person throughout: the viewer is the main character ('kamu bangun di...').", voice: "Immersive and intimate, speaking directly to the listener. Vivid, slightly dramatic, steady pace." },
  { id: "cepat", name: "Fakta cepat", brief: "Fast and punchy. Every sentence delivers a new fact or twist. No filler.", voice: "Fast, punchy and energetic. Crisp delivery, excited emphasis on every new fact." },
  { id: "inspiratif", name: "Inspiratif", brief: "Emotional and uplifting. Struggle, turning point, lesson the viewer can apply.", voice: "Warm and heartfelt. Gentle at the struggle, rising with hope and conviction at the turning point." },
  { id: "dongeng", name: "Dongeng anak", brief: "Gentle storyteller for children. Very simple words, warm tone, a clear moral.", voice: "Gentle, warm storyteller for children. Slow and soft, expressive and kind." },
  { id: "tausiyah", name: "Tausiyah lembut", brief: "Gentle and humble, like a kind ustadz speaking to a friend. Warm, reverent, never preachy, never judging.", voice: "Soft, warm and reverent, like a kind teacher. Unhurried pace, sincere and calm." },
  { id: "drama", name: "Drama emosional (dialog)", brief: "Highly dramatic and emotional, like a dubbed viral short drama. Big contrasts: laughter, humiliation, anger, tears, excitement, relief.", voice: "Loud, clear and highly expressive, like dubbing a viral short drama. Never whisper. Big emotional swings between lines: laughing, crying, excited, furious, shocked, smug, warm." }
];

// Emosi yang dipakai naskah dan gambar: tag suara Gemini TTS + ekspresi wajah untuk prompt Flow.
// Tag harus ada di daftar resmi ai.google.dev/gemini-api/docs/speech-generation (ditulis <tag>, bahasa Inggris).
export const EMOTIONS = [
  { id: "happy", label: "gembira", tags: ["laugh", "giggle", "cheer"], face: "beaming smile, bright sparkling eyes, cheeks raised, relaxed open posture" },
  { id: "excited", label: "excited", tags: ["gasp", "cheer", "giggle"], face: "wide eyes, open-mouth grin, eyebrows raised high, leaning forward, hands clasped" },
  { id: "laugh", label: "tertawa", tags: ["laugh", "laughter", "chuckle", "cackle"], face: "laughing hard, head tilted back, eyes squeezed shut, hand near the mouth" },
  { id: "smug", label: "puas / sinis", tags: ["snicker", "chuckle", "pff", "snort"], face: "one-sided smirk, half-lidded eyes, chin raised, arms crossed" },
  { id: "cry", label: "menangis", tags: ["sob", "cry", "whimper"], face: "tears streaming down the cheeks, trembling lips, red puffy eyes, shoulders shaking" },
  { id: "sad", label: "sedih", tags: ["sigh", "sob", "whimper"], face: "downcast eyes glistening with tears, lips pressed together, slumped shoulders" },
  { id: "angry", label: "marah", tags: ["shout", "argh", "grr", "growl"], face: "deeply furrowed brows, clenched jaw, flared nostrils, pointing a finger" },
  { id: "shock", label: "kaget", tags: ["gasp", "scream", "shriek"], face: "jaw dropped, eyes wide open, hands over the mouth, frozen mid-step" },
  { id: "fear", label: "takut", tags: ["heavy breath", "pant", "whimper", "gasp"], face: "pale face, wide trembling eyes, stepping back, hands raised defensively" },
  { id: "humiliated", label: "terhina", tags: ["sob", "tsk", "groan"], face: "flushed face, eyes lowered, biting the lip, fists clenched at the sides" },
  { id: "relief", label: "lega", tags: ["phew", "chuckle", "laugh"], face: "eyes closed, soft relieved smile, hand pressed on the chest" },
  { id: "love", label: "tersentuh / romantis", tags: ["giggle", "chuckle", "breath"], face: "soft gaze, gentle shy smile, blushing cheeks, eyes glistening" },
  { id: "determined", label: "bangkit / tegas", tags: ["breath", "tsk", "grunt"], face: "sharp determined gaze, chin up, jaw set, standing tall" },
  { id: "disgust", label: "meremehkan", tags: ["tsk", "pff", "snort"], face: "curled upper lip, one eyebrow raised, looking down the nose" },
  { id: "calm", label: "tenang", tags: [], face: "relaxed neutral expression, steady gaze" }
];
const EMOTION_IDS = EMOTIONS.map((e) => e.id);
const emotionList = () => EMOTIONS.filter((e) => e.tags.length).map((e) => `${e.label} (${e.tags.map((t) => `<${t}>`).join(" ")})`).join("; ");

// Daftar tag resmi Google AI Studio (28 Okt 2026, dari user). Tag jeda (<short pause>/<long pause>) tetap
// tidak dipakai di naskah: di AI Studio sempat ikut terbaca jadi kata. Jeda ditulis "..." (disarankan dokumentasi).
// <moan> resmi tapi tidak pernah diminta ke AI (terdengar tidak pantas untuk konten umum).
export const STUDIO_TAGS = ["argh", "breath", "cackle", "cheer", "chuckle", "chuckles", "cough", "cry", "exhales", "gasp", "giggle", "groan", "growl", "grr", "grunt", "heavy breath", "hiss", "laugh", "laughter", "long pause", "moan", "pant", "pff", "phew", "scream", "short pause", "shout", "shriek", "sigh", "sighs", "sneeze", "snicker", "snort", "sob", "throat-clearing", "tsk", "whimper", "whispering", "whispers", "yawn"];
export const EXPRESSION_TAGS = STUDIO_TAGS.filter((t) => !/pause/.test(t) && t !== "moan");

// Palet tag per gaya narasi: tag "penghidup" (tawa, kaget, seruan) diutamakan, tag napas dibatasi.
// rate = kira-kira 1 tag tiap berapa kalimat.
const NARRATION_TAGS = {
  santai: { tags: ["chuckle", "laugh", "giggle", "pff", "tsk", "phew", "gasp", "breath", "snicker"], rate: "2-3" },
  dokumenter: { tags: ["breath", "gasp", "chuckle", "tsk", "exhales", "throat-clearing"], rate: "4-5" },
  misteri: { tags: ["gasp", "heavy breath", "breath", "whimper", "hiss", "tsk", "pant"], rate: "3-4" },
  lucu: { tags: ["laugh", "laughter", "chuckle", "snicker", "giggle", "pff", "snort", "cough", "sneeze", "yawn", "throat-clearing", "scream", "cackle"], rate: "2" },
  pov: { tags: ["gasp", "breath", "heavy breath", "pant", "phew", "chuckle", "whimper"], rate: "2-3" },
  cepat: { tags: ["gasp", "laugh", "chuckle", "cheer", "phew", "tsk", "pff"], rate: "2-3" },
  inspiratif: { tags: ["breath", "chuckle", "laugh", "cheer", "phew", "sob", "exhales"], rate: "3-4" },
  dongeng: { tags: ["giggle", "gasp", "laugh", "yawn", "chuckle", "phew", "sneeze"], rate: "3" },
  drama: { tags: EXPRESSION_TAGS, rate: "1-2" }
};
const narrationTags = (n) => NARRATION_TAGS[n.id] || NARRATION_TAGS.santai;
const TAG_ALIAS = { laughs: "laugh", gasps: "gasp", giggles: "giggle", coughs: "cough", whisper: "whispers", groans: "groan", sobs: "sob", yawns: "yawn", cries: "cry", crying: "cry", laughing: "laugh", cheers: "cheer", screams: "scream", shouts: "shout", shouting: "shout", whimpers: "whimper", snickers: "snicker", sobbing: "sob" };
const TAG_SET = new Set(EXPRESSION_TAGS);
const PAUSE_TAG = /^(short|long|medium|dramatic)?\s*(pause|beat|silence|jeda)$/i;

const langLine = (language) => (language === "id" ? "Bahasa Indonesia sehari-hari (bukan bahasa baku kaku)" : language === "en" ? "simple spoken English" : `natural everyday spoken ${pickLang(language).en}`);
// Aturan naskah memberi contoh bahasa Indonesia: bahasa lain memakai padanannya
const langRule = (language) => (language === "id" ? "" : `\nWrite the ENTIRE script in ${pickLang(language).en}, ${pickLang(language).daerah ? "in Latin letters, the way people type it in everyday chats" : "in its native writing system"}. Any Indonesian examples in the rules are only to show the tone: use natural equivalents in ${pickLang(language).en}, never Indonesian words. Expression tags stay in English. Set the story in a place that feels natural for ${pickLang(language).daerah ? "people from this region of Indonesia" : `${pickLang(language).en} speakers`}, unless the title says otherwise.`);
// Tokoh pilihan pembuat: cerita mengikuti mereka, supaya naskah dan gambar menceritakan orang yang sama
const heroLine = (h, i) => `- ${h.name.trim()} (${h.type || (i === 0 ? "utama" : "pendukung")})${(h.role || "").trim() ? `: ${h.role.trim()}` : ""}`;
// Brief hasil obrolan dengan asisten chat: naskah wajib mengikuti sudut dan poin yang disetujui pengguna
const briefBlock = (brief) => (String(brief || "").trim() ? `\nCreative brief approved by the creator (follow it, keep the same language as the script):\n${String(brief).trim()}` : "");

function heroBlock(heroes, character) {
  const list = (heroes || []).filter((h) => (h.name || "").trim());
  if (!list.length) return (character || "").trim() ? `\nMain character description: ${character.trim()}. Build the story around this person.` : "";
  return `\nCharacters chosen by the creator:
${list.map(heroLine).join("\n")}
The script MUST include every named character, respect each character's specified role and importance, and use their names consistently. Develop their actions and relationships as appropriate to the story. For factual topics, keep the facts true.`;
}
const pauseRule = `- Pauses: NEVER write a pause tag like <short pause> or <long pause> (the voice reads it out loud). Write "..." for a short beat and end the sentence then start a new one for a longer beat.`;
const scriptRulesFor = (n) => { const nt = narrationTags(n); return `- Short sentences (max 14 words). One idea per sentence, so each sentence can become one picture.
- No headings, no bullet points, no stage directions, no emojis, no scene numbers. Only the words the narrator says, plus the expression tags below.
- Talk WITH the viewer, not at them: say "kamu", throw quick questions ("Kebayang nggak?", "Terus apa yang terjadi?"), react to your own facts ("Gila, kan?"), and when the story has people, let them speak in short quoted lines.
- Vary the rhythm: mix very short punchy lines (2-5 words) with medium ones. Never start 3 sentences in a row the same way. No lecture tone, no list of dry facts.
- The voice must change emotion with the content: excited at a discovery, laughing at something absurd, shocked at a twist, serious at a loss. Never flat: the energy changes at least every 2-3 sentences.
- Make it sound spoken, not read: use natural Indonesian interjections where they fit ("Wah,", "Eh,", "Hah?", "Lho,", "Serius?", "Bayangin!", "Nah,"), a question followed by a quick answer, and "!" at the real peaks (max 1 in 3 sentences).
- Expression tags for Google AI Studio voice: put them inline at the exact moment, in ANGLE brackets, in English even when the script is Indonesian. For this style use mainly: ${nt.tags.map((t) => `<${t}>`).join(" ")}.
- About one tag every ${nt.rate} sentences. VARIETY: never the same tag twice in a row, each tag at most 2 times per minute of script, and use at least 4 different tags in a 1-minute script. <sigh>/<sighs>/<exhales> sound tired: max 1 in the whole script, only at a real moment of loss or tiredness. Never two tags next to each other, never square brackets, never sound effects like music or applause.
${pauseRule}
- Facts must be widely accepted; if something is uncertain, say so ("menurut sejarawan" / "historians think").
- Do not invent quotes from real people.`;
};

// Drama 2 suara: label Speaker 1/2 dibaca mode Text multi-speaker di AI Studio
const DIALOG_TAGS = EXPRESSION_TAGS.filter((t) => t !== "whispers");
const dialogRules = `- TWO voices only. EVERY line starts with "Speaker 1:" or "Speaker 2:", one line per turn, nothing before the label.
- Speaker 1 = the female lead. She is also the narrator and narrates in first person ("aku"). Speaker 2 = the male lead; he only speaks in dialog.
- Other people (mother-in-law, rival, boss, ex, rich family) never get their own lines. Speaker 1 quotes them in ONE short sentence inside her narration ("Ibu mertua membentak, 'Keluar kamu dari rumah ini!'").
- Indonesian characters with Indonesian names, living in Indonesia (Jakarta, Bandung, Surabaya, a small kampung). Not Chinese and not Korean: only the storytelling style follows viral dracin micro-dramas.
- Dracin plot engine: she is underestimated, humiliated or betrayed; a hidden identity, secret wealth, hidden skill or powerful ally exists; the tables turn FAST and publicly; the people who mocked her are shocked and regret it; then a new, bigger problem appears.
- Pace: a new beat every 15-20 seconds (insult, comeback, reveal, reversal, confession). Every beat ends on a mini hook. Never let 30 seconds pass without something changing.
- CONVERSATION, NOT MONOLOGUE: at least 65% of the lines are dialog between the two leads. Narration lines are max 2 short sentences and never two narration lines in a row.
- Dialog sounds like real spoken Indonesian between people who react to each other: questions and answers, interruptions, teasing, sarcasm, a comeback that throws the other person's words back, a joke that breaks the tension. Max 16 words per line.
- Emotional rollercoaster: every line has one clear emotion and it changes every 1-3 lines. A 3-minute script must include at least: laughing, crying, excited or happy, angry, shocked, smug, and a tender moment.
- Expression tags for Google AI Studio: put them inline in ANGLE brackets, in English, right after the label or at the exact moment. Use only: ${DIALOG_TAGS.map((t) => `<${t}>`).join(" ")}. About one tag every 1-2 lines, matched to the emotion: ${emotionList()}. NEVER use <whispers>: it makes every line after it whisper. Never the same tag twice in a row; <sigh>/<sighs>/<exhales> max 1 per minute.
${pauseRule}
- No stage directions, no parentheses, no headings, no emojis, no scene numbers, no markdown.
- Safe for all ages: romance and conflict are fine, no explicit sexual content, no graphic violence, no real people or brands.`;

function rulesFor(f, n) { return f.dialog ? dialogRules : scriptRulesFor(n); }

// Rapikan label dari AI: "**Speaker 1:**", "SPEAKER 1 -", "Speaker1:" jadi "Speaker 1:", <whispers> dibuang
export function normalizeDialog(text) {
  return String(text)
    .split(/\r?\n/)
    .map((line) => line
      .replace(/^[\s*_>#-]*speaker\s*([12])\s*[*_]*\s*[:\-–]\s*[*_]*\s*/i, "Speaker $1: ")
      .replace(/<whisper(s|ing)?>/gi, "")
      .replace(/[ \t]{2,}/g, " ")
      .trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function isDialogScript(text) {
  return /^\s*Speaker\s*[12]\s*:/im.test(String(text || ""));
}

export function isDialogFormat(formatId) { return !!pickFormat(formatId).dialog; }

// Tokoh drama: dibuat sekali dari naskah, ditempel kata per kata di setiap prompt gambar supaya wajahnya konsisten
export function castPrompt({ title, script }) {
  return `You design the two lead characters for an Indonesian viral short drama video (dracin-style storytelling, Indonesian people in Indonesia).
Title: "${title || "untitled"}"
Script excerpt:
"""
${String(script || "").slice(0, 3000)}
"""
Speaker 1 is the female lead (also the narrator). Speaker 2 is the male lead.
Use the names from the script if they appear; otherwise invent common Indonesian names.
For each, write "look": a fixed visual description in English used in EVERY image prompt so the face stays identical. Include: Indonesian ethnicity, exact age, face shape, skin tone, eye shape, eyebrows, nose and lips, hairstyle and hair color, body build, ONE distinctive mark (e.g. a small mole under the left eye), and ONE signature outfit with exact colors that never changes. 40-60 words, concrete, no celebrities, no names inside the look.
Return JSON only: {"s1":{"name":"...","look":"..."},"s2":{"name":"...","look":"..."}}`;
}

// Foto tokoh (referensi wajah) dibuat sekali di Flow, lalu ditempel ke setiap scene yang memuat tokoh itu
export function castPortraitPrompt(c, { styleId, kind }) {
  const st = getStyle(styleId);
  const look = /indonesian/i.test(c.look || "") ? c.look : `Indonesian ${kind}, ${c.look}`;
  return JSON.stringify({
    purpose: "character reference portrait, the same face will be reused in many scenes",
    style: st.style,
    subject: look,
    shot: "front-facing medium close-up portrait, head and shoulders, looking at the camera, neutral soft smile",
    setting: "plain soft grey studio background, even soft lighting, sharp focus on the face",
    text_in_image: "none",
    aspect_ratio: "1:1",
    avoid: `${st.avoid || "watermark, signature, text"}, other people, hands covering the face, sunglasses, hats, dramatic shadows`
  });
}


// Rapikan tag dari AI: [sigh] jadi <sigh>, tag di luar daftar resmi dibuang supaya tidak ikut dibaca
// Tag jeda diganti "..." karena AI Studio sering membacanya sebagai kata.
export function cleanExpressionTags(text) {
  return String(text)
    .replace(/[\[<]\s*([a-z][a-z -]*?)\s*[\]>]/gi, (m, t) => {
      if (PAUSE_TAG.test(t.trim())) return " ... ";
      const k = TAG_ALIAS[t.toLowerCase()] || t.toLowerCase();
      return TAG_SET.has(k) ? `<${k}>` : "";
    })
    .replace(/[ \t]{2,}/g, " ")
    .replace(/(\.\.\.\s*){2,}/g, "... ")
    .replace(/([!?])\s*\.\.\./g, "$1")
    .replace(/[.,]\s*\.\.\./g, "...")
    .replace(/(Speaker [12]:)\s*\.\.\.\s*/g, "$1 ")
    .replace(/^\s*\.\.\.\s*/gm, "")
    .replace(/ +([,!?]|\.(?!\.\.))/g, "$1")
    .replace(/ +\.\.\./g, "...")
    .replace(/\.{4,}/g, "...")
    .replace(/ +$/gm, "")
    .replace(/^[\s\S]*$/, (t) => limitExpressionTags(t));
}

// Pembatas tag: naskah dari AI sering mengulang tag yang sama (terutama <sigh>) sampai suara terdengar lelah.
// Tag napas lelah maks 1 per 3 menit (dialog: 1 per menit), tag lain maks 2 per menit,
// tag sama berurutan atau dua tag berdempetan dibuang.
const TIRED = new Set(["sigh", "sighs", "exhales"]);
export function limitExpressionTags(text) {
  const t = String(text);
  const words = splitWords(stripExpressionTags(t)).length;
  const minutes = Math.max(1, words / 150);
  const dialog = isDialogScript(t);
  const tiredMax = dialog ? Math.ceil(minutes) : Math.max(1, Math.floor(minutes / 3));
  const perTag = Math.max(2, Math.ceil(minutes * 2));
  const count = new Map();
  let tired = 0;
  let last = "";
  let lastEnd = -1;
  return t.replace(/<([a-z][a-z -]*)>/g, (m, tag, at) => {
    const adjacent = lastEnd >= 0 && /^\s*$/.test(t.slice(lastEnd, at));
    const n = count.get(tag) || 0;
    const drop = tag === last || adjacent || n >= perTag || (TIRED.has(tag) && tired >= tiredMax);
    if (drop) return "";
    count.set(tag, n + 1);
    if (TIRED.has(tag)) tired++;
    last = tag;
    lastEnd = at + m.length;
    return m;
  }).replace(/[ \t]{2,}/g, " ").replace(/ +([,.!?])/g, "$1");
}

// Naskah bersih tanpa tag, untuk menyamakan scene dengan suara
export function stripExpressionTags(text) {
  return String(text).replace(/<[^<>\n]{1,30}>/g, " ").replace(/[ \t]{2,}/g, " ").replace(/ +([.,!?])/g, "$1").trim();
}

// Isi kolom style instruction di Google AI Studio (pendek, sesuai saran dokumentasi)
export function voiceStyleInstruction({ narrationId, formatId, language }) {
  const n = pickNarration(narrationId);
  const f = pickFormat(formatId);
  const lang = language === "en" ? "Speak in natural English." : language === "id" ? "Speak in natural, conversational Indonesian (Bahasa Indonesia)." : `Speak in natural, conversational ${pickLang(language).en}.`;
  const interjections = language === "id" ? 'Lean into interjections like "Wah", "Eh", "Hah?".' : `Use natural ${pickLang(language).en} interjections.`;
  if (f.dialog) return `A viral short drama about Indonesian people, performed like a dubbed micro-drama. Speaker 1 is the female lead and also the narrator; Speaker 2 is the male lead. ${n.voice || n.brief} Every line has its own emotion: really laugh, really cry, sound excited, furious, shocked or smug, and react to the other speaker. Lively conversational pace, never flat or monotone. Pause briefly at "...". ${lang} Perform the expression tags in angle brackets as sounds, never read them aloud.`;
  return `${n.voice || n.brief} Tone fits a "${f.name}" faceless YouTube video. Talk to the listener like a person, not a lecture: vary pitch and pace, sound excited at discoveries, amused at funny parts, serious at sad parts. ${energyLine(n)} Never sigh or sound tired unless a tag asks for it. ${interjections} Pause briefly at "...". ${lang} Perform the expression tags in angle brackets as sounds, never read them aloud.`;
}

// Gaya tegang/serius jangan diminta "tersenyum": cukup jaga ketegangan supaya tidak datar
function energyLine(n) {
  if (n.id === "santai") return "Keep the delivery engaged and expressive without a constant smiling tone.";
  if (n.id === "misteri") return "Keep the tension alive and never monotone: lean in on the reveals, let the voice drop low and rise at the twists.";
  if (n.id === "dokumenter") return "Stay engaged and curious, never monotone: lift the voice on surprising facts.";
  return "Keep the energy up with a smile in the voice.";
}

function pickFormat(id) { return SCRIPT_FORMATS.find((x) => x.id === id) || SCRIPT_FORMATS[0]; }
export const scriptWordBudget = minutes => Math.floor(minutes * 110);
export function scriptLength(text, language) {
  const spoken = stripExpressionTags(text).replace(/^\s*Speaker\s*[12]\s*:/gim, "").trim();
  return pickLang(language).perWord ? [...spoken.replace(/\s/g, "")].length : splitWords(spoken).length;
}
export function scriptLengthLimit(minutes, language) {
  return Math.floor(scriptWordBudget(minutes) * (pickLang(language).perWord || 1));
}
export function scriptLengthInstruction(words, language) {
  const perWord = pickLang(language).perWord;
  return `Strict maximum ${perWord ? Math.floor(words * perWord) + " characters" : words + " spoken words"}, excluding speaker labels and expression tags. Aim slightly below this maximum. Finish the story naturally within the limit.`;
}

function pickNarration(id) { return NARRATION_STYLES.find((x) => x.id === id) || NARRATION_STYLES[0]; }

// Naskah sekali jadi: untuk video sampai ± 8 menit, termasuk Shorts/Reels 1 menit
export function scriptPrompt({ title, formatId, narrationId, minutes, language, heroes, character, brief }) {
  const cast = heroBlock(heroes, character) + langRule(language) + briefBlock(brief);
  const f = pickFormat(formatId);
  const n = pickNarration(narrationId);
  if (f.dialog) return dialogScriptPrompt({ title, f, n, minutes, language, cast });
  if (minutes <= 1) {
    return `You write voice-over scripts for viral YouTube Shorts / Instagram Reels / TikTok (faceless).
Title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}. ${n.brief}
Language: ${langLine(language)}.${cast}
Length: ${scriptLengthInstruction(scriptWordBudget(minutes), language)} Maximum reading duration: ${minutes * 60} seconds.

Structure:
1. Hook in the FIRST sentence (first 3 seconds): a shocking fact, bold claim or direct question. No greeting, no intro.
2. 3-4 fast beats, each one new surprising detail (for list or ranking formats, use only the top 3 items).
3. Payoff that answers the hook.
4. Last line: short call to follow, written so it loops back naturally into the first sentence.
${scriptRulesFor(n)}

Return only the script text.`;
  }
  const words = scriptWordBudget(minutes);
  return `You write voice-over scripts for faceless YouTube videos.
Title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}. ${n.brief}
Language: ${langLine(language)}.${cast}
Length: ${scriptLengthInstruction(words, language)} Maximum reading duration: ${minutes} minutes.

Rules:
- Hook in the first 2 sentences: a surprising question or claim. No long greeting.
- Add a small curiosity hook every 60-90 seconds to keep viewers watching.
${scriptRulesFor(n)}
- End with one line that invites viewers to subscribe.

Return only the script text.`;
}

// Drama 2 suara: hook -> narasi singkat -> dialog memanas -> twist -> cliffhanger bagian 2
function dialogScriptPrompt({ title, f, n, minutes, language, cast }) {
  const short = minutes <= 1;
  const length = scriptLengthInstruction(scriptWordBudget(minutes), language) + ` Maximum reading duration: ${minutes} minutes.`;
  return `You write voice-over scripts for viral faceless drama videos (YouTube, TikTok, Reels) read by two AI voices.
Title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}. ${n.brief}
Language: ${langLine(language)}.${cast}
Length: ${length}.

Story structure (dracin style: the viewer must find it impossible to stop watching):
1. HOOK in the first 2 lines (first 5 seconds): open in the middle of the most humiliating or shocking moment, with a line of dialog that hurts. No greeting, no intro.
2. SETUP: Speaker 1 says who she is and what she is about to lose${short ? " in 1-2 lines" : ", max 10% of the script"}, mixed with dialog, not a monologue.
3. HUMILIATION: she is mocked, insulted or betrayed in front of others. Make the viewer angry on her behalf.
4. SECRET: drop a hint that someone has hidden power or a hidden identity, but do not reveal it yet.
5. REVERSAL: the truth comes out in public, fast. Short line, then "..." and the reveal. Shocked reactions, smug comeback, the mockers regret it.
6. PAYOFF: a satisfying emotional release (laughing with relief, tears of joy, an excited confession, a sweet moment between the two leads).
7. CLIFFHANGER: the last line drops a new, bigger problem and teases part 2, so viewers follow and wait.
${dialogRules}

Return only the script lines.`;
}

// Naskah panjang (10-30 menit) ditulis per bagian ± 5 menit supaya tidak terpotong batas token
export function outlinePrompt({ title, formatId, narrationId, minutes, language, parts, heroes, character, brief }) {
  const f = pickFormat(formatId);
  const n = pickNarration(narrationId);
  return `Plan a faceless YouTube video script with a maximum duration of ${minutes} minutes.
Title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}.
Language of the titles: ${langLine(language)}.${heroBlock(heroes, character)}${briefBlock(brief)}
Split it into exactly ${parts} parts of about equal length. Part 1 starts with the hook, the last part ends with the payoff and conclusion.
Return JSON only: {"parts":[{"title":"...","beats":["...","..."]}]} with 3-6 beats per part.`;
}

export function partPrompt({ title, formatId, narrationId, language, outline, index, words, previousTail, heroes, character, brief }) {
  const f = pickFormat(formatId);
  const n = pickNarration(narrationId);
  const part = outline[index];
  const isFirst = index === 0;
  const isLast = index === outline.length - 1;
  return `You are writing part ${index + 1} of ${outline.length} of a voice-over script for a faceless YouTube video.
Title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}. ${n.brief}
Language: ${langLine(language)}.${heroBlock(heroes, character)}${langRule(language)}${briefBlock(brief)}

Full outline:
${outline.map((o, i) => `${i + 1}. ${o.title}: ${(o.beats || []).join("; ")}`).join("\n")}

Write ONLY part ${index + 1} ("${part.title}"), ${scriptLengthInstruction(words, language)}, covering its beats.
${isFirst ? "Start with a strong hook in the first 2 sentences." : "Continue seamlessly from the previous text. Do not greet, do not recap, do not restart the story."}
${isLast ? (f.dialog ? "Finish with the twist payoff and a cliffhanger line that teases part 2." : "Finish with the payoff, a short conclusion and one line inviting viewers to subscribe.") : "End this part with a small curiosity hook that leads into the next part. Do not conclude the video."}
${rulesFor(f, n)}
${previousTail ? `\nThe previous part ended with:\n"...${previousTail}"` : ""}

Return only the script text of this part.`;
}

// ---------------------------------------------------------------------
// Series bersambung: rencana seluruh cerita dulu, baru tiap part ditulis mengikuti rencana itu
// ---------------------------------------------------------------------
export function seriesPlanPrompt({ title, formatId, narrationId, language, parts, per, heroes, character }) {
  const f = pickFormat(formatId);
  const n = pickNarration(narrationId);
  return `You are the head writer of a serialized faceless video series posted as ${parts} separate videos, each at most ${per} minutes.
Series title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}. ${n.brief}
Language of all titles and text: ${langLine(language)}.${heroBlock(heroes, character)}

Plan one continuous story or journey that truly fills exactly ${parts} parts. Every part must move forward with something new, never repeat or stretch. Tension rises toward the end, and the main question is answered only in the last part. Facts must stay true for factual topics.
For each part give:
- "title": short and intriguing, without the word "Part".
- "hook": the opening shock, question or moment that makes a new viewer stay in the first 5 seconds.
- "beats": 3-5 events or discoveries in this part, proportional to ${per} minutes.
- "cliffhanger": the exact unresolved moment that ends this part and makes viewers wait for the next one. Empty for the last part.
Also give "bible": max 120 words with the premise, tone, recurring names, facts that must stay consistent, and how the series ends.
Return JSON only: {"bible":"...","parts":[{"title":"...","hook":"...","beats":["..."],"cliffhanger":"..."}]} with exactly ${parts} items in "parts".`;
}

export function seriesPartPrompt({ title, formatId, narrationId, language, heroes, character, bible, outline, index, words, section = 0, sections = 1, previousTail }) {
  const f = pickFormat(formatId);
  const n = pickNarration(narrationId);
  const part = outline[index], total = outline.length;
  const isFirstPart = index === 0, isLastPart = index === total - 1;
  const startsPart = section === 0, endsPart = section === sections - 1;
  const opening = !startsPart
    ? "Continue seamlessly from the previous text. Do not greet, recap or restart."
    : isFirstPart
      ? `Open with the hook in the first sentence: ${part.hook || "a shock or a question"}. No greeting, no intro.`
      : `Open with the hook in the first sentence: ${part.hook || "a shock or a question"}. In the next sentence give a recap of what happened so far in max 15 words, so someone who missed Part ${index} can still follow. Never say hello.`;
  const ending = !endsPart
    ? "End this section mid-flow with a small curiosity hook. Do not conclude."
    : isLastPart
      ? "This is the final part: answer the main question of the series, give a satisfying payoff, then one line thanking viewers who followed and inviting them to subscribe."
      : `End on this unresolved moment, right before the answer is revealed: ${part.cliffhanger || "a new shocking question"}. Do not resolve it and do not summarize. Last line: a short tease that the answer is in Part ${index + 2}. No general "subscribe" line.`;
  return `You are writing ${sections > 1 ? `section ${section + 1} of ${sections} of ` : ""}part ${index + 1} of ${total} of a serialized voice-over for faceless videos. Each part is posted as its own video.
Series title: "${title}"
Format: ${f.name}. ${f.brief}
Narration style: ${n.name}. ${n.brief}
Language: ${langLine(language)}.${heroBlock(heroes, character)}${langRule(language)}

Series bible, stay consistent with it: ${bible}

Full plan:
${outline.map((o, i) => `${i + 1}. ${o.title}: ${(o.beats || []).join("; ")}`).join("\n")}

Write only Part ${index + 1} ("${part.title}"), ${scriptLengthInstruction(words, language)}, covering: ${(part.beats || []).join("; ")}.
Never reveal what is planned for later parts.
${opening}
${ending}
${rulesFor(f, n)}
${previousTail ? `\nThe previous text ended with:\n"...${previousTail}"` : ""}

Return only the script text.`;
}

/**
 * Minta AI merencanakan visual untuk sekelompok scene.
 * kind "image" = gambar dari Flow, kind "text" = kartu teks (tanpa Flow, dibuat saat render).
 */
const LANG_NAME = Object.fromEntries(LANGUAGES.map((l) => [l.id, l.id === "id" ? "Bahasa Indonesia" : l.en]));

// Drama 2 suara: AI menyebut tokoh dengan kode CHAR_A / CHAR_B, deskripsi wajah ditempel oleh buildImagePrompt
function castBlock(cast) {
  return `Characters (in subject/action ALWAYS write the code, never a description of the face):
- CHAR_A = ${cast.s1.name || "the female lead"}, the female lead, also the narrator. Lines marked [S1] are hers.
- CHAR_B = ${cast.s2.name || "the male lead"}, the male lead. Lines marked [S2] are his.
Shoot it like a viral dracin micro-drama (Indonesian people and places):
- [S2] lines: usually a close-up of CHAR_B with the emotion of the line; sometimes CHAR_A's reaction.
- [S1] lines spoken TO CHAR_B: close-up of CHAR_A. [S1] narration lines: show what she describes (the mocking relatives, the rival, the place, an object) or CHAR_A alone in the mood of the moment.
- Alternate close-ups between the two (shot-reverse-shot). Put both in one frame only at key moments (confrontation, embrace, reveal), then use an over-the-shoulder or side angle.
- Big moments get big camera: extreme close-up on teary eyes, low angle for the power reveal, tilted angle in arguments, bystanders' shocked faces in the background, slow-motion feel when the truth comes out.
- Other people (mother-in-law, rival, boss, ex, guests) are generic Indonesian people, never CHAR_A or CHAR_B, and they react strongly too (sneering, then shocked).
- Light follows the emotion: cold blue for sadness, harsh red-orange for anger, warm gold for triumph and love, flash-white for shock.
- Add "cast": the list of codes visible in the picture, e.g. ["CHAR_A"], ["CHAR_A","CHAR_B"] or [].`;
}

// Tokoh utama berfoto: dipakai kalau namanya disebut di rencana gambar, atau rencana menulis "the main character"
// Academic suffixes and punctuation must not turn one character into two identities.
const characterNameKey = name => String(name || "").split(",")[0].normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export function sameCharacterName(a, b) {
  const left = characterNameKey(a), right = characterNameKey(b);
  return !!left && left === right;
}

export function heroesIn(scene, heroes) {
  const list = (heroes || []).filter(h => h.ref);
  const v = scene.visual || {};
  if (!list.length || v.people === "none" || v.people === "sacred") return [];
  const hay = characterNameKey([v.subject, v.action, v.setting, scene.text].filter(Boolean).join(" ").replace(/,/g, " "));
  const planned = Array.isArray(v.characters) ? v.characters : [];
  const matched = list.filter(h => {
    const name = characterNameKey(h.name);
    if (!name) return false;
    if (list.filter(other => sameCharacterName(other.name, h.name)).length !== 1) return false;
    return planned.some(value => sameCharacterName(value, h.name)) || (" " + hay + " ").includes(" " + name + " ");
  });
  if (matched.length) return matched;
  return /the main character/i.test(hay) && list.length === 1 ? list : [];
}

export function thumbnailHeroes(heroes) {
  return (heroes || []).filter(h => h.ref && h.name).sort((a, b) => (b.type === "utama") - (a.type === "utama"));
}

function referenceInstruction(heroes) {
  return heroes.map((h, i) => `Image ${i + 1}: ${h.name || "character"}${h.role ? `, role: ${h.role}` : ""}. Reproduce the exact identity, face, hairstyle or head covering, body proportions, skin tone, signature clothing, colors and accessories from this reference. The reference overrides any conflicting written appearance description. Change expression and pose as needed, preserving the outfit unless the story explicitly requires a change.${h.sheet ? " " + SHEET_NOTE : ""}`).join(" ");
}

export function planPrompt({ styleId, character, cast, topic, scenes, storyContext, characterProfiles, textCardRatio, language, heroes }) {
  const st = getStyle(styleId);
  const lang = LANG_NAME[language] || "the same language as the narration lines";
  const hasCast = !!(cast && cast.s1 && cast.s2);
  const heroNames = hasCast ? [] : (heroes || []).filter((h) => h.ref && h.name).map((h) => h.name.trim());
  const list = scenes.map((s) => `${s.n}. ${hasCast && s.speaker ? `[S${s.speaker}] ` : ""}"${s.text}"`).join("\n");
  const cardLimit = Math.round(scenes.length * textCardRatio);
  const exampleImage = `{"n":${scenes[0]?.n || 1},"kind":"image","subject":"...","action":"...","setting":"...","characters":["exact name from continuity profiles"],"shot":"medium","emotion":"shock","expression":"...","people":"indonesian","label":""}`;
  return `You are a storyboard artist for a faceless narrated video.
Topic: ${topic || "(use the narration)"}
Story context (use it to interpret short or incomplete lines, not as a substitute for each line): ${storyContext || ""}
Continuity profiles (use these exact descriptions for the named people whenever they appear): ${JSON.stringify(characterProfiles || [])}
Visual style: ${st.style}
${hasCast ? castBlock(cast) : heroNames.length ? `Registered characters and roles:\n${(heroes || []).filter(h => h.ref && h.name).map(heroLine).join("\n")}` : `Main character (if a person appears): ${character || st.character || "invent fitting characters"}`}

For each numbered narration line below, plan ONE still picture shown while that line is spoken.
Return exactly ${scenes.length} scene items with these scene numbers: ${scenes.map(s => s.n).join(", ")}. Keep the original numbers even when they are not consecutive. Never restart numbering at 1 or omit a line.
Use at most ${cardLimit} TEXT CARD items. Make all other items images. Select suitable lines with a number, a date, a time jump, a single strong word, or a dramatic pause (e.g. ${language === "id" ? '"40 hari", "9 hari kemudian", "EMAS", "Cepat atau lambat..."' : '"40 days", "9 days later", "GOLD", "And sooner or later..."'}).

Return JSON only, no markdown:
{"scenes":[${exampleImage}${scenes.length > 1 && cardLimit > 0 ? `,{"n":${scenes[1].n},"kind":"text","card":"${language === "id" ? "40 hari" : "40 days"}"}` : ""}]}

Rules for image scenes:
- Interpret each line using the surrounding story and established time, location and real people. Use the exact registered reference names including titles in characters whenever those people are visible. Never invent a different appearance for a referenced person; the uploaded character sheet controls identity, outfit and colors. Use the exact profile names for other recurring people; use [] for scenes without them. Keep recurring characters' age, appearance and clothing consistent across scenes.
- When a narration line names several registered characters, include each named person in that scene and their exact names in characters, keeping their specified roles and instruments. For group actions, include the relevant registered group members. Do not add unrelated people to individual scenes.
- Show children only when the story explicitly calls for children. Do not introduce unrelated people, animals, places, fantasy or modern objects into historical scenes.
- subject/action/setting in English (the image model reads English best), concrete and drawable, max 25 words each.
- "emotion": the feeling of that line, one of: ${EMOTION_IDS.join(", ")}. Follow the story: do not repeat the same emotion for many lines in a row.
- "expression": the face and body language of the person in focus that shows this emotion, max 15 words, very expressive and readable on a phone screen (e.g. "tears streaming down, trembling lips, clutching a phone"). Empty if no person is shown.
- "people": whose faces this picture shows. "indonesian" when the story, the place or the person is Indonesian, or when the line is about everyday life and no other country is named. "foreign" only when the line is clearly about another country, a named foreign person (including colonial soldiers in Indonesian history), or a universal topic with no link to Indonesia. "none" when no person is shown. "sacred" when the picture would involve a prophet or messenger of God, their family or companions, or an angel.
- In "sacred" scenes NEVER show their face, body or silhouette. Write the subject as a radiant column of soft golden light in their place, or show only the surroundings, objects, or other people from behind and far away. Never show Allah in any form.
${isSymbol(st) ? `- ${st.figureRule}. Write people by their role only, for example "a farmer", and never mention nationality, skin, hair or body shape. If the story is Indonesian, show that through the setting and props only.
- "expression" is the feeling ${st.figureFace}, never tears, lips, skin or a detailed face.
` : `- In "indonesian" scenes, write "Indonesian" in the subject, for example "an Indonesian farmer".
`}${st.figure === "photo" && !st.bigEmotion ? `- This style looks like a real photo: "expression" stays natural and understated, like a real person caught on camera, max 10 words. Keep one to three people in focus; avoid crowds of visible faces.
` : ""}${st.faceless && !isSymbol(st) ? "- This style has no facial features: \"expression\" describes posture and gesture only, never eyes or mouth.\n" : ""}- Vary the shot from line to line (wide, medium, close-up, extreme close-up, low angle, over-the-shoulder).
- Image filters reject violence: show conflict through faces and body language only. No hitting, slapping contact, blood, wounds or weapons (a hand frozen mid-air or a thrown glass of water is fine).
${hasCast ? "- Refer to the leads only as CHAR_A and CHAR_B." : heroNames.length ? `- Write the exact name (${heroNames.join(", ")}) in subject whenever that character is in the picture.` : '- Identify each person by their actual name or role in the story. Do not invent a generic main character.'}
- "label" is an optional 1-3 word caption drawn inside the picture (like "open space"), written in ${lang}, empty for most scenes.
- Never put the narration sentence itself as text in the picture.
Rules for text cards: "card" max 5 words, taken from or summarizing the line, written in ${lang} (never translate it to another language). Use UPPERCASE only if it reads naturally.

Narration lines:
${list}`;
}

// Thumbnail: gaya visual project + judul besar, dibuat di Flow seperti gambar scene
export function buildThumbPrompt({ title, styleId, character, cast, scenes, ratio, heroes, characterMode }) {
  const st = getStyle(styleId);
  if (characterMode === 'none') heroes = [];
  if (isSacredTitle(title)) {
    return JSON.stringify({
      purpose: "eye-catching YouTube video thumbnail",
      style: st.style,
      subject: `${SACRED_SUBJECT}, in the most dramatic setting of a video titled "${title}"`,
      rule: SACRED_RULE,
      composition: "bold and simple, high contrast, light on one side, empty space on the other side for the headline",
      text_in_image: `big bold headline "${String(title).toUpperCase().split(/\s+/).slice(0, 6).join(" ")}", thick outline, very readable on a phone, written exactly once`,
      aspect_ratio: ratio,
      avoid: `${st.avoid || "watermark, signature, clutter"}, ${SACRED_AVOID}`.replace(/, any text|any text, /g, "")
    });
  }
  const referenceHeroes = thumbnailHeroes(heroes);
  const heroName = referenceHeroes.map(h => h.name.trim()).join(", ");
  const who = hasCastLooks(cast) && (scenes || []).some((s) => s.speaker) ? `a woman (${cast.s1.look}) and a man (${cast.s2.look}) in an emotional confrontation` : heroName || character || st.character;
  const words = String(title || "").replace(/["“”]/g, "").split(/\s+/).filter(Boolean);
  const localThumb = !heroName && !st.nonHuman && !isSymbol(st) && !FOREIGN_RE.test(String(title || "")) && INDONESIA_RE.test(`${title || ""} ${(scenes || []).slice(0, 12).map((s) => s.text).join(" ")}`);
  const headline = (words.length > 6 ? words.slice(0, 6).join(" ") + "…" : words.join(" ")).toUpperCase();
  return JSON.stringify({
    purpose: "eye-catching YouTube video thumbnail",
    style: st.style,
    subject: `the single most dramatic moment of a video titled "${title}"${who ? `, featuring ${who}` : ""}, one clear focal subject with a strong emotional expression`,
    ...(referenceHeroes.length ? { reference_images: referenceInstruction(referenceHeroes) } : {}),
    composition: "bold and simple, high contrast, subject large on one side, empty space on the other side for the headline",
    text_in_image: `big bold headline "${headline}", thick outline, very readable on a phone, written exactly once`,
    ...(isSymbol(st) ? { figures: st.figureRule } : localThumb ? { people: localPeopleRule(st) } : {}),
    aspect_ratio: ratio,
    avoid: `${st.avoid || "watermark, signature, small text, clutter, extra limbs"}${isSymbol(st) ? `, ${st.figureAvoid}` : ""}${localThumb ? `, ${NOT_INDONESIAN_FACES}` : ""}`
  });
}

function hasCastLooks(cast) { return !!(cast && cast.s1 && cast.s2 && cast.s1.look && cast.s2.look); }

// Tokoh yang muncul di gambar scene ("s1"/"s2"), dibaca dari kode CHAR_A/CHAR_B rencana visual
export function castCodesIn(scene) {
  const v = scene.visual || {};
  const all = `${v.subject || ""} ${v.action || ""} ${(v.cast || []).join(" ")}`;
  return [["s1", "CHAR_A"], ["s2", "CHAR_B"]].filter(([, code]) => all.includes(code)).map(([k]) => k);
}

function refsWanted() {
  return false; // Canvas belum menerima foto referensi, wajah dijaga lewat deskripsi teks
}

// CHAR_A/CHAR_B diganti nama + deskripsi wajah yang sama persis di setiap scene
function castFields(v, cast) {
  const people = [["CHAR_A", cast.s1, "woman"], ["CHAR_B", cast.s2, "man"]];
  const all = `${v.subject || ""} ${v.action || ""} ${(v.cast || []).join(" ")}`;
  const name = (c, kind) => c.name || `the ${kind}`;
  const swap = (t) => people.reduce((s, [code, c, kind]) => s.replace(new RegExp(code, "g"), name(c, kind)), String(t || ""));
  const characters = {};
  for (const [code, c, kind] of people) if (all.includes(code)) characters[name(c, kind)] = /indonesian/i.test(c.look) ? c.look : `Indonesian ${kind}, ${c.look}`;
  return {
    subject: swap(v.subject),
    action: swap(v.action),
    setting: swap(v.setting),
    ...(Object.keys(characters).length ? { characters, consistency: "exact same face, hairstyle and outfit as described in characters, in every picture" } : {})
  };
}

// Wajah mengikuti konteks: cerita Indonesia memakai wajah Indonesia, cerita luar negeri atau universal bebas
const INDONESIA_RE = /\b(indonesia|indonesian|nusantara|jakarta|batavia|surabaya|bandung|yogyakarta|jogja|jawa|sumatera|sumatra|kalimantan|sulawesi|papua|bali|aceh|majapahit|sriwijaya|soekarno|sukarno|hatta|proklamasi|merah putih|bangsa kita|tanah air|kampung|desa)\b/i;
const FOREIGN_RE = /\b(belanda|dutch|portugis|inggris|amerika|eropa|tentara jepang|serdadu jepang)\b/i;
const INDONESIAN_FACES = "Indonesian faces: Southeast Asian features, warm brown skin, dark eyes, black hair, clothing that fits the era in Indonesia";
const INDONESIAN_LOOK = "an Indonesian look: warm brown skin, black hair, clothing that fits the era in Indonesia";
const INDONESIAN_PHOTO = "the natural look of Indonesian people in a real photo taken in Indonesia: varied Southeast Asian features, natural skin texture, skin tones from light tan to deep brown, dark hair, believable clothes that fit the time and place of the story, natural human anatomy and proportions";
const NOT_INDONESIAN_FACES = "foreign-looking faces";
const PHOTO_COMPOSITION = "one to three people in sharp focus, anyone else is out of focus in the background";
const PHOTO_AVOID = "deformed hands, extra fingers, merged bodies, crowded faces, plastic skin";
const isSymbol = (st) => st.figure === "symbol";

// Rencana lama bisa berisi "an Indonesian farmer": di gaya simbol kata itu mendorong gambar jadi tubuh manusia
function dropNationality(text) {
  return String(text || "")
    .replace(/\b(an?)\s+Indonesian\s+(?=(\S))/gi, (_, a, next) => `${a[0] === "A" ? "A" : "a"}${/[aeiou]/i.test(next) ? "n" : ""} `)
    .replace(/\bIndonesian\s+(?=\S)/gi, "");
}

function localPeopleRule(st, except) {
  const look = st.figure === "photo" ? INDONESIAN_PHOTO : st.faceless ? INDONESIAN_LOOK : INDONESIAN_FACES;
  return `${except ? "Except the character in the reference photo, everyone has " : "Everyone has "}${look}`;
}

function peopleOrigin(scene, title) {
  const v = scene.visual || {};
  if (v.people) return v.people;
  const line = `${scene.text || ""} ${v.subject || ""}`;
  return !FOREIGN_RE.test(line) && INDONESIA_RE.test(`${title || ""} ${line}`) ? "indonesian" : "";
}

// Nabi, rasul, keluarga dan sahabatnya, serta malaikat tidak pernah digambar: yang tampil hanya cahaya
const SACRED_TITLE_RE = /\b(nabi|rasul|rasulullah|prophet|sahabat nabi)\b/i;
const SACRED_WORD_RE = /\b(nabi|rasul|rasulullah|prophets?|malaikat|jibril|mikail|gabriel|abu bakar|umar bin khattab|utsman bin affan|ali bin abi thalib|khadijah|aisyah|fatimah az)\b|muhammad saw/i;
const SACRED_NAME_RE = /\b(adam|idris|nuh|noah|hud|saleh|ibrahim|abraham|luth|lot|ismail|ishaq|isaac|yakub|jacob|yusuf|joseph|ayub|job|syuaib|musa|moses|harun|aaron|daud|david|sulaiman|solomon|ilyas|ilyasa|yunus|jonah|zakaria|yahya|isa|jesus|muhammad|mohammed)\b/i;
const SACRED_SUBJECT = "a radiant column of soft golden light standing where the holy figure would be, with no human shape inside it";
const SACRED_RULE = "Never show the face, body, hands or silhouette of any prophet, messenger, companion or angel. They appear only as pure glowing light. Any other people are small, far away and seen from behind.";
const SACRED_AVOID = "any face or human figure at the center, prophet portrait, halo around a person, silhouette inside the light, depiction of God";

export const isSacredTitle = (title) => SACRED_TITLE_RE.test(String(title || ""));

export function isSacredScene(scene, title) {
  const v = scene.visual || {};
  if (v.people === "sacred") return true;
  const line = `${scene.text || ""} ${v.subject || ""} ${v.action || ""}`;
  if (SACRED_WORD_RE.test(line)) return true;
  if (!isSacredTitle(title)) return false;
  return !v.people || SACRED_NAME_RE.test(line);
}

// Karakter dibuat otomatis dari judul dan gaya visual: deskripsi dulu, lalu digambar sebagai character sheet
export function heroDesignPrompt({ title, styleId, name, role, language, story }) {
  const st = getStyle(styleId);
  return `You design the main character of a faceless narrated video.
Title: "${title}"
Story context: ${String(story || '').slice(0, 6000)}
Visual style: ${st.style}
Style's usual character: ${st.character || "none"}
${(name || "").trim() ? `Name, keep it: ${name.trim()}` : `Invent a short name that fits the story and the ${pickLang(language).en} audience.`}
${(role || "").trim() ? `Role: ${role.trim()}` : "Invent a role that fits the title."}
${isSymbol(st) ? `The character keeps this style's basic figure. ${st.figureRule}. It differs from others only by one simple accessory or accent color.` : "Match the character's location, era and age to the story, including real historical figures when named."}
Write "look" in English, ${isSymbol(st) ? "15-30" : "40-60"} words, concrete and fixed: ${isSymbol(st) ? "the basic figure of this style plus one simple accessory or accent color, with no skin, hair or body details" : st.nonHuman ? "what the character is made of, its shape, colors and one distinctive detail" : st.faceless ? "body build, skin tone, hair or head covering, one signature outfit with exact colors, one distinctive detail, and state that the face is smooth and blank" : "age, face shape, skin tone, eyes, eyebrows, hair, body build, one distinctive mark, one signature outfit with exact colors"}.
Return JSON only: {"name":"...","role":"short role in ${pickLang(language).en}, max 8 words","look":"..."}`;
}

export function characterSheetPrompt({ name, look, styleId, hasReference }) {
  const st = getStyle(styleId);
  return JSON.stringify({
    purpose: "character reference sheet for keeping one character identical across many pictures",
    style: st.style,
    subject: hasReference ? `${name || "the character"}: the attached photo is the authoritative identity reference. Match the same person and preserve their facial structure, face shape, eyes and eye spacing, eyebrows, nose, mouth, jaw, skin tone, hairline, hairstyle, facial hair, age and distinctive features. Apply the visual style to rendering only, without redesigning or beautifying the face. ${look || ""}` : `${name || "the character"}: ${look}`,
    layout: `one single character shown several times on one sheet: full body front view, full body side view, full body back view, and ${st.faceless || isSymbol(st) ? "two gesture poses" : "a large close-up of the face with three different expressions"}`,
    consistency: hasReference ? "The attached photo overrides any conflicting appearance description. Show the same recognizable individual in every view, with identical facial geometry, hair, age, skin tone, body proportions, outfit and accessories. Expressions may change only expression muscles, not identity or facial features." : "exactly the same character, proportions, colors and outfit in every view",
    background: "plain light neutral background, even lighting, no scenery",
    text_in_image: "none",
    avoid: `${st.avoid || "watermark, signature, extra limbs"}${isSymbol(st) ? `, ${st.figureAvoid}` : ""}, other characters, labels, captions`
  });
}

const SHEET_NOTE = "The attached image is a character reference sheet. Copy this character, but draw only one single scene, never a sheet, grid or several views.";
const SHEET_AVOID = "character sheet layout, multiple views of one character, grid, split panels";

export function buildImagePrompt(scene, { styleId, character, cast, ratio, heroes, title, scenes, visualCharacterProfiles, characterMode }) {
  const st = getStyle(styleId);
  if (characterMode === 'none') heroes = [];
  if (isSacredScene(scene, title)) {
    const sv = scene.visual || {};
    const planned = sv.people === "sacred" && /light|glow|radiant|cahaya/i.test(String(sv.subject || ""));
    return JSON.stringify({
      style: st.style,
      subject: planned ? sv.subject : SACRED_SUBJECT,
      rule: SACRED_RULE,
      action: planned ? sv.action || "" : "",
      setting: sv.setting || "",
      shot: "wide",
      text_in_image: "none",
      aspect_ratio: ratio,
      avoid: `${st.avoid || "watermark, signature, subtitles, extra limbs"}, ${SACRED_AVOID}`
    });
  }
  const selected = heroesIn(scene, heroes);
  const heroName = selected.length === 1 ? selected[0].name?.trim() : "";
  const who = heroName ? "" : character || st.character;
  let v = scene.visual || {};
  let extra = {};
  if (hasCastLooks(cast) && scene.visual) {
    const f = castFields(v, cast);
    v = { ...v, subject: f.subject, action: f.action, setting: f.setting };
    if (f.characters) extra = { characters: f.characters, consistency: f.consistency };
  }
  const symbol = isSymbol(st);
  const photoCalm = st.figure === "photo" && !st.bigEmotion;
  const subject = String(symbol ? dropNationality(v.subject || scene.text) : v.subject || scene.text).replace(/the main character/gi, heroName || (who ? `the main character (${who})` : "the main character"));
  const emo = EMOTIONS.find((e) => e.id === v.emotion);
  const face = symbol
    ? (emo && emo.id !== "calm" ? `${emo.id}, ${st.figureFace}` : "")
    : st.faceless ? "no facial features at all, the feeling shows only in posture and gesture" : String(v.expression || "").trim() || (emo && emo.id !== "calm" ? emo.face : "");
  const localFaces = !st.nonHuman && !symbol && peopleOrigin(scene, title) === "indonesian";
  const inScene = selected;
  const looks = inScene.filter((h) => h.look && h.name && !h.sheet);
  const hasSheet = inScene.some((h) => h.sheet);
  const obj = {
    style: st.style,
    subject,
    ...(inScene.length ? { scene_characters: inScene.map(h => ({ name: h.name.trim(), role: h.role || "", importance: h.type || "" })), character_direction: "Include all listed scene characters, each matching their own reference image and role. Follow the scene action and setting." } : {}),
    story_context: `Story: ${title || ""}. Narration: ${(scenes || []).filter(s => Math.abs(Number(s.n) - Number(scene.n)) <= 2).map(s => s.text).join(" ").slice(0, 1200)}`,
    continuity: "Follow the story's period, location and characters. Keep recurring characters' age, appearance and clothing consistent. Show children or fantasy elements only when the narration calls for them.",
    ...(symbol ? { figures: st.figureRule } : localFaces ? { people: localPeopleRule(st, inScene.length > 0) } : {}),
    ...(photoCalm && v.people !== "none" ? { composition: PHOTO_COMPOSITION } : {}),
    ...extra,
    ...((scene.visual?.characters || []).length ? { story_characters: Object.fromEntries((visualCharacterProfiles || []).filter(h => scene.visual.characters.some(name => sameCharacterName(name, h.name)) && !inScene.some(ref => sameCharacterName(ref.name, h.name))).map(h => [h.name, h.look])) } : {}),
    ...(looks.length ? { characters: Object.fromEntries(looks.map((h) => [h.name.trim(), h.look])) } : {}),
    ...(inScene.length ? { reference_images: referenceInstruction(inScene) } : {}),
    action: symbol ? dropNationality(v.action) : v.action || "",
    ...(face ? { expression: `${face}${st.faceless || symbol ? "" : photoCalm ? ", natural believable emotion" : `, strong readable emotion${emo ? ` (${emo.id})` : ""}`}` } : {}),
    setting: v.setting || "",
    shot: v.shot || "medium",
    ...(extra.characters && refsWanted(scene, cast) ? { reference_images: "the attached photos show the exact faces of the characters; keep those faces, change only expression, pose and lighting" } : {}),
    ...(v.label ? { text_in_image: `small hand-lettered caption "${v.label}"` } : { text_in_image: "none" }),
    aspect_ratio: ratio,
    avoid: `${st.avoid || "watermark, signature, subtitles, speech bubbles with long text, extra limbs, photorealism"}${symbol ? `, ${st.figureAvoid}` : ""}${st.figure === "photo" ? `, ${PHOTO_AVOID}${photoCalm ? ", exaggerated grimace" : ""}` : ""}${localFaces ? `, ${NOT_INDONESIAN_FACES}` : ""}${hasSheet ? `, ${SHEET_AVOID}` : ""}`
  };
  return JSON.stringify(obj);
}

// Ambil semua nilai JSON tingkat atas dari teks, tanda kurung di dalam string dilewati
function topLevelJson(t) {
  const values = [];
  let start = -1, depth = 0, inString = false, escaped = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === '"') inString = false;
    } else if (depth && c === '"') inString = true;
    else if (c === "{" || c === "[") {
      if (!depth++) start = i;
    } else if ((c === "}" || c === "]") && depth && !--depth) values.push(JSON.parse(t.slice(start, i + 1)));
  }
  if (!values.length || depth) throw new SyntaxError("Respons AI bukan JSON yang utuh");
  return values;
}

// Model kadang membuang pembungkus dan mengirim daftarnya saja, sebagai array atau objek berjejer.
// Daftar itu dibaca lewat semua kunci yang dipakai pemanggil: scenes, cards, parts.
export function parseJsonLoose(text) {
  const values = topLevelJson(String(text).replace(/```json|```/g, "").trim());
  if (values.length === 1 && !Array.isArray(values[0])) return values[0];
  const items = [];
  const merged = {};
  for (const value of values) {
    if (Array.isArray(value)) items.push(...value);
    else if (value && value.n != null) items.push(value);
    else Object.assign(merged, value);
  }
  return items.length ? { scenes: items, cards: items, parts: items, ...merged } : merged;
}

// Terjemahkan teks kartu yang sudah ada ke bahasa narasi, tanpa menyentuh scene gambar
export function translateCardsPrompt(cards, language) {
  const lang = LANG_NAME[language] || "Bahasa Indonesia";
  const list = cards.map((c) => `${c.n}. card: "${c.cardText}" | narration: "${c.text}"`).join("\n");
  return `Rewrite each text card below in ${lang}. Keep it max 5 words, keep the meaning of the narration line, keep numbers.
Return JSON only: {"cards":[{"n":1,"card":"..."}]}

${list}`;
}

// Tebak bahasa narasi dari kata-kata umum, supaya kartu teks tidak salah bahasa walau pilihan di langkah 1 terlewat
const ID_WORDS = /\b(yang|dan|di|ini|itu|dengan|untuk|tidak|adalah|karena|bisa|dari|ke|kita|kalian|sangat|sudah|akan|juga|lebih)\b/gi;
const EN_WORDS = /\b(the|and|is|of|to|that|this|with|for|was|are|you|it|they|from|have|not|but)\b/gi;
// Deteksi kata umum hanya mengenal Indonesia dan Inggris, jadi bahasa lain tidak pernah dianggap salah
export const langMismatch = (text, lang) => (lang === "id" || lang === "en") && !!detectLanguage(text) && detectLanguage(text) !== lang;

export function detectLanguage(text) {
  const t = String(text || "");
  const id = (t.match(ID_WORDS) || []).length;
  const en = (t.match(EN_WORDS) || []).length;
  if (id + en < 5) return null;
  return id > en ? "id" : "en";
}

// ---------------------------------------------------------------------
// Musik latar (dibuat user di flowmusic.app lalu diupload ke langkah 4)
// ---------------------------------------------------------------------
// Suasana dasar per format naskah, dipakai AI sebagai acuan dan sebagai templat cadangan kalau AI gagal
const MUSIC_MOOD = {
  invent: { mood: "curious, warm, gently adventurous", bpm: 90, inst: "pizzicato strings, marimba, soft acoustic guitar, light hand percussion" },
  whatif: { mood: "suspenseful, thoughtful, slowly building tension", bpm: 85, inst: "pulsing synth bass, soft piano ostinato, airy pads, subtle ticking percussion" },
  life: { mood: "immersive, historical, calm and atmospheric", bpm: 80, inst: "warm strings, frame drum, wooden flute, soft gamelan-like bells" },
  story: { mood: "emotional, cinematic, reflective", bpm: 75, inst: "felt piano, cello, soft string ensemble, gentle timpani swells" },
  facts: { mood: "playful, light, curious", bpm: 105, inst: "plucky synths, ukulele, glockenspiel, light claps and shakers" },
  mystery: { mood: "dark, mysterious, eerie but restrained", bpm: 70, inst: "low drones, dark ambient pads, sparse piano notes, distant percussion" },
  top: { mood: "energetic, punchy, upbeat", bpm: 110, inst: "modern electronic drums, bright synth plucks, bass, short risers" },
  howworks: { mood: "clean, focused, optimistic", bpm: 95, inst: "minimal electronic beat, soft synth arpeggios, warm pads, light piano" },
  versus: { mood: "competitive, tense, energetic", bpm: 105, inst: "driving drums, staccato strings, deep bass hits, brass stabs kept soft" },
  chrono: { mood: "dramatic, serious, documentary", bpm: 80, inst: "string ostinato, low piano, cinematic percussion, ambient pads" },
  folk: { mood: "magical, traditional, storytelling", bpm: 80, inst: "gamelan, suling bamboo flute, kendang, soft strings" },
  bio: { mood: "inspiring, reflective, hopeful", bpm: 85, inst: "piano, warm strings, soft acoustic guitar, gentle build with light drums" },
  drakor: { mood: "dramatic and emotional like a viral short-drama soundtrack, tense under the insults, swelling at the reversal", bpm: 78, inst: "emotional piano, tense string ostinato, deep cinematic hits kept soft, airy pads, gentle cello swells" }
};
const DEFAULT_MOOD = { mood: "calm, warm, documentary", bpm: 85, inst: "soft piano, ambient pads, light strings, subtle percussion" };

// Template tetap: wajib instrumental, 1-2 menit, ujung lagu nyambung saat diulang
const MUSIC_RULES = "Instrumental only: no vocals, no singing, no humming, no spoken words. Steady low-to-medium energy with no big drops, no sudden stops and no loud solos, so a voice-over stays clear on top. Length 1 to 2 minutes. Make the ending flow back into the beginning so it loops seamlessly.";

export function musicPromptFallback({ title, formatId }) {
  const m = MUSIC_MOOD[formatId] || DEFAULT_MOOD;
  return `Background music for a faceless YouTube narration video titled "${title || "untitled"}". Mood: ${m.mood}. Around ${m.bpm} BPM. Instruments: ${m.inst}. ${MUSIC_RULES}`;
}

export function musicPromptRequest({ title, formatId, styleId, narration }) {
  const f = pickFormat(formatId);
  const s = getStyle(styleId);
  const m = MUSIC_MOOD[formatId] || DEFAULT_MOOD;
  return `You write prompts for an AI music generator (flowmusic.app). Write ONE prompt in English for background music under a faceless YouTube narration video.

Video title: "${title || "untitled"}"
Content format: ${f.name} (${f.brief})
Visual style: ${s.name}${s.cat ? ` (${s.cat})` : ""}
Narration excerpt:
"""
${String(narration || "").slice(0, 1800)}
"""
Typical mood for this format (adapt it to the actual topic and narration): ${m.mood}, ~${m.bpm} BPM, ${m.inst}.

The prompt must describe: genre, mood that matches the topic and emotional arc of the narration, tempo in BPM, 3-5 specific instruments, and the texture. It must end with these rules, word for word: "${MUSIC_RULES}"
Do not mention the narration language, artists, or song names. Max 90 words. Return the prompt text only, no quotes, no explanation.`;
}

// Efek otomatis v2: "sutradara" memilih suasana, energi, suara latar, 1 bunyi kunci dan 1 elemen layar per scene.
// Daftar id dikirim dari lib/director.js supaya prompt dan mesin efek selalu sama.
export function directorPrompt({ topic, scenes, language, themes, moods, sfx, ambience, elements, icons, theme }) {
  const lang = LANG_NAME[language] || "the same language as the narration lines";
  const list = scenes.map((s) => `${s.n}. ${s.kind === "text" ? "[TEXT CARD] " : ""}"${s.text}"`).join("\n");
  return `You are the sound designer and motion editor of a viral faceless narrated short. Make it feel alive, matched to the story, never noisy or repetitive.
Topic: ${topic || "(use the narration)"}
${theme ? `Theme is fixed: "${theme}".` : `Pick ONE theme for the whole video: ${themes.join(", ")}.`}

For EACH numbered line return:
- "mood": one of ${moods.join(", ")}. Follow the story arc; change mood when the story turns.
- "energy": 1-5. Hook lines 4-5, explanations 2-3, the twist/climax 5, the calm ending 2. Vary it: no more than 3 lines in a row with the same energy.
- "amb": background ambience matched to WHAT IS DESCRIBED (sea → ocean, rain → rain, storm → storm, night → crickets, forest or village → forest, cave or tomb → cave, desert → desert, underwater → underwater, market or crowd → crowd, indoors → room, fire → fire, space → cosmic, fear → tension or heartbeat, deadline → clock, city → city) or "" for none. One of: ${ambience.join(", ")}.
- "cue" (optional, about 1 line in 3): {"word": the exact word from the line where a sound hits, "sfx": one of the sound ids}. The sound must be something the viewer would expect to hear at that word, literally when possible: door → door_creak, knock → knock, walking → footsteps, rain or storm → thunder, fire → fire_whoosh, water → water_drop or splash, glass → glass_break, sword → sword_clang, horse → horse_hoof, car → car_pass, phone → phone_buzz, book or letter → paper, writing → pen_scribble, typing → keyboard, crowd reaction → crowd_gasp or applause, explosion → explosion, money → cash, time → clock, photo → shutter, computer or data → data, electricity → zap. Only when nothing literal fits, use a feeling: suspense → piano_tense or strings_rise, sad → piano_soft, wonder → harp or shimmer, shock → sting, vanish → whoosh_rev, a joke → boing, honk, rimshot or sad_trombone. Indonesian history or culture may use gong, kentongan or gamelan. No sound is better than an unrelated one, and never use the same sound twice in this list. Sound ids: ${sfx.join(", ")}.
- "el" (optional, about 1 line in 4, never two lines in a row): an on-screen graphic. {"type": one of ${elements.join(", ")}, "text": ..., "sub": ..., "word": the exact word from the line where it appears, "icon": for type icon only, one of ${icons.join(", ")}}.
  name = person named for the first time (text = name, sub = role max 5 words). place = named place (sub = short context). date = specific date/year/time. counter = a number worth showing big (text like "60 KM", "4,5 MILIAR TAHUN"). keyword = the 1-2 most powerful words of the line in UPPERCASE. question = the line asks the viewer a question (text = max 5 words). fact = a surprising fact (text max 8 words). stamp = a dramatic verdict, max 3 words (e.g. "BUKAN KIAMAT", "GAGAL"). icon = the main object of the line as a sticker with text max 2 words; add "subject": that object described in English for an image model, max 8 words (e.g. "the full moon with craters", "a red crab").
The climax line (the twist or the strongest statement, energy 5) MUST have an "el" (stamp or keyword) and a "cue".
Rules: only facts said in the line or widely known, never invent names or numbers. Write text and sub in ${lang}. [TEXT CARD] lines never get "el". Leave many lines with no cue and no el: restraint makes the hits land.

Return JSON only, no markdown:
{"theme":"...","scenes":[{"n":1,"mood":"misteri","energy":4,"amb":"cosmic","cue":{"word":"lenyap","sfx":"whoosh_rev"},"el":{"type":"keyword","text":"LENYAP","word":"lenyap"}}]}

Narration lines:
${list}`;
}
