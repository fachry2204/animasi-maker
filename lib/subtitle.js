/**
 * Subtitle video: tampilan bisa diatur user dan dipakai bersama oleh render MP4, preview 15 detik, dan kanvas pratinjau.
 *
 * Setelan (global, bukan per project):
 *   size: skala ukuran (1 = 100%), color, activeColor: warna kata yang diucapkan ("" = ikut warna tema),
 *   outlineColor, outline: tebal garis tepi sebagai pecahan ukuran huruf, bg: latar gelap di belakang teks,
 *   upper: huruf besar, words: kata per tampilan (0 = satu scene penuh), font, pop: animasi muncul,
 *   x, y: titik tengah 0..1 dari lebar/tinggi frame (null = posisi bawaan sesuai rasio)
 */
import { isRtl, hasNoSpaceScript } from "./languages.js";

export const DEFAULT_SUB = { size: 1, color: "#ffffff", activeColor: "", outlineColor: "#000000", outline: 0.2, bg: false, upper: true, words: 3, font: "impact", pop: true, x: null, y: null };

const FONT = (id, name, group, family, weight = 400, fallback = "sans-serif") => ({ id, name, group, family: `"${family}", ${fallback}`, weight });

// Huruf Arab, Jepang, China, Korea, Hindi, Thai memakai huruf bawaan perangkat karena font ini hanya berisi huruf Latin
export const SUB_FONT_LIST = [
  { id: "impact", name: "Impact", group: "Tebal", family: "Impact, 'Arial Black', 'Helvetica Neue', sans-serif", weight: 900 },
  FONT("anton", "Anton", "Tebal", "Anton"),
  FONT("bebas", "Bebas Neue", "Tebal", "Bebas Neue"),
  FONT("oswald", "Oswald", "Tebal", "Oswald", 700),
  FONT("archivo", "Archivo Black", "Tebal", "Archivo Black"),
  FONT("montserrat", "Montserrat", "Tebal", "Montserrat", 900),
  FONT("poppins", "Poppins", "Tebal", "Poppins", 800),
  FONT("russo", "Russo One", "Tebal", "Russo One"),
  { id: "display", name: "Bricolage", group: "Tebal", family: '"TK Display", system-ui, sans-serif', weight: 800 },
  { id: "text", name: "Plus Jakarta", group: "Tebal", family: '"TK Text", system-ui, sans-serif', weight: 800 },
  FONT("bangers", "Bangers", "Seru", "Bangers"),
  FONT("luckiest", "Luckiest Guy", "Seru", "Luckiest Guy"),
  FONT("lilita", "Lilita One", "Seru", "Lilita One"),
  FONT("fredoka", "Fredoka", "Seru", "Fredoka", 700),
  FONT("baloo", "Baloo", "Seru", "Baloo 2", 800),
  FONT("playfair", "Playfair", "Elegan", "Playfair Display", 900, "serif"),
  FONT("cinzel", "Cinzel", "Elegan", "Cinzel", 800, "serif"),
  FONT("merriweather", "Merriweather", "Elegan", "Merriweather", 900, "serif"),
  FONT("marker", "Marker", "Tulisan tangan", "Permanent Marker", 400, "cursive"),
  FONT("pacifico", "Pacifico", "Tulisan tangan", "Pacifico", 400, "cursive"),
  FONT("caveat", "Caveat", "Tulisan tangan", "Caveat", 700, "cursive"),
  FONT("kalam", "Kalam", "Tulisan tangan", "Kalam", 700, "cursive"),
  FONT("creepster", "Creepster", "Karakter", "Creepster"),
  FONT("elite", "Mesin Tik", "Karakter", "Special Elite", 400, "monospace"),
  FONT("orbitron", "Orbitron", "Karakter", "Orbitron", 800),
  FONT("pixel", "Pixel", "Karakter", "Press Start 2P", 400, "monospace")
];

export const pickSubFont = (id) => SUB_FONT_LIST.find((f) => f.id === id) || SUB_FONT_LIST[0];

// Font harus sudah dimuat sebelum digambar di kanvas, kalau tidak yang tergambar huruf cadangan
export const loadSubFont = (id) => {
  const f = pickSubFont(id);
  return f.id === "impact" ? Promise.resolve() : document.fonts.load(`${f.weight} 48px ${f.family}`, "Aa").catch(() => {});
};

export const SUB_SPOTS = {
  tl: [0.25, 0.12], tc: [0.5, 0.12], tr: [0.75, 0.12],
  ml: [0.25, 0.5], mc: [0.5, 0.5], mr: [0.75, 0.5],
  bl: [0.25, 0.86], bc: [0.5, 0.86], br: [0.75, 0.86]
};

export const normSub = (sub) => ({ ...DEFAULT_SUB, ...(sub || {}) });

export function subPosition(sub, W, H) {
  return { x: sub.x ?? 0.5, y: sub.y ?? (H > W ? 0.72 : 0.86) };
}

function chunkWords(words, perChunk) {
  if (!perChunk) return [words];
  const chunks = [];
  let cur = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= perChunk || /[.,!?;:。！？、，؟،؛।]$/.test(w[0])) { chunks.push(cur); cur = []; }
  }
  if (cur.length) chunks.push(cur);
  return chunks;
}

const easeOut = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

/**
 * Gambar potongan subtitle yang sedang diucapkan pada waktu t. words: [[kata, mulai, selesai], ...].
 * Mengembalikan kotak teks { x, y, w, h } untuk pratinjau, atau null kalau tidak ada yang tampil.
 */
export function drawSubtitles(ctx, words, t, W, H, sub, accent) {
  if (!words.length) return null;
  const chunks = chunkWords(words, sub.words);
  let ci = chunks.findIndex((c, k) => t >= c[0][1] && (k === chunks.length - 1 || t < chunks[k + 1][0][1]));
  if (ci < 0) {
    if (t < chunks[0][0][1]) return null;
    ci = chunks.length - 1;
  }
  const chunk = chunks[ci];
  const base = Math.min(W, H);
  const size0 = Math.round(base * (H > W ? 0.078 : 0.06) * sub.size);
  ctx.save();
  const font = pickSubFont(sub.font);
  ctx.font = `${font.weight} ${size0}px ${font.family}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const label = chunk.map((w) => (sub.upper ? w[0].toUpperCase() : w[0]));
  const widths = label.map((w) => ctx.measureText(w).width);
  const joined = label.join("");
  const rtl = isRtl(joined);
  ctx.direction = rtl ? "rtl" : "ltr";
  const gap = size0 * (hasNoSpaceScript(joined) ? 0.04 : 0.28);
  const maxW = W * 0.9;
  const lineWidth = (idx) => idx.reduce((n, i) => n + widths[i], 0) + gap * (idx.length - 1);

  // Sedikit kepanjangan dikecilkan, jauh kepanjangan dipecah jadi beberapa baris
  const all = label.map((_, i) => i);
  let lines = [all];
  if (lineWidth(all) * 0.75 > maxW) {
    lines = [];
    let cur = [];
    for (const i of all) {
      if (cur.length && lineWidth([...cur, i]) > maxW) { lines.push(cur); cur = []; }
      cur.push(i);
    }
    lines.push(cur);
  }
  const blockW = Math.max(...lines.map(lineWidth));
  const fit = Math.min(1, maxW / blockW);
  const lineH = size0 * 1.2;
  const pad = size0 * 0.28;
  const outW = (blockW + pad * 2) * fit;
  const outH = (lines.length * lineH + pad * 2) * fit;
  const pos = subPosition(sub, W, H);
  const cx = Math.min(W - outW / 2, Math.max(outW / 2, pos.x * W));
  const cy = Math.min(H - outH / 2, Math.max(outH / 2, pos.y * H));
  const pop = sub.pop ? 0.85 + 0.15 * easeOut((t - chunk[0][1]) / 0.12) : 1;

  ctx.translate(cx, cy);
  ctx.scale(fit * pop, fit * pop);
  if (sub.bg) {
    ctx.fillStyle = "rgba(0,0,0,.62)";
    ctx.beginPath();
    ctx.roundRect(-blockW / 2 - pad, -(lines.length * lineH) / 2 - pad, blockW + pad * 2, lines.length * lineH + pad * 2, size0 * 0.28);
    ctx.fill();
  }
  lines.forEach((line, row) => {
    let x = -lineWidth(line) / 2;
    const y = (row - (lines.length - 1) / 2) * lineH;
    for (const i of rtl ? [...line].reverse() : line) {
      const [, s, e] = chunk[i];
      const active = t >= s && t < Math.max(e, s + 0.15);
      const bump = sub.pop && active ? 1 + 0.12 * (1 - easeOut((t - s) / 0.15)) : 1;
      ctx.save();
      ctx.translate(x + widths[i] / 2, y);
      ctx.scale(bump, bump);
      ctx.lineJoin = "round";
      if (sub.outline > 0) {
        ctx.lineWidth = size0 * sub.outline;
        ctx.strokeStyle = sub.outlineColor;
        ctx.strokeText(label[i], -widths[i] / 2, 0);
      }
      ctx.fillStyle = active ? sub.activeColor || accent : sub.color;
      ctx.fillText(label[i], -widths[i] / 2, 0);
      ctx.restore();
      x += widths[i] + gap;
    }
  });
  ctx.restore();
  return { x: cx - outW / 2, y: cy - outH / 2, w: outW, h: outH };
}
