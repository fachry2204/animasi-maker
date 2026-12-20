import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { studioFlow, captureStudioAudio, muteStudioAudio } from './studio-flow.mjs';
import { canvasImageFlow, selectCanvasMode } from './canvas-image-flow.mjs';
import { DEFAULT_CANVAS_URL, findCanvasTab } from './canvas-tabs.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const privateDir = path.join(root, 'data/private');
const lock = path.join(privateDir, 'studio-worker.lock');
const browse = path.join(os.homedir(), '.local/bin/browse.exe');
const jobKey = 'tk2_studio_voice_job';
const imageJobKey = 'tk2_canvas_image_job';
const canvasTabKey = 'tk2_canvas_tab_status';
const canvasOpenKey = 'tk2_canvas_open_request';
let canvasTarget = null;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function storage(action, key, value, type = 'application/json') {
  const response = await fetch(`http://127.0.0.1:8088/api/storage.php?${new URLSearchParams({ action, key })}`, {
    method: value === undefined ? 'GET' : 'POST', headers: { 'X-Tuyul-Local': '1', 'Content-Type': type },
    body: value === undefined ? undefined : Buffer.isBuffer(value) ? value : JSON.stringify(value), signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('Penyimpanan lokal tidak dapat diakses.');
  return response.json();
}
function command(args, input = '', timeout = 8 * 60000) {
  return new Promise((resolve, reject) => {
    const child = spawn(browse, args, { windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '';
    const timer = setTimeout(() => { child.kill(); reject(new Error('Batas tunggu Browse tercapai. Periksa tab sebelum mencoba lagi.')); }, timeout);
    child.stdout.on('data', chunk => { output += chunk; });
    child.stderr.on('data', () => {});
    child.on('error', () => { clearTimeout(timer); reject(new Error('Browse tidak dapat dijalankan. Pastikan Browse terpasang.')); });
    child.on('close', code => {
      clearTimeout(timer);
      if (code !== 0 || /"isError":true|^Error:/m.test(output)) {
        const detail = output.match(/(?:^|\n)(?:\w*Error:)[^\n]{0,240}/)?.[0].trim() || 'Koneksi Chrome atau halaman AI Studio belum siap.';
        reject(new Error(`Otomasi Browse gagal: ${detail} Periksa tab sebelum mencoba lagi.`));
      }
      else resolve(output);
    });
    child.stdin.on('error', () => {});
    child.stdin.end(input);
  });
}
async function canvasStatus(requestId) {
  const url = await storage('get', 'tk2_canvas_override') || DEFAULT_CANVAS_URL;
  const status = JSON.parse(await command(['status', '--json'], '', 5000));
  const target = findCanvasTab(status.tabs || [], url, canvasTarget);
  await storage('set', canvasTabKey, { at: Date.now(), requestId, url, connected: !!status.connected, open: !!status.connected && !!target, busy: !!target?.busy });
}
async function ensureCanvasTab(url) {
  const { tabs } = JSON.parse(await command(['tabs', 'list'], '', 5000));
  let target = findCanvasTab(tabs, url, canvasTarget);
  if (target?.busy) throw new Error('Tab Canvas sedang digunakan. Tunggu sampai selesai.');
  if (!target) {
    const existing = tabs.find(tab => tab.id === 'tuyul-auto-image');
    if (existing) {
      // The named tab belongs to this application; navigate only if its configured Canvas changed.
      await command(['execute', '--tab', String(existing.tab), '--code', `await page.goto(${JSON.stringify(url)})`], '', 35000);
      const current = JSON.parse(await command(['tabs', 'list'], '', 5000));
      target = current.tabs.find(tab => tab.tab === existing.tab);
    } else {
      target = JSON.parse(await command(['tabs', 'new', '--id', 'tuyul-auto-image', '--url', url, '--keepOpen', '--keepVisible'], '', 35000));
    }
  }
  if (!target) throw new Error('Tab Canvas belum terbuka.');
  canvasTarget = { url, tab: target.tab, actualUrl: target.url };
  await storage('set', 'tk2_canvas_tab_target', canvasTarget);
  await storage('set', canvasTabKey, { at: Date.now(), url, connected: true, open: true, busy: false });
  return target;
}
async function processCanvasOpen() {
  const request = await storage('get', canvasOpenKey);
  if (request?.status !== 'queued') return;
  try {
    if (!/^https:\/\/(share\.gemini\.google|gemini\.google\.com)\//.test(request.url)) throw new Error('Tautan Canvas tidak valid.');
    const target = await ensureCanvasTab(request.url);
    await command(['execute', '--tab', String(target.tab), '--file', '-', '--timeoutMs', '45000'], `return await (${selectCanvasMode.toString()})();`);
    await storage('set', canvasOpenKey, { id: request.id, status: 'done' });
  } catch (e) { await storage('set', canvasOpenKey, { id: request.id, status: 'failed', message: e.message }); }
}
const imageSlots = new Set();
async function processImageJob(slot) {
  const key = slot === 0 ? imageJobKey : `${imageJobKey}_${slot}`;
  const job = await storage('get', key);
  if (!job) return;
  if (job.status === 'running') {
    await storage('set', key, { ...job, status: 'failed', fatal: true, message: 'Penghubung sempat berhenti. Periksa Canvas sebelum mencoba lagi.' });
    return;
  }
  if (job.status !== 'queued') return;
  const validId = typeof job.id === 'string' && /^[a-zA-Z0-9-]+$/.test(job.id);
  const name = `tuyul-image-${validId ? job.id : 'invalid'}.txt`;
  try {
    if (!validId || !/^https:\/\/(share\.gemini\.google|gemini\.google\.com)\//.test(job.url) || typeof job.prompt !== 'string' || !job.prompt.trim() || job.prompt.length > 30000 || !['16:9','9:16','4:3','3:4','1:1'].includes(job.ratio)) throw new Error('Data permintaan gambar tidak valid.');
    await storage('set', key, { ...job, status: 'running' });
    const target = slot === 0 ? await ensureCanvasTab(job.url) : JSON.parse(await command(['tabs', 'new', '--id', `tuyul-image-${slot}`, '--url', job.url, '--keepOpen'], '', 35000));
    const output = await command(['execute', '--tab', String(target.tab), '--file', '-', '--timeoutMs', '220000'], `const selectCanvasMode = ${selectCanvasMode.toString()}; return await (${canvasImageFlow.toString()})(${JSON.stringify({ ...job, reuse: true })}, ${JSON.stringify(name)});`);
    const parts = Number(output.match(/"parts":(\d+)/)?.[1]);
    if (!output.includes('"captured":true') || !Number.isInteger(parts) || parts < 1 || parts > 40) throw new Error('Transfer gambar Canvas belum lengkap.');
    let encoded = '';
    for (let i = 0; i < parts; i++) encoded += await fs.readFile(path.join(os.tmpdir(), name + '.' + i), 'utf8');
    const match = encoded.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!match) throw new Error('Format gambar Canvas tidak valid.');
    const bytes = Buffer.from(match[2], 'base64');
    if (!bytes.length || bytes.length > 16 * 1024 * 1024) throw new Error('Ukuran gambar Canvas tidak valid.');
    const mediaKey = `canvas-image:${job.id}`;
    await storage('media-put', mediaKey, bytes, match[1]);
    await storage('set', key, { id: job.id, status: 'done', mediaKey });
  } catch (e) {
    let message = e.message;
    if (slot === 0 && /tab .* is gone|debugging bar/i.test(message)) {
      canvasTarget = null;
      await storage('set', canvasTabKey, { at: Date.now(), url: job.url, connected: true, open: false });
      message = 'Koneksi ke tab Canvas terputus. Tekan Buka Canvas, lalu periksa hasil sebelumnya sebelum mencoba lagi.';
      try {
        await ensureCanvasTab(job.url);
        message = 'Koneksi ke tab Canvas sempat terputus dan tab baru sudah dibuka. Periksa hasil sebelumnya sebelum mencoba lagi.';
      } catch { /* The status remains closed when Chrome cannot reopen the tab. */ }
    }
    await storage('set', key, { id: job.id, status: 'failed', fatal: true, message });
  } finally {
    if (validId) for (let i = 0; i < 40; i++) await fs.unlink(path.join(os.tmpdir(), name + '.' + i)).catch(() => {});
  }
}
await fs.mkdir(privateDir, { recursive: true });
try {
  const pid = Number(await fs.readFile(lock, 'utf8'));
  try { process.kill(pid, 0); process.exit(0); } catch {}
  await fs.unlink(lock);
} catch {}
const handle = await fs.open(lock, 'wx');
await handle.writeFile(String(process.pid));
await handle.close();
let active = false;
canvasTarget = await storage('get', 'tk2_canvas_tab_target').catch(() => null);
const heartbeat = setInterval(() => storage('set', 'tk2_studio_voice_worker', { at: Date.now() }).catch(() => {}), 3000);
let checkingCanvas = false;
const canvasHeartbeat = setInterval(async () => {
  if (checkingCanvas) return;
  checkingCanvas = true;
  try { const request = await storage('get', 'tk2_canvas_check_request'); await canvasStatus(request?.id); }
  catch { await storage('set', canvasTabKey, { at: Date.now(), connected: false, open: false }).catch(() => {}); }
  finally { checkingCanvas = false; }
}, 5000);
try {
  while (true) {
    try {
      await processCanvasOpen();
      for (let slot = 0; slot < 5; slot++) {
        if (imageSlots.has(slot)) continue;
        imageSlots.add(slot);
        processImageJob(slot).catch(() => {}).finally(() => imageSlots.delete(slot));
      }
      const job = await storage('get', jobKey);
      if (job?.status === 'running' && !active) {
        await storage('set', jobKey, { ...job, status: 'failed', message: 'Penghubung sempat berhenti. Periksa AI Studio sebelum mencoba lagi.' });
      }
      if (job?.status === 'queued') {
        active = true;
        let state = { ...job, status: 'running', message: 'Membuka AI Studio, mengisi naskah dan memilih Fola…' };
        const scratchName = `tuyul-voice-${job.id}.txt`;
        const scratchPath = path.join(os.tmpdir(), scratchName);
        try {
          if (typeof job.script !== 'string' || !job.script.trim() || job.script.length > 100000 || typeof job.style !== 'string' || job.style.length > 5000 || !/^[a-zA-Z0-9_-]+$/.test(job.projectId) || !/^[a-zA-Z0-9-]+$/.test(job.id)) throw new Error('Data generasi suara tidak valid.');
          if (!['Fola', 'Lumi', 'Koda', 'Nika', 'Brio', 'Enzo', 'Arlo', 'Cleo'].includes(job.voice || 'Fola')) throw new Error('Suara tidak dikenal.');
          await storage('set', jobKey, state);
          await command(['tabs', 'new', '--id', 'tuyul-auto-voice', '--url', 'about:blank']);
          state.message = `AI Studio sedang membuat suara ${job.voice || 'Fola'}. Tunggu hingga audio masuk ke editor.`;
          await storage('set', jobKey, state);
          const output = await command(['execute', '--tab', 'tuyul-auto-voice', '--file', '-', '--timeoutMs', '450000'], `const captureStudioAudio = ${captureStudioAudio.toString()}; const muteStudioAudio = ${muteStudioAudio.toString()}; return await (${studioFlow.toString()})(${JSON.stringify({ script: job.script, style: job.style, voice: job.voice || 'Fola', preview: !!job.preview, audioFileName: scratchName })});`);
          if (!output.includes('"captured":true')) throw new Error('Audio belum berhasil dipindahkan langsung.');
          const parts = Number(output.match(/"parts":(\d+)/)?.[1]);
          if (!Number.isInteger(parts) || parts < 1 || parts > 120) throw new Error('Transfer audio tidak lengkap.');
          let encoded = '';
          for (let i = 0; i < parts; i++) encoded += await fs.readFile(scratchPath + '.' + i, 'utf8');
          const match = encoded.match(/^data:[^;]+;base64,([A-Za-z0-9+/=]+)$/);
          if (!match) throw new Error('Audio AI Studio belum dapat dipindahkan langsung. Periksa tab generasi.');
          const audio = Buffer.from(match[1], 'base64');
          if (audio.length <= 44 || audio.subarray(0, 4).toString() !== 'RIFF' || audio.subarray(8, 12).toString() !== 'WAVE' || audio.readUInt32LE(4) + 8 > audio.length) throw new Error('Hasil AI Studio bukan WAV lengkap.');
          const mediaKey = job.preview ? `voice-preview:tukang-ngonten:${job.voice}` : `${job.projectId}:voice:${job.id}`;
          await storage('media-put', mediaKey, audio, 'audio/wav');
          await storage('set', jobKey, { id: job.id, projectId: job.projectId, status: 'done', mediaKey, message: 'Suara selesai dan tersimpan di disk.' });
          await command(['tabs', 'close', '--tab', 'tuyul-auto-voice']).catch(() => {});
        } catch (e) {
          await storage('set', jobKey, { ...state, status: 'failed', message: e.message });
        } finally {
          if (/^[a-zA-Z0-9-]+$/.test(job.id)) {
            for (let i = 0; i < 120; i++) await fs.unlink(scratchPath + '.' + i).catch(() => {});
          }
          active = false;
        }
      }
    } catch { /* PHP may be restarting; keep the worker available. */ }
    await sleep(1500);
  }
} finally { clearInterval(heartbeat); clearInterval(canvasHeartbeat); await fs.unlink(lock).catch(() => {}); }
