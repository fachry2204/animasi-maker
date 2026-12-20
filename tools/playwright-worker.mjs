import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { captureStudioAudio, muteStudioAudio } from './studio-flow.mjs';

import { googleSignInRequired, isGoogleLoginUrl } from './google-session.mjs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = createRequire(path.join(os.homedir(), '.codex/tools/notaris-design/package.json'))('playwright'); }
const { chromium } = playwright;
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const privateDir = path.join(root, 'data/private');
const lock = path.join(privateDir, 'playwright-worker.lock');
const profilesKey = 'tk2_pw_profiles';
const voiceKey = 'tk2_pw_voice_job';
const openKey = 'tk2_pw_canvas_open';
const loginKey = 'tk2_pw_profile_open';
const statusKey = 'tk2_pw_canvas_status';
const activeChromeId = 'chrome-aktif';
const connectKey = 'tk2_pw_active_chrome_connect';
let activeChrome, activeAnchor;
let activePopupQueue = Promise.resolve();
const slots = new Set();
const contexts = new Map();
const launchers = new Map();
const canvasTabs = new Map();
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const defaultProfile = { id: 'utama', name: 'Profil Utama' };
const activeStates = ['queued', 'running'];
let voiceBusy = false;
let controlBusy = false;

async function storage(action, key, value, type = 'application/json') {
  const response = await fetch('http://127.0.0.1:8088/api/storage.php?' + new URLSearchParams({ action, key }), {
    method: value === undefined ? 'GET' : 'POST',
    headers: { 'X-Tuyul-Local': '1', 'Content-Type': type },
    body: value === undefined ? undefined : Buffer.isBuffer(value) ? value : JSON.stringify(value),
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error('Penyimpanan lokal tidak dapat diakses.');
  return response.json();
}
async function resolveProfile(id) {
  const config = await storage('get', profilesKey);
  const list = Array.isArray(config?.profiles) ? config.profiles : [defaultProfile];
  const wanted = id || config?.selected || defaultProfile.id;
  const profile = list.find(p => p.id === wanted);
  if (!profile || !/^[a-zA-Z0-9_-]{1,60}$/.test(profile.id)) throw new Error('Profil Google tidak dikenal.');
  return profile;
}
async function contextFor(id) {
  if (id === activeChromeId) {
    if (!activeChrome?.isConnected() || !activeAnchor || activeAnchor.isClosed()) throw new Error('Hubungkan Chrome aktif kembali dari tab Tukang Ngonten.');
    return activeAnchor.context();
  }
  const existing = contexts.get(id);
  if (existing) return existing;
  if (launchers.has(id)) return launchers.get(id);
  const launch = (async () => {
    const directory = path.join(privateDir, 'browser-profiles', id);
    await fs.mkdir(directory, { recursive: true });
    const context = await chromium.launchPersistentContext(directory, {
      channel: 'chrome', headless: false, locale: 'id-ID', chromiumSandbox: true,
      viewport: { width: 1440, height: 1000 }, timeout: 30000
    });
    contexts.set(id, context);
    context.on('close', () => {
      if (contexts.get(id) === context) contexts.delete(id);
      if (canvasTabs.get(id)?.context() === context) canvasTabs.delete(id);
    });
    return context;
  })();
  launchers.set(id, launch);
  try { return await launch; }
  finally { launchers.delete(id); }
}
// Opening through the exact editor tab keeps the new tab in that Chrome profile.
async function newProfilePage(profile) {
  const context = await contextFor(profile.id);
  if (profile.id !== activeChromeId) return context.newPage();
  const anchor = activeAnchor;
  // Concurrent popup listeners on the same editor can all resolve to the first tab.
  const opening = activePopupQueue.then(async () => {
    if (anchor !== activeAnchor || anchor.isClosed()) throw new Error('Hubungkan Chrome aktif kembali dari tab Tukang Ngonten.');
    const popup = anchor.waitForEvent('popup', { timeout: 10000 });
    const created = anchor.evaluate(() => { window.open('about:blank', '_blank'); });
    const [page] = await Promise.all([popup, created]);
    await anchor.bringToFront();
    return page;
  });
  activePopupQueue = opening.catch(() => {});
  return opening;
}

async function openChromeSettings() {
  const candidates = [
    path.join(process.env.ProgramFiles || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)', 'Google/Chrome/Application/chrome.exe'),
    path.join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe')
  ];
  for (const executable of candidates) {
    try { await fs.access(executable); }
    catch { continue; }
    await new Promise((resolve, reject) => {
      const child = spawn(executable, ['chrome://inspect/#remote-debugging'], { detached: true, stdio: 'ignore' });
      child.once('error', reject);
      child.once('spawn', () => { child.unref(); resolve(); });
    });
    return;
  }
  throw new Error('Chrome tidak ditemukan di komputer ini.');
}

async function connectActiveChrome(job) {
  if (!/^[a-zA-Z0-9-]{1,80}$/.test(job.id || '')) throw new Error('Permintaan koneksi tidak valid.');
  const marker = '#tk-chrome-' + job.id;
  if (!activeChrome?.isConnected()) {
    const dataDir = path.join(process.env.LOCALAPPDATA || '', 'Google/Chrome/User Data');
    const devtoolsPort = path.join(dataDir, 'DevToolsActivePort');
    let available = false;
    try { await fs.access(devtoolsPort); available = true; } catch {}
    if (!available) {
      await openChromeSettings();
      await storage('set', connectKey, { ...job, status: 'running', message: 'Aktifkan Allow remote debugging pada halaman Chrome yang terbuka.' });
      const until = Date.now() + 120000;
      while (Date.now() < until) {
        try { await fs.access(devtoolsPort); available = true; break; } catch {}
        await sleep(1000);
      }
      if (!available) throw new Error('Remote Debugging belum diaktifkan. Klik Hubungkan Chrome aktif untuk mencoba kembali.');
    }
    await storage('set', connectKey, { ...job, status: 'running', message: 'Klik Allow pada dialog izin Chrome jika muncul.' });
    // Use the official channel connection and preserve the browser's own defaults.
    activeChrome = await chromium.connectOverCDP('chrome', { noDefaults: true, timeout: 90000 });
    activeChrome.on('disconnected', () => {
      activeChrome = null;
      activeAnchor = null;
      canvasTabs.delete(activeChromeId);
    });
  }
  const anchor = activeChrome.contexts().flatMap(context => context.pages()).find(page => {
    try {
      const url = new URL(page.url());
      return url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname) && url.port === '8088' && url.pathname === '/app.html' && url.hash === marker;
    } catch { return false; }
  });
  if (!anchor) throw new Error('Tab Tukang Ngonten yang meminta koneksi tidak ditemukan. Mulai dari tab aplikasi di profil Chrome utama.');
  activeAnchor = anchor;
  // Reuse the Gemini tab opened by this editor, or open it in the background.
  const previousCanvas = canvasTabs.get(activeChromeId);
  const page = previousCanvas && !previousCanvas.isClosed() && await previousCanvas.opener() === anchor
    ? previousCanvas : await newProfilePage({ id: activeChromeId });
  canvasTabs.set(activeChromeId, page);
  if (!/^https:\/\/gemini\.google\.com\//.test(page.url()))
    await page.goto('https://gemini.google.com/app', { waitUntil: 'domcontentloaded', timeout: 30000 });
  const config = await storage('get', profilesKey) || { selected: defaultProfile.id, profiles: [defaultProfile] };
  const profiles = config.profiles.filter(p => p.id !== activeChromeId);
  profiles.push({ id: activeChromeId, name: 'Chrome aktif' });
  await storage('set', profilesKey, { selected: activeChromeId, profiles });
  await storage('set', connectKey, { id: job.id, status: 'done', loginRequired: await googleSignInRequired(page) });
}

async function canvasPage(profile) {
  const existing = canvasTabs.get(profile.id);
  if (existing && !existing.isClosed()) return existing;
  const context = await contextFor(profile.id);
  const page = profile.id === activeChromeId ? await newProfilePage(profile) : context.pages().find(p => !p.isClosed() && p.url() === 'about:blank') || await context.newPage();
  canvasTabs.set(profile.id, page);
  return page;
}
function runtimeFor(page) {
  const chunks = new Map();
  const runtime = {
    page, playwright: true,
    snapshot: async () => {},
    googleSignInRequired: () => googleSignInRequired(page),
    browse: { eval: ({ expression }) => page.evaluate(expression) },
    files: { write: async (name, value) => chunks.set(name, value) },
    muteStudioAudio,
    captureStudioAudio: filename => captureStudioAudio(filename, runtime),
    selectCanvasMode: async () => {
      const url = new URL('./canvas-image-flow.mjs', import.meta.url);
      url.searchParams.set('mtime', String((await fs.stat(url)).mtimeMs));
      return (await import(url.href)).selectCanvasMode(runtime);
    },
    result: (name, result, maxParts) => {
      if (!result?.captured || !Number.isInteger(result.parts) || result.parts < 1 || result.parts > maxParts) throw new Error('Transfer media belum lengkap.');
      let encoded = '';
      for (let i = 0; i < result.parts; i++) {
        const chunk = chunks.get(name + '.' + i);
        if (typeof chunk !== 'string') throw new Error('Potongan media tidak ditemukan.');
        encoded += chunk;
      }
      return encoded;
    }
  };
  return runtime;
}
async function status() {
  const profile = await resolveProfile();
  const page = canvasTabs.get(profile.id);
  const req = await storage('get', 'tk2_pw_canvas_check');
  const open = !!page && !page.isClosed();
  const loginRequired = open && await googleSignInRequired(page).catch(() => false);
  await storage('set', statusKey, {
    at: Date.now(), connected: true, open: open && /^https:\/\/gemini\.google\.com\//.test(page.url()), loginRequired,
    profileId: profile.id, profileName: profile.name, browserOpen: profile.id === activeChromeId ? !!activeChrome?.isConnected() && !!activeAnchor && !activeAnchor.isClosed() : contexts.has(profile.id), requestId: req?.id, busy: slots.size > 0
  });
}
async function processControl() {
  if (controlBusy) return;
  controlBusy = true;
  try {
    const connect = await storage('get', connectKey);
    if (connect?.status === 'running') {
      await storage('set', connectKey, { id: connect.id, status: 'failed', message: 'Worker sempat berhenti. Hubungkan Chrome aktif kembali.' });
    }
    if (connect?.status === 'queued') {
      await storage('set', connectKey, { ...connect, status: 'running' });
      try {
        if (slots.size || voiceBusy) throw new Error('Tunggu antrean generasi selesai sebelum menghubungkan Chrome.');
        await connectActiveChrome(connect);
      } catch (error) {
        await storage('set', connectKey, { id: connect.id, status: 'failed', message: error.message.includes('Could not connect') ? 'Chrome belum mengizinkan koneksi. Aktifkan Remote Debugging dan klik Allow pada dialog Chrome.' : error.message });
      }
      await status();
    }
    for (const [key, login] of [[loginKey, true], [openKey, false]]) {
      const job = await storage('get', key);
      if (job?.status === 'running') {
        await storage('set', key, { id: job.id, status: 'failed', message: 'Worker sempat berhenti. Buka profil kembali.' });
        continue;
      }
      if (job?.status !== 'queued') continue;
      await storage('set', key, { ...job, status: 'running' });
      try {
        const profile = await resolveProfile(job.profileId);
        if (slots.size || voiceBusy) throw new Error('Tunggu antrean generasi selesai sebelum membuka profil.');
        const page = await canvasPage(profile);
        if (!isGoogleLoginUrl(page.url()) && !/^https:\/\/gemini\.google\.com\//.test(page.url())) {
          await page.goto('https://gemini.google.com/app', { waitUntil: 'domcontentloaded', timeout: 30000 });
        }
        await page.bringToFront();
        if (!login) {
          if (await googleSignInRequired(page)) throw new Error('Gemini belum login pada profil ' + profile.name + '. Klik Login di jendela khusus tersebut, lalu buka Canvas kembali.');
          await runtimeFor(page).selectCanvasMode();
        }
        await storage('set', key, { id: job.id, status: 'done', profileId: profile.id, loginRequired: await googleSignInRequired(page) });
      } catch (error) { await storage('set', key, { id: job.id, status: 'failed', message: error.message }); }
      await status();
    }
  } finally { controlBusy = false; }
}
async function processImage(slot) {
  const key = 'tk2_pw_image_job' + (slot ? '_' + slot : '');
  const job = await storage('get', key);
  if (!job || !activeStates.includes(job.status)) return;
  if (job.status === 'running') {
    await storage('set', key, { ...job, status: 'failed', fatal: true, message: 'Penghubung terhenti. Periksa hasil sebelumnya sebelum mencoba lagi.' });
    return;
  }
  let page;
  try {
    if (!/^[a-zA-Z0-9-]+$/.test(job.id || '') || typeof job.prompt !== 'string' || !job.prompt.trim() || job.prompt.length > 30000 || !['16:9','9:16','4:3','3:4','1:1'].includes(job.ratio)) throw new Error('Data gambar tidak valid.');
    const profile = await resolveProfile(job.profileId);
    await storage('set', key, { ...job, status: 'running' });
    page = slot === 0 ? await canvasPage(profile) : await newProfilePage(profile);
    if (slot === 0 && await googleSignInRequired(page)) throw new Error('Gemini belum login pada profil ' + profile.name + '.');
    const runtime = runtimeFor(page);
    const flowUrl = new URL('./canvas-image-flow.mjs', import.meta.url);
    flowUrl.searchParams.set('mtime', String((await fs.stat(flowUrl)).mtimeMs));
    const result = await (await import(flowUrl.href)).canvasImageFlow(job, 'image', runtime);
    const encoded = runtime.result('image', result, 40);
    const match = encoded.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!match) throw new Error('Format gambar Canvas tidak valid.');
    const bytes = Buffer.from(match[2], 'base64');
    if (!bytes.length || bytes.length > 16 * 1024 * 1024) throw new Error('Ukuran gambar Canvas tidak valid.');
    const mediaKey = 'canvas-image:' + job.id;
    await storage('media-put', mediaKey, bytes, match[1]);
    await storage('set', key, { id: job.id, status: 'done', mediaKey });
    if (slot > 0) await page.close().catch(() => {});
  } catch (error) {
    const fatal = /permission denied|access denied|menolak akses|kuota|quota|belum login|hubungkan chrome aktif|profil google tidak dikenal|data gambar tidak valid/i.test(error.message);
    await storage('set', key, { id: job.id, status: 'failed', fatal, message: error.message + ' Periksa tab Gemini pada profil yang dipilih.' });
  }
}
async function processVoice() {
  if (voiceBusy) return;
  const job = await storage('get', voiceKey);
  if (!job || !activeStates.includes(job.status)) return;
  if (job.status === 'running') {
    await storage('set', voiceKey, { ...job, status: 'failed', message: 'Penghubung terhenti. Periksa hasil sebelumnya sebelum mencoba lagi.' });
    return;
  }
  if (slots.size) return;
  voiceBusy = true;
  let page;
  try {
    if (!/^[a-zA-Z0-9-]+$/.test(job.id || '') || !/^[a-zA-Z0-9_-]+$/.test(job.projectId || '') || typeof job.script !== 'string' || !job.script.trim() || job.script.length > 100000 || typeof job.style !== 'string' || job.style.length > 5000 || !['Fola','Lumi','Koda','Nika','Brio','Enzo','Arlo','Cleo'].includes(job.voice)) throw new Error('Data suara tidak valid.');
    const profile = await resolveProfile(job.profileId);
    await storage('set', voiceKey, { ...job, status: 'running', message: 'Membuka AI Studio pada ' + profile.name + '…' });
    page = await newProfilePage(profile);
    const runtime = runtimeFor(page);
    runtime.report = message => storage('set', voiceKey, { ...job, status: 'running', message });
    await storage('set', voiceKey, { ...job, status: 'running', message: 'AI Studio sedang menyiapkan suara ' + job.voice + '…' });
    const flowUrl = new URL('./studio-flow.mjs', import.meta.url);
    const flowStat = await fs.stat(flowUrl);
    flowUrl.searchParams.set('mtime', String(flowStat.mtimeMs));
    const flow = await import(flowUrl.href);
    runtime.muteStudioAudio = flow.muteStudioAudio;
    runtime.captureStudioAudio = filename => flow.captureStudioAudio(filename, runtime);
    const result = await flow.studioFlow({ ...job, audioFileName: 'voice' }, runtime);
    const encoded = runtime.result('voice', result, 120);
    const match = encoded.match(/^data:[^;]+;base64,([A-Za-z0-9+/=]+)$/);
    if (!match) throw new Error('Transfer audio tidak lengkap.');
    const audio = Buffer.from(match[1], 'base64');
    if (audio.length <= 44 || audio.subarray(0, 4).toString() !== 'RIFF' || audio.subarray(8, 12).toString() !== 'WAVE' || audio.readUInt32LE(4) + 8 > audio.length) throw new Error('Hasil AI Studio bukan WAV lengkap.');
    const mediaKey = job.preview ? 'voice-preview:tukang-ngonten:' + job.voice : job.projectId + ':voice:' + job.id;
    await storage('media-put', mediaKey, audio, 'audio/wav');
    await storage('set', voiceKey, { id: job.id, status: 'done', mediaKey, message: 'Suara selesai dan tersimpan di disk.' });
    await page.close().catch(() => {});
  } catch (error) {
    await storage('set', voiceKey, { ...job, status: 'failed', message: error.message + ' Periksa AI Studio pada profil yang dipilih.' });
  } finally { voiceBusy = false; }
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
const heartbeat = setInterval(() => {
  storage('set', 'tk2_pw_worker', { at: Date.now() }).catch(() => {});
  status().catch(() => {});
}, 3000);
try {
  while (true) {
    try {
      await processControl();
      if (!voiceBusy) {
        const voice = await storage('get', voiceKey);
        if (!activeStates.includes(voice?.status)) {
          for (let slot = 0; slot < 5; slot++) {
            if (slots.has(slot)) continue;
            slots.add(slot);
            processImage(slot).catch(() => {}).finally(() => slots.delete(slot));
          }
        }
        if (!slots.size && !controlBusy) await processVoice();
      }
    } catch { /* keep listening during server restart */ }
    await sleep(1000);
  }
} finally {
  clearInterval(heartbeat);
  for (const context of contexts.values()) await context.close().catch(() => {});
  await fs.unlink(lock).catch(() => {});
}
