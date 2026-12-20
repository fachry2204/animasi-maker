/**
 * Ekstrak pasangan "label scene → gambar" dari isi permintaan/jawaban jaringan Flow.
 * Dipakai background.js (lewat chrome.debugger, ikut menangkap web worker).
 * Bekerja untuk JSON maupun teks/biner (protobuf, gRPC-web): string URL tetap terbaca di dalamnya.
 */
// Label: "Scene 12 (take 1) ~k3f9a" (kode di akhir = project, supaya project baru tidak mengambil gambar project lama)
const TAG_RE = /Scene \d+ \(take \d+\)(?: ~[a-z0-9]{3,8})?/gi;
const MEDIA_URL_RE = /https:\/\/[a-z0-9.-]*(flow-content\.google|googleusercontent\.com|storage\.googleapis\.com|ggpht\.com)\/[^\s"'\\<>)\u0000-\u001f\u007f-\u009f]+/gi;
const IS_MEDIA_URL = /^https:\/\/[a-z0-9.-]*(flow-content\.google|googleusercontent\.com|storage\.googleapis\.com|ggpht\.com)\//i;

export const tagsIn = (text) => [...new Set((String(text || "").match(TAG_RE) || []).map((t) => t.toLowerCase()))];

function mediaIn(node, out = [], depth = 0) {
  if (!node || depth > 16) return out;
  if (typeof node === "string") {
    if (IS_MEDIA_URL.test(node) && !/\.(js|css)(\?|$)/i.test(node)) out.push({ url: node });
    return out;
  }
  if (Array.isArray(node)) {
    node.forEach((x) => mediaIn(x, out, depth + 1));
    return out;
  }
  if (typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === "string" && v.length > 5000 && /image|encoded|bytes|data/i.test(k) && /^[A-Za-z0-9+/=_-]+$/.test(v.slice(0, 200))) {
        const mime = v.startsWith("/9j/") ? "image/jpeg" : v.startsWith("UklGR") ? "image/webp" : "image/png";
        out.push({ dataUrl: `data:${mime};base64,${v}` });
      } else mediaIn(v, out, depth + 1);
    }
  }
  return out;
}

function pairsIn(node, out = [], depth = 0) {
  if (!node || typeof node !== "object" || depth > 16) return out;
  const own = Array.isArray(node) ? [] : Object.values(node).filter((v) => typeof v === "string").flatMap(tagsIn);
  if (own.length === 1) {
    const media = mediaIn(node);
    if (media.length) {
      out.push({ tag: own[0], items: media });
      return out;
    }
  }
  (Array.isArray(node) ? node : Object.values(node)).forEach((v) => pairsIn(v, out, depth + 1));
  return out;
}

/**
 * reqText: isi permintaan (boleh kosong), resText: isi jawaban.
 * Hasil: [{ tag, item: {url}|{dataUrl} }]
 */
export function extractPairs(reqText, resText) {
  const reqTags = tagsIn(reqText);
  const resTags = tagsIn(resText);
  if (!reqTags.length && !resTags.length) return [];
  let pairs = [];
  try {
    const json = JSON.parse(String(resText).replace(/^\)\]\}'\s*/, ""));
    pairs = pairsIn(json);
    if (!pairs.length) {
      const tags = reqTags.length ? reqTags : resTags;
      const media = mediaIn(json);
      if (tags.length === 1 && media.length) pairs.push({ tag: tags[0], items: media });
    }
  } catch (e) {
    // Bukan JSON (protobuf/teks): cocokkan lewat regex, hanya bila tidak ambigu (1 label)
    const urls = [...new Set(String(resText).match(MEDIA_URL_RE) || [])];
    const tags = resTags.length ? resTags : reqTags;
    if (tags.length === 1 && urls.length) pairs.push({ tag: tags[0], items: urls.map((url) => ({ url })) });
  }
  return pairs.map((p) => ({ tag: p.tag, item: p.items[0] }));
}

export function looksStatic(url) {
  return /\.(js|css|woff2?|png|jpe?g|webp|svg|gif|ico|mp4)(\?|$)/i.test(url) || /gstatic\.com|googletagmanager|fonts\.g|\/log\?|play\.google\.com\/log/i.test(url);
}
