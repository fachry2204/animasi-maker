/**
 * Watermark video Tuyul Konten: teks (mis. username sosmed) atau logo, ditaruh bebas di frame.
 * Dipakai bersama oleh render MP4, preview 15 detik, dan kanvas pratinjau di langkah 4,
 * jadi yang dilihat user di pratinjau sama dengan hasil video.
 *
 * Setelan wm (disimpan global, bukan per project):
 *   on, type: "text" | "logo", text, color, bg (latar kapsul gelap di belakang teks),
 *   x, y: titik tengah watermark, 0..1 dari lebar/tinggi frame,
 *   size: tinggi watermark sebagai pecahan sisi pendek frame (0.02..0.25),
 *   opacity: 0.1..1
 */
export const DEFAULT_WM = { on: false, type: "text", text: "@username", color: "#ffffff", bg: false, x: 0.82, y: 0.9, size: 0.05, opacity: 0.75 };
export const LOGO_KEY = "global:wm:logo";
export const WM_FONT = '"TK Text", system-ui, sans-serif';

// 9 posisi cepat (kiri/tengah/kanan × atas/tengah/bawah). Watermark tetap bisa digeser bebas.
export const WM_SPOTS = {
  tl: [0.18, 0.08], tc: [0.5, 0.08], tr: [0.82, 0.08],
  ml: [0.18, 0.5], mc: [0.5, 0.5], mr: [0.82, 0.5],
  bl: [0.18, 0.9], bc: [0.5, 0.9], br: [0.82, 0.9]
};

export const normWm = (wm) => ({ ...DEFAULT_WM, ...(wm || {}) });
export const wmActive = (wm, logo) => !!(wm && wm.on && (wm.type === "logo" ? logo : String(wm.text || "").trim()));

/** Ukuran kotak watermark (px) di frame W×H. ctx dipakai untuk mengukur teks. */
export function wmBox(ctx, wm, W, H, logo) {
  const h = Math.max(8, wm.size * Math.min(W, H));
  if (wm.type === "logo" && logo) {
    return { w: (h * logo.width) / logo.height, h, font: "", pad: 0 };
  }
  const font = `700 ${Math.round(h * 0.78)}px ${WM_FONT}`;
  ctx.save();
  ctx.font = font;
  const tw = ctx.measureText(String(wm.text).trim()).width;
  ctx.restore();
  const pad = wm.bg ? h * 0.42 : 0;
  return { w: tw + pad * 2, h: wm.bg ? h * 1.35 : h, font, pad };
}

/** Titik kiri-atas watermark; dijaga tetap di dalam frame (margin 1,5%). */
export function wmRect(ctx, wm, W, H, logo) {
  const b = wmBox(ctx, wm, W, H, logo);
  const m = Math.min(W, H) * 0.015;
  const x = Math.min(W - m - b.w, Math.max(m, wm.x * W - b.w / 2));
  const y = Math.min(H - m - b.h, Math.max(m, wm.y * H - b.h / 2));
  return { ...b, x, y };
}

/** Gambar watermark di atas frame yang sudah jadi. logo = ImageBitmap/HTMLImageElement atau null. */
export function drawWatermark(ctx, wm, W, H, logo) {
  if (!wmActive(wm, logo)) return null;
  const r = wmRect(ctx, wm, W, H, logo);
  ctx.save();
  ctx.globalAlpha = Math.min(1, Math.max(0.05, wm.opacity));
  if (wm.type === "logo" && logo) {
    ctx.shadowColor = "rgba(0,0,0,.35)";
    ctx.shadowBlur = r.h * 0.12;
    ctx.drawImage(logo, r.x, r.y, r.w, r.h);
  } else {
    if (wm.bg) {
      ctx.fillStyle = "rgba(8,6,16,.55)";
      const rad = r.h / 2;
      ctx.beginPath();
      ctx.roundRect(r.x, r.y, r.w, r.h, rad);
      ctx.fill();
    } else {
      ctx.shadowColor = "rgba(0,0,0,.6)";
      ctx.shadowBlur = r.h * 0.25;
      ctx.shadowOffsetY = r.h * 0.04;
    }
    ctx.font = r.font;
    ctx.fillStyle = wm.color || "#ffffff";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(String(wm.text).trim(), r.x + r.pad, r.y + r.h / 2);
  }
  ctx.restore();
  return r;
}
