/**
 * Aset efek dari Google Flow (BETA 4.9.0). Flow selalu memberi gambar berlatar penuh, jadi tiap jenis aset
 * dibuat dengan latar yang bisa "dihilangkan":
 *   sticker  → latar putih, dibuang dengan flood fill dari tepi (PNG transparan)
 *   light    → latar hitam, dipakai dengan blend "screen" (hitam otomatis hilang)
 *   particle → latar hitam, blend "screen", melayang pelan
 *   matte    → tinta hitam di kertas putih, dipakai sebagai pola transisi (luma matte)
 * Stiker dibuat per project (dari elemen ikon sutradara). Light/particle/matte = perpustakaan per tema,
 * dibuat sekali lalu dipakai ulang di semua project (MediaStore "lib:asset:<tema>:<nama>").
 */
import { getStyle } from "./styles.js";
import { stickerKey } from "./director.js";

// Paket perpustakaan per tema: deskripsi dalam bahasa Inggris (model gambar paling paham)
const LIB = {
  sains: { light: "a soft cosmic nebula glow and gentle cyan and violet light leak drifting from the top corner", particle: "a few tiny faint star dust specks, very sparse, mostly black", matte: "a single black ink drop spreading outward in organic tendrils from the center" },
  sejarah: { light: "a warm golden film light leak with orange flare from the left edge", particle: "a few tiny faint dust specks, very sparse, mostly black", matte: "black ink brush strokes spreading across old paper from the center" },
  misteri: { light: "a faint eerie purple fog glow rising from the bottom", particle: "thin faint smoke wisps near the edges and a few tiny pale embers, mostly black", matte: "black smoke tendrils spreading from the center" },
  drama: { light: "a soft pink and warm red cinematic lens flare and light leak", particle: "a few tiny soft warm specks of light, very sparse, mostly black", matte: "a black ink splash burst from the center" },
  lucu: { light: "a bright cheerful yellow sunburst light leak", particle: "a few tiny colorful dots, very sparse, mostly black", matte: "a black cartoon paint splat spreading from the center" },
  bisnis: { light: "a clean teal and gold glossy light streak flare", particle: "a few tiny faint golden specks, very sparse, mostly black", matte: "black ink spreading in geometric clean waves from the center" }
};
export const LIB_KINDS = ["light", "particle", "matte"];

export const libKey = (theme, kind) => `lib:asset:${theme}:${kind}`;

// Prompt JSON untuk Flow (format sama seperti prompt scene)
export function assetPrompt(kind, { theme, subject, styleId, ratio }) {
  const st = getStyle(styleId);
  const lib = LIB[theme] || LIB.sains;
  if (kind === "sticker") {
    return JSON.stringify({
      purpose: "die-cut sticker asset for video editing, will be cut out automatically",
      style: st.style,
      subject: `${subject}, one single object, centered, filling about 70% of the frame`,
      outline: "thick clean dark outline around the whole object, then a white sticker border",
      background: "pure flat solid white background (#FFFFFF) touching every edge, completely empty",
      text_in_image: "none",
      aspect_ratio: "1:1",
      avoid: "shadow on the background, gradient background, scenery, ground, frame, border lines at the image edge, multiple objects, text, watermark"
    });
  }
  const desc = { light: lib.light, particle: lib.particle, matte: lib.matte }[kind];
  if (kind === "matte") {
    return JSON.stringify({
      purpose: "transition matte for video editing",
      subject: desc,
      colors: "pure black ink on pure flat white, high contrast, no gray background, no color",
      composition: "the ink covers roughly 45% of the frame, irregular organic edges, white around it",
      text_in_image: "none",
      aspect_ratio: ratio,
      avoid: "objects, people, paper texture, color, text, watermark"
    });
  }
  return JSON.stringify({
    purpose: `${kind === "light" ? "light leak" : "particle"} overlay for video editing, used with screen blend`,
    subject: desc,
    background: "pure solid black background (#000000), everything that is not light must be black",
    text_in_image: "none",
    aspect_ratio: ratio,
    avoid: "large circles, big bokeh, lens flare in the center, objects, people, scenery, planets, text, watermark, gray background"
  });
}

// ---------------------------------------------------------------------
// Pembersih latar
// ---------------------------------------------------------------------
// Stiker: buang latar putih yang tersambung ke tepi (flood fill), lalu haluskan tepi 1 px.
// Putih DI DALAM objek (mis. mata) tetap ada karena tidak tersambung ke tepi.
export async function cutSticker(blob, { tolerance = 38, maxSize = 768 } = {}) {
  const bmp = await createImageBitmap(blob);
  const s = Math.min(1, maxSize / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * s), h = Math.round(bmp.height * s);
  const c = new OffscreenCanvas(w, h);
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  const img = g.getImageData(0, 0, w, h);
  const d = img.data;
  // warna latar = rata-rata piksel tepi (Flow kadang memberi putih kekuningan)
  let br = 0, bg = 0, bb = 0, n = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) { const i = (y * w + x) * 4; br += d[i]; bg += d[i + 1]; bb += d[i + 2]; n++; }
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) { const i = (y * w + x) * 4; br += d[i]; bg += d[i + 1]; bb += d[i + 2]; n++; }
  br /= n; bg /= n; bb /= n;
  const near = (i) => Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb) < tolerance * 3 && d[i] + d[i + 1] + d[i + 2] > 450;
  const seen = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p]) continue;
    if (!near(p * 4)) continue;
    seen[p] = 1;
    const x = p % w, y = (p / w) | 0;
    if (x > 0) stack.push(p - 1);
    if (x < w - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - w);
    if (y < h - 1) stack.push(p + w);
  }
  let kept = 0;
  for (let p = 0; p < w * h; p++) {
    if (seen[p]) { d[p * 4 + 3] = 0; continue; }
    kept++;
    // tepi: piksel yang bertetangga dengan latar dibuat setengah transparan (anti-gerigi)
    const x = p % w, y = (p / w) | 0;
    const edge = (x > 0 && seen[p - 1]) || (x < w - 1 && seen[p + 1]) || (y > 0 && seen[p - w]) || (y < h - 1 && seen[p + w]);
    if (edge) d[p * 4 + 3] = 150;
  }
  g.putImageData(img, 0, 0);
  const ratio = kept / (w * h);
  // objek terlalu kecil / latar tidak terbuang = hasil Flow tidak sesuai, minta generate ulang
  const ok = ratio > 0.06 && ratio < 0.92;
  return { blob: await c.convertToBlob({ type: "image/png" }), ok, coverage: ratio };
}

// Matte: jadikan abu-abu, hitam = bagian yang dibuka duluan. Kontras dinaikkan supaya transisi tegas.
export async function cleanMatte(blob) {
  const bmp = await createImageBitmap(blob);
  const w = 360, h = Math.round((bmp.height / bmp.width) * 360);
  const c = new OffscreenCanvas(w, h);
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  const img = g.getImageData(0, 0, w, h);
  const d = img.data;
  let min = 255, max = 0;
  for (let i = 0; i < d.length; i += 4) { const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11); min = Math.min(min, l); max = Math.max(max, l); }
  const span = Math.max(1, max - min);
  for (let i = 0; i < d.length; i += 4) {
    const l = ((d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) - min) / span * 255;
    d[i] = d[i + 1] = d[i + 2] = l;
    d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return { blob: await c.convertToBlob({ type: "image/png" }), ok: max - min > 80 };
}

// Light/particle: cek latarnya memang gelap (kalau terang, blend screen akan memutihkan video)
export async function checkDark(blob) {
  const bmp = await createImageBitmap(blob);
  const c = new OffscreenCanvas(64, 64);
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(bmp, 0, 0, 64, 64);
  bmp.close();
  const d = g.getImageData(0, 0, 64, 64).data;
  let sum = 0;
  for (let i = 0; i < d.length; i += 4) sum += (d[i] + d[i + 1] + d[i + 2]) / 3;
  const mean = sum / (d.length / 4);
  return { blob, ok: mean < 95, mean };
}

export async function processAsset(kind, blob) {
  if (kind === "sticker") return cutSticker(blob);
  if (kind === "matte") return cleanMatte(blob);
  return checkDark(blob);
}

// Daftar stiker project: dari elemen ikon sutradara (sc.sug.el.subject), maksimal 3
export function plannedStickers(scenes) {
  const out = [];
  for (const sc of scenes) {
    const el = sc.sug && sc.sug.el;
    if (!el || el.type !== "icon" || !el.subject) continue;
    const key = stickerKey(el.subject);
    if (!out.some((x) => x.key === key)) out.push({ key, kind: "sticker", subject: el.subject, n: sc.n });
    if (out.length >= 3) break;
  }
  return out;
}
