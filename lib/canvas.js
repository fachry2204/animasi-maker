import { geminiRequest } from './gemini-client.js';
// The local Playwright worker operates the selected Google profile.
export const CANVAS_URL = 'https://share.gemini.google/9EiKoqKGCjf6';
export const CANVAS_URL_SUGIH = 'https://share.gemini.google/PiBDG0o666iD';
let canvasUrl = CANVAS_URL_SUGIH;
export function setCanvasUrl(url) { if (/^https:\/\/(share\.gemini\.google|gemini\.google\.com)\//.test(url || '')) canvasUrl = url; }
export function setCanvasOverride(url) { setCanvasUrl(url); return LocalFiles.set('tk2_canvas_override', url || ''); }
export const currentCanvasUrl = () => canvasUrl;
const unavailable = async () => { throw new Error('Permintaan teks mentah melalui Canvas belum tersedia.'); };
const imageJobKey = slot => slot === 0 ? 'tk2_pw_image_job' : `tk2_pw_image_job_${slot}`;
const activeImages = new Map();
export async function getCanvasStatus() {
  try {
    const status = await LocalFiles.get('tk2_pw_canvas_status');
    if (!status || Date.now() - status.at > 15000) return { connected: false, open: false };
    return status;
  } catch { return { connected: false, open: false }; }
}
export async function checkCanvasStatus() {
  const id = crypto.randomUUID();
  await LocalFiles.set('tk2_pw_canvas_check', { id });
  const deadline = Date.now() + 12000;
  while (Date.now() < deadline) {
    const status = await LocalFiles.get('tk2_pw_canvas_status');
    if (status?.requestId === id) return status;
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  return { connected: false, open: false };
}
export async function listWorkers() {
  const status = await getCanvasStatus();
  return status.connected && !status.loginRequired && (status.profileId !== 'chrome-aktif' || status.browserOpen) ? [{ tabId: 'playwright-canvas', ready: true, title: 'Gemini Canvas (Chrome)' }] : [];
}
export async function submitPrompt(_tabId, input) {
  const id = crypto.randomUUID();
  let slot;
  try {
    for (let i = 0; i < 5; i++) {
      if (activeImages.has(i)) continue;
      activeImages.set(i, id);
      slot = i;
      const existing = await LocalFiles.get(imageJobKey(i));
      if (!['queued', 'running'].includes(existing?.status)) break;
      activeImages.delete(i);
      slot = undefined;
    }
    if (slot === undefined) return { ok: false, message: 'Canvas masih memproses gambar sebelumnya.' };
    const voice = await LocalFiles.get('tk2_pw_voice_job');
    if (['queued', 'running'].includes(voice?.status)) {
      activeImages.delete(slot);
      return { ok: false, message: 'Penghubung masih memproses gambar atau suara.' };
    }
    const override = await LocalFiles.get('tk2_canvas_override');
    if (override) setCanvasUrl(override);
    const config = await LocalFiles.get('tk2_pw_profiles');
    await LocalFiles.set(imageJobKey(slot), { id, profileId: config?.selected || 'utama', status: 'queued', url: canvasUrl, prompt: input.prompt, ratio: input.ratio || '16:9', references: input.references || [] });
    return { ok: true, baselineId: id };
  } catch (e) {
    if (slot !== undefined && activeImages.get(slot) === id) activeImages.delete(slot);
    return { ok: false, fatal: true, message: e.message };
  }
}
export const generateText = (prompt, json, images) => geminiRequest('text', { prompt, json, images: images || [] });
export const rawGemini = unavailable;
export const transcribeAudio = (audio, language) => geminiRequest('transcribe', { audio, language });
export async function pollResult(_tabId, { baselineId }) {
  const slot = [...activeImages].find(([, id]) => id === baselineId)?.[0];
  if (slot === undefined) return { status: 'failed', fatal: true, message: 'Status generasi gambar tidak ditemukan.' };
  const job = await LocalFiles.get(imageJobKey(slot));
  if (job?.id !== baselineId) {
    releaseBaseline(_tabId, baselineId);
    return { status: 'failed', fatal: true, message: 'Status generasi gambar berubah. Periksa tab Canvas.' };
  }
  if (job.status === 'done') return { status: 'done', items: [{ mediaKey: job.mediaKey }] };
  if (job.status === 'failed') releaseBaseline(_tabId, baselineId);
  return job;
}
export const canvasCanSee = async () => (await geminiRequest('status')).configured;
export const checkThrottle = async () => '';
export const releaseBaseline = (_tabId, id) => { for (const [slot, activeId] of activeImages) if (activeId === id) activeImages.delete(slot); };
export const diagnose = async () => ({ mode: 'local-web', canvas: 'playwright', ready: (await listWorkers()).length > 0 });
export const netWatchStart = async () => null;
export const netWatchStop = async () => null;
export const netGet = async () => null;
export const netDiag = async () => null;
export const netClear = () => {};
export async function decodableImage(blob) { const bmp = await createImageBitmap(blob); bmp.close(); return blob; }
export async function fetchResultBlob(_id, item) {
  if (item?.mediaKey) {
    const media = await LocalFiles.mediaGet(item.mediaKey);
    if (!media) return null;
    return decodableImage(media.blob);
  }
  return decodableImage(await (await fetch(item.dataUrl)).blob());
}
export async function openCanvas() {
  const override = await LocalFiles.get('tk2_canvas_override');
  if (override) setCanvasUrl(override);
  const status = await getCanvasStatus();
  if (!status.connected) throw new Error('Penghubung Chrome belum terhubung.');
  const previous = await LocalFiles.get('tk2_pw_canvas_open');
  const config = await LocalFiles.get('tk2_pw_profiles');
  const existing = ['queued', 'running'].includes(previous?.status);
  const id = existing ? previous.id : crypto.randomUUID();
  if (!existing) await LocalFiles.set('tk2_pw_canvas_open', { id, profileId: config?.selected || 'utama', url: canvasUrl, status: 'queued' });
  const until = Date.now() + 45000;
  while (Date.now() < until) {
    const result = await LocalFiles.get('tk2_pw_canvas_open');
    if (result?.id === id && result.status === 'done') return;
    if (result?.id === id && result.status === 'failed') throw new Error(result.message);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error('Canvas belum terbuka. Periksa koneksi Chrome.');
}
