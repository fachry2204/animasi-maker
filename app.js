import { bindGoogleProfiles } from "./lib/google-profiles.js";
import { createProjectDirectory, syncProjectFolder, readProjectFolder } from './lib/project-folder.js';
import { saveProjectZip, openProjectZip, cleanProjectCache } from './lib/project-archive.js';
import { getProjectDestination, setProjectDestination } from './lib/project-destination.js';
import { openSceneMedia } from './lib/scene-media.js';
import { bindStudioVoice } from './lib/studio-voice.js';
import { updateTaskProgress, startProgressClock } from './lib/task-progress.js';
import { bindCharacterStudio } from './lib/character-studio.js';
import { geminiRequest } from './lib/gemini-client.js';
import { bindGeminiSettings } from './lib/gemini-settings.js';
/**
 * Tukang Ngonten v2 - Video Narasi Otomatis
 * Alur: 1) upload voice over  2) potong jeda + transkrip jadi scene  3) gambar tiap scene di Gemini Canvas  4) render MP4
 * MediaStore (lib/media-store.js) dimuat sebagai script biasa sebelum modul ini.
 */
import { STYLES, STYLE_CATS, getStyle } from "./lib/styles.js";
import { decodeFile, detectSpeech, buildCleanBuffer, resample, encodeWav, chunkPoints, blobToBase64, fmtTime } from "./lib/audio.js";
import { wordsToScenes, alignScript, alignToPauses, sceneLabel, parseDialog, assignSpeakers, speakersFromTokens } from "./lib/scenes.js";
import { LANGUAGES, pickLang, whisperLang, splitWords, joinWords } from "./lib/languages.js";
import { seriesPlanPrompt, seriesPartPrompt, heroDesignPrompt, characterSheetPrompt, isSacredScene, isSacredTitle, langMismatch, heroesIn, sameCharacterName, thumbnailHeroes, SCRIPT_FORMATS, NARRATION_STYLES, scriptPrompt, outlinePrompt, partPrompt, planPrompt, buildImagePrompt, parseJsonLoose, detectLanguage, translateCardsPrompt, cleanExpressionTags, stripExpressionTags, voiceStyleInstruction, buildThumbPrompt, musicPromptRequest, musicPromptFallback, normalizeDialog, isDialogScript, isDialogFormat, castPrompt, castPortraitPrompt, EMOTIONS, directorPrompt, scriptWordBudget, scriptLength, scriptLengthLimit, scriptLengthInstruction } from "./lib/prompts.js";
import { setCanvasUrl, getCanvasStatus, checkCanvasStatus, listWorkers, submitPrompt, pollResult, checkThrottle, fetchResultBlob, decodableImage, openCanvas, releaseBaseline, diagnose, netWatchStart, netWatchStop, netGet, netDiag, netClear, transcribeAudio, canvasCanSee } from "./lib/canvas.js";
import { renderMp4 } from "./lib/render.js";
import { mixMusic, duckRegions } from "./lib/music.js";
import { DEFAULT_FX, fxAudioStream, loadCardFonts } from "./lib/effects.js";
import { THEMES, THEME_IDS, MOODS, ELEMENTS, ICONS, INTENSITY, guessTheme, fallbackSuggestions, buildPlan, MOOD_ICON, EL_NAME } from "./lib/director.js";
import { ONESHOT_IDS, AMBIENCE_IDS } from "./lib/sfx-bank.js";
import { assetPrompt, processAsset, plannedStickers, LIB_KINDS, libKey } from "./lib/assets.js";
import { IDEA_CATS } from "./lib/ideas.js";
import { LOGO_KEY, WM_SPOTS, normWm, wmActive, wmRect, drawWatermark } from "./lib/watermark.js";
import { assistantPrompt, normalizeReply, briefNotes, briefRows, briefHeroes, numberPhotos, photosToSend, userScriptText, PHOTO_MAX_PER_MESSAGE } from "./lib/assistant.js";
import { DEFAULT_SUB, SUB_SPOTS, normSub, subPosition, drawSubtitles, SUB_FONT_LIST, loadSubFont } from "./lib/subtitle.js";

const CONFIG = {
  PLAN_BATCH: 30,
  TRANSCRIBE_PARALLEL: 3,
  ASSET_PARALLEL: 5, // sama dengan batas kerja bersamaan di app Canvas
  POLL_MS: 1500,
  IMAGE_TIMEOUT_MS: 4 * 60 * 1000, // + 30 dtk per slot antrean (antrean 4 = maks 6 menit)
  CLICK_GAP_MS: 900,
  // Jeda antar-kiriman ke app Canvas, cukup supaya tampilannya sempat memproses kiriman sebelumnya
  SEND_GAP_MS: [200, 400],
  THROTTLE_COOLDOWN_MS: 75 * 1000, // istirahat pertama saat Canvas membatasi, lalu berlipat sampai maks 10 menit
  THROTTLE_MAX_MS: 10 * 60 * 1000,
  THROTTLE_STOP_HITS: 5 // setelah batas ini antrean berhenti, kemungkinan kuota harian akun habis
};
const jitter = ([a, b]) => Math.round(a + Math.random() * (b - a));
const THROTTLE_RE = /(unusual activity|suspicious|too many requests|rate.?limit|try again later|daily limit|quota|mencurigakan|tidak biasa|terlalu banyak|coba lagi nanti)/i;

// Kata yang sering membuat Canvas menolak prompt. Dipakai saat mengulang scene yang gagal.
const SOFTEN = [
  [/\b(slap(s|ped|ping)?|hit(s|ting)?|punch(es|ed|ing)?|beat(s|ing)? up|kick(s|ed|ing)?|strike(s|ing)?)\b/gi, "confronts"],
  [/\b(blood(y)?|bleeding|wound(s|ed)?|injur(y|ies|ed)|bruise(d|s)?|gore)\b/gi, "tears"],
  [/\b(knife|knives|gun(s)?|pistol|weapon(s)?|sword|blade)\b/gi, "phone"],
  [/\b(kill(s|ed|ing)?|murder(s|ed)?|dead body|corpse|suicide|die(s|d)?)\b/gi, "lost"],
  [/\b(drunk|alcohol|beer|wine|cigarette(s)?|smok(e|ing))\b/gi, "tea"],
  [/\b(kiss(es|ing)?|sexy|seductive|naked|lingerie|bed scene)\b/gi, "gentle hug"]
];
const softenPrompt = (text) => SOFTEN.reduce((t, [re, w]) => t.replace(re, w), String(text)).replace(/"style":"/, "\"style\":\"Family-friendly. ");

const HERO_PHOTO_PX = 1024;
const heroRefsFor = (sc) => (state.project.characterMode === "none" || (sc.kind === "thumb" ? isSacredTitle(state.project.title) : isSacredScene(sc, state.project.title)) ? [] : sc.kind === "thumb" ? thumbnailHeroes(state.project.heroes) : heroesIn(sc, state.project.heroes)).map((h) => ({ dataUrl: h.ref, name: h.name || "" }));
// project = format lama (1 project). Sekarang tiap project disimpan di "tk2_p_<id>" + daftar ringkas di "tk2_projects".
const KEYS = { auth: "tk2_auth", device: "tk2_device", project: "tk2_project", projects: "tk2_projects", current: "tk2_current", settings: "tk2_settings", remote: "tk2_remote_config", quotaNudge: "tk2_quota_nudge", watermark: "tk2_watermark", subtitle: "tk2_subtitle" };
const projKey = (id) => `tk2_p_${id}`;

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const state = {
  user: null,
  project: emptyProject(),
  original: null,   // AudioBuffer asli
  clean: null,      // AudioBuffer setelah jeda dipotong
  media: {},        // n -> object URL gambar scene
  workers: [],
  running: false,
  stopFlag: false,
  filter: "all",
  remoteFlow: null,
  textStats: { gemini: 0, model: "", lastError: "" },
  transcribeStats: { gemini: 0, model: "", lastError: "", errors: [] },
  renderAbort: null
};
let startHandle = null;

function showProjectStart() {
  startHandle = null;
  $("projectStartName").value = '';
  $("projectStartLocation").textContent = 'Belum dipilih';
  $("projectStartFeedback").textContent = '';
  $("projectStartContinue").hidden = !(state.project.title || state.project.script || state.project.audioName || state.project.scenes.length);
  $("appView").inert = true;
  $("projectStart").hidden = false;
  $("projectStartFields").disabled = false;
  $("projectStartName").focus();
}
function enterWorkspace() {
  $("projectStart").hidden = true;
  $("appView").inert = false;
}
function reloadWorkspace() {
  sessionStorage.setItem('tk2_skip_project_start_once', '1');
  location.reload();
}

function emptyProject() {
  return {
    id: `p_${Date.now().toString(36)}`,
    createdAt: Date.now(),
    title: "",
    scriptMaxMinutes: 5,
    scriptFormatMode: "auto",
    scriptNarrationMode: "auto",
    styleId: STYLES[0].id,
    character: "",
    heroes: [],
    cast: null, // drama 2 suara: { s1: { name, look }, s2: { name, look } }
    ratio: "16:9",
    lang: "id",
    langV48: true,
    step: 1,
    audioName: "",
    audioScript: "",
    origDuration: 0,
    regions: null,
    cut: { thr: -38, gap: 0.35 },
    scenes: [],
    takes: {},
    hasRef: false,
    script: "", // naskah dari langkah 1, ikut tersimpan supaya tiap part series bisa dibuka lagi
    series: null, // { id, index, total }, rencananya di tk2_series_<id>
    music: { name: "", volume: 15, duck: true, prompt: "" }, // file lagu di MediaStore "<id>:music"
    fx: { ...DEFAULT_FX } // efek otomatis (BETA): sc.sug (saran AI) + sc.dir (rencana) diisi planDirector()
  };
}

// ---------------------------------------------------------------------
// Penyimpanan
// ---------------------------------------------------------------------
const storageGet = (k) => LocalFiles.get(k);
const storageSet = (k, v) => LocalFiles.set(k, v);
const storageRemove = (k) => LocalFiles.remove(k);

// Auto-save: setiap perubahan disimpan (jeda 300 ms), termasuk ringkasan di daftar riwayat
let saveTimer = null;
let projectChangeSerial = 0;
let folderTimer = null, folderWriting = false, folderPending = false, folderDestination = null, folderRevision = 0, folderSavedRevision = 0;
async function syncActiveProjectFolder(id) {
  if (folderWriting) { folderPending = true; return; }
  folderWriting = true;
  const revision = folderRevision;
  try {
    const destination = folderDestination?.id === id ? folderDestination : null;
    if (!destination) return;
    const { handle, sourceId, sourceOwner } = destination;
    if (await handle.queryPermission({ mode: 'readwrite' }) !== 'granted') throw new Error(`Folder ${handle.name} memerlukan izin menulis`);
    const project = await storageGet(projKey(id));
    if (!project) throw new Error('Proyek tidak ditemukan di penyimpanan aplikasi.');
    if (state.project.id === id) $("projectDestinationStatus").textContent = `Menyimpan ke folder ${handle.name}…`;
    await syncProjectFolder(handle, project, MediaStore, sourceId, sourceOwner);
    folderSavedRevision = revision;
    if (state.project.id === id) $("projectDestinationStatus").textContent = revision === folderRevision ? `Proyek tersimpan di folder: ${handle.name}` : `Ada perubahan menunggu disimpan ke ${handle.name}…`;
  } catch (error) {
    if (state.project.id === id) $("projectDestinationStatus").textContent = `Folder belum tersimpan: ${error.message}. Klik Simpan proyek untuk mencoba lagi.`;
    throw error;
  } finally {
    folderWriting = false;
    if (folderPending) { folderPending = false; scheduleProjectFolder(state.project.id); }
  }
}
function scheduleProjectFolder(id) {
  if (folderDestination?.id !== id) return;
  folderRevision++;
  if (state.project.id === id) $("projectDestinationStatus").textContent = `Perubahan akan disimpan ke ${folderDestination.handle.name}…`;
  clearTimeout(folderTimer);
  folderTimer = setTimeout(() => { folderTimer = null; syncActiveProjectFolder(id).catch(() => {}); }, 10000);
}
window.addEventListener('tk-project-media-change', event => {
  if (event.detail?.key?.startsWith(`${state.project.id}:`)) scheduleProjectFolder(state.project.id);
});
async function flushProjectFolder() {
  while (folderWriting) await sleep(250);
  if (!folderTimer && (!folderDestination || folderRevision === folderSavedRevision)) return;
  clearTimeout(folderTimer); folderTimer = null;
  await syncActiveProjectFolder(state.project.id);
}
function saveProject() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(persistProject, 300);
}

window.addEventListener('beforeunload', e => {
  if (saveTimer || folderWriting || folderTimer || (folderDestination && folderRevision !== folderSavedRevision)) { e.preventDefault(); e.returnValue = ''; }
});

async function persistProject({ syncFolder = true } = {}) {
  clearTimeout(saveTimer);
  saveTimer = null;
  const p = state.project;
  p.scriptMaxMinutes = Number($("scriptMinutes").value);
  p.scriptFormatMode = $("scriptFormat").value;
  p.scriptNarrationMode = $("scriptNarration").value;
  p.updatedAt = Date.now();
  await storageSet(projKey(p.id), p);
  await storageSet(KEYS.current, p.id);
  const list = (await storageGet(KEYS.projects)) || [];
  const entry = {
    id: p.id,
    title: p.title || "Tanpa judul",
    updatedAt: p.updatedAt,
    createdAt: p.createdAt || p.updatedAt,
    scenes: p.scenes.length,
    images: p.scenes.filter((s) => s.kind !== "text" && state.media[s.n]).length,
    imageScenes: p.scenes.filter((s) => s.kind !== "text").length,
    duration: state.clean ? state.clean.duration : p.origDuration || 0,
    styleId: p.styleId,
    ratio: p.ratio,
    thumbN: (p.scenes.find((s) => s.kind !== "text" && state.media[s.n]) || {}).n || null
  };
  const i = list.findIndex((x) => x.id === p.id);
  if (i >= 0) list[i] = entry;
  else list.unshift(entry);
  list.sort((x, y) => y.updatedAt - x.updatedAt);
  await storageSet(KEYS.projects, list);
  projectChangeSerial++;
  if (syncFolder) scheduleProjectFolder(p.id);
}

async function loadCurrentProject() {
  let id = await storageGet(KEYS.current);
  let p = id ? await storageGet(projKey(id)) : null;
  if (!p) {
    // Pindahkan project dari format lama (sebelum ada riwayat)
    const legacy = await storageGet(KEYS.project);
    if (legacy && legacy.id) {
      p = legacy;
      await storageSet(projKey(p.id), p);
      await storageRemove(KEYS.project);
    }
  }
  if (p && !p.langV48) {
    // Sebelum 4.8 bahasa narasi bawaan "en" walau naskahnya Indonesia: tebak ulang dari isi scene, kosong = Indonesia
    p.lang = detectLanguage((p.scenes || []).slice(0, 40).map((s) => s.text).join(" ")) || "id";
    p.langV48 = true;
  }
  if (p && !p.scriptMaxMinutes) p.scriptMaxMinutes = [5, 8, 10, 15, 20, 30].find(m => m * 60 >= (p.origDuration || 0)) || 30;
  return p ? { ...emptyProject(), ...p } : emptyProject();
}

async function switchProject(id) {
  if (state.running) return toastDone("Antrean masih berjalan", "Klik Stop dulu sebelum pindah project.");
  await persistProject();
  await flushProjectFolder();
  await storageSet(KEYS.current, id);
  netClear();
  reloadWorkspace();
}

// Naskah/audio baru di project yang sudah punya gambar: project lama disimpan utuh di Riwayat,
// lanjut di project baru dengan setelan yang sama. Tanpa ini gambar lama "nempel" ke scene baru.
// keepAudio: transkrip ulang audio yang sama, jadi audio + lagu ikut disalin.
async function forkIfHasImages(keepAudio) {
  if (!Object.keys(state.media).length) return false;
  const old = state.project;
  const title = $("projectTitle").value.trim();
  if (old.titleAtScenes) old.title = old.titleAtScenes; // judul lama tetap di Riwayat walau kolom judul sudah diganti
  await persistProject();
  const p = emptyProject();
  for (const k of ["styleId", "character", "heroes", "cast", "ratio", "lang", "scriptMaxMinutes", "scriptFormatMode", "scriptNarrationMode", "scriptRecommendation", "sceneLen", "textRatio", "subs", "cut"]) if (old[k] !== undefined) p[k] = old[k];
  p.title = title || old.title;
  p.step = old.step;
  if (old.series) {
    // Suara baru di salah satu part: part itu tetap di urutannya, versi lama tetap di Riwayat
    p.series = old.series;
    p.script = old.script;
    const rec = await storageGet(seriesKey(old.series.id));
    if (rec) {
      rec.partIds[old.series.index] = p.id;
      await storageSet(seriesKey(rec.id), rec);
    }
  }
  p.music = { ...old.music, name: "" };
  if (keepAudio) {
    Object.assign(p, { audioName: old.audioName, audioScript: old.audioScript || "", origDuration: old.origDuration, regions: old.regions, script: old.script });
    const audio = await MediaStore.get(`${old.id}:audio`);
    if (audio && audio.blob) await MediaStore.put(`${p.id}:audio`, audio.blob);
    const music = old.music.name && (await MediaStore.get(`${old.id}:music`));
    if (music && music.blob) {
      await MediaStore.put(`${p.id}:music`, music.blob);
      p.music.name = old.music.name;
    }
  } else state.music = null;
  state.project = p;
  state.media = {};
  netClear();
  await persistProject();
  $("projectTitle").value = p.title;
  renderMeta();
  renderMusicUI();
  toastDone("Project baru dibuat otomatis", `Gambar "${old.title || "project lama"}" tetap aman di Riwayat.`, 6000);
  return true;
}

async function deleteProject(id) {
  if (id === state.project.id) {
    while (folderWriting) await sleep(250);
    clearTimeout(folderTimer); folderTimer = null; folderPending = false; folderDestination = null;
    folderRevision = folderSavedRevision = 0;
  }
  for (const k of await MediaStore.keys(`${id}:`)) await MediaStore.remove(k);
  await storageRemove(projKey(id));
  const list = ((await storageGet(KEYS.projects)) || []).filter((x) => x.id !== id);
  await storageSet(KEYS.projects, list);
  if (id === state.project.id) {
    const p = emptyProject();
    await storageSet(projKey(p.id), p);
    await storageSet(KEYS.current, p.id);
    location.reload();
    return;
  }
  renderHistory();
}

async function renderHistory() {
  const list = (await storageGet(KEYS.projects)) || [];
  const fmtDate = (t) => new Date(t).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const rows = await Promise.all(list.map(async (x) => {
    const thumb = x.thumbN ? await MediaStore.url(`${x.id}:img:${x.thumbN}`) : null;
    const st = getStyle(x.styleId);
    const done = x.imageScenes && x.images >= x.imageScenes;
    return `
    <article class="hist ${x.id === state.project.id ? "current" : ""}" data-id="${x.id}">
      <div class="hist-thumb">${thumb ? `<img src="${thumb}" alt="">` : "🎬"}</div>
      <div class="hist-info">
        <b>${esc(x.title)}</b>
        <span>${esc(st.name)} · ${x.ratio} · ${x.scenes} scene · ${x.images}/${x.imageScenes || 0} gambar${x.duration ? ` · ${fmtTime(x.duration)}` : ""}</span>
        <small>${done ? "✓ Siap render · " : ""}Diubah ${fmtDate(x.updatedAt)}</small>
      </div>
      <div class="hist-act">
        ${x.id === state.project.id ? '<span class="badge">Sedang dibuka</span>' : '<button class="btn small primary" data-hist="open">Buka</button>'}
        <button class="btn small ghost danger" data-hist="delete" title="Hapus project ini beserta audio & gambarnya">Hapus</button>
      </div>
    </article>`;
  }));
  $("historyList").innerHTML = rows.join("") || '<p class="muted">Belum ada project tersimpan.</p>';
}

async function openHistory() {
  await persistProject();
  await renderHistory();
  $("historyModal").hidden = false;
}
const mkey = (k) => `${state.project.id}:${k}`;
// Kode pendek project untuk label prompt di Canvas
const projectCode = () => String(state.project.id).replace(/^p_/, "").slice(-5).toLowerCase();

// ---------------------------------------------------------------------
// Versi lokal tidak menggunakan akun atau server lisensi.
// ---------------------------------------------------------------------
async function checkSession() { return true; }

const AI_SYSTEM = "Write only in the language requested by the user. Output the final answer without reasoning. When asked for JSON, return only the requested valid JSON structure.";

function stripThink(s) {
  return String(s).replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/^[\s\S]*<\/think>/i, "").trim();
}

const WANTS_JSON = /return (?:only )?(?:valid )?json|json only/i;

// Tanda sumber untuk pemilik, tanpa tulisan di layar. Rinciannya ada di file Diagnosa.
function setSourceDot(id, viaMain, viaBackup) {
  const dot = $(id);
  dot.hidden = false;
  dot.dataset.state = !viaBackup ? "ok" : viaMain ? "mix" : "backup";
}
window.__tkSource = () => ({ text: state.textStats, transcribe: state.transcribeStats });

// All text requests use the user's Gemini key directly through the local backend.
async function callAI(prompt, maxTokens = 8000, opts = {}) {
  const result = await geminiRequest(opts.action || 'text', {
    prompt, maxTokens, system: AI_SYSTEM,
    json: WANTS_JSON.test(prompt), images: opts.images || []
  });
  const text = stripThink(result.text || '');
  if (!text) throw new Error('Respons Gemini kosong. Coba lagi.');
  state.textStats.gemini = (state.textStats.gemini || 0) + 1;
  state.textStats.model = result.model;
  state.textStats.last = 'gemini';
  setSourceDot('textDot', true, false);
  return text;
}

async function loadRemoteConfig() {}

// ---------------------------------------------------------------------
// UI umum
// ---------------------------------------------------------------------
function toast(title, text = "", spin = true) {
  const el = $("toast");
  el.hidden = false;
  $("toastTitle").textContent = title;
  $("toastText").textContent = text;
  el.classList.toggle("nospin", !spin);
  if (spin) el.dataset.tone = "busy";
}
// Nada toast ditebak dari judulnya: hijau untuk berhasil, merah untuk gagal, kuning untuk peringatan
const TONE_BAD = /gagal|error|tidak bisa|tidak terbaca|habis|terputus/i;
const TONE_WARN = /belum|isi |tunggu|kosong|dihentikan|lengkapi|istirahat|tidak cukup/i;
const TONE_ICON = { good: "✓", bad: "!", warn: "•" };
function toastDone(title, text = "", ms = 3500) {
  toast(title, text, false);
  const el = $("toast");
  const tone = TONE_BAD.test(title) ? "bad" : TONE_WARN.test(title) ? "warn" : "good";
  el.dataset.tone = tone;
  $("toastIcon").textContent = TONE_ICON[tone];
  // Restart animasi masuk + garis hitung mundur supaya toast baru terasa sebagai kabar baru
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
  el.style.setProperty("--toast-ms", `${ms}ms`);
  clearTimeout(toastDone.t);
  toastDone.t = setTimeout(() => { if (!state.running) el.hidden = true; }, ms);
}

// Tombol yang sedang bekerja: teks berganti + titik bergerak, kembali seperti semula setelah selesai
async function withBusy(btn, label, fn) {
  const old = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add("working");
  btn.innerHTML = `<span class="dots"><i></i><i></i><i></i></span> ${esc(label)}`;
  try {
    return await fn();
  } finally {
    btn.innerHTML = old;
    btn.disabled = false;
    btn.classList.remove("working");
  }
}

// Konfeti kecil saat tahap besar selesai (naskah jadi, semua gambar jadi, video jadi)
function celebrate(anchor = document.querySelector(".panel:not([hidden])")) {
  if (!anchor || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = document.createElement("div");
  box.className = "confetti";
  const bits = ["✨", "🎉", "⭐", "💛", "🎊", "💚"];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement("i");
    s.textContent = bits[i % bits.length];
    s.style.setProperty("--x", `${Math.round(Math.random() * 100)}%`);
    s.style.setProperty("--dx", `${Math.round(Math.random() * 160 - 80)}px`);
    s.style.setProperty("--d", `${Math.round(Math.random() * 400)}ms`);
    s.style.setProperty("--r", `${Math.round(Math.random() * 540 - 270)}deg`);
    box.appendChild(s);
  }
  anchor.appendChild(box);
  setTimeout(() => box.remove(), 2200);
}
function progress(id, p, text) {
  const el = $(id);
  if (id === "procProgress") return updateTaskProgress(el, p, text);
  el.hidden = false;
  el.querySelector("i").style.width = `${Math.round(p * 100)}%`;
  el.querySelector("span").textContent = text;
}

function goStep(n) {
  state.project.step = n;
  saveProject();
  document.querySelectorAll("[data-panel]").forEach((p) => (p.hidden = Number(p.dataset.panel) !== n));
  document.querySelectorAll("#stepper button").forEach((b) => {
    const s = Number(b.dataset.step);
    b.classList.toggle("active", s === n);
    b.classList.toggle("done", s < n);
  });
  if (n === 2) updateSceneProcessButton();
  if (n === 3) renderCards();
  if (n === 4) { renderCheck(); renderMusicUI(); refreshWmBackdrop().then(syncSubUI); }
}

function canOpen(n) {
  const p = state.project;
  if (n === 1) return true;
  if (n === 2) return Boolean(state.original);
  return p.scenes.length > 0;
}

function renderMeta() {
  const p = state.project;
  const bits = [];
  if (p.audioName) bits.push(p.audioName);
  if (p.origDuration) bits.push(fmtTime(p.origDuration));
  if (p.scenes.length) bits.push(`${p.scenes.length} scene`);
  $("projectMeta").textContent = bits.join(" · ") || "Project baru";
}

let styleCat = "Semua";
function renderStyles() {
  $("styleCats").innerHTML = STYLE_CATS.map((c) => `<button class="chip ${c === styleCat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const list = STYLES.filter((s) => s.id === state.project.styleId || (!s.hidden && (styleCat === "Semua" || s.cat === styleCat)));
  $("styleList").innerHTML = list.map((s) => `
    <button class="style ${s.id === state.project.styleId ? "active" : ""}" data-style="${s.id}">
      <span class="sw" style="background:linear-gradient(135deg,${s.swatch[0]},${s.swatch[1]})"><img src="icons/styles/${s.id}.jpg" alt="" loading="lazy"></span>
      <span><b>${esc(s.name)}</b><small>${esc(s.hint)}</small></span>
    </button>`).join("");
}

// ---------------------------------------------------------------------
// Step 1: audio
// ---------------------------------------------------------------------
async function loadAudio(file, audioScript = "") {
  if (state.running) return toastDone("Antrean masih berjalan", "Klik Stop dulu sebelum ganti audio.");
  toast("Membaca audio…", file.name);
  try {
    const buf = await decodeFile(file);
    const max = Number($("scriptMinutes").value);
    if (buf.duration > max * 60) throw new Error(`Audio ${fmtTime(buf.duration)} melebihi durasi maksimal ${max} menit. Persingkat naskah atau pilih durasi yang sesuai.`);
    await forkIfHasImages(false);
    await MediaStore.put(mkey("audio"), file);
    state.original = buf;
    state.clean = null;
    Object.assign(state.project, { audioName: file.name, audioScript, origDuration: buf.duration, regions: null, scenes: [], takes: {}, dirAt: null });
    if (audioScript) state.project.script = audioScript;
    if (!state.project.title) {
      state.project.title = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
      $("projectTitle").value = state.project.title;
    }
    await persistProject();
    showAudioCard(file, `${file.name} · ${fmtTime(buf.duration)} · ${buf.sampleRate / 1000} kHz`);
    $("toStep2").disabled = false;
    renderMeta();
    toastDone("Audio siap", `${fmtTime(buf.duration)} narasi terbaca.`);
    return true;
  } catch (e) {
    console.error(e);
    toastDone("Audio gagal dimuat atau disimpan", e.message || "Coba ubah ke MP3 atau WAV dulu.");
    return false;
  }
}

// Kartu audio narasi di langkah 1: nama file, pemutar, dan tombol hapus
function showAudioCard(blob, info) {
  const player = $("audioPlayer");
  player.pause();
  if (player.src) URL.revokeObjectURL(player.src);
  if (blob) player.src = URL.createObjectURL(blob);
  else player.removeAttribute("src");
  $("audioInfo").textContent = info || "";
  $("audioCard").hidden = !blob;
}

async function deleteAudio() {
  if (state.running) return toastDone("Antrean masih berjalan", "Klik Stop dulu sebelum hapus audio.");
  if (!confirm("Hapus audio narasi dari project ini? Naskah, scene, dan gambar tetap tersimpan. Upload audio baru untuk lanjut ke langkah 2.")) return;
  await MediaStore.remove(mkey("audio"));
  state.original = null;
  state.clean = null;
  Object.assign(state.project, { audioName: "", audioScript: "", origDuration: 0, regions: null });
  saveProject();
  showAudioCard(null);
  const clean = $("cleanPlayer");
  clean.pause();
  if (clean.src) URL.revokeObjectURL(clean.src);
  clean.removeAttribute("src");
  clean.hidden = true;
  $("audioInput").value = "";
  $("toStep2").disabled = true;
  renderStats();
  renderMeta();
  toastDone("Audio dihapus", "Upload voice over baru di kotak Upload suara.");
}

function effectiveScriptChoice(id) {
  const selected = $(id).value;
  if (selected !== "auto") return selected;
  const rec = state.project.scriptRecommendation;
  const key = id === "scriptFormat" ? "formatId" : "narrationId";
  return rec?.title === $("projectTitle").value.trim() && rec[key] ? rec[key] : (id === "scriptFormat" ? "facts" : "santai");
}

function updateAutoScriptLabels() {
  const rec = state.project.scriptRecommendation;
  const valid = !!rec && rec.title === $("projectTitle").value.trim();
  for (const [id, key, list] of [["scriptFormat", "formatId", SCRIPT_FORMATS], ["scriptNarration", "narrationId", NARRATION_STYLES]]) {
    const name = valid && list.find((item) => item.id === rec[key])?.name;
    $(id).options[0].textContent = name ? "Otomatis — " + name : "Otomatis — Sesuaikan dengan judul";
  }
}

async function resolveScriptOptions(o) {
  const project = state.project;
  const formatMode = $("scriptFormat").value;
  const narrationMode = $("scriptNarration").value;
  if (formatMode !== "auto" && narrationMode !== "auto") return;
  toast("Menentukan format dan gaya narasi…", "Menyesuaikan dengan judul dan konteks cerita.");
  const formats = SCRIPT_FORMATS.filter((f) => !f.hidden);
  const narrations = NARRATION_STYLES.filter((n) => n.id !== "drama" || isDialogFormat(formatMode));
  const result = parseJsonLoose(await callAI(`Pilih format konten dan gaya narasi terbaik untuk video ini.
Judul: ${JSON.stringify(o.title)}
Konteks cerita: ${JSON.stringify({ brief: o.brief, heroes: o.heroes, character: o.character, script: project.scriptTitle === o.title ? (project.script || "").slice(0, 6000) : "" })}
Format: ${formatMode === "auto" ? formats.map(f => f.id + " (" + f.name + ")").join(", ") : "WAJIB " + formatMode}
Gaya narasi: ${narrationMode === "auto" ? narrations.map(n => n.id + " (" + n.name + ")").join(", ") : "WAJIB " + narrationMode}
Jangan mengubah pilihan manual. Sesuaikan dengan genre, suasana, dan tujuan cerita.
Return only valid JSON: {"formatId":"...","narrationId":"..."}`, 1024, { action: "titles" }));
  if (state.project !== project || $("projectTitle").value.trim() !== o.title || $("scriptFormat").value !== formatMode || $("scriptNarration").value !== narrationMode) {
    throw new Error("Judul atau pilihan berubah. Klik tulis naskah kembali.");
  }
  if (formatMode === "auto") {
    if (!formats.some(f => f.id === result.formatId)) throw new Error("Rekomendasi format tidak valid. Coba lagi.");
    o.formatId = result.formatId;
  }
  if (narrationMode === "auto") {
    if (!narrations.some(n => n.id === result.narrationId)) throw new Error("Rekomendasi narasi tidak valid. Coba lagi.");
    o.narrationId = result.narrationId;
  }
  project.scriptRecommendation = { title: o.title, formatId: o.formatId, narrationId: o.narrationId };
  delete project.voiceStyleInstruction;
  updateAutoScriptLabels();
  updateStudioBox();
  saveProject();
}

function scriptOpts() {
  return {
    title: $("projectTitle").value.trim(),
    formatId: effectiveScriptChoice("scriptFormat"),
    narrationId: effectiveScriptChoice("scriptNarration"),
    minutes: Number($("scriptMinutes").value),
    language: $("scriptLang").value,
    heroes: (state.project.heroes || []).map((h) => ({ name: h.name, role: h.role, type: h.type })),
    character: $("characterInput").value,
    // Brief dari Asisten hanya dipakai selama judulnya belum diganti manual
    brief: state.project.briefTitle && state.project.briefTitle === $("projectTitle").value.trim() ? state.project.briefNotes || "" : ""
  };
}

// Perkiraan isi video dari durasi + panjang scene (langkah 2), supaya pembeli tahu kebutuhan kredit Canvas
function scriptDurationError(text, minutes, language) {
  const limit = scriptLengthLimit(minutes, language);
  return scriptLength(text, language) > limit
    ? `Naskah melebihi batas ${limit} ${pickLang(language).perWord ? "karakter" : "kata"} untuk durasi maksimal ${minutes} menit. Persingkat naskah dahulu.`
    : "";
}

async function fitScriptDuration(text, minutes, language) {
  if (!scriptDurationError(text, minutes, language)) return text;
  toast("Menyesuaikan panjang naskah…", `Maksimal ${minutes} menit. Memadatkan cerita agar tetap utuh.`);
  const reduced = cleanExpressionTags(await callAI(`Shorten the following narration. ${scriptLengthInstruction(scriptWordBudget(minutes), language)}
Keep the original language, factual details, story arc, characters, tone, and ending. Preserve any Speaker 1 / Speaker 2 labels and only essential expression tags. Return only the shortened script.
Script:
${text}`, 12000)).trim();
  if (!reduced || scriptDurationError(reduced, minutes, language)) throw new Error("Naskah belum memenuhi batas durasi. Coba tulis ulang.");
  return reduced;
}

function updateScriptEstimate() {
  const m = Number($("scriptMinutes").value);
  const len = Number($("sceneLen").value);
  const ratio = Number($("textRatio").value);
  const scenes = Math.round((m * 60) / len);
  const images = Math.round(scenes * (1 - ratio));
  const heavy = m >= 15 && len < 3.5 ? " Untuk video ≥ 15 menit, pilih panjang scene ± 3,5-5 dtk di langkah 2 supaya hemat kredit Canvas." : "";
  const perWord = pickLang($("scriptLang").value).perWord;
  const amount = `${scriptLengthLimit(m, $("scriptLang").value).toLocaleString("id-ID")} ${perWord ? "karakter" : "kata"}`;
  $("scriptEstimate").textContent = `Maks. ${m} menit · maks. ${amount} · hingga ± ${scenes} scene · ± ${images} gambar Canvas.${heavy}`;
  $("shortsTip").hidden = m > 1;
}

function applyShortsPreset() {
  const p = state.project;
  $("ratioSelect").value = "9:16";
  p.ratio = "9:16";
  $("sceneLen").value = "2";
  $("textRatio").value = "0.1";
  $("subsCheck").checked = true;
  if ($("scriptNarration").value !== "auto") $("scriptNarration").value = "cepat";
  Object.assign(p, { sceneLen: "2", textRatio: "0.1", subs: true });
  saveProject();
  updateScriptEstimate();
  toastDone("Setelan Shorts diterapkan", "Rasio 9:16, scene ± 2 dtk, kartu teks 10%, subtitle nyala, narasi Fakta cepat.");
}

async function writeScript() {
  const o = scriptOpts();
  if (!o.title) {
    toastDone("Isi judul dulu", "Judul ada di bagian paling atas.");
    return false;
  }
  $("writeScriptBtn").disabled = true;
  try {
    await resolveScriptOptions(o);
    let text = "";
    if (o.minutes <= 8) {
      toast("Menulis naskah…", o.minutes <= 1 ? "Sekitar 10-20 detik." : "Sekitar 20-40 detik.");
      text = await callAI(scriptPrompt(o), 8000);
    } else {
      // Naskah panjang: kerangka dulu, lalu ditulis per bagian ± 5 menit (750 kata) sambil menyambung bagian sebelumnya
      const parts = Math.ceil(o.minutes / 5);
      toast("Menyusun kerangka naskah…", `${o.minutes} menit, ${parts} bagian.`);
      let outline = (parseJsonLoose(await callAI(outlinePrompt({ ...o, parts }), 4000)).parts || []).slice(0, parts);
      if (!outline.length) throw new Error("Kerangka naskah kosong. Coba lagi.");
      const words = Math.floor(scriptWordBudget(o.minutes) / outline.length);
      const chunks = [];
      for (let i = 0; i < outline.length; i++) {
        toast("Menulis naskah panjang…", `Bagian ${i + 1}/${outline.length}: ${outline[i].title || ""}`);
        const prev = chunks.length ? chunks[chunks.length - 1].slice(-600) : "";
        chunks.push(cleanExpressionTags(await callAI(partPrompt({ ...o, outline, index: i, words, previousTail: prev }), 8000)).trim());
      }
      text = chunks.join("\n\n");
    }
    text = await fitScriptDuration(cleanExpressionTags(text).trim(), o.minutes, o.language);
    if ($("projectTitle").value.trim() !== o.title || Number($("scriptMinutes").value) !== o.minutes) throw new Error("Judul atau durasi berubah saat penulisan. Tulis ulang sesuai pengaturan terbaru.");
    const dialog = isDialogFormat(o.formatId);
    if (dialog) {
      text = normalizeDialog(text);
      state.project.dialogScript = text;
    }
    state.project.script = text;
    state.project.scriptTitle = o.title;
    saveProject();
    applyScriptToForm(text);
    if (dialog) await makeCast(text);
    const wordCount = scriptLength(text, o.language);
    celebrate();
    toastDone("Naskah jadi", `${wordCount.toLocaleString("id-ID")} ${pickLang(o.language).perWord ? "karakter" : "kata"} · maks. ${o.minutes} menit. Salin, lalu ubah jadi suara di Google AI Studio.`, 7000);
    return true;
  } catch (e) {
    toastDone("Gagal menulis naskah", e.message);
    return false;
  } finally {
    $("writeScriptBtn").disabled = false;
  }
}

// ---------------------------------------------------------------------
// Drama 2 suara: tokoh dikunci (nama + wajah) dan label pembicara dari naskah
// ---------------------------------------------------------------------
async function makeCast(script) {
  toast("Merancang wajah 2 tokoh…", "Supaya wajahnya sama di setiap gambar.");
  try {
    const out = parseJsonLoose(await callAI(castPrompt({ title: state.project.title, script }), 1500));
    if (!out.s1?.look || !out.s2?.look) throw new Error("Deskripsi tokoh belum terbaca.");
    const pick = (c) => ({ name: String(c.name || "").trim().slice(0, 40), look: String(c.look).trim() });
    state.project.cast = { s1: pick(out.s1), s2: pick(out.s2) };
    saveProject();
    renderCast();
    toastDone("Tokoh drama siap", `${state.project.cast.s1.name || "Speaker 1"} & ${state.project.cast.s2.name || "Speaker 2"}. Wajahnya dikunci di semua gambar.`);
  } catch (e) {
    toastDone("Tokoh belum dibuat", `${e.message} Isi manual di kotak Tokoh drama.`);
  }
}

// Kotak tokoh hanya untuk drama: format drama dipilih, atau project ini memang berisi naskah Speaker 1/2
const isDramaProject = () => isDialogFormat(effectiveScriptChoice("scriptFormat")) || state.project.scenes.some((s) => s.speaker);

function renderCast() {
  const c = state.project.cast;
  $("castBox").hidden = !isDramaProject();
  $("castS1Name").value = c?.s1?.name || "";
  $("castS1Look").value = c?.s1?.look || "";
  $("castS2Name").value = c?.s2?.name || "";
  $("castS2Look").value = c?.s2?.look || "";
  renderCastPhotos();
}

function renderCastPhotos() {
  for (const box of document.querySelectorAll(".cast-photo")) {
    const ref = state.project.cast?.[box.dataset.who]?.ref || "";
    const img = box.querySelector("img");
    img.hidden = !ref;
    if (ref) img.src = ref;
    box.querySelector("span").hidden = !!ref;
    box.querySelector('[data-cast-photo="clear"]').hidden = !ref;
    box.querySelector('[data-cast-photo="flow"]').textContent = ref ? "🎨 Buat ulang" : "🎨 Buat di Canvas";
  }
}

function readCast() {
  const v = (id) => $(id).value.trim();
  const any = ["castS1Name", "castS1Look", "castS2Name", "castS2Look"].some(v);
  const old = state.project.cast || {};
  state.project.cast = any ? { s1: { name: v("castS1Name"), look: v("castS1Look"), ...(old.s1?.ref ? { ref: old.s1.ref } : {}) }, s2: { name: v("castS2Name"), look: v("castS2Look"), ...(old.s2?.ref ? { ref: old.s2.ref } : {}) } } : null;
  saveProject();
}

// Foto tokoh disimpan kecil (JPEG) di project, cukup untuk referensi wajah di Canvas
async function toRefDataUrl(blob, maxPx = 512) {
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, maxPx / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k);
  cv.height = Math.round(bmp.height * k);
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#fff"; // PNG transparan jadi hitam di JPEG tanpa latar putih
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv.toDataURL("image/jpeg", 0.86);
}

function setCastRef(who, ref) {
  readCast();
  if (!state.project.cast) state.project.cast = { s1: { name: "", look: "" }, s2: { name: "", look: "" } };
  if (ref) state.project.cast[who].ref = ref;
  else delete state.project.cast[who].ref;
  saveProject();
  renderCastPhotos();
  refreshCastPrompts();
}

// Satu kiriman ke Canvas di luar antrean scene: tunggu sampai gambarnya jadi (maks 4 menit)
async function makeCastPortrait(who) {
  const c = state.project.cast?.[who];
  if (!c?.look) return toastDone("Isi wajah & baju tokoh dulu", "Atau klik Buat ulang tokoh dari naskah.");
  if (state.running) return toastDone("Antrean gambar sedang jalan", "Tunggu selesai dulu, baru buat foto tokoh.");
  if (!(await refreshWorkers())) return toastDone("Gemini Canvas belum siap", "Klik Buka Canvas, lalu tunggu app tampil.", 6000);
  const box = document.querySelector(`.cast-photo[data-who="${who}"]`);
  box.classList.add("busy");
  box.querySelector(".cast-photo-img span").textContent = "Lagi dibuat di Canvas…";
  state.running = true;
  const w = state.workers.find((x) => x.ready);
  const matchTag = `Tokoh ${who === "s1" ? 1 : 2} ~${projectCode()}${Date.now().toString(36).slice(-3)}`;
  try {
    toast(`Membuat foto ${c.name || (who === "s1" ? "Speaker 1" : "Speaker 2")}…`, "Biasanya 30-60 detik di Canvas.");
    await netWatchStart(w.tabId);
    const res = await submitPrompt(w.tabId, {
      prompt: `${castPortraitPrompt(c, { styleId: state.project.styleId, kind: who === "s1" ? "woman" : "man" })}`,
      model: $("imageModel").value,
      modelLabel: modelLabel(),
      ratio: "1:1",
      references: [],
      manageReferences: true,
      flowConfig: state.remoteFlow,
      cooldownMs: CONFIG.CLICK_GAP_MS
    });
    if (!res.ok) throw new Error(res.message || "Prompt tidak terkirim ke Canvas.");
    const t0 = Date.now();
    let blob = null;
    while (!blob && Date.now() - t0 < CONFIG.IMAGE_TIMEOUT_MS) {
      await sleep(CONFIG.POLL_MS);
      const net = await netGet(matchTag);
      const r = net ? { status: "done", items: [net] } : await pollResult(w.tabId, { baselineId: res.baselineId, matchTag, matchTitle: "", flowConfig: state.remoteFlow });
      if (r && r.status === "done") blob = await fetchResultBlob(w.tabId, r.items && r.items[0]);
      else if (r && (r.status === "failed" || r.status === "throttled")) throw new Error(r.message || "Canvas gagal membuat foto.");
    }
    releaseBaseline(w.tabId, res.baselineId);
    if (!blob) throw new Error("Waktu tunggu habis. Cek di tab Canvas, lalu Upload fotonya manual.");
    setCastRef(who, await toRefDataUrl(blob));
    toastDone("Foto tokoh siap", "Wajah ini dipakai sebagai referensi di setiap scene tokohnya.", 5000);
  } catch (e) {
    toastDone("Foto tokoh belum jadi", e.message, 7000);
  } finally {
    netWatchStop(w.tabId);
    state.running = false;
    box.classList.remove("busy");
    box.querySelector(".cast-photo-img span").textContent = who === "s1" ? "♀ Speaker 1" : "♂ Speaker 2";
  }
}

// Tanpa foto: deskripsi tokoh ditulis AI dari judul dan gaya visual, lalu character sheet digambar di Canvas dan langsung terpasang
const heroBusy = new Set();
async function generateHero(hero) {
  const p = state.project;
  const title = $("projectTitle").value.trim();
  const originalRef = hero.sourceRef || hero.ref || '';
  const initialRef = hero.ref;
  if (heroBusy.has(hero)) return;
  if (!title) return toastDone("Isi judul dulu", "Karakter dibuat dari judul dan gaya visual.");
  if (isSacredTitle(title)) return toastDone("Kisah nabi tidak memakai wajah tokoh", "Nabi dan rasul digambarkan sebagai cahaya, jadi langkah ini bisa dilewati.", 7000);
  if (!(await refreshWorkers())) return toastDone("Gemini Canvas belum siap", "Klik Buka Canvas, lalu tunggu app tampil.", 6000);
  const w = state.workers.find((x) => x.ready);
  heroBusy.add(hero);
  renderHeroes();
  try {
    toast("Merancang karakter…", "Dari judul dan gaya visual.");
    let design = {};
    try {
      const profile = (p.visualCharacterProfiles || []).find(h => h.name === hero.name);
      design = originalRef ? { name: hero.name, look: hero.role || '', role: hero.role } : profile ? { name: profile.name, look: profile.look, role: hero.role } : parseJsonLoose(await callAI(heroDesignPrompt({ title, styleId: p.styleId, name: hero.name, role: hero.role, language: $("scriptLang").value, story: p.script || p.scenes.map(s => s.text).join(' ') }), 1500));
    } catch (e) {
      console.warn("Desain karakter gagal, pakai tokoh bawaan gaya:", e);
    }
    const name = (hero.name || "").trim() || String(design.name || "Tokoh").trim().slice(0, 40);
    const look = String(design.look || "").trim() || (originalRef ? "" : getStyle(p.styleId).character || "a friendly main character");
    toast(`Menggambar karakter ${name}…`, "Biasanya 30-60 detik di Canvas.");
    const res = await submitPrompt(w.tabId, { prompt: characterSheetPrompt({ name, look, styleId: p.styleId, hasReference: !!originalRef }), ratio: "4:3", references: originalRef ? [{ name, dataUrl: originalRef }] : [] });
    if (!res.ok) throw new Error(res.message || "Prompt tidak terkirim ke Canvas.");
    let blob = null;
    for (const t0 = Date.now(); !blob && Date.now() - t0 < CONFIG.IMAGE_TIMEOUT_MS;) {
      await sleep(CONFIG.POLL_MS);
      const r = await pollResult(w.tabId, { baselineId: res.baselineId });
      if (r && r.status === "done") blob = await fetchResultBlob(w.tabId, r.items && r.items[0]);
      else if (r && (r.status === "failed" || r.status === "throttled")) throw new Error(r.message || "Canvas gagal membuat karakter.");
    }
    releaseBaseline(w.tabId, res.baselineId);
    if (!blob) throw new Error("Waktu tunggu habis. Coba lagi, atau upload foto sendiri.");
    if (state.project !== p || !p.heroes.includes(hero) || hero.ref !== initialRef) throw new Error("Tokoh atau proyek berubah selama proses. Hasil tersimpan, foto awal tidak diganti.");
    if (originalRef) hero.sourceRef = originalRef;
    Object.assign(hero, { name, role: (hero.role || "").trim() || String(design.role || "").trim().slice(0, 120), look, sheet: true, ref: await toRefDataUrl(blob, HERO_PHOTO_PX) });
    if (state.project === p) refreshHeroPrompts();
    else saveProject();
    toastDone("Karakter siap", `${name} dipakai di naskah dan setiap gambarnya.`, 5000);
  } catch (e) {
    toastDone("Karakter belum jadi", friendlyError(e.message), 7000);
  } finally {
    heroBusy.delete(hero);
    renderHeroes();
  }
}

// ---------------------------------------------------------------------
// Series bersambung: satu cerita dipecah jadi beberapa video. Tiap part adalah project sendiri
// (suara, gambar, dan render terpisah); rencana ceritanya disimpan di tk2_series_<id>.
// ---------------------------------------------------------------------
const SERIES_MAX_PARTS = 30;
const seriesKey = (id) => `tk2_series_${id}`;
const SERIES_COPY = ["styleId", "character", "heroes", "cast", "ratio", "lang", "scriptFormatMode", "scriptNarrationMode", "scriptRecommendation", "sceneLen", "textRatio", "subs", "cut", "fx", "music"];
let seriesStop = false;
let seriesBusy = false;

function seriesSize() {
  const per = Number($("seriesMinutes").value);
  const byCount = $("seriesTarget").value === "count";
  const wanted = byCount ? Number($("seriesCount").value) : Math.ceil(Number($("seriesTotal").value) / per);
  const parts = Math.max(2, Math.min(SERIES_MAX_PARTS, Math.round(wanted) || 2));
  return { parts, per, total: parts * per, capped: wanted > SERIES_MAX_PARTS };
}

function updateSeriesEstimate() {
  const { parts, per, total, capped } = seriesSize();
  const byCount = $("seriesTarget").value === "count";
  $("seriesTotalLabel").hidden = byCount;
  $("seriesCountLabel").hidden = !byCount;
  const fmtTotal = total >= 60 ? `${Math.floor(total / 60)} jam${total % 60 ? ` ${total % 60} menit` : ""}` : `${total} menit`;
  $("seriesEstimate").textContent = `Jadi ${parts} video, masing-masing ± ${per} menit, total ± ${fmtTotal}.${capped ? ` Maksimal ${SERIES_MAX_PARTS} part per series.` : ""}`;
}

function setScriptMode(series) {
  for (const b of $("scriptMode").children) b.setAttribute("aria-pressed", String((b.dataset.mode === "series") === series));
  $("seriesBox").hidden = !series;
  $("singleScriptBox").hidden = series;
  if (series) updateSeriesEstimate();
}

// Mode tenang dipakai sutradara: kisah religi tanpa alat musik, cerita tenang tanpa bunyi keras
function calmMode() {
  const p = state.project, cat = getStyle(p.styleId).cat, fmt = effectiveScriptChoice("scriptFormat");
  if (cat === "Islami" || fmt === "islami" || p.scenes.some((s) => isSacredScene(s, p.title))) return "islami";
  return cat === "Tenang" || fmt === "tenang" ? "tenang" : false;
}

const nextPartNumber = () => {
  const s = state.project.series;
  return s && s.index + 1 < s.total ? s.index + 2 : 0;
};

async function saveOtherProject(p) {
  await storageSet(projKey(p.id), p);
  const list = (await storageGet(KEYS.projects)) || [];
  if (!list.some((x) => x.id === p.id)) {
    list.push({ id: p.id, title: p.title, updatedAt: p.updatedAt || Date.now(), createdAt: p.createdAt, scenes: 0, images: 0, imageScenes: 0, duration: 0, styleId: p.styleId, ratio: p.ratio, thumbN: null });
    await storageSet(KEYS.projects, list);
  }
}

// Naskah satu part. Part panjang ditulis per bagian supaya tidak terpotong batas token.
async function writeSeriesPart(rec, index, previousTail) {
  const sections = Math.max(1, Math.ceil(rec.per / 8));
  const words = Math.floor(scriptWordBudget(rec.per) / sections);
  const chunks = [];
  for (let section = 0; section < sections; section++) {
    const tail = chunks.length ? chunks[chunks.length - 1].slice(-600) : previousTail;
    chunks.push(cleanExpressionTags(await callAI(seriesPartPrompt({ ...rec, index, words, section, sections, previousTail: tail }), 8000)).trim());
  }
  const text = await fitScriptDuration(chunks.join("\n\n"), rec.per, rec.language);
  return isDialogFormat(rec.formatId) ? normalizeDialog(text) : text;
}

async function writeSeries() {
  if (seriesBusy) return;
  if (state.running) return toastDone("Antrean masih berjalan", "Klik Stop dulu sebelum menulis series.");
  const p = state.project;
  let rec = p.series ? await storageGet(seriesKey(p.series.id)) : null;
  if (rec && rec.scripts >= rec.total) rec = null;
  const o = scriptOpts();
  if (!rec && !o.title) return toastDone("Isi judul dulu", "Judul ada di bagian paling atas.");
  seriesBusy = true;
  seriesStop = false;
  $("seriesWriteBtn").disabled = true;
  $("seriesStopBtn").hidden = false;
  try {
    if (!rec) {
      await resolveScriptOptions(o);
      const size = seriesSize();
      const title = o.title.replace(/^part\s*\d+\s*:\s*/i, "");
      toast("Menyusun alur series…", `${size.parts} part, tiap part ± ${size.per} menit.`);
      const ask = () => seriesPlanPrompt({ ...o, title, parts: size.parts, per: size.per });
      let plan = parseJsonLoose(await callAI(ask(), 8000));
      if ((plan.parts || []).length < size.parts) plan = parseJsonLoose(await callAI(ask(), 8000));
      if ((plan.parts || []).length < size.parts) throw new Error("Alur series belum lengkap. Coba lagi.");
      rec = { id: `s_${Date.now().toString(36)}`, title, total: size.parts, per: size.per, formatId: o.formatId, narrationId: o.narrationId, language: o.language, heroes: o.heroes, character: o.character, bible: String(plan.bible || ""), outline: plan.parts.slice(0, size.parts), partIds: [], scripts: 0 };
      const reuse = !p.scenes.length && !p.audioName;
      for (let i = 0; i < rec.total; i++) {
        const part = i === 0 && reuse ? p : { ...emptyProject(), id: `p_${Date.now().toString(36)}_${i}` };
        if (part !== p) for (const k of SERIES_COPY) if (p[k] !== undefined) part[k] = k === "music" ? { ...p.music, name: "" } : p[k];
        Object.assign(part, { title: `Part ${i + 1}: ${title}`, series: { id: rec.id, index: i, total: rec.total }, scriptMaxMinutes: rec.per, script: "" });
        rec.partIds.push(part.id);
        if (part === p) { $("projectTitle").value = p.title; $("scriptMinutes").value = String(rec.per); }
        else await saveOtherProject(part);
      }
      await storageSet(seriesKey(rec.id), rec);
      if (!reuse) {
        // Project yang sudah berisi suara atau gambar tetap utuh di Riwayat, series dimulai di project baru
        await persistProject();
        await storageSet(KEYS.current, rec.partIds[0]);
        await storageSet("tk2_series_resume", rec.id);
        location.reload();
        return;
      }
      await persistProject();
    }
    await renderSeries();
    let tail = "";
    for (let i = 0; i < rec.total; i++) {
      const id = rec.partIds[i];
      const here = id === state.project.id;
      const part = here ? state.project : await storageGet(projKey(id));
      if (!part) continue;
      if (part.script) { tail = part.script.slice(-600); continue; }
      if (seriesStop) break;
      toast(`Menulis Part ${i + 1} dari ${rec.total}…`, rec.outline[i]?.title || "");
      const text = await writeSeriesPart(rec, i, tail);
      part.script = text;
      if (isDialogFormat(rec.formatId)) part.dialogScript = text;
      if (here) {
        applyScriptToForm(text);
        if (isDialogFormat(rec.formatId) && !part.cast) await makeCast(text);
        await persistProject();
      } else await saveOtherProject(part);
      rec.scripts = i + 1;
      await storageSet(seriesKey(rec.id), rec);
      tail = text.slice(-600);
      await renderSeries();
    }
    rec.scripts = rec.partIds.length;
    const done = [];
    for (const id of rec.partIds) { const x = id === state.project.id ? state.project : await storageGet(projKey(id)); done.push(!!(x && x.script)); }
    rec.scripts = done.filter(Boolean).length;
    await storageSet(seriesKey(rec.id), rec);
    if (rec.scripts >= rec.total) {
      celebrate();
      toastDone("Naskah series siap", `${rec.total} part sudah ditulis. Ubah Part 1 jadi suara, lalu lanjut part berikutnya lewat tombol di atas.`, 8000);
    } else toastDone("Penulisan dihentikan", `${rec.scripts} dari ${rec.total} part sudah ditulis. Klik Lanjutkan untuk meneruskan.`, 7000);
  } catch (e) {
    toastDone("Series belum selesai", `${friendlyError(e.message)} Klik lagi untuk melanjutkan dari part terakhir.`, 8000);
  } finally {
    seriesBusy = false;
    $("seriesWriteBtn").disabled = false;
    $("seriesStopBtn").hidden = true;
    await renderSeries();
  }
}

function applyScriptToForm(text) {
  $("scriptOut").value = text;
  $("manualScript").value = stripExpressionTags(text);
  updateStudioBox();
}

// Bilah pindah part di atas dan daftar part di kartu naskah
async function renderSeries() {
  const s = state.project.series;
  const rec = s ? await storageGet(seriesKey(s.id)) : null;
  $("seriesBar").hidden = !rec;
  $("seriesPanel").hidden = !rec;
  if (!rec) {
    $("seriesWriteBtn").textContent = "Tulis semua part";
    return;
  }
  const parts = await Promise.all(rec.partIds.map((id) => (id === state.project.id ? state.project : storageGet(projKey(id)))));
  const statusOf = (x) => {
    if (!x) return "dihapus";
    const imgs = (x.scenes || []).filter((c) => c.kind !== "text").length;
    if (imgs) return "suara dan gambar sudah dimulai";
    if (x.audioName) return "suara sudah masuk";
    return x.script ? "naskah siap" : "belum ditulis";
  };
  $("seriesBarText").textContent = `Series · Part ${s.index + 1} dari ${rec.total}`;
  $("seriesPrevBtn").disabled = s.index === 0 || !parts[s.index - 1];
  $("seriesNextBtn").disabled = s.index + 1 >= rec.total || !parts[s.index + 1];
  $("seriesPanelTitle").textContent = `${rec.title}: ${rec.total} part, ± ${rec.per} menit`;
  $("seriesList").innerHTML = rec.outline.map((o, i) => `
    <button type="button" class="series-row${i === s.index ? " current" : ""}" data-part="${i}"${parts[i] ? "" : " disabled"}>
      <b>${i + 1}</b>
      <span class="series-row-text"><strong>${esc(o.title || `Part ${i + 1}`)}</strong><small>${esc(statusOf(parts[i]))}</small></span>
    </button>`).join("");
  const missing = parts.filter((x) => x && !x.script).length;
  $("seriesWriteBtn").textContent = missing ? `Lanjutkan menulis (${missing} part lagi)` : "Tulis series baru";
  // Nada suara mengikuti format series di part mana pun yang dibuka
  $("scriptMinutes").value = String(rec.per);
  $("seriesMinutes").value = String(rec.per);
  state.project.scriptMaxMinutes = rec.per;
  updateScriptEstimate();
  $("scriptFormat").value = rec.formatId;
  $("scriptNarration").value = rec.narrationId;
  updateStudioBox();
}

async function openPart(index) {
  const s = state.project.series;
  const rec = s && (await storageGet(seriesKey(s.id)));
  if (rec && rec.partIds[index]) switchProject(rec.partIds[index]);
}

function bindSeries() {
  $("scriptMode").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mode]");
    if (b) setScriptMode(b.dataset.mode === "series");
  });
  for (const id of ["seriesTarget", "seriesTotal", "seriesCount", "seriesMinutes"]) $(id).addEventListener("input", updateSeriesEstimate);
  $("seriesWriteBtn").addEventListener("click", async () => {
    const p = state.project;
    if (p.series && $("seriesWriteBtn").textContent.startsWith("Tulis series baru")) {
      if (!confirm("Mulai series baru dengan judul dan setelan ini? Series lama tetap ada di Riwayat.")) return;
      delete p.series;
      p.script = "";
    }
    writeSeries();
  });
  $("seriesStopBtn").addEventListener("click", () => {
    seriesStop = true;
    toast("Menghentikan…", "Part yang sedang ditulis diselesaikan dulu.");
  });
  $("seriesPrevBtn").addEventListener("click", () => openPart(state.project.series.index - 1));
  $("seriesNextBtn").addEventListener("click", () => openPart(state.project.series.index + 1));
  $("seriesList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-part]");
    if (b && !b.classList.contains("current")) openPart(Number(b.dataset.part));
  });
}

function renderHeroes() {
  const heroes = state.project.heroes || [];
  const mode = state.project.characterMode || (heroes.some(h => h.ref) ? "reference" : "none");
  document.querySelectorAll('input[name="characterMode"]').forEach(input => { input.checked = input.value === mode; });
  $("heroReferenceControls").hidden = mode !== "reference";
  $("heroAddBtn").hidden = false;
  $("heroGenBtn").hidden = false;
  $("heroList").replaceChildren(...heroes.map((h, i) => {
    const row = document.createElement("div");
    row.className = "tokoh-card";
    row.dataset.i = i;
    const busy = heroBusy.has(h);
    const genLabel = busy ? "Lagi dibuat di Gemini…" : h.sheet ? "↻ Buat ulang character sheet" : h.ref ? "✨ Buat character sheet dari foto" : "✨ Buat otomatis";
    row.innerHTML = `<button class="tokoh-photo${busy ? " busy" : ""}" type="button" data-hero="photo" aria-label="Pilih foto tokoh">${h.ref ? "<img alt=''>" : busy ? "…" : "+ Foto"}</button>
      <div class="tokoh-fields">
        <input data-hero="name" placeholder="Nama tokoh, misal: Budi" aria-label="Nama tokoh" maxlength="40">
        <label>Jenis tokoh <select data-hero="type"><option value="utama">Tokoh utama</option><option value="pembantu">Tokoh pembantu</option><option value="pendukung">Tokoh pendukung</option><option value="antagonis">Tokoh antagonis</option></select></label>
        <input data-hero="role" placeholder="Peran atau ciri, misal: kakek penjual roti (opsional)" aria-label="Peran atau ciri tokoh" maxlength="120">
        <button class="btn tiny ghost tokoh-gen" type="button" data-hero="gen"${busy ? " disabled" : ""}>${genLabel}</button>
        ${h.ref ? '<button class="btn tiny ghost tokoh-gen" type="button" data-hero="view">Lihat gambar</button>' : ''}
      </div>
      <button class="tokoh-del" type="button" data-hero="del" aria-label="Hapus tokoh">×</button>`;
    if (h.ref) row.querySelector("img").src = h.ref;
    row.querySelector('[data-hero="name"]').value = h.name || "";
    row.querySelector('[data-hero="type"]').value = h.type || (i === 0 ? "utama" : "pendukung");
    row.querySelector('[data-hero="role"]').value = h.role || "";
    return row;
  }));
}

// Tokoh diganti: prompt yang belum diedit manual ikut disusun ulang, gambar yang sudah jadi tidak disentuh
function refreshHeroPrompts() {
  const p = state.project;
  for (const sc of p.scenes) if (sc.kind === "image" && !sc.customPrompt) sc.prompt = buildImagePrompt(sc, p);
  saveProject();
  renderCards();
}

function bindHeroes() {
  const viewer = $("heroViewer");
  viewer.addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => { $("heroViewerImage").removeAttribute("src"); });
  document.querySelectorAll('input[name="characterMode"]').forEach(input => input.addEventListener('change', () => {
    if (state.running || heroBusy.size) {
      renderHeroes();
      toastDone("Proses masih berjalan", "Tunggu proses selesai sebelum mengganti pilihan karakter.");
      return;
    }
    state.project.characterMode = input.value;
    renderHeroes();
    refreshHeroPrompts();
  }));
  const pickFor = (i) => {
    $("heroInput").dataset.i = i;
    $("heroInput").click();
  };
  $("heroGenBtn").addEventListener("click", () => {
    const heroes = (state.project.heroes ||= []);
    let hero = heroes.find((h) => !h.ref && !heroBusy.has(h));
    if (!hero) {
      const suggested = (state.project.visualCharacterProfiles || []).find(h => !heroes.some(existing => existing.name === h.name));
      hero = { name: suggested?.name || "", ref: "" };
      heroes.push(hero);
    }
    generateHero(hero);
  });
  $("heroAddBtn").addEventListener("click", () => {
    const heroes = (state.project.heroes ||= []);
    heroes.push({ name: "", ref: "" });
    renderHeroes();
    pickFor(heroes.length - 1);
  });
  $("heroList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-hero]");
    if (!b || ["name", "role", "type"].includes(b.dataset.hero)) return;
    const i = Number(b.closest(".tokoh-card").dataset.i);
    if (b.dataset.hero === "photo") return pickFor(i);
    if (b.dataset.hero === "view") {
      const hero = state.project.heroes[i];
      if (!hero?.ref) return;
      $("heroViewerImage").src = hero.ref;
      $("heroViewerImage").alt = hero.name ? `Gambar karakter ${hero.name}` : "Gambar karakter";
      viewer.showModal();
      return;
    }
    if (b.dataset.hero === "gen") return generateHero(state.project.heroes[i]);
    state.project.heroes.splice(i, 1);
    renderHeroes();
    refreshHeroPrompts();
  });
  $("heroList").addEventListener("input", (e) => {
    const field = e.target.dataset.hero;
    if (!["name", "role", "type"].includes(field)) return;
    state.project.heroes[Number(e.target.closest(".tokoh-card").dataset.i)][field] = e.target.value;
    saveProject();
  });
  $("heroList").addEventListener("focusout", (e) => {
    if (["name", "role", "type"].includes(e.target.dataset.hero)) refreshHeroPrompts();
  });
  $("heroInput").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    const i = Number(e.target.dataset.i);
    if (!f || !state.project.heroes[i]) return;
    try {
      state.project.heroes[i].ref = await toRefDataUrl(f, HERO_PHOTO_PX);
      delete state.project.heroes[i].sourceRef;
      state.project.heroes[i].sheet = false;
      state.project.heroes[i].look = "";
      renderHeroes();
      refreshHeroPrompts();
      if (!state.project.heroes[i].name) $("heroList").children[i].querySelector("input").focus();
    } catch (err) {
      toastDone("Foto tidak terbaca", "Pakai file JPG atau PNG.");
    }
  });
}

// Pesan error mentah dari Google diganti kalimat biasa, aslinya tetap ada di file Diagnosa
function friendlyError(message) {
  const m = String(message || "");
  if (/page, context or browser has been closed|tab.*(?:tertutup|closed)/i.test(m)) return "Tab Gemini terputus saat membuat gambar. Periksa koneksi, lalu coba adegan ini lagi.";
  if (/locator\.click: Timeout|Tombol kirim Gemini belum aktif/i.test(m)) return "Tombol kirim Gemini belum siap. Coba adegan ini lagi setelah referensi dimuat.";
  if (/\b429\b|resource.?exhausted|quota|rate.?limit|too many requests|try again later/i.test(m)) return "Lagi kena batas dari Google. Tunggu sebentar lalu coba lagi.";
  if (/safety|prohibited|blocked?|blockReason|image_?safety|recitation/i.test(m)) return "Gambar ini ditolak filter Google. Ubah isi prompt-nya lalu coba lagi.";
  if (/gemini|models?\/|\bmodel\b|\bapi\b|http|json|finishReason|\b[45]\d\d\b|overloaded|unavailable/i.test(m)) return "Gambar belum berhasil dibuat. Coba lagi.";
  return m;
}

// Tokoh diubah setelah scene jadi: prompt otomatis disusun ulang, prompt yang diedit manual tidak disentuh
function refreshCastPrompts() {
  const p = state.project;
  if (!p.scenes.some((s) => s.speaker)) return;
  for (const sc of p.scenes) if (sc.kind === "image" && !sc.customPrompt) sc.prompt = buildImagePrompt(sc, p);
  saveProject();
  renderCards();
}

// Naskah berlabel Speaker 1/2: dari kolom tempel naskah, naskah AI, atau yang tersimpan di project
function dialogSource() {
  for (const t of [$("manualScript").value, $("scriptOut").value, state.project.dialogScript]) if (isDialogScript(t)) return t;
  return "";
}

const speakerTag = (sc) => {
  if (!sc.speaker) return "";
  const c = state.project.cast?.[`s${sc.speaker}`];
  return ` · ${sc.speaker === 1 ? "♀" : "♂"} ${c?.name || `Speaker ${sc.speaker}`}`;
};

function updateStudioBox() {
  renderCast();
  $("dialogTip").hidden = !isDialogFormat(effectiveScriptChoice("scriptFormat"));
  $("voiceStyleOut").value = state.project.voiceStyleInstruction || voiceStyleInstruction({ narrationId: effectiveScriptChoice("scriptNarration"), formatId: effectiveScriptChoice("scriptFormat"), language: $("scriptLang").value });
  const box = $("studioBox");
  const show = !!$("scriptOut").value.trim();
  if (show && box.hidden) {
    box.hidden = false;
    box.classList.remove("pop-in");
    void box.offsetWidth;
    box.classList.add("pop-in");
  } else if (!show) box.hidden = true;
}

// ---------------------------------------------------------------------
// Judul: ide dari ebook 100 judul + kembangkan judul mentah
// ---------------------------------------------------------------------
let ideaCat = -1; // -1 = semua kategori

function renderIdeas() {
  $("ideaCats").innerHTML = [`<option value="-1">🎯 Semua tema (acak)</option>`]
    .concat(IDEA_CATS.map((c, i) => `<option value="${i}">${c.icon} ${esc(c.name)} (${c.titles.length} judul)</option>`)).join("");
  $("ideaCats").value = String(ideaCat);
  const pool = IDEA_CATS.flatMap((c, ci) => (ideaCat < 0 || ci === ideaCat ? c.titles.map((t) => [ci, t]) : []));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picks = pool.slice(0, 4);
  $("ideaChips").innerHTML = picks.map(([ci, t], i) =>
    `<button type="button" class="idea-chip" style="--i:${i}" data-cat="${ci}" data-idea="${esc(t)}" title="${esc(IDEA_CATS[ci].name)}">💡 ${esc(t)}</button>`).join("");
}

function setTitle(t) {
  $("projectTitle").value = t;
  state.project.title = t;
  updateAutoScriptLabels();
  $("developTitleBtn").disabled = !t.trim();
  saveProject();
  const card = $("titleCard");
  card.classList.remove("flash");
  void card.offsetWidth;
  card.classList.add("flash");
}

// Ide dari ebook langsung membawa setelan yang disarankan: format, gaya visual, durasi, gaya narasi
function applyIdea(cat, title) {
  if (!cat || !title) return;
  setTitle(title);
  state.project.scriptRecommendation = { title, formatId: cat.format, narrationId: cat.narration };
  updateAutoScriptLabels();
  $("scriptMinutes").value = String(cat.minutes);
  $("scriptLang").value = "id";
  $("langSelect").value = "id";
  state.project.lang = "id";
  const style = getStyle(cat.style);
  if (style) {
    state.project.styleId = style.id;
    styleCat = "Semua";
    renderStyles();
  }
  saveProject();
  updateScriptEstimate();
  updateStudioBox();
  $("titleResults").hidden = true;
  toastDone("Ide siap di-build", `${cat.name} · gaya ${style ? style.name : "-"} · ± ${cat.minutes} menit. Tinggal klik Tulis naskah dari judul.`, 5000);
}

async function developTitle() {
  const raw = $("projectTitle").value.trim();
  if (!raw) return;
  const btn = $("developTitleBtn");
  btn.disabled = true;
  btn.classList.add("busy");
  btn.textContent = "Mengembangkan…";
  try {
    const lang = pickLang($("scriptLang").value).en;
    const formats = SCRIPT_FORMATS.filter((f) => !f.hidden).map((f) => `${f.id} (${f.name})`).join(", ");
    const drama = isDialogFormat(effectiveScriptChoice("scriptFormat"));
    const out = parseJsonLoose(await callAI(drama
      ? `Kamu penulis judul video drama pendek viral (pola dracin, tokoh dan tempat Indonesia). Kembangkan ide ini jadi 4 judul: "${raw}".
Pola yang bikin orang klik dan nonton sampai habis: luka atau penghinaan + twist dalam satu kalimat, misalnya "X, Ternyata Y", "X, Besoknya Y", "X, Tanpa Tahu Y".
Aturan: bahasa ${lang} sehari-hari, maksimal 90 karakter, tanpa emoji, tiap judul konflik berbeda (keluarga, cinta, kantor, mertua, mantan).
Balas HANYA JSON: {"titles":[{"title":"...","angle":"konflik + twist 1 kalimat pendek","format":"drakor"}]}`
      : `Kamu penulis judul YouTube untuk video narasi faceless. Kembangkan judul mentah ini jadi 4 judul yang bikin penasaran dan jelas topiknya: "${raw}".
Aturan: bahasa ${lang}, maksimal 70 karakter, tanpa clickbait palsu, tanpa emoji, tiap judul pakai sudut berbeda.
Pilih format yang paling cocok dari daftar ini: ${formats}.
Balas HANYA JSON: {"titles":[{"title":"...","angle":"sudut cerita 1 kalimat pendek","format":"id format"}]}`, 4096, { action: 'titles' }));
    const list = (Array.isArray(out) ? out : out.titles || []).filter((x) => x && x.title).slice(0, 4);
    if (!list.length) throw new Error("Usulan judul belum terbaca. Coba lagi.");
    $("titleResults").innerHTML = list.map((x, i) => `
      <button type="button" class="title-item" style="--i:${i}" data-title="${esc(x.title)}" data-format="${esc(x.format || "")}">
        <span class="title-item-text"><strong>${esc(x.title)}</strong><span>${esc(x.angle || "")}</span></span>
        <span class="muted small">Pakai</span>
      </button>`).join("");
    $("titleResults").hidden = false;
  } catch (e) {
    toastDone("Judul belum bisa dikembangkan", e.message);
  } finally {
    btn.classList.remove("busy");
    btn.textContent = "✨ Kembangkan judul";
    btn.disabled = !$("projectTitle").value.trim();
  }
}

// ---------------------------------------------------------------------
// Step 2: potong jeda + scene
// ---------------------------------------------------------------------
function applyCut() {
  const p = state.project;
  p.cut = { thr: Number($("thrInput").value), gap: Number($("gapInput").value) / 100 };
  p.regions = detectSpeech(state.original, { thresholdDb: p.cut.thr, maxGap: p.cut.gap });
  state.clean = buildCleanBuffer(state.original, p.regions);
  saveProject();
  renderStats();
  const wav = encodeWav(state.clean);
  const player = $("cleanPlayer");
  if (player.src) URL.revokeObjectURL(player.src);
  player.src = URL.createObjectURL(wav);
  player.hidden = false;
}

function renderStats() {
  const p = state.project;
  const clean = state.clean ? state.clean.duration : 0;
  $("statOrig").textContent = p.origDuration ? fmtTime(p.origDuration) : "-";
  $("statClean").textContent = clean ? fmtTime(clean) : "-";
  $("statCut").textContent = clean ? `-${(p.origDuration - clean).toFixed(1).replace(".", ",")} dtk` : "-";
  $("statScenes").textContent = p.scenes.length || "-";
}

// Gemini transcribes each WAV chunk; word timings are estimated from speech pauses.
async function transcribe() {
  if (!state.clean) applyCut();
  const btn = $("transcribeBtn");
  btn.disabled = true;
  try {
    progress("procProgress", 0.02, "Mohon Menunggu Audio Sedang Saya Proses dengan Adegan");
    const a16 = await resample(state.clean, 16000, 1);
    const speech = detectSpeech(a16, { maxGap: 0.03, keepGap: 0, minSpeech: 0.03 });
    const pts = chunkPoints(a16, 90); // 90 detik WAV mono 16 kHz tetap di bawah batas base64 4 MiB.
    const jobs = pts.slice(0, -1).map((from, i) => ({ i, from, to: pts[i + 1] }));
    const results = new Array(jobs.length);
    const lang = $("langSelect").value || state.project.lang || "id";
    state.project.lang = lang;
    const stats = state.transcribeStats = { gemini: 0, model: "", lastError: "", errors: [] };
    let done = 0;
    // Sequential requests avoid bursts on personal API quotas.
    for (const job of jobs) {
      progress("procProgress", 0.05 + 0.45 * (done / results.length), `Mohon Menunggu Audio Sedang Saya Proses dengan Adegan (${done + 1}/${results.length} potongan audio)`);
      const b64 = await blobToBase64(encodeWav(a16, job.from, job.to));
      const out = await transcribeAudio(b64, lang);
      const regions = speech.map(r => ({ start: Math.max(r.start, job.from), end: Math.min(r.end, job.to) })).filter(r => r.end > r.start);
      results[job.i] = out.text.trim() ? alignToPauses(out.text, regions.length ? regions : [{ start: job.from, end: job.to }]) : [];
      stats.gemini++;
      stats.model = out.model || "";
      progress("procProgress", 0.05 + 0.45 * (++done / results.length), `Gemini: transkrip ${done}/${results.length} potongan selesai.`);
    }
    const words = results.flat();
    setSourceDot('transcribeDot', true, false);
    if (!words.length) throw new Error("Tidak ada kata terbaca. Cek audionya, atau tempel naskah sendiri.");
    const dialog = dialogSource();
    await makeScenes(dialog ? assignSpeakers(words, parseDialog(dialog)) : words);
  } catch (e) {
    progress("procProgress", null, e.message);
    toastDone("Transkrip Gemini gagal", e.message, 8000);
  } finally { btn.disabled = false; }
}

async function alignManual() {
  const raw = $("manualScript").value;
  if (isDialogScript(raw)) {
    const tokens = parseDialog(raw);
    if (!state.clean) applyCut();
    const speech = detectSpeech(state.clean, { maxGap: 0.15, keepGap: 0 });
    state.project.dialogScript = raw;
    return makeScenes(speakersFromTokens(alignScript(tokens.map((t) => t.w).join(" "), speech), tokens));
  }
  const script = stripExpressionTags(raw);
  if (!script) throw new Error("Naskah masih kosong.");
  if (!state.clean) applyCut();
  const speech = detectSpeech(state.clean, { maxGap: 0.15, keepGap: 0 });
  await makeScenes(alignScript(script, speech));
}

function matchingAudioScript() {
  const script = state.project.audioScript;
  return script && script === $("scriptOut").value.trim() ? script : "";
}

function updateSceneProcessButton() {
  const match = matchingAudioScript();
  $("transcribeBtn").textContent = match ? "Buat scene otomatis dari naskah & audio (jalur cepat)" : "Transkrip otomatis + buat scene";
  $("fastAlignBtn").hidden = Boolean(match);
}

async function alignGeneratedAudio(script) {
  if (!state.clean) applyCut();
  progress("procProgress", 0.05, "Menyelaraskan naskah dengan jeda audio…");
  const speech = detectSpeech(state.clean, { maxGap: 0.03, keepGap: 0, minSpeech: 0.03 });
  const words = alignToPauses(stripExpressionTags(script), speech);
  if (!words.length) throw new Error("Tidak ada kata atau suara yang bisa diselaraskan. Periksa audio.");
  await makeScenes(words);
}

async function processScenes(button, label, fn) {
  const controls = [$("transcribeBtn"), $("fastAlignBtn"), $("alignBtn")];
  if (controls.some(b => b.disabled)) return;
  controls.forEach(b => b.disabled = true);
  progress("procProgress", 0, "Menyiapkan audio dan naskah…");
  const stopClock = startProgressClock($("procProgress"));
  try {
    await withBusy(button, label, fn);
  } catch (e) {
    progress("procProgress", null, e.message);
    toastDone("Pembuatan scene gagal", e.message, 8000);
  } finally {
    stopClock();
    controls.forEach(b => b.disabled = false);
  }
}

async function makeScenes(words) {
  if (!words.length) throw new Error("Tidak ada kata atau suara yang bisa diselaraskan. Periksa audio.");
  await forkIfHasImages(true);
  const p = state.project;
  p.scenes = wordsToScenes(words, state.clean.duration, { target: Number($("sceneLen").value) });
  p.dirAt = null;
  p.takes = {};
  p.titleAtScenes = p.title;
  delete p.thumb;
  saveProject();
  renderStats();
  renderMeta();
  renderCast(); // naskah Speaker 1/2: kotak tokoh muncul walau format di langkah 1 bukan drama
  progress("procProgress", 0.55, `${p.scenes.length} scene sudah selaras dengan audio.`);
  if (p.scenes.some((s) => s.speaker) && !(p.cast?.s1?.look && p.cast?.s2?.look)) {
    progress("procProgress", 0.58, "Merancang wajah 2 tokoh…");
    await makeCast(p.scenes.map((s) => `Speaker ${s.speaker || 1}: ${s.text}`).join("\n"));
  }
  progress("procProgress", 0.6, `${p.scenes.length} scene. AI menyusun tokoh cerita…`);
  try {
    await planVisuals(undefined, false, (fraction, message) => progress("procProgress", fraction, message));
  } catch (error) {
    await persistProject();
    progress("procProgress", null, `Adegan tersimpan. ${error.message}`);
    goStep(3);
    toastDone("Adegan siap, prompt belum selesai", `${error.message} Gunakan Rebuild prompts untuk melanjutkan.`, 10000);
    return;
  }
  progress("procProgress", 0.99, "Menyimpan hasil adegan…");
  await persistProject();
  progress("procProgress", 1, `${p.scenes.length} scene siap.`);
  goStep(3);
}

// Bahasa narasi: dari isi narasi (paling akurat), cadangan pilihan di langkah 1
function narrationLang() {
  const p = state.project;
  if (p.lang && p.lang !== "id" && p.lang !== "en") return p.lang;
  return detectLanguage(p.scenes.slice(0, 40).map((s) => s.text).join(" ")) || p.lang || "id";
}

// Ubah bahasa teks kartu yang sudah ada mengikuti narasi, gambar tidak disentuh
async function translateCards() {
  const cards = state.project.scenes.filter((s) => s.kind === "text");
  if (!cards.length) return toastDone("Tidak ada kartu teks");
  const lang = narrationLang();
  $("translateBtn").disabled = true;
  try {
    for (let i = 0; i < cards.length; i += 40) {
      const batch = cards.slice(i, i + 40);
      toast("Menyesuaikan bahasa kartu teks…", `${i}/${cards.length}`);
      const out = parseJsonLoose(await callAI(translateCardsPrompt(batch, lang), 4000));
      const byN = new Map((out.cards || []).map((c) => [Number(c.n), c.card]));
      for (const sc of batch) if (byN.get(sc.n)) sc.cardText = String(byN.get(sc.n)).slice(0, 40);
    }
    saveProject();
    renderCards();
    toastDone("Kartu teks sudah disesuaikan", `${cards.length} kartu memakai ${lang === "id" ? "Bahasa Indonesia" : "English"}.`);
  } catch (e) {
    toastDone("Gagal menyesuaikan kartu", e.message);
  } finally {
    $("translateBtn").disabled = false;
  }
}

// AI menyusun isi gambar / kartu teks per kelompok scene
async function planVisuals(only, preserveKinds = false, onProgress) {
  const p = state.project;
  const targets = only || p.scenes;
  const originalScenes = targets.map(sc => ({ sc, text: sc.text, kind: sc.kind, prompt: sc.prompt }));
  const ratio = Number($("textRatio").value);
  const story = (p.script || p.scenes.map(s => s.text).join(' ')).slice(0, 12000);
  toast("AI menyusun tokoh cerita…", "Menjaga identitas tokoh di setiap adegan.");
  const profileText = await callAI(`Analyze this story for a visual storyboard. Return JSON only: {"characters":[{"name":"exact name or role","look":"consistent visual identity, approximate age, distinguishing features and period-appropriate clothing in English"}]}. Include only recurring people present in the story. Do not invent people or children. Use an empty list if no recurring people. Story title: ${p.title || ''}\nStory: ${story}`, 2500);
  let profileResult;
  try { profileResult = JSON.parse(profileText.replace(/```json|```/g, "").trim()); }
  catch { profileResult = parseJsonLoose(profileText); }
  const characters = Array.isArray(profileResult) ? profileResult : profileResult?.characters;
  if (!Array.isArray(characters)) throw new Error("Profil tokoh tidak lengkap. Prompt lama tetap tersimpan.");
  const profiles = characters.filter(h => h && typeof h.name === "string" && h.name.trim() && typeof h.look === "string" && h.look.trim()).map(h => ({ name: h.name.trim(), look: h.look.trim() }));
  for (const hero of p.characterMode === "none" ? [] : (p.heroes || []).filter(h => h.ref && h.name)) {
    const matching = profiles.find(h => sameCharacterName(h.name, hero.name));
    const profile = { name: hero.name, look: "Use the uploaded reference for exact identity, clothing and appearance." };
    if (matching) Object.assign(matching, profile);
    else profiles.push(profile);
  }
  const batches = [];
  const visualBatchSize = 10;
  for (let i = 0; i < targets.length; i += visualBatchSize) batches.push(targets.slice(i, i + visualBatchSize));
  let done = 0;
  const planned = [];
  for (const batch of batches) {
    onProgress?.(0.7 + 0.28 * done / targets.length, `AI menyusun prompt gambar (${done}/${targets.length} scene selesai)…`);
    toast("AI menyusun prompt gambar…", `${done}/${targets.length} scene`);
    let pending = batch;
    let cardSlots = preserveKinds ? 0 : Math.max(0, Math.round((done + batch.length) * ratio) - planned.filter(v => v.kind === "text").length);
    let lastError;
    for (let attempt = 0; attempt < 2 && pending.length; attempt++) {
      try {
        const plan = parseJsonLoose(await callAI(planPrompt({ styleId: p.styleId, character: p.character, heroes: p.characterMode === 'none' ? [] : p.heroes, cast: pending.some((s) => s.speaker) ? p.cast : null, topic: p.title, storyContext: story, characterProfiles: profiles, scenes: pending, textCardRatio: Math.min(1, cardSlots / pending.length), language: narrationLang() }), 8000));
        pending = pending.filter(s => {
          const references = p.characterMode === "none" ? [] : p.heroes || [];
          const named = heroesIn({ text: s.text }, references);
          const v = Array.isArray(plan.scenes) && plan.scenes.find(v => {
            if (!v || Number(v.n) !== Number(s.n)) return false;
            if (preserveKinds && s.kind === "text") return true;
            if (!preserveKinds && cardSlots > 0 && v.kind === "text" && typeof v.card === "string" && v.card.trim()) return true;
            if (v.kind !== "image" || typeof v.subject !== "string" || !v.subject.trim()) return false;
            const shown = heroesIn({ visual: v }, references);
            return named.every(hero => shown.includes(hero));
          });
          if (!v) return true;
          planned.push(v);
          if (!preserveKinds && v.kind === "text") cardSlots--;
          done++;
          return false;
        });
        lastError = pending.length ? new Error(`Prompt scene ${pending.map(s => s.n).join(", ")} belum lengkap.`) : null;
        onProgress?.(0.7 + 0.28 * done / targets.length, `${done}/${targets.length} prompt selesai.`);
      } catch (e) {
        lastError = e;
      }
    }
    if (pending.length) throw new Error(lastError?.message || "Rencana adegan tidak lengkap.");
  }
  if (state.project !== p || originalScenes.some(({ sc, text, kind, prompt }) => !p.scenes.includes(sc) || sc.text !== text || sc.kind !== kind || sc.prompt !== prompt)) throw new Error("Proyek atau scene berubah saat penyusunan. Prompt lama tetap tersimpan.");
  p.visualCharacterProfiles = profiles;
  {
    const byN = new Map(planned.map((x) => [Number(x.n), x]));
    for (const sc of targets) {
      const v = byN.get(sc.n);
      if (preserveKinds && sc.kind === "text") continue;
      if (v && v.kind === "text" && v.card && ratio > 0) {
        sc.kind = "text";
        sc.cardText = String(v.card).slice(0, 40);
        sc.visual = null;
      } else {
        sc.kind = "image";
        sc.visual = v ? { subject: v.subject, action: v.action, setting: v.setting, shot: v.shot, emotion: v.emotion, expression: v.expression, people: v.people, label: v.label, characters: Array.isArray(v.characters) ? v.characters.map(name => profiles.find(h => sameCharacterName(h.name, name))?.name).filter(Boolean) : [], ...(Array.isArray(v.cast) ? { cast: v.cast } : {}) } : null;
      }
      sc.customPrompt = false;
      sc.prompt = buildImagePrompt(sc, p);
    }
    saveProject();
  }
  toastDone("Prompt siap", `${targets.length} scene sudah punya rencana gambar.`);
}

// ---------------------------------------------------------------------
// Step 3: kartu scene
// ---------------------------------------------------------------------
const BUSY = ["queued", "sending", "waiting"];
function sceneState(sc) {
  if (sc.kind === "text") return "text";
  if (BUSY.includes(sc.status)) return sc.status; // generate ulang: tampilkan prosesnya walau gambar lama ada
  if (state.media[sc.n]) return "done";
  return sc.status || "todo";
}

const STATUS_LABEL = { done: "✓ Siap", text: "Kartu teks", queued: "Antre…", sending: "Mengirim…", waiting: "Dibuat Canvas…", failed: "Gagal", todo: "Belum" };

// Gambar lama (kalau ada) + spinner saat sedang dibuat ulang
function busyVisual(src, st) {
  const busy = BUSY.includes(st);
  if (src) return `<img src="${src}" loading="lazy" alt="">${busy ? '<div class="busy-ov"><div class="spin"></div></div>' : ""}`;
  return `<div class="empty">${busy ? '<div class="spin"></div>' : "Belum ada gambar"}</div>`;
}
const genButtons = (st, hasImg, label) => BUSY.includes(st)
  ? `<button class="btn tiny ghost danger" data-act="cancel">Batal</button>`
  : `<button class="btn tiny" data-act="gen">${hasImg ? "Ulangi · Gemini" : "Generate · Gemini"}</button>`;

// Thumbnail = "scene 0": dibuat di Canvas bersama scene lain, tampil < 1 dtk di awal video
const THUMB_SECONDS = 0.8;
function thumbScene() {
  const p = state.project;
  if (!p.thumb) p.thumb = { n: 0, kind: "thumb", text: "", prompt: "", status: "", customPrompt: false };
  p.thumb.text = p.title || "";
  if (!p.thumb.customPrompt) p.thumb.prompt = buildThumbPrompt(p);
  return p.thumb;
}

function thumbCardHtml(sc) {
  const st = sceneState(sc);
  const visual = busyVisual(state.media[0], st).replace("Belum ada gambar", "Belum ada thumbnail");
  return `
  <article class="card thumb-card" data-n="0" data-state="${st}">
    <div class="thumb ratio-${state.project.ratio.replace(":", "x")}">
      ${visual}
      <span class="tag">THUMBNAIL · ${THUMB_SECONDS.toString().replace(".", ",")} dtk di awal</span>
      <span class="st">${STATUS_LABEL[st] || ""}</span>
    </div>
    <div class="body">
      <label>Judul</label>
      <p class="narr">${esc(sc.text || "Isi judul di atas dulu")}</p>
      ${st === "failed" && sc.error ? `<p class="err">${esc(friendlyError(sc.error))}</p>` : ""}
      <label>Prompt thumbnail</label><textarea class="prompt" rows="3">${esc(sc.prompt)}</textarea>
      <div class="btns">
        ${genButtons(st, state.media[0], "Generate")}
        <button class="btn tiny" data-act="upload">Upload</button>
        ${state.media[0] ? `<button class="btn tiny ghost" data-act="dl">Unduh</button>` : ""}
        ${sc.customPrompt ? `<button class="btn tiny ghost" data-act="resetThumb">Prompt otomatis</button>` : ""}
      </div>
    </div>
  </article>`;
}

// Emosi per scene: ikon di kartu + pilihan untuk mengganti ekspresi tanpa menulis prompt
const EMO_ICON = { happy: "😄", excited: "🤩", laugh: "😂", smug: "😏", cry: "😭", sad: "😢", angry: "😡", shock: "😱", fear: "😨", humiliated: "😣", relief: "😮‍💨", love: "🥰", determined: "😤", disgust: "🙄", calm: "🙂" };
function emotionSelect(sc) {
  const cur = sc.visual?.emotion || "";
  return `<select class="emo" title="Emosi wajah di gambar">${cur ? "" : `<option value="">🎭 Emosi otomatis</option>`}${EMOTIONS.map((e) => `<option value="${e.id}"${e.id === cur ? " selected" : ""}>${EMO_ICON[e.id] || ""} ${e.label}</option>`).join("")}</select>`;
}

function cardHtml(sc) {
  if (sc.kind === "thumb") return thumbCardHtml(sc);
  const st = sceneState(sc);
  const style = getStyle(state.project.styleId).textCard;
  const visual = sc.kind === "text"
    ? `<div class="tcard" style="background:${style.bg};color:${style.ink};font-family:${esc(style.font)}">${esc(sc.cardText || sc.text)}</div>`
    : sc.videoClip && state.media[sc.n] ? `<video src="${state.media[sc.n]}" controls muted preload="metadata" style="width:100%;height:100%;object-fit:cover"></video>` : busyVisual(state.media[sc.n], st);
  return `
  <article class="card" data-n="${sc.n}" data-state="${st}">
    <div class="thumb ratio-${state.project.ratio.replace(":", "x")}">
      ${visual}
      <span class="tag">${esc(sceneLabel(sc) + speakerTag(sc))}${sc.visual?.emotion && EMO_ICON[sc.visual.emotion] ? ` ${EMO_ICON[sc.visual.emotion]}` : ""}</span>
      <span class="st">${STATUS_LABEL[st] || ""}</span>
    </div>
    <div class="body">
      <label>Narasi</label>
      <p class="narr">${esc(sc.text)}</p>
      ${st === "failed" && sc.error ? `<p class="err">${esc(friendlyError(sc.error))}</p>` : ""}
      ${sc.kind === "text"
        ? `<label>Teks kartu</label><input class="card-text" value="${esc(sc.cardText)}">`
        : `<div class="prompt-head"><label>Prompt gambar</label>${emotionSelect(sc)}</div><textarea class="prompt" rows="3">${esc(sc.prompt)}</textarea>`}
      <div class="btns">
        ${sc.kind === "text" ? "" : genButtons(st, state.media[sc.n], "Generate")}
        <button class="btn tiny" data-act="upload">Upload</button>
        <button class="btn tiny ghost" data-act="kind">${sc.kind === "text" ? "Jadikan gambar" : "Jadikan teks"}</button>
      </div>
    </div>
  </article>`;
}

function filtered() {
  const f = state.filter;
  return state.project.scenes.filter((sc) => {
    const st = sceneState(sc);
    if (f === "todo") return st === "todo" || st === "failed";
    if (f === "failed") return st === "failed";
    if (f === "text") return st === "text";
    return true;
  });
}

function renderCards() {
  const list = filtered();
  const th = thumbScene();
  const tst = sceneState(th);
  if (state.filter === "all" || (state.filter === "todo" && (tst === "todo" || tst === "failed")) || (state.filter === "failed" && tst === "failed")) list.unshift(th);
  $("cards").innerHTML = list.map(cardHtml).join("") || `<p class="muted">Tidak ada scene di filter ini.</p>`;
  updateBadge();
}

function renderCard(n) {
  const sc = findScene(n);
  const el = document.querySelector(`.card[data-n="${n}"]`);
  if (!sc || !el) return updateBadge();
  el.outerHTML = cardHtml(sc);
  updateBadge();
}

function updateBadge() {
  const sc = state.project.scenes;
  const img = sc.filter((s) => s.kind !== "text");
  const ready = img.filter((s) => state.media[s.n]).length;
  $("sceneBadge").textContent = `${sc.length} scene · ${ready}/${img.length} gambar · ${sc.length - img.length} kartu teks · thumbnail ${state.media[0] ? "✓" : "belum"}`;
}

const findScene = (n) => (Number(n) === 0 ? thumbScene() : state.project.scenes.find((s) => s.n === Number(n)));

async function loadMedia() {
  state.media = {};
  const prefix = mkey("img:");
  for (const k of await MediaStore.keys(prefix)) state.media[Number(k.slice(prefix.length))] = await MediaStore.url(k);
}

async function saveSceneImage(n, blob) {
  const sc = findScene(n);
  if (sc) sc.videoClip = blob.type.startsWith("video/");
  await MediaStore.put(mkey(`img:${n}`), blob);
  state.media[n] = await MediaStore.url(mkey(`img:${n}`));
}

// Laporan untuk admin bila hasil Canvas tidak masuk: isi DOM kartu + ringkasan lalu lintas jaringan Canvas
async function runDiagnose() {
  await refreshWorkers();
  const report = { version: "5.6.0-local", at: new Date().toISOString(), workers: [] };
  for (const w of state.workers) report.workers.push({ title: w.title, ready: w.ready, diag: await diagnose(w.tabId) });
  report.network = await netDiag();
  report.text = state.textStats;
  report.transcribe = state.transcribeStats;
  report.render = (await storageGet(RENDER_LOG_KEY)) || [];
  report.scenes = state.project.scenes.filter((s) => s.status || s.error).slice(0, 30).map((s) => ({ n: s.n, status: s.status, error: s.error || "", take: state.project.takes[s.n] || 0 }));
  download(new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }), "tuyul-diagnosa.json");
  toastDone("Diagnosa diunduh", "Kirim file tuyul-diagnosa.json ke admin.", 6000);
}

function exportPrompts() {
  const p = state.project;
  const lines = p.scenes.map((s) => `${sceneLabel(s)}\nNARASI: ${s.text}\n${s.kind === "text" ? `KARTU TEKS: ${s.cardText}` : `PROMPT: ${s.prompt}`}\n`);
  download(new Blob([lines.join("\n")], { type: "text/plain" }), `${slug(p.title)}-prompts.txt`);
}

function slug(t) {
  return String(t || "video").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "video";
}

function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// ---------------------------------------------------------------------
// Runner: antrean ke tab Canvas (1 worker)
// ---------------------------------------------------------------------
// 1 lisensi = 1 worker (1 tab Canvas). Tab Canvas lain dibiarkan, tidak ikut dipakai.
async function refreshWorkers(force = false) {
  const status = force === true ? await checkCanvasStatus() : await getCanvasStatus();
  const all = status.connected ? await listWorkers() : [];
  const first = all.find((w) => w.ready);
  state.workers = first ? [first] : all.slice(0, 1);
  $("workerPill").dataset.state = status.open && !status.loginRequired ? "ok" : "warn";
  $("workerText").textContent = !status.connected ? "Canvas: Playwright belum aktif" : status.profileId === "chrome-aktif" && !status.browserOpen ? "Canvas: hubungkan Chrome aktif" : status.loginRequired ? "Canvas: perlu login Google" : status.open ? "Canvas: sudah terbuka" : "Canvas: belum terbuka";
  if (status.profileName) $("workerText").textContent += " · " + status.profileName;
  $("workerPill").title = status.loginRequired ? "Login Gemini langsung di jendela Chrome profil Tukang Ngonten." : status.open ? "Tab Canvas akan dipakai kembali oleh sistem." : "Canvas akan dibuka otomatis ketika diperlukan.";
  return first ? 1 : 0;
}

function modelLabel() {
  const s = $("imageModel");
  return s.options[s.selectedIndex].text.replace(/\s*\(.*\)$/, "");
}

function setSceneStatus(sc, st) {
  sc.status = st;
  saveProject();
  renderCard(sc.n);
}

async function runQueue(scenes) {
  if (state.project.characterMode === 'reference' && !(state.project.heroes || []).some(h => h.ref)) {
    toastDone('Referensi karakter belum ada', 'Upload foto tokoh atau buat character sheet terlebih dahulu.', 7000);
    return;
  }
  if (state.running) {
    // Generate ulang saat antrean jalan: ikut antrean yang sedang berjalan (dulu klik ini diabaikan diam-diam)
    if (state.activeQueue && state.activeQueue.add(scenes)) return;
    toast("Menunggu antrean sebelumnya berhenti…", "Setelah itu scene ini langsung dikirim.");
    while (state.running) await sleep(300);
  }
  const ready = await refreshWorkers();
  if (!ready) {
    toastDone("Penghubung Canvas belum aktif", "Jalankan start-local.ps1 dan buka profil Google Tukang Ngonten.", 7000);
    return;
  }
  const p = state.project;
  const queue = scenes.filter((s) => s.kind !== "text");
  if (!queue.length) return toastDone("Semua gambar sudah lengkap");
  state.running = true;
  state.stopFlag = false;
  // id putaran: loop dari putaran lama yang baru lepas dari tunggu tidak ikut jalan di putaran baru
  const runId = (state.runId = (state.runId || 0) + 1);
  const stopped = () => state.stopFlag || state.runId !== runId;
  let onStop;
  const stopSignal = new Promise((r) => (onStop = r));
  state.onStop = onStop;
  $("stopBtn").hidden = false;
  $("sendAllBtn").disabled = true;
  const perTab = Math.max(1, Math.min(5, Number($("perTab").value) || 1));
  const autoRetry = Number($("autoRetry").value);
  let total = queue.length;
  const tries = new Map(); // n -> jumlah percobaan di putaran ini
  let finished = 0;
  let failed = 0;
  let fatalError = "";
  const inflight = new Map(); // n -> job
  let sending = 0; // kiriman yang masih diketik ke Canvas: belum di antrean, belum juga di inflight
  const hasWork = () => queue.length || inflight.size || sending;
  const busyTab = new Map();  // tabId -> jumlah job berjalan
  const title = String(p.title || "").replace(/["“”'`]/g, "").trim().slice(0, 28);
  const workers = state.workers.filter((x) => x.ready);
  for (const wk of workers) await netWatchStart(wk.tabId);
  // Kecepatan kirim: jeda acak antar-kiriman, dan istirahat + antrean diperkecil saat Canvas membatasi
  const pace = { nextAt: 0, cooldownUntil: 0, backoff: CONFIG.THROTTLE_COOLDOWN_MS, limit: perTab, okStreak: 0, hits: 0 };
  const report = () => {
    const rest = pace.cooldownUntil - Date.now();
    if (rest > 0) return toast(`Canvas minta istirahat… ${Math.ceil(rest / 1000)} dtk`, `Google membatasi kiriman yang terlalu cepat. Antrean lanjut otomatis, ${finished}/${total} scene jadi.`);
    toast(`GENERATE VISUAL… ${finished}/${total} scene`, `${inflight.size} di antrean Canvas · ${workers.length} worker${failed ? ` · ${failed} gagal` : ""}${pace.limit < perTab ? " · mode pelan" : ""}`);
  };
  const throttle = (why) => {
    if (Date.now() < pace.cooldownUntil) return;
    pace.hits++;
    pace.cooldownUntil = Date.now() + pace.backoff;
    pace.backoff = Math.min(pace.backoff * 2, CONFIG.THROTTLE_MAX_MS);
    pace.limit = Math.max(1, Math.floor(pace.limit / 2));
    pace.okStreak = 0;
    console.warn("[Tuyul Canvas] Canvas membatasi kiriman:", why);
    if (pace.hits >= CONFIG.THROTTLE_STOP_HITS) {
      pace.exhausted = why;
      state.stopFlag = true;
      if (state.onStop) state.onStop();
      return;
    }
    report();
  };
  const succeeded = () => {
    if (++pace.okStreak < 8) return;
    pace.okStreak = 0;
    pace.backoff = CONFIG.THROTTLE_COOLDOWN_MS;
    pace.limit = Math.min(perTab, pace.limit + 1);
  };

  // Gagal: ulang otomatis (masuk antrean paling belakang) sampai batas autoRetry, baru ditandai gagal
  const failScene = (sc, reason) => {
    const t = tries.get(sc.n) || 1;
    if (t <= autoRetry && !stopped()) {
      sc.error = reason;
      sc.soften = true; // percobaan ulang memakai prompt yang dilunakkan (sering ditolak karena kata kekerasan/romansa)
      queue.push(sc);
      setSceneStatus(sc, "");
      return;
    }
    sc.error = reason;
    setSceneStatus(sc, "failed");
    failed++;
    finished++;
  };

  // Pengirim: tiap tab Canvas punya loop sendiri, langsung kirim lagi selama slot masih ada (tidak menunggu hasil)
  const submitter = async (w) => {
    while (!stopped() && hasWork()) {
      if (!queue.length || (busyTab.get(w.tabId) || 0) >= pace.limit || Date.now() < pace.cooldownUntil || Date.now() < pace.nextAt) {
        if (Date.now() < pace.cooldownUntil) report();
        await sleep(Date.now() < pace.cooldownUntil ? 1000 : 400);
        continue;
      }
      pace.nextAt = Date.now() + jitter(CONFIG.SEND_GAP_MS);
      const sc = queue.shift();
      if (!sc.customPrompt) sc.prompt = sc.kind === "thumb" ? buildThumbPrompt(p) : buildImagePrompt(sc, p);
      tries.set(sc.n, (tries.get(sc.n) || 0) + 1);
      const take = (p.takes[sc.n] || 0) + 1;
      p.takes[sc.n] = take;
      const matchTag = `Scene ${sc.n} (take ${take}) ~${projectCode()}`;
      setSceneStatus(sc, "sending");
      report();
      sending++;
      const res = await submitPrompt(w.tabId, {
        prompt: sc.prompt,
        model: $("imageModel").value,
        modelLabel: modelLabel(),
        ratio: p.ratio,
        references: heroRefsFor(sc),
        manageReferences: true,
        flowConfig: state.remoteFlow,
        cooldownMs: CONFIG.CLICK_GAP_MS
      }).finally(() => { sending--; });
      if (!res.ok) {
        if (res.fatal) {
          fatalError = res.message;
          sc.error = fatalError; setSceneStatus(sc, "failed"); failed++; finished++;
          state.stopFlag = true; onStop(); return;
        }
        if (/masih memproses/i.test(res.message)) {
          // Tab sedang mengetik prompt lain: kembalikan ke depan antrean, tidak dihitung sebagai percobaan
          tries.set(sc.n, tries.get(sc.n) - 1);
          queue.unshift(sc);
          setSceneStatus(sc, "");
          await sleep(500);
          continue;
        }
        if (THROTTLE_RE.test(res.message || "")) {
          tries.set(sc.n, tries.get(sc.n) - 1);
          queue.unshift(sc);
          setSceneStatus(sc, "");
          throttle(res.message);
          continue;
        }
        failScene(sc, res.message || "Prompt tidak terkirim ke Canvas.");
        continue;
      }
      if (cancelled.delete(sc.n) || stopped()) {
        // dibatalkan / Stop ditekan selama prompt diketik: lepas, scene kembali "belum ada gambar"
        releaseBaseline(w.tabId, res.baselineId);
        if (stopped() && sc.status === "sending") setSceneStatus(sc, "");
        continue;
      }
      busyTab.set(w.tabId, (busyTab.get(w.tabId) || 0) + 1);
      inflight.set(sc.n, { sc, tabId: w.tabId, baselineId: res.baselineId, matchTag, matchTitle: title, startedAt: Date.now(), fetchMiss: 0 });
      setSceneStatus(sc, "waiting");
    }
  };

  const release = (n, job) => {
    releaseBaseline(job.tabId, job.baselineId);
    inflight.delete(n);
    busyTab.set(job.tabId, Math.max(0, (busyTab.get(job.tabId) || 1) - 1));
  };

  let closed = false;
  const cancelled = new Set();
  state.activeQueue = {
    add(list) {
      if (closed || stopped()) return false;
      let added = 0;
      for (const sc of list) {
        if (sc.kind === "text" || inflight.has(sc.n) || queue.includes(sc)) continue;
        tries.delete(sc.n);
        sc.error = "";
        queue.push(sc);
        setSceneStatus(sc, "queued");
        total++;
        added++;
      }
      report();
      if (added === 1) toastDone("Masuk antrean", `Scene ${list[0].n || "thumbnail"} dikirim setelah ${queue.length - 1} scene di depannya.`);
      return true;
    },
    // Batal per kartu: keluarkan dari antrean, atau lepaskan kiriman yang sedang ditunggu (hasil yang telat datang diabaikan)
    cancel(sc) {
      const qi = queue.indexOf(sc);
      if (qi >= 0) queue.splice(qi, 1);
      const job = inflight.get(sc.n);
      if (job) release(sc.n, job);
      if (qi < 0 && !job) {
        if (sc.status !== "sending") return false;
        cancelled.add(sc.n); // sedang diketik ke Canvas: dilepas begitu kiriman selesai
      }
      total--;
      sc.error = "";
      setSceneStatus(sc, "");
      report();
      return true;
    }
  };

  // Pemeriksa hasil: jalan terpisah, mengecek semua kiriman yang menunggu secara paralel
  const poller = async () => {
    while (!stopped() && hasWork()) {
      await sleep(CONFIG.POLL_MS);
      // Service worker bisa tertidur dan lupa status pantauan; panggil ulang (murah bila sudah aktif)
      for (const wk of workers) netWatchStart(wk.tabId);
      // Pesan pembatasan Google di halaman Canvas (toast/dialog): istirahatkan antrean sebelum akun kena blokir
      const warn = (await Promise.all(workers.map((wk) => checkThrottle(wk.tabId)))).find(Boolean);
      if (warn) throttle(warn);
      await Promise.all([...inflight].map(async ([n, job]) => {
        // 1. Hasil yang tertangkap dari jaringan Canvas (paling akurat, tidak bergantung tampilan kartu)
        const net = await netGet(job.matchTag);
        const r = net ? { status: "done", items: [net], via: "net" } : await pollResult(job.tabId, { ...job, flowConfig: state.remoteFlow });
        if (!inflight.has(n)) return;
        if (r && r.status === "done") {
          const blob = await fetchResultBlob(job.tabId, r.items && r.items[0]);
          if (blob) {
            release(n, job);
            await saveSceneImage(n, blob);
            job.sc.error = "";
            job.sc.soften = false;
            finished++;
            succeeded();
            setSceneStatus(job.sc, "");
            document.querySelector(`.card[data-n="${n}"]`)?.classList.add("just-done");
          } else if (++job.fetchMiss >= 3) {
            release(n, job);
            failScene(job.sc, "Gambar jadi di Canvas tapi tidak bisa diambil. Coba Upload manual dari Canvas.");
          }
        } else if (r && r.status === "throttled") {
          // Bukan salah prompt: kembalikan ke depan antrean tanpa dihitung percobaan
          release(n, job);
          tries.set(n, Math.max(0, (tries.get(n) || 1) - 1));
          queue.unshift(job.sc);
          setSceneStatus(job.sc, "");
          throttle(r.message);
        } else if (r && r.status === "failed") {
          release(n, job);
          if (r.fatal) {
            fatalError = r.message;
            job.sc.error = fatalError; setSceneStatus(job.sc, "failed"); failed++; finished++;
            state.stopFlag = true; onStop(); return;
          }
          failScene(job.sc, r.message || "Canvas gagal membuat gambar (mungkin prompt ditolak).");
        } else if (Date.now() - job.startedAt > CONFIG.IMAGE_TIMEOUT_MS + perTab * 30000) {
          release(n, job);
          failScene(job.sc, "Waktu tunggu habis. Cek kartunya di Canvas.");
        }
      }));
      report();
    }
  };

  try {
    report();
    const work = () => Promise.all([...workers.map(submitter), poller()]);
    // Stop: tunggu kiriman yang sedang diketik maks 8 dtk, setelah itu antrean ditutup paksa
    const race = () => Promise.race([work(), stopSignal.then(() => sleep(8000))]);
    await race();
    // Sapu akhir: scene yang tidak jadi & tidak ditandai gagal (mis. tab macet saat dikirim) dikirim ulang sekali
    if (!stopped()) {
      const missed = scenes.filter((s) => s.kind !== "text" && !state.media[s.n] && s.status !== "failed" && !inflight.has(s.n));
      if (missed.length) {
        console.warn("[Tuyul v2] Scene terlewat, kirim ulang:", missed.map((s) => s.n));
        for (const sc of missed) { tries.delete(sc.n); queue.push(sc); setSceneStatus(sc, "queued"); }
        await race();
      }
    }
  } finally {
    state.onStop = null;
    closed = true;
    state.activeQueue = null;
    state.running = false;
    for (const wk of workers) netWatchStop(wk.tabId);
    $("stopBtn").hidden = true;
    $("sendAllBtn").disabled = false;
    for (const job of inflight.values()) {
      releaseBaseline(job.tabId, job.baselineId);
      setSceneStatus(job.sc, "");
    }
    for (const sc of [...queue, ...scenes]) if (BUSY.includes(sc.status)) setSceneStatus(sc, "");
    saveProject();
    if (fatalError) toastDone("Antrean Canvas dihentikan", fatalError, 12000);
    else toastDone(pace.exhausted ? "Kemungkinan kuota habis" : state.stopFlag ? "Dihentikan" : "Selesai", `${pace.exhausted ? `Google menolak ${pace.hits}x (${pace.exhausted}). Coba lagi nanti. ` : ""}${finished - failed} gambar jadi${failed ? `, ${failed} gagal (filter "Gagal" lalu Generate ulang)` : ""}.${pace.hits ? ` Canvas sempat membatasi ${pace.hits}x: kalau sering, kecilkan pilihan Gambar sekaligus.` : ""}`, 8000);
    if (!state.stopFlag && failed === 0 && finished > 0) celebrate();
  }
}

// ---------------------------------------------------------------------
// Step 4: render
// ---------------------------------------------------------------------
function missingImages() {
  return state.project.scenes.filter((s) => s.kind !== "text" && !state.media[s.n]);
}

function renderDurationError() {
  const max = Number($("scriptMinutes").value);
  const seconds = Math.max(state.clean?.duration || 0, state.project.scenes.at(-1)?.end || 0);
  return seconds > max * 60 ? `Durasi ${fmtTime(seconds)} melebihi batas ${max} menit. Gunakan narasi yang lebih pendek atau ubah durasi maksimal.` : "";
}

function renderCheck() {
  const miss = missingImages();
  const btn = $("renderBtn");
  const durationError = renderDurationError();
  btn.disabled = miss.length > 0 || !state.clean || !!durationError;
  $("previewBtn").disabled = btn.disabled;
  btn.title = miss.length ? "Lengkapi gambar semua scene dulu" : "";
  $("renderCheck").textContent = durationError || (!state.clean
    ? "Audio belum dimuat. Kembali ke langkah 2."
    : miss.length
      ? `Lengkapi gambar semua scene dulu: ${miss.length} scene belum punya gambar (#${miss.slice(0, 8).map((s) => s.n).join(", #")}${miss.length > 8 ? ", …" : ""}).`
      : `Siap render ${state.project.scenes.length} scene, durasi ${fmtTime(state.clean.duration)}. ${state.media[0] ? `Thumbnail tampil ${THUMB_SECONDS.toString().replace(".", ",")} dtk di awal video.` : "Belum ada thumbnail (opsional, buat di langkah 3)."}`);
}

function dims() {
  const h = Number($("resSelect").value);
  const w = Math.round((h * 16) / 9 / 2) * 2;
  return state.project.ratio === "9:16" ? { width: h, height: w } : { width: w, height: h };
}

async function doRender() {
  const durationError = renderDurationError();
  if (durationError) return toastDone("Durasi melebihi batas", durationError);
  const p = state.project;
  const { width, height } = dims();
  let fileHandle = null;
  if (window.showSaveFilePicker) {
    try {
      fileHandle = await window.showSaveFilePicker({ suggestedName: `${slug(p.title)}.mp4`, types: [{ description: "Video MP4", accept: { "video/mp4": [".mp4"] } }] });
    } catch (e) {
      if (e.name === "AbortError") return;
    }
  }
  state.renderAbort = new AbortController();
  $("renderBtn").disabled = true;
  $("cancelRenderBtn").hidden = false;
  // Progress & pesan error ada di bawah tombol: tampilkan dan gulir ke sana supaya terlihat (fix TK-0004)
  progress("renderProgress", 0, "Menyiapkan render…");
  $("renderProgress").scrollIntoView({ behavior: "smooth", block: "center" });
  const started = Date.now();
  let broken = [];
  const renderLog = {
    at: new Date().toISOString(),
    scenes: p.scenes.length,
    seconds: Math.round(p.scenes[p.scenes.length - 1]?.end || 0),
    width, height,
    fps: Number($("fpsSelect").value),
    channels: state.clean ? state.clean.numberOfChannels : 0,
    sampleRate: state.clean ? state.clean.sampleRate : 0,
    music: !!state.music,
    fx: { on: !!projectFx().on, sfx: !!projectFx().sfx, loud: !!projectFx().loud },
    deviceMemory: navigator.deviceMemory || 0,
    cores: navigator.hardwareConcurrency || 0,
    userAgent: navigator.userAgent,
    attempts: []
  };
  try {
    const thumbRec = await MediaStore.get(mkey("img:0"));
    const thumbBmp = thumbRec && thumbRec.blob ? await createImageBitmap(thumbRec.blob).catch(() => null) : null;
    const intro = thumbBmp ? { bitmap: thumbBmp, seconds: THUMB_SECONDS } : null;
    if (state.music && p.music.volume > 0) progress("renderProgress", 0, "Mencampur musik latar…");
    const fx = projectFx();
    const theme = await prepareDirector();
    const audio = await withFxAudio(await finalAudio(), p.scenes);
    if (renderDurationError()) throw new Error(renderDurationError());
    const blob = await renderMp4({
      fx,
      theme,
      lang: narrationLang(),
      assets: await loadAssets(theme),
      intro,
      scenes: p.scenes,
      audio,
      textCard: getStyle(p.styleId).textCard,
      width,
      height,
      fps: Number($("fpsSelect").value),
      subtitles: $("subsCheck").checked,
      subtitleStyle: await subForRender(),
      nextPart: nextPartNumber(),
      watermark: await wmForRender(),
      fileHandle,
      signal: state.renderAbort.signal,
      getBitmap: async (sc) => {
        const rec = await MediaStore.get(mkey(`img:${sc.n}`));
        return rec && rec.blob ? openSceneMedia(rec.blob) : null;
      },
      onRetry: (msg) => toast(msg, "Render dimulai lagi dari awal, tidak perlu klik apa-apa."),
      onAttempt: (info) => renderLog.attempts.push(info),
      onAudioProgress: (x) => progress("renderProgress", 0, `Menyiapkan audio ${Math.round(x * 100)}%`),
      onBrokenImages: (ns) => { broken = ns; },
      onProgress: (x) => {
        const secs = (Date.now() - started) / 1000;
        const eta = x > 0.02 ? Math.round((secs / x) * (1 - x)) : 0;
        progress("renderProgress", x, `${Math.round(x * 100)}%${eta ? ` · sisa ± ${fmtTime(eta)}` : ""}`);
      }
    });
    renderLog.result = "ok";
    if (blob) {
      const v = $("resultVideo");
      v.src = URL.createObjectURL(blob);
      v.hidden = false;
      download(blob, `${slug(p.title)}.mp4`);
    }
    const brokenNote = broken.length ? ` Gambar scene #${broken.join(", #")} rusak dan diganti kartu teks. Generate ulang scene itu lalu render lagi kalau mau gambarnya.` : "";
    progress("renderProgress", 1, `Selesai dalam ${fmtTime((Date.now() - started) / 1000)}.${fileHandle ? " File sudah tersimpan." : ""}${brokenNote}`);
    if (broken.length) toastDone(`Video jadi, ${broken.length} gambar belum masuk`, `Scene #${broken.join(", #")} diganti kartu teks karena gambarnya rusak.`, 9000);
    else if (blob || fileHandle) {
      toastDone("Video jadi! 🎬", "File MP4 sudah tersimpan. Siap diupload.", 6000);
      celebrate();
    }
  } catch (e) {
    console.error(e);
    renderLog.result = state.renderAbort.signal.aborted ? "dibatalkan" : "gagal";
    renderLog.error = `${e.name}: ${e.message}`;
    progress("renderProgress", 0, e.message);
    // Dulu hanya ditulis di bawah tombol (sering di luar layar panel), jadi member mengira tidak ada error (fix TK-0004)
    if (!state.renderAbort.signal.aborted) {
      toastDone("Render gagal", `${e.message || e} Klik Diagnosa di langkah Scene & Gambar, lalu kirim filenya ke admin.`, 12000);
      $("renderProgress").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  } finally {
    renderLog.totalSeconds = Math.round((Date.now() - started) / 1000);
    saveRenderLog(renderLog);
    $("cancelRenderBtn").hidden = true;
    renderCheck();
  }
}


// ---------------------------------------------------------------------
// Step 4: watermark teks/logo (setelan global, dipakai render penuh + preview 15 detik)
// ---------------------------------------------------------------------
let wmLogo = null;        // ImageBitmap logo untuk kanvas pratinjau
let wmBack = null;        // gambar scene pertama sebagai latar pratinjau
let wmBackKey = "";
let wmDrag = false;

async function loadWmLogo() {
  const rec = await MediaStore.get(LOGO_KEY);
  if (wmLogo && wmLogo.close) wmLogo.close();
  wmLogo = rec && rec.blob ? await createImageBitmap(rec.blob).catch(() => null) : null;
}

const saveWm = () => storageSet(KEYS.watermark, state.wm);

async function refreshWmBackdrop() {
  const p = state.project;
  const first = (p.scenes || []).find((s) => s.kind !== "text" && state.media[s.n]);
  const key = first ? `${p.id}:${first.n}:${state.media[first.n]}` : "";
  if (key !== wmBackKey) {
    wmBackKey = key;
    if (wmBack && wmBack.close) wmBack.close();
    wmBack = null;
    if (first) {
      const rec = await MediaStore.get(mkey(`img:${first.n}`));
      wmBack = rec && rec.blob ? await createImageBitmap(rec.blob).catch(() => null) : null;
    }
  }
  drawWmPreview();
}

function drawWmPreview() {
  const cv = $("wmCanvas");
  if (!cv || !state.wm) return;
  const vertical = state.project.ratio === "9:16";
  const W = vertical ? 360 : 640, H = vertical ? 640 : 360;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  $("wmStage").classList.toggle("vertical", vertical);
  const ctx = cv.getContext("2d");
  if (wmBack) {
    const s = Math.max(W / wmBack.width, H / wmBack.height);
    ctx.drawImage(wmBack, (W - wmBack.width * s) / 2, (H - wmBack.height * s) / 2, wmBack.width * s, wmBack.height * s);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#123a2e"); g.addColorStop(1, "#0d2a33");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.font = "600 16px system-ui"; ctx.textAlign = "center";
    ctx.fillText("Contoh frame video", W / 2, H / 2);
  }
  const wm = { ...state.wm, on: true };
  const r = drawWatermark(ctx, wm, W, H, wmLogo);
  // tandai posisi cepat yang sedang dipakai
  document.querySelectorAll("#wmSpots [data-spot]").forEach((b) => {
    const [sx, sy] = WM_SPOTS[b.dataset.spot];
    b.classList.toggle("on", Math.abs(sx - state.wm.x) < 0.03 && Math.abs(sy - state.wm.y) < 0.03);
  });
  if (r) {
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = wmDrag ? "#f5c542" : "rgba(94,234,212,.9)";
    ctx.strokeRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8);
    ctx.restore();
  }
}

function syncWmUI() {
  const wm = state.wm;
  if (!wm) return;
  $("wm_on").checked = wm.on;
  $("wmOptions").classList.toggle("off", !wm.on);
  document.querySelectorAll("[data-wmtype]").forEach((b) => b.classList.toggle("on", b.dataset.wmtype === wm.type));
  document.querySelector(".wm-text-row").hidden = wm.type !== "text";
  document.querySelector(".wm-logo-row").hidden = wm.type !== "logo";
  $("wmText").value = wm.text;
  $("wmColor").value = wm.color;
  $("wmBg").checked = wm.bg;
  $("wmSize").value = Math.round(wm.size * 200) / 2;
  $("wmOpacity").value = Math.round(wm.opacity * 100);
  $("wmSizeVal").textContent = `${$("wmSize").value}%`;
  $("wmOpacityVal").textContent = `${$("wmOpacity").value}%`;
  $("wmLogoThumb").hidden = !wmLogo;
  $("wmLogoDel").hidden = !wmLogo;
  $("wmLogoText").textContent = wmLogo ? "Klik untuk ganti logo" : "Klik untuk upload logo. PNG transparan paling bagus.";
  if (wmLogo) MediaStore.url(LOGO_KEY).then((u) => { $("wmLogoThumb").src = u; });
  drawWmPreview();
}

function setWm(patch) {
  Object.assign(state.wm, patch);
  saveWm();
  syncWmUI();
}

// Posisi pointer di kanvas -> titik tengah watermark (0..1)
function wmPoint(e) {
  const cv = $("wmCanvas");
  const b = cv.getBoundingClientRect();
  return { x: Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), y: Math.min(1, Math.max(0, (e.clientY - b.top) / b.height)) };
}

function bindWm() {
  $("wm_on").addEventListener("change", (e) => setWm({ on: e.target.checked }));
  document.querySelectorAll("[data-wmtype]").forEach((b) => b.addEventListener("click", () => {
    setWm({ type: b.dataset.wmtype });
    if (b.dataset.wmtype === "logo" && !wmLogo) $("wmLogoInput").click();
  }));
  $("wmText").addEventListener("input", (e) => { state.wm.text = e.target.value; saveWm(); drawWmPreview(); });
  $("wmColor").addEventListener("input", (e) => { state.wm.color = e.target.value; saveWm(); drawWmPreview(); });
  $("wmBg").addEventListener("change", (e) => setWm({ bg: e.target.checked }));
  $("wmSize").addEventListener("input", (e) => { state.wm.size = Number(e.target.value) / 100; $("wmSizeVal").textContent = `${e.target.value}%`; saveWm(); drawWmPreview(); });
  $("wmOpacity").addEventListener("input", (e) => { state.wm.opacity = Number(e.target.value) / 100; $("wmOpacityVal").textContent = `${e.target.value}%`; saveWm(); drawWmPreview(); });
  $("wmSpots").addEventListener("click", (e) => {
    const spot = e.target.dataset && e.target.dataset.spot;
    if (spot) setWm({ x: WM_SPOTS[spot][0], y: WM_SPOTS[spot][1] });
  });
  $("wmLogoInput").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return toastDone("Logo terlalu besar", "Maksimal 5 MB. Kecilkan dulu, lalu upload lagi.", 5000);
    await MediaStore.put(LOGO_KEY, f);
    await loadWmLogo();
    if (!wmLogo) return toastDone("Logo tidak terbaca", "Pakai file PNG, JPG, atau WEBP.", 5000);
    setWm({ type: "logo", on: true });
  });
  $("wmLogoDel").addEventListener("click", async () => {
    await MediaStore.remove(LOGO_KEY);
    await loadWmLogo();
    setWm({ type: "text" });
  });
  // Geser: klik di mana saja di gambar langsung memindahkan watermark ke titik itu
  const cv = $("wmCanvas");
  cv.addEventListener("pointerdown", (e) => {
    wmDrag = true;
    cv.setPointerCapture(e.pointerId);
    Object.assign(state.wm, wmPoint(e));
    drawWmPreview();
  });
  cv.addEventListener("pointermove", (e) => {
    if (!wmDrag) return;
    Object.assign(state.wm, wmPoint(e));
    drawWmPreview();
  });
  const end = () => { if (!wmDrag) return; wmDrag = false; saveWm(); drawWmPreview(); };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
}

// Untuk renderMp4: null kalau mati / kosong. Logo dibuka baru per render (render menutupnya sendiri).
async function wmForRender() {
  const wm = state.wm;
  if (!wm || !wm.on) return null;
  let logo = null;
  if (wm.type === "logo") {
    const rec = await MediaStore.get(LOGO_KEY);
    logo = rec && rec.blob ? await createImageBitmap(rec.blob).catch(() => null) : null;
  }
  if (!wmActive(wm, logo)) return null;
  if (wm.type === "text") await document.fonts.load('700 48px "TK Text"').catch(() => {});
  return { wm: { ...wm }, logo };
}

// ---------------------------------------------------------------------
// Step 4: tampilan subtitle (setelan global, dipakai render penuh + preview 15 detik)
// ---------------------------------------------------------------------
let subDrag = false;
const SAMPLE_WORDS = [["Contoh", 0, 0.5], ["subtitle", 0.5, 1], ["kamu", 1, 1.5], ["di", 1.5, 1.8], ["sini.", 1.8, 2.2]];
const saveSub = () => storageSet(KEYS.subtitle, state.sub);

function drawSubPreview() {
  const cv = $("subCanvas");
  if (!cv || !state.sub) return;
  const vertical = state.project.ratio === "9:16";
  const W = vertical ? 360 : 640, H = vertical ? 640 : 360;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  $("subStage").classList.toggle("vertical", vertical);
  const ctx = cv.getContext("2d");
  if (wmBack) {
    const s = Math.max(W / wmBack.width, H / wmBack.height);
    ctx.drawImage(wmBack, (W - wmBack.width * s) / 2, (H - wmBack.height * s) / 2, wmBack.width * s, wmBack.height * s);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#123a2e"); g.addColorStop(1, "#0d2a33");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  const first = (state.project.scenes || []).find((s) => s.kind !== "text" && Array.isArray(s.words) && s.words.length >= 2);
  const words = first ? first.words : SAMPLE_WORDS;
  // Tampilkan kata kedua sebagai kata yang sedang diucapkan, tanpa animasi supaya ukurannya pas
  const r = drawSubtitles(ctx, words, words[1][1] + 0.01, W, H, { ...state.sub, pop: false }, "#facc15");
  document.querySelectorAll("#subSpots [data-subspot]").forEach((b) => {
    const [sx, sy] = SUB_SPOTS[b.dataset.subspot];
    const pos = subPosition(state.sub, W, H);
    b.classList.toggle("on", Math.abs(sx - pos.x) < 0.03 && Math.abs(sy - pos.y) < 0.03);
  });
  if (r) {
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = subDrag ? "#f5c542" : "rgba(94,234,212,.9)";
    ctx.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    ctx.restore();
  }
}

function syncSubUI() {
  const sub = state.sub;
  if (!sub) return;
  $("subOptions").classList.toggle("off", !$("subsCheck").checked);
  $("subSize").value = Math.round(sub.size * 100);
  $("subSizeVal").textContent = `${$("subSize").value}%`;
  $("subOutline").value = Math.round(sub.outline * 100);
  $("subOutlineVal").textContent = sub.outline ? `${$("subOutline").value}%` : "tanpa garis";
  $("subColor").value = sub.color;
  $("subActiveTheme").checked = !sub.activeColor;
  $("subActive").value = sub.activeColor || "#facc15";
  $("subActive").disabled = !sub.activeColor;
  $("subOutlineColor").value = sub.outlineColor;
  $("subWords").value = String(sub.words);
  for (const b of $("subFontGrid").children) b.setAttribute("aria-pressed", String(b.dataset.font === sub.font));
  $("subUpper").checked = sub.upper;
  $("subBg").checked = sub.bg;
  $("subPop").checked = sub.pop;
  drawSubPreview();
}

function setSub(patch) {
  Object.assign(state.sub, patch);
  saveSub();
  syncSubUI();
}

const NON_LATIN_LANGS = new Set(["ar", "ja", "zh", "ko", "hi", "th"]);
function updateSubFontNote() {
  $("subFontNote").hidden = !NON_LATIN_LANGS.has($("langSelect").value);
}

function bindSub() {
  $("subsCheck").addEventListener("change", syncSubUI);
  $("subSize").addEventListener("input", (e) => setSub({ size: Number(e.target.value) / 100 }));
  $("subOutline").addEventListener("input", (e) => setSub({ outline: Number(e.target.value) / 100 }));
  $("subColor").addEventListener("input", (e) => setSub({ color: e.target.value }));
  $("subActive").addEventListener("input", (e) => setSub({ activeColor: e.target.value }));
  $("subActiveTheme").addEventListener("change", (e) => setSub({ activeColor: e.target.checked ? "" : $("subActive").value }));
  $("subOutlineColor").addEventListener("input", (e) => setSub({ outlineColor: e.target.value }));
  $("subWords").addEventListener("change", (e) => setSub({ words: Number(e.target.value) }));
  $("subFontGrid").innerHTML = SUB_FONT_LIST.map((f) => `<button type="button" class="sub-font" data-font="${f.id}" aria-pressed="false" style="font-family:${esc(f.family)};font-weight:${f.weight}">${esc(f.name)}</button>`).join("");
  $("subFontGrid").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-font]");
    if (!b) return;
    await loadSubFont(b.dataset.font);
    setSub({ font: b.dataset.font });
  });
  $("subUpper").addEventListener("change", (e) => setSub({ upper: e.target.checked }));
  $("subBg").addEventListener("change", (e) => setSub({ bg: e.target.checked }));
  $("subPop").addEventListener("change", (e) => setSub({ pop: e.target.checked }));
  $("subReset").addEventListener("click", () => setSub({ ...DEFAULT_SUB }));
  $("subSpots").addEventListener("click", (e) => {
    const spot = e.target.dataset && e.target.dataset.subspot;
    if (spot) setSub({ x: SUB_SPOTS[spot][0], y: SUB_SPOTS[spot][1] });
  });
  const cv = $("subCanvas");
  const point = (e) => {
    const b = cv.getBoundingClientRect();
    return { x: Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), y: Math.min(1, Math.max(0, (e.clientY - b.top) / b.height)) };
  };
  cv.addEventListener("pointerdown", (e) => {
    subDrag = true;
    cv.setPointerCapture(e.pointerId);
    Object.assign(state.sub, point(e));
    drawSubPreview();
  });
  cv.addEventListener("pointermove", (e) => {
    if (!subDrag) return;
    Object.assign(state.sub, point(e));
    drawSubPreview();
  });
  const end = () => { if (!subDrag) return; subDrag = false; saveSub(); drawSubPreview(); };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
}

async function subForRender() {
  const sub = { ...state.sub };
  await Promise.all([loadSubFont(sub.font), loadCardFonts()]);
  return sub;
}

// ---------------------------------------------------------------------
// Step 4: efek otomatis (BETA)
// ---------------------------------------------------------------------
const FX_KEYS = ["on", "sfx", "punch", "grain", "cards", "progress", "labels", "outro", "loud", "assets"];
const PREVIEW_SECONDS = 15;

function projectFx() {
  const p = state.project;
  p.fx = { ...DEFAULT_FX, ...(p.fx || {}) };
  return p.fx;
}

function syncFxUI() {
  const fx = projectFx();
  renderAssetList();
  for (const k of FX_KEYS) $(`fx_${k}`).checked = !!fx[k];
  $("fxLevel").value = String(fx.sfxLevel || 1);
  $("fxIntensity").value = fx.intensity || "normal";
  $("fxTheme").value = fx.theme || "auto";
  $("fxOptions").classList.toggle("off", !fx.on);
  renderDirectorList();
}

function activeTheme() {
  const p = state.project, fx = projectFx();
  if (fx.theme && fx.theme !== "auto") return fx.theme;
  return p.dirTheme || guessTheme({ formatId: effectiveScriptChoice("scriptFormat"), styleCat: getStyle(p.styleId).cat, title: p.title });
}

const TRANS_LABEL = { fade: "pudar", leak: "cahaya", zoom: "zoom", whip: "sapu", flash: "kilat", glitch: "glitch", cut: "potong", dip: "gelap", ink: "tinta" };

function renderDirectorList() {
  const p = state.project;
  const done = (p.scenes || []).some((s) => s.dir);
  const els = (p.scenes || []).filter((s) => s.dir && s.dir.el);
  const cues = (p.scenes || []).reduce((a, s) => a + ((s.dir && s.dir.cues.length) || 0), 0);
  const th = THEMES[activeTheme()];
  $("labelInfo").textContent = !p.dirAt
    ? "Belum disusun. Otomatis disusun saat render/preview, atau klik tombol untuk lihat rencananya dulu."
    : `Tema ${th ? th.name : "-"} · ${cues} sound effect · ${els.length} elemen layar${done ? "" : ""}. Klik ✕ untuk membuang elemen.`;
  $("labelList").innerHTML = (p.scenes || []).filter((s) => s.dir && (s.dir.el || s.dir.cues.length)).map((s) => {
    const d = s.dir;
    const el = d.el ? ` ${EL_NAME[d.el.type] || ""} <b>${esc(d.el.text)}</b>${d.el.sub ? ` <span class="muted">· ${esc(d.el.sub)}</span>` : ""}` : "";
    const sfx = d.cues.map((c) => c.id.replace(/_/g, " ")).join(", ");
    // Baris rapi: kolom tetap #, suasana, energi, transisi, lalu elemen + bunyi dipotong rapi
    const dots = "●".repeat(d.energy) + "○".repeat(Math.max(0, 5 - d.energy));
    return `<li class="dl-row"><span class="dl-n">#${s.n}</span><span class="dl-mood" title="Suasana: ${esc(d.mood)}">${MOOD_ICON[d.mood] || "·"}</span>`
      + `<span class="dl-tags"><span class="dl-chip dl-en" title="Energi ${d.energy}/5">${dots}</span><span class="dl-chip" title="Transisi">${esc(TRANS_LABEL[d.trans] || d.trans)}</span>${d.amb ? `<span class="dl-chip" title="Suara latar">🔊 ${esc(d.amb.replace(/_/g, " "))}</span>` : ""}</span>`
      + `<span class="dl-main">${d.el ? `<span class="dl-el">${EL_NAME[d.el.type] || ""} <b>${esc(d.el.text)}</b>${d.el.sub ? `<small> · ${esc(d.el.sub)}</small>` : ""}</span>` : ""}<span class="dl-sfx" title="${esc(sfx)}">${sfx ? "♪ " + esc(sfx) : ""}</span></span>`
      + `${d.el ? `<button class="btn small ghost dl-x" data-unlabel="${s.n}" title="Buang elemen">✕</button>` : "<span></span>"}</li>`;
  }).join("");
}

// AI sutradara: saran per scene (sc.sug). Rencana akhir (sc.dir) disusun ulang tiap ganti intensitas/tema tanpa AI lagi.
async function planDirector() {
  const p = state.project;
  const fx = projectFx();
  const fixed = fx.theme && fx.theme !== "auto" ? fx.theme : "";
  let theme = fixed;
  for (const s of p.scenes) delete s.sug;
  for (let i = 0; i < p.scenes.length; i += CONFIG.PLAN_BATCH) {
    const batch = p.scenes.slice(i, i + CONFIG.PLAN_BATCH);
    let res = null;
    try {
      res = parseJsonLoose(await callAI(directorPrompt({
        topic: p.title, scenes: batch, language: narrationLang(), theme,
        themes: THEME_IDS, moods: MOODS, sfx: ONESHOT_IDS, ambience: AMBIENCE_IDS, elements: ELEMENTS, icons: ICONS
      }), 6000));
    } catch (e) {
      console.warn("Sutradara AI gagal untuk batch ini, pakai aturan bawaan:", e);
    }
    if (!theme && res && THEME_IDS.includes(res.theme)) theme = res.theme;
    const byN = new Map(((res && res.scenes) || []).map((x) => [Number(x.n), x]));
    const fb = fallbackSuggestions(batch);
    batch.forEach((sc, k) => { sc.sug = byN.get(sc.n) || fb[k]; });
  }
  p.dirTheme = theme || guessTheme({ formatId: effectiveScriptChoice("scriptFormat"), styleCat: getStyle(p.styleId).cat, title: p.title });
  p.dirAt = Date.now();
  applyPlan();
  renderAssetList();
}

function applyPlan() {
  const p = state.project;
  const fx = projectFx();
  const r = buildPlan(p.scenes, p.scenes.map((s) => s.sug).filter(Boolean), { theme: activeTheme(), calm: calmMode(), intensity: fx.intensity || "normal", hasMatte: !!(fx.assets && state.hasMatte) });
  p.dirAmb = r.ambVol;
  saveProject();
  renderDirectorList();
}

// Dipanggil sebelum render/preview: susun rencana kalau belum ada, kembalikan id tema
async function prepareDirector() {
  const p = state.project, fx = projectFx();
  if (!fx.on) return activeTheme();
  state.hasMatte = !!(await MediaStore.get(libKey(activeTheme(), "matte")));
  if (!p.dirAt) {
    progress("renderProgress", 0, "AI sutradara menyusun efek, suara & animasi…");
    await planDirector();
  } else applyPlan();
  return activeTheme();
}

async function withFxAudio(audio, scenes) {
  const fx = projectFx();
  if (!fx.on || (!fx.sfx && !fx.loud)) return audio;
  progress("renderProgress", 0, "Mengukur volume suara…");
  const stream = fxAudioStream(audio, scenes, {
    sfx: !!fx.sfx,
    loud: !!fx.loud,
    level: Number(fx.sfxLevel || 1),
    ambVol: state.project.dirAmb ?? INTENSITY.normal.amb,
    regions: fx.sfx ? cachedDuckRegions() : []
  });
  await stream.prepare();
  return stream;
}

// Riwayat render terakhir untuk file Diagnosa, tetap ada walau halaman dimuat ulang
const RENDER_LOG_KEY = "tk2_render_log";
async function saveRenderLog(entry) {
  try {
    const got = { [RENDER_LOG_KEY]: await storageGet(RENDER_LOG_KEY) };
    await storageSet(RENDER_LOG_KEY, [...(got[RENDER_LOG_KEY] || []), entry].slice(-5));
  } catch (e) {
    console.warn("[Tuyul v2] Riwayat render tidak tersimpan:", e);
  }
}

// Render cepat 15 detik pertama (resolusi setengah) untuk cek efek, tidak disimpan ke file
async function doPreview() {
  const p = state.project;
  const { width, height } = dims();
  state.renderAbort = new AbortController();
  $("renderBtn").disabled = true;
  $("previewBtn").disabled = true;
  $("cancelRenderBtn").hidden = false;
  try {
    const fx = projectFx();
    const theme = await prepareDirector();
    const cutAt = Math.min(PREVIEW_SECONDS, p.scenes[p.scenes.length - 1].end);
    const scenes = p.scenes.filter((s) => s.start < cutAt).map((s) => ({ ...s, end: Math.min(s.end, cutAt) }));
    const full = await finalAudio(cutAt);
    const len = Math.min(full.length, Math.round(cutAt * full.sampleRate));
    const clip = new AudioBuffer({ length: len, numberOfChannels: full.numberOfChannels, sampleRate: full.sampleRate });
    for (let c = 0; c < full.numberOfChannels; c++) clip.getChannelData(c).set(full.getChannelData(c).subarray(0, len));
    const audio = await withFxAudio(clip, scenes);
    const even = (x) => Math.round(x / 4) * 2;
    const blob = await renderMp4({
      fx, theme, scenes, audio, lang: narrationLang(), assets: await loadAssets(theme),
      textCard: getStyle(p.styleId).textCard,
      width: even(width), height: even(height), fps: 30,
      subtitles: $("subsCheck").checked,
      subtitleStyle: await subForRender(),
      nextPart: nextPartNumber(),
      watermark: await wmForRender(),
      signal: state.renderAbort.signal,
      getBitmap: async (sc) => {
        const rec = await MediaStore.get(mkey(`img:${sc.n}`));
        return rec && rec.blob ? openSceneMedia(rec.blob) : null;
      },
      onProgress: (x) => progress("renderProgress", x, `Preview ${Math.round(x * 100)}%`)
    });
    const v = $("resultVideo");
    v.src = URL.createObjectURL(blob);
    v.hidden = false;
    v.play().catch(() => {});
    progress("renderProgress", 1, `Preview ${PREVIEW_SECONDS} detik siap. Belum disimpan: klik Render untuk video penuh.`);
  } catch (e) {
    console.error(e);
    progress("renderProgress", 0, e.message);
  } finally {
    $("cancelRenderBtn").hidden = true;
    $("previewBtn").disabled = false;
    renderCheck();
  }
}

// ---------------------------------------------------------------------
// Aset efek dari Canvas (BETA): stiker per project + paket cahaya/partikel/tinta per tema (dipakai ulang)
// ---------------------------------------------------------------------
const ASSET_NAME = { sticker: "Stiker", light: "Cahaya", particle: "Partikel", matte: "Pola tinta" };

function assetJobs() {
  const theme = activeTheme();
  return [
    ...plannedStickers(state.project.scenes).map((s) => ({ ...s, store: mkey(`asset:${s.key}`), label: `${ASSET_NAME.sticker}: ${s.subject}` })),
    ...LIB_KINDS.map((kind) => ({ key: kind, kind, store: libKey(theme, kind), label: `${ASSET_NAME[kind]} (tema ${(THEMES[theme] || {}).name || theme}, dipakai ulang)` }))
  ];
}

async function renderAssetList() {
  const jobs = assetJobs();
  const rows = [];
  for (const j of jobs) {
    const has = await MediaStore.get(j.store);
    const url = has ? await MediaStore.url(j.store) : "";
    const st = state.assetStatus?.[j.store] || "";
    rows.push(`<li class="as-row">${url ? `<img src="${url}" class="asset-thumb${j.kind === "light" || j.kind === "particle" ? " dark" : ""}" alt="">` : '<span class="asset-thumb empty">—</span>'}<span class="as-label">${esc(j.label)}</span><span class="as-st${has ? " ok" : ""}">${esc(st || (has ? "siap" : "belum ada"))}</span>${has ? `<button class="btn small ghost dl-x" data-asset-del="${esc(j.store)}" title="Hapus, nanti dibuat ulang">✕</button>` : ""}</li>`);
  }
  $("assetList").innerHTML = rows.join("");
  $("assetInfo").textContent = !state.project.dirAt
    ? "Susun efek dulu: stiker diambil dari elemen ikon pilihan sutradara."
    : `${jobs.length} aset. Yang sudah ada tidak dibuat ulang.`;
}

async function loadAssets(theme) {
  const fx = projectFx();
  if (!fx.on || !fx.assets) return null;
  const bmp = async (key) => {
    const r = await MediaStore.get(key);
    return r && r.blob ? createImageBitmap(r.blob).catch(() => null) : null;
  };
  const out = { stickers: {} };
  for (const s of state.project.scenes) {
    const k = s.dir && s.dir.el && s.dir.el.sticker;
    if (k && !out.stickers[k]) out.stickers[k] = await bmp(mkey(`asset:${k}`));
  }
  for (const kind of LIB_KINDS) out[kind] = await bmp(libKey(theme, kind));
  return out;
}

// Satu gambar dari Canvas di luar antrean scene (pola sama seperti foto tokoh).
// Tab yang masih sibuk mengetik prompt lain tidak dianggap gagal: coba tab Canvas lain, atau tunggu lalu ulang (maks ± 2 menit).
async function flowOnce(workers, prompt, ratio, label) {
  const matchTag = `${label} ~${projectCode()}${Date.now().toString(36).slice(-4)}`;
  const list = (Array.isArray(workers) ? workers : [workers]).filter((x) => x && x.ready);
  if (!list.length) throw new Error("Tidak ada tab Canvas yang siap.");
  let res = null, w = list[0];
  for (let attempt = 0; attempt < 24; attempt++) {
    w = list[attempt % list.length];
    await netWatchStart(w.tabId);
    res = await submitPrompt(w.tabId, {
      prompt, model: $("imageModel").value, modelLabel: modelLabel(), ratio,
      references: [], manageReferences: true, flowConfig: state.remoteFlow, cooldownMs: CONFIG.CLICK_GAP_MS
    });
    if (res.ok || !/masih memproses/i.test(res.message || "")) break;
    netWatchStop(w.tabId);
    if (attempt % list.length === list.length - 1) {
      toast("Canvas masih sibuk…", "Menunggu kiriman sebelumnya selesai, lalu dicoba lagi otomatis.");
      await sleep(5000);
    }
  }
  try {
    if (!res.ok) throw new Error(/masih memproses/i.test(res.message || "") ? "Tab Canvas sibuk terus. Refresh tab Canvas lalu klik Buat aset lagi." : res.message || "Prompt tidak terkirim ke Canvas.");
    const t0 = Date.now();
    let blob = null;
    while (!blob && Date.now() - t0 < CONFIG.IMAGE_TIMEOUT_MS) {
      await sleep(CONFIG.POLL_MS);
      const net = await netGet(matchTag);
      const r = net ? { status: "done", items: [net] } : await pollResult(w.tabId, { baselineId: res.baselineId, matchTag, matchTitle: "", flowConfig: state.remoteFlow });
      if (r && r.status === "done") blob = await fetchResultBlob(w.tabId, r.items && r.items[0]);
      else if (r && (r.status === "failed" || r.status === "throttled")) throw new Error(r.message || "Canvas gagal membuat gambar.");
    }
    releaseBaseline(w.tabId, res.baselineId);
    if (!blob) throw new Error("Waktu tunggu habis.");
    return blob;
  } finally {
    netWatchStop(w.tabId);
  }
}

async function generateAssets() {
  const p = state.project;
  if (state.running) return toastDone("Antrean gambar sedang jalan", "Tunggu selesai dulu, baru buat aset.");
  if (!p.dirAt) await planDirector();
  if (!(await refreshWorkers())) return toastDone("Gemini Canvas belum siap", "Klik Buka Canvas, lalu tunggu app tampil.", 6000);
  const theme = activeTheme();
  const todo = [];
  for (const j of assetJobs()) if (!(await MediaStore.get(j.store))) todo.push(j);
  if (!todo.length) return toastDone("Semua aset sudah ada", "Hapus (✕) aset yang mau dibuat ulang.");
  state.running = true;
  state.assetStatus = {};
  let made = 0;
  let stopError = null;
  const makeAsset = async (j) => {
    // 2 kali coba: hasil Canvas kadang tidak bisa dibersihkan (latar tidak polos / terlalu terang)
    for (let attempt = 0; attempt < 2 && !stopError; attempt++) {
      state.assetStatus[j.store] = attempt ? "ulang: latar kurang polos…" : "dibuat di Canvas…";
      renderAssetList();
      try {
        const ratio = j.kind === "sticker" ? "1:1" : p.ratio;
        const blob = await flowOnce(state.workers, assetPrompt(j.kind, { theme, subject: j.subject, styleId: p.styleId, ratio }), ratio, `Aset ${j.kind}`);
        const res = await processAsset(j.kind, blob);
        if (!res.ok && attempt === 0) continue;
        await MediaStore.put(j.store, res.blob);
        state.assetStatus[j.store] = res.ok ? "siap" : "siap (cek tepinya)";
        made++;
        toast(`Membuat aset ${made}/${todo.length}`, j.label);
        break;
      } catch (e) {
        state.assetStatus[j.store] = `gagal: ${e.message}`;
        if (/unusual|throttl/i.test(e.message)) stopError = e;
      }
      await sleep(CONFIG.CLICK_GAP_MS || 4000);
    }
    renderAssetList();
  };
  try {
    const waiting = [...todo];
    toast(`Membuat ${todo.length} aset`, `${Math.min(CONFIG.ASSET_PARALLEL, todo.length)} dibuat sekaligus.`);
    await Promise.all([...Array(CONFIG.ASSET_PARALLEL)].map(async () => {
      while (waiting.length && !stopError) await makeAsset(waiting.shift());
    }));
    if (stopError) throw stopError;
    toastDone("Aset efek siap", `${made}/${todo.length} aset dibuat. Coba Preview 15 detik.`, 5000);
  } catch (e) {
    toastDone("Pembuatan aset berhenti", e.message, 7000);
  } finally {
    state.running = false;
    renderAssetList();
    if (p.dirAt) { state.hasMatte = !!(await MediaStore.get(libKey(theme, "matte"))); applyPlan(); }
  }
}

// ---------------------------------------------------------------------
// Step 4: musik latar
// ---------------------------------------------------------------------
async function loadMusic(file) {
  toast("Membaca lagu…", file.name);
  try {
    stopMusicPreview();
    state.music = await decodeFile(file);
    await MediaStore.put(mkey("music"), file);
    state.project.music.name = file.name;
    saveProject();
    renderMusicUI();
    toastDone("Lagu siap", `${fmtTime(state.music.duration)}${state.clean && state.music.duration < state.clean.duration ? ", diulang otomatis sampai video selesai" : ""}.`);
  } catch (e) {
    console.error(e);
    toastDone("Lagu tidak bisa dibaca", "Coba file MP3 atau WAV lain.");
  }
}

async function restoreMusic() {
  if (!state.project.music.name) return;
  const rec = await MediaStore.get(mkey("music"));
  if (!rec || !rec.blob) return;
  try {
    state.music = await decodeFile(rec.blob);
  } catch (e) {
    console.warn("Lagu tersimpan tidak bisa dibaca:", e);
  }
}

async function removeMusic() {
  stopMusicPreview();
  await MediaStore.remove(mkey("music"));
  state.music = null;
  state.project.music.name = "";
  saveProject();
  renderMusicUI();
}

function renderMusicUI() {
  const m = state.project.music;
  $("musicVol").value = m.volume;
  $("musicVolLabel").textContent = `${m.volume}%`;
  $("musicDuck").checked = m.duck;
  if (m.prompt && !$("musicPromptOut").value) $("musicPromptOut").value = m.prompt;
  $("musicPromptCopy").disabled = !$("musicPromptOut").value.trim();
  const has = !!state.music;
  $("musicPreviewBtn").disabled = !has || !state.clean;
  $("musicRemoveBtn").disabled = !has;
  if (!has) {
    $("musicInfo").textContent = "MP3, WAV, M4A. Tarik ke sini atau klik.";
    return;
  }
  const vid = state.clean ? state.clean.duration : 0;
  const loops = vid > state.music.duration ? ` · diulang ± ${Math.ceil(vid / state.music.duration)}× sampai ${fmtTime(vid)}` : "";
  $("musicInfo").textContent = `${m.name} · ${fmtTime(state.music.duration)}${loops}`;
}

// Deteksi bicara untuk ducking cukup sekali per buffer narasi
function cachedDuckRegions() {
  if (state.duckFor !== state.clean) {
    state.duckFor = state.clean;
    state.duckRegions = duckRegions(state.clean);
  }
  return state.duckRegions;
}

async function finalAudio(seconds = null) {
  const m = state.project.music;
  if (!state.music || m.volume <= 0) return state.clean;
  return mixMusic(state.clean, state.music, { volume: m.volume / 100, duck: m.duck, regions: m.duck ? cachedDuckRegions() : null, seconds });
}

function stopMusicPreview() {
  if (state.previewSrc) {
    const ctx = state.previewCtx;
    state.previewSrc = null;
    ctx.close();
  }
  $("musicPreviewBtn").textContent = "▶ Dengar 20 detik";
}

async function previewMusic() {
  if (state.previewSrc) return stopMusicPreview();
  $("musicPreviewBtn").disabled = true;
  try {
    const buf = await finalAudio(20);
    const ctx = new AudioContext();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.onended = () => { if (state.previewSrc === src) stopMusicPreview(); };
    Object.assign(state, { previewCtx: ctx, previewSrc: src });
    src.start();
    $("musicPreviewBtn").textContent = "■ Stop";
  } catch (e) {
    console.error(e);
    toastDone("Preview gagal", e.message);
  } finally {
    $("musicPreviewBtn").disabled = false;
  }
}

async function makeMusicPrompt() {
  const p = state.project;
  const args = { title: p.title, formatId: effectiveScriptChoice("scriptFormat"), styleId: p.styleId, narration: p.scenes.map((s) => s.text).join(" ") || $("scriptOut").value };
  const btn = $("musicPromptBtn");
  btn.disabled = true;
  toast("Menyusun prompt backsound…", "Menyesuaikan dengan judul dan narasi.");
  let text;
  try {
    text = (await callAI(musicPromptRequest(args), 1500)).replace(/^["'`\s]+|["'`\s]+$/g, "");
    toastDone("Prompt siap", "Salin lalu tempel ke flowmusic.app.");
  } catch (e) {
    console.warn("Prompt musik AI gagal, pakai templat:", e);
    text = musicPromptFallback(args);
    toastDone("Prompt dari templat", "AI sedang gagal, prompt dibuat dari format konten.");
  } finally {
    btn.disabled = false;
  }
  $("musicPromptOut").value = text;
  p.music.prompt = text;
  saveProject();
  renderMusicUI();
}

function exportSrt() {
  const t = (s) => {
    const ms = Math.round(s * 1000);
    const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
    const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
    const se = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
    return `${h}:${m}:${se},${String(ms % 1000).padStart(3, "0")}`;
  };
  const srt = state.project.scenes.map((s, i) => `${i + 1}\n${t(s.start)} --> ${t(s.end)}\n${s.text}\n`).join("\n");
  download(new Blob([srt], { type: "text/plain" }), `${slug(state.project.title)}.srt`);
}

// ---------------------------------------------------------------------
// Event
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
// Asisten chat: ngobrol → brief disetujui → langkah 1 terisi → naskah ditulis otomatis
// Obrolan tersimpan per project (state.project.assistant), jadi ikut terbuka lagi dari Riwayat.
// ---------------------------------------------------------------------
const AST_GREETING = "Halo! Aku Asisten Tukang Ngonten. Mau bikin video, tanya cara biar monet, atau konsul niche channel kamu? Tanya apa aja.\nPunya foto produk affiliate atau wajah tokoh? Kirim lewat tombol 📎, nanti aku lihat dulu lalu aku atur semua settingannya.";
const AST_STARTERS = ["Bikin video dari foto produk", "Cara biar cepat monet", "Konsul niche channel aku", "Fakta unik buat Shorts"];
let astPending = []; // foto yang dipilih tapi belum dikirim
const AST_OPEN_KEY = "tk2_ast_open";
let astBusy = false;

function astData() {
  const p = state.project;
  if (!p.assistant || !Array.isArray(p.assistant.messages)) p.assistant = { messages: [] };
  return p.assistant;
}

// Teks chat: aman dari HTML, **tebal** dan baris baru dipertahankan
const astText = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");

function astBriefHtml(m, i, live) {
  const b = m.brief;
  const r = briefRows(b);
  const alts = b.altTitles.length ? `<div class="ast-alts"><small>Judul lain (klik untuk tukar):</small>${b.altTitles.map((t, k) => `<button type="button" class="ast-alt" data-ast="alt" data-i="${i}" data-k="${k}"${live ? "" : " disabled"}>${esc(t)}</button>`).join("")}</div>` : "";
  const facts = [["Format", r.format], ["Narasi", r.narration], ["Durasi", r.duration], ["Rasio", r.ratio], ["Bahasa", r.lang]];
  if (b.character) facts.push(["Tokoh", b.character]);
  const shots = numberPhotos(astData().messages);
  const usedPhotos = (b.photos || []).filter((p) => p.use !== "skip");
  const photoRow = usedPhotos.length ? `<div class="ast-brief-photos"><small>Foto yang dipasang</small>${usedPhotos.map((p) => {
    const src = (shots.find((x) => x.n === p.n) || {}).src;
    return `<span class="ast-brief-photo">${src ? `<img src="${esc(src)}" alt="">` : ""}<b>${esc(p.name)}</b><em>${p.use === "product" ? "Produk" : "Tokoh"}</em></span>`;
  }).join("")}</div>` : "";
  const points = b.points.length ? `<ol class="ast-points">${b.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>` : "";
  const state_ = m.approved ? `<p class="ast-brief-done">✓ Disetujui</p>` : !live ? `<p class="ast-brief-old">Diganti usulan yang lebih baru</p>` : `
    <div class="ast-brief-actions">
      <button type="button" class="btn primary" data-ast="approve" data-i="${i}"${astBusy ? " disabled" : ""}>✅ Setuju, buatkan sekarang</button>
      <button type="button" class="btn ghost" data-ast="edit">✏️ Ubah dulu</button>
    </div>`;
  return `<div class="ast-brief${live ? " live" : ""}">
    <div class="ast-brief-head">📋 Rencana video</div>
    <b class="ast-brief-title">${esc(b.title)}</b>
    ${alts}
    <div class="ast-style"><img src="icons/styles/${esc(b.styleId)}.jpg" alt=""><span><small>Gaya visual</small><b>${esc(r.style)}</b></span></div>
    <dl class="ast-facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
    ${photoRow}
    ${b.angle ? `<p><small>Sudut cerita</small>${esc(b.angle)}</p>` : ""}
    ${b.hook ? `<p><small>Kalimat pembuka</small>“${esc(b.hook)}”</p>` : ""}
    ${points}
    ${b.reason ? `<p class="ast-reason">${esc(b.reason)}</p>` : ""}
    ${state_}
  </div>`;
}

function renderChat() {
  const a = astData();
  const msgs = a.messages;
  const lastBrief = msgs.map((m, i) => (m.brief ? i : -1)).filter((i) => i >= 0).pop();
  const html = [`<div class="ast-msg ai"><div class="ast-bubble">${astText(AST_GREETING)}</div></div>`];
  msgs.forEach((m, i) => {
    if (m.role === "user") {
      const pics = Array.isArray(m.images) && m.images.length ? `<div class="ast-pics">${m.images.map((src) => `<img src="${esc(src)}" alt="Foto">`).join("")}</div>` : "";
      return html.push(`<div class="ast-msg user">${pics}${m.text ? `<div class="ast-bubble">${astText(m.text)}</div>` : ""}</div>`);
    }
    if (m.role === "build") {
      return html.push(`<div class="ast-msg ai"><ul class="ast-steps">${m.steps.map((s) => `<li data-s="${s.s}">${esc(s.t)}</li>`).join("")}</ul></div>`);
    }
    let extra = "";
    if (m.copy) extra += `<div class="ast-copy"><pre>${esc(m.copy)}</pre><button type="button" class="ast-chip strong" data-ast="copy" data-i="${i}">📋 Salin</button></div>`;
    if (m.brief) extra += astBriefHtml(m, i, i === lastBrief && !m.approved);
    if (m.error && m.retry && i === msgs.length - 1) extra += `<div class="ast-chips"><button type="button" class="ast-chip" data-ast="retry">↻ Kirim ulang</button></div>`;
    if (m.error && m.retryBuild != null && i === msgs.length - 1) extra += `<div class="ast-chips"><button type="button" class="ast-chip" data-ast="rebuild" data-i="${m.retryBuild}">↻ Coba tulis naskah lagi</button></div>`;
    if (m.next) {
      extra += `<div class="ast-chips">
        <button type="button" class="ast-chip strong" data-ast="show-script">📄 Lihat naskah</button>
        <button type="button" class="ast-chip" data-ast="copy-script">Salin naskah</button>
        <a class="ast-chip" href="https://aistudio.google.com/generate-speech" target="_blank" rel="noopener">🎙️ Buka AI Studio</a>
      </div>`;
    }
    html.push(`<div class="ast-msg ai${m.error ? " err" : ""}">${m.text ? `<div class="ast-bubble">${astText(m.text)}</div>` : ""}${extra}</div>`);
  });
  const last = msgs[msgs.length - 1];
  const chips = !msgs.length ? AST_STARTERS : last && last.role === "ai" && !last.brief && !last.next && !last.error ? last.chips || [] : [];
  if (!astBusy && chips.length) html.push(`<div class="ast-chips">${chips.map((c) => `<button type="button" class="ast-chip" data-ast="chip">${esc(c)}</button>`).join("")}</div>`);
  if (astBusy) html.push(`<div class="ast-msg ai"><div class="ast-bubble ast-typing"><i></i><i></i><i></i></div></div>`);
  const log = $("astLog");
  log.innerHTML = html.join("");
  log.scrollTop = log.scrollHeight;
  $("astSendBtn").disabled = astBusy;
  $("astInput").disabled = astBusy;
  $("astAttachBtn").disabled = astBusy || astPending.length >= PHOTO_MAX_PER_MESSAGE;
  renderAstPending();
  $("astStatus").textContent = astBusy ? (last && last.images && last.images.length ? "Lagi lihat fotonya…" : "Lagi mikir…") : lastBrief != null && !msgs[lastBrief].approved ? "Cek rencana, lalu klik Setuju" : "Tanya apa aja, atau minta dibuatkan video";
}

function openAssistant(open = true) {
  $("astPanel").hidden = !open;
  $("astFab").hidden = open;
  $("astFab").setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("ast-open", open);
  storageSet(AST_OPEN_KEY, open);
  if (open) {
    renderChat();
    if (!astBusy) setTimeout(() => $("astInput").focus(), 50);
  }
}

// Foto lampiran: tampil kecil di atas kotak ketik sebelum dikirim
function renderAstPending() {
  const box = $("astPending");
  box.hidden = !astPending.length;
  box.innerHTML = astPending.map((src, i) => `<span class="ast-pend"><img src="${esc(src)}" alt=""><button type="button" data-ast-pend="${i}" aria-label="Hapus foto">×</button></span>`).join("");
}

async function astAddPhotos(files) {
  const list = [...(files || [])].filter((f) => /^image\//.test(f.type));
  if (!list.length) return;
  for (const f of list) {
    if (astPending.length >= PHOTO_MAX_PER_MESSAGE) {
      toastDone("Maksimal 3 foto sekali kirim", "Kirim dulu, lalu tambah foto lagi.");
      break;
    }
    try { astPending.push(await toRefDataUrl(f, HERO_PHOTO_PX)); } catch (e) { toastDone("Foto tidak terbaca", "Pakai file JPG atau PNG."); }
  }
  renderChat();
  $("astInput").focus();
}

// Ringkasan project yang terbuka untuk asisten: dari sini dia tahu kapan cukup "ubah" tanpa menulis naskah lagi
function astProjectInfo() {
  const p = state.project;
  const img = p.scenes.filter((s) => s.kind !== "text");
  return {
    title: p.title || "",
    hasScript: !!(p.script || "").trim(),
    hasAudio: !!p.audioName,
    scenes: img.length,
    images: img.filter((s) => state.media[s.n]).length,
    styleId: p.styleId,
    ratio: p.ratio,
    heroes: (p.heroes || []).filter((h) => h.ref).length
  };
}

// Revisi tampilan project yang sedang terbuka: naskah dan audio tidak disentuh, gambar dikirim ulang ke Canvas
async function astApplyEdit(i) {
  const a = astData();
  const m = a.messages[i];
  const e = m && m.edit;
  if (!e || m.applied) return;
  m.applied = true;
  const p = state.project;
  const step = { role: "build", steps: [] };
  a.messages.push(step);
  const mark = (t, s = "ok") => { step.steps.push({ t, s }); renderChat(); };
  if (e.title) {
    setTitle(e.title);
    mark(`Judul: ${e.title}`);
  }
  if (e.styleId) {
    p.styleId = e.styleId;
    styleCat = "Semua";
    renderStyles();
    mark(`Gaya visual: ${getStyle(e.styleId).name}`);
  }
  if (e.ratio) {
    p.ratio = $("ratioSelect").value = e.ratio;
    mark(`Rasio: ${e.ratio}`);
  }
  const heroes = briefHeroes(e, a.messages);
  if (heroes.length) {
    p.heroes = heroes.map((h) => ({ name: h.name, role: h.role, ref: h.ref, look: h.look, sheet: false }));
    renderHeroes();
    mark(`Foto tokoh/produk diganti: ${heroes.map((h) => h.name).join(", ")}`);
  }
  if ((p.script || "").trim() || p.audioName) mark("Naskah dan audio tetap, tidak diubah");
  saveProject();
  const scenes = p.scenes.filter((s) => s.kind !== "text");
  if (e.regenerate && scenes.length) {
    if (state.running) {
      mark("Antrean gambar lain masih jalan. Klik Stop, lalu minta lagi", "bad");
      m.applied = false;
      saveProject();
      return;
    }
    // Prompt disusun ulang dengan gaya/tokoh baru. Prompt yang diedit manual tidak disentuh.
    for (const sc of scenes) if (sc.visual && !sc.customPrompt) sc.prompt = buildImagePrompt(sc, p);
    const manual = scenes.filter((s) => s.customPrompt).length;
    mark(`${scenes.length} gambar + thumbnail dikirim ulang ke Canvas${manual ? ` (${manual} prompt yang kamu edit manual tetap dipakai)` : ""}. Gambar lama tetap ada sampai yang baru jadi.`);
    saveProject();
    goStep(3);
    runQueue([thumbScene(), ...scenes]);
  } else if (e.regenerate) {
    mark("Scene belum dibuat. Gaya baru otomatis dipakai saat gambar dibuat di langkah 3.");
  }
  saveProject();
  renderChat();
}

async function astSend(text, images = []) {
  text = String(text || "").trim();
  images = (images || []).slice(0, PHOTO_MAX_PER_MESSAGE);
  if ((!text && !images.length) || astBusy) return;
  const a = astData();
  a.messages.push({ role: "user", text: text.slice(0, 2000), ...(images.length ? { images } : {}) });
  let editAt = null;
  astBusy = true;
  saveProject();
  renderChat();
  try {
    const photos = photosToSend(a.messages);
    // Foto hanya bisa dilihat lewat app Canvas versi baru. Kalau tidak bisa, asisten diberi tahu supaya bertanya isinya.
    const canSee = photos.length ? await canvasCanSee().catch(() => false) : false;
    const projectInfo = astProjectInfo();
    const prompt = assistantPrompt({ messages: a.messages, project: state.project, canSee, projectInfo });
    const opts = canSee ? { images: photos.map((p) => p.src), blindPrompt: assistantPrompt({ messages: a.messages, project: state.project, canSee: false, projectInfo }) } : {};
    const raw = await callAI(prompt, 4000, opts);
    let out;
    try { out = parseJsonLoose(raw); } catch (e) { out = { reply: raw }; }
    const r = normalizeReply(out, state.project.lang, numberPhotos(a.messages).length);
    if (!r.reply && !r.brief) throw new Error("Jawaban asisten kosong.");
    a.messages.push({ role: "ai", mode: r.mode, text: r.reply, ...(r.copy ? { copy: r.copy } : {}), ...(r.edit ? { edit: r.edit } : {}), chips: r.chips, brief: r.brief });
    if (r.edit) editAt = a.messages.length - 1;
  } catch (e) {
    console.warn("[Asisten]", e);
    a.messages.push({ role: "ai", text: "Maaf, aku belum bisa jawab barusan. Pastikan tab Canvas terbuka dan akun Google sudah masuk, lalu kirim ulang.", error: true, retry: text, retryImages: images.length ? images : undefined });
  } finally {
    astBusy = false;
    saveProject();
    renderChat();
  }
  if (editAt != null) await astApplyEdit(editAt);
}

// Project yang sudah punya naskah, audio, atau gambar tidak ditimpa: brief dikerjakan di project baru, yang lama tetap di Riwayat
function astNeedsNewProject() {
  const p = state.project;
  return !!(p.audioName || p.scenes.length || p.series || Object.keys(state.media).length || (p.script || "").trim());
}

async function astApprove(i) {
  const a = astData();
  const m = a.messages[i];
  if (!m || !m.brief || astBusy) return;
  if (state.running) return toastDone("Antrean masih berjalan", "Klik Stop dulu sebelum membuat video baru.");
  if (seriesBusy) return toastDone("Series masih ditulis", "Tunggu selesai atau klik Hentikan dulu.");
  m.approved = true;
  if (astNeedsNewProject()) {
    const old = state.project;
    await persistProject();
    const p = emptyProject();
    for (const k of ["heroes", "sceneLen", "textRatio", "subs", "cut", "fx"]) if (old[k] !== undefined) p[k] = old[k];
    p.heroes = [];
    p.assistant = { messages: JSON.parse(JSON.stringify(a.messages)), pending: i };
    await storageSet(projKey(p.id), p);
    await storageSet(KEYS.current, p.id);
    await storageSet(AST_OPEN_KEY, true);
    netClear();
    location.reload();
    return;
  }
  await astBuild(i);
}

async function astBuild(i) {
  const a = astData();
  const b = a.messages[i] && a.messages[i].brief;
  delete a.pending;
  if (!b) return;
  const p = state.project;
  const rows = briefRows(b);
  const step = { role: "build", steps: [] };
  a.messages.push(step);
  astBusy = true;
  const mark = (t, s = "ok") => { step.steps.push({ t, s }); renderChat(); };
  try {
    setScriptMode(false);
    setTitle(b.title);
    mark(`Judul: ${b.title}`);
    p.styleId = b.styleId;
    styleCat = "Semua";
    renderStyles();
    mark(`Gaya visual: ${rows.style}`);
    p.scriptRecommendation = { title: b.title, formatId: b.formatId, narrationId: b.narrationId };
    if (isDialogFormat(b.formatId)) {
      $("scriptFormat").value = b.formatId;
      $("scriptNarration").value = b.narrationId;
    }
    updateAutoScriptLabels();
    $("scriptMinutes").value = String(b.minutes);
    p.ratio = $("ratioSelect").value = b.ratio;
    p.lang = $("scriptLang").value = $("langSelect").value = b.lang;
    if (b.minutes <= 1) {
      // Setelan Shorts tanpa mengganti gaya narasi pilihan asisten
      $("sceneLen").value = "2";
      $("textRatio").value = "0.1";
      $("subsCheck").checked = true;
      Object.assign(p, { sceneLen: "2", textRatio: "0.1", subs: true });
    }
    mark(`Format: ${rows.format} · ${rows.narration} · ${rows.duration} · ${rows.ratio.split(" ")[0]}`);
    const fromPhotos = briefHeroes(b, a.messages);
    if (fromPhotos.length) {
      // Foto dari chat menggantikan tokoh lama supaya naskah dan gambar mengikuti foto yang baru dikirim
      p.heroes = fromPhotos.map((h) => ({ name: h.name, role: h.role, ref: h.ref, look: h.look, sheet: false }));
      renderHeroes();
      const prod = fromPhotos.filter((h) => /^produk/.test(h.role)).length;
      mark(`Foto dipasang: ${[prod ? `${prod} produk` : "", fromPhotos.length - prod ? `${fromPhotos.length - prod} tokoh` : ""].filter(Boolean).join(" + ")}`);
    } else if (b.character && !(p.heroes || []).length) {
      p.character = $("characterInput").value = b.character;
      mark("Ciri tokoh utama diisi");
    }
    p.briefTitle = b.title;
    p.briefNotes = briefNotes(b);
    renderCast();
    updateScriptEstimate();
    updateStudioBox();
    updateSubFontNote();
    saveProject();
    const own = b.keepScript ? userScriptText(a.messages) : "";
    if (own) {
      // Naskah dari pengguna: tidak ditulis ulang, cuma dipasang di kotak naskah
      const text = cleanExpressionTags(own).trim();
      state.project.script = text;
      state.project.scriptTitle = b.title;
      saveProject();
      applyScriptToForm(text);
      mark("Naskah kamu dipakai apa adanya");
    } else {
      step.steps.push({ t: b.minutes > 8 ? `Menulis naskah ${b.minutes} menit per bagian…` : "Menulis naskah…", s: "run" });
      renderChat();
      $("scriptOut").classList.add("writing");
      let ok = false;
      try { ok = await writeScript(); } finally { $("scriptOut").classList.remove("writing"); }
      step.steps.pop();
      if (!ok) throw new Error("naskah");
    }
    const words = splitWords(stripExpressionTags(state.project.script || "")).length;
    mark(`Naskah jadi: ± ${words.toLocaleString("id-ID")} kata`);
    a.messages.push({
      role: "ai",
      next: true,
      text: `Beres, semua sudah terisi di langkah 1. Berikutnya ubah naskah jadi suara di **Google AI Studio**, lalu upload suaranya di kotak **Upload suara**.${isDialogFormat(b.formatId) ? " Ini naskah drama 2 suara, ikuti petunjuk Speaker 1 dan Speaker 2 di bawah naskah." : ""}`
    });
    celebrate($("astLog"));
  } catch (e) {
    if (step.steps.length && step.steps[step.steps.length - 1].s === "run") step.steps.pop();
    mark("Naskah gagal ditulis", "bad");
    a.messages.push({ role: "ai", error: true, retryBuild: i, text: "Naskahnya belum berhasil ditulis. Judul, gaya, dan format sudah terisi. Cek tab Canvas, lalu coba lagi." });
  } finally {
    astBusy = false;
    saveProject();
    renderChat();
  }
}

function bindAssistant() {
  $("astFab").onclick = () => openAssistant(true);
  $("astStartBtn").onclick = () => openAssistant(true);
  // Tuyul Gerak: halaman sendiri di tab penuh, memakai login dan tab Canvas yang sama dengan Tuyul
  $("sugihStartBtn").onclick = () => window.open("sugih/render.html", "_blank", "noopener");
  $("astCloseBtn").onclick = () => openAssistant(false);
  $("astResetBtn").onclick = () => {
    if (astBusy) return;
    const a = astData();
    if (a.messages.length && !confirm("Mulai obrolan baru? Obrolan ini dihapus, isi project tidak berubah.")) return;
    a.messages = [];
    astPending = [];
    saveProject();
    renderChat();
    $("astInput").focus();
  };
  $("astForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("astInput").value;
    if ((!text.trim() && !astPending.length) || astBusy) return;
    const images = astPending;
    astPending = [];
    $("astInput").value = "";
    astSend(text, images);
  });
  $("astAttachBtn").onclick = () => $("astPhotoInput").click();
  $("astPhotoInput").addEventListener("change", (e) => {
    const files = [...e.target.files];
    e.target.value = "";
    astAddPhotos(files);
  });
  $("astInput").addEventListener("paste", (e) => {
    const files = [...(e.clipboardData?.files || [])].filter((f) => /^image\//.test(f.type));
    if (!files.length) return;
    e.preventDefault();
    astAddPhotos(files);
  });
  $("astPending").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ast-pend]");
    if (!b) return;
    astPending.splice(Number(b.dataset.astPend), 1);
    renderChat();
  });
  $("astInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      $("astForm").requestSubmit();
    }
  });
  $("astLog").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ast]");
    if (!b || b.disabled) return;
    const a = astData();
    const act = b.dataset.ast;
    if (act === "chip") {
      // Chip foto produk: langsung buka pemilih foto
      if (/foto produk/i.test(b.textContent) && !numberPhotos(a.messages).length && !astPending.length) {
        $("astInput").value = b.textContent;
        $("astPhotoInput").click();
        return;
      }
      astSend(b.textContent);
    }
    if (act === "approve") astApprove(Number(b.dataset.i));
    if (act === "rebuild") {
      a.messages.pop();
      astBuild(Number(b.dataset.i));
    }
    if (act === "edit") {
      $("astInput").placeholder = "Mau diubah bagian mana? Misal: durasinya 1 menit aja, gayanya anime";
      $("astInput").focus();
    }
    if (act === "alt") {
      const brief = a.messages[Number(b.dataset.i)].brief;
      const k = Number(b.dataset.k);
      [brief.title, brief.altTitles[k]] = [brief.altTitles[k], brief.title];
      saveProject();
      renderChat();
    }
    if (act === "retry") {
      const last = a.messages.pop();
      if (a.messages[a.messages.length - 1]?.role === "user") a.messages.pop();
      astSend(last.retry, last.retryImages || []);
    }
    if (act === "show-script") {
      goStep(1);
      if (document.body.classList.contains("in-panel")) openAssistant(false);
      $("scriptOut").scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (act === "copy") {
      const m = a.messages[Number(b.dataset.i)];
      if (m && m.copy) navigator.clipboard.writeText(m.copy).then(() => toastDone("Tersalin", "Tinggal tempel di tempat tujuan."));
    }
    if (act === "copy-script") {
      const text = cleanExpressionTags($("scriptOut").value);
      navigator.clipboard.writeText(text).then(() => toastDone("Naskah disalin", "Tempel ke Google AI Studio."));
    }
  });
}

// Dipanggil di akhir boot: lanjutkan brief yang disetujui sebelum project baru dibuat
async function initAssistant() {
  const a = astData();
  const wasOpen = await storageGet(AST_OPEN_KEY);
  if (a.pending != null) {
    openAssistant(true);
    astBuild(a.pending);
    return;
  }
  if (wasOpen) openAssistant(true);
}

function bind() {
  bindAssistant();
  $("stepper").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-step]");
    if (b && canOpen(Number(b.dataset.step))) goStep(Number(b.dataset.step));
  });
  $("projectTitle").addEventListener("input", (e) => {
    state.project.title = e.target.value;
    updateAutoScriptLabels();
    $("developTitleBtn").disabled = !e.target.value.trim();
    saveProject();
  });
  $("ideaCats").addEventListener("change", (e) => {
    ideaCat = Number(e.target.value);
    renderIdeas();
  });
  $("ideaChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-idea]");
    if (b) applyIdea(IDEA_CATS[Number(b.dataset.cat)], b.dataset.idea);
  });
  $("randomIdeaBtn").onclick = () => {
    const btn = $("randomIdeaBtn");
    btn.classList.remove("rolling");
    void btn.offsetWidth;
    btn.classList.add("rolling");
    const cat = ideaCat >= 0 ? IDEA_CATS[ideaCat] : IDEA_CATS[Math.floor(Math.random() * IDEA_CATS.length)];
    const pool = cat.titles.filter((t) => t !== $("projectTitle").value);
    applyIdea(cat, pool[Math.floor(Math.random() * pool.length)]);
  };
  $("developTitleBtn").onclick = developTitle;
  $("titleResults").addEventListener("click", (e) => {
    const b = e.target.closest("[data-title]");
    if (!b) return;
    setTitle(b.dataset.title);
    updateAutoScriptLabels();
    $("titleResults").hidden = true;
  });
  $("newProjectBtn").onclick = () => state.running ? toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum membuat proyek baru.") : showProjectStart();
  $("projectStartContinue").onclick = enterWorkspace;
  $("projectStartPick").onclick = async () => {
    if (!window.showDirectoryPicker) { $("projectStartFeedback").textContent = 'Buka aplikasi di Chrome atau Edge untuk memilih folder.'; return; }
    try {
      startHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      $("projectStartLocation").textContent = startHandle.name;
      $("projectStartFeedback").textContent = '';
    } catch (error) { if (error.name !== 'AbortError') $("projectStartFeedback").textContent = error.message; }
  };
  $("projectStartForm").onsubmit = async event => {
    event.preventDefault();
    const title = $("projectStartName").value.trim();
    if (!title) { $("projectStartFeedback").textContent = 'Masukkan nama proyek.'; return; }
    if (!startHandle) { $("projectStartFeedback").textContent = 'Pilih folder penyimpanan terlebih dahulu.'; return; }
    $("projectStartFields").disabled = true;
    $("projectStartFeedback").textContent = 'Menyiapkan folder proyek…';
    let id, committed = false;
    try {
      await persistProject();
      await flushProjectFolder();
      const project = emptyProject();
      id = project.id = `p_${crypto.randomUUID()}`;
      project.title = title;
      await storageSet(projKey(id), project);
      const folder = await createProjectDirectory(startHandle, title);
      await syncProjectFolder(folder, project, MediaStore, id);
      await setProjectDestination(id, { handle: folder, sourceId: id, sourceOwner: id });
      await storageSet(KEYS.current, id);
      committed = true;
      netClear();
      reloadWorkspace();
    } catch (error) {
      if (id && !committed) await storageRemove(projKey(id)).catch(() => {});
      $("projectStartFeedback").textContent = `Proyek belum dibuka: ${error.message}`;
      $("projectStartFields").disabled = false;
    }
  };
  async function registerImportedProject(imported, destination = null) {
    const id = imported.id;
    try {
      await flushProjectFolder();
      if (destination) await setProjectDestination(id, destination);
      await storageSet(projKey(id), imported);
      const list = (await storageGet(KEYS.projects)) || [];
      list.unshift({ id, title: imported.title || 'Tanpa judul', updatedAt: Date.now(), createdAt: imported.createdAt || Date.now(), scenes: imported.scenes.length, images: 0, imageScenes: imported.scenes.filter(s => s.kind !== 'text').length, duration: imported.origDuration || 0, styleId: imported.styleId, ratio: imported.ratio, thumbN: null });
      await storageSet(KEYS.projects, list);
      await storageSet(KEYS.current, id);
    } catch (error) {
      await Promise.allSettled((await MediaStore.keys(`${id}:`)).map(key => MediaStore.remove(key)));
      await storageRemove(projKey(id)).catch(() => {});
      const list = await storageGet(KEYS.projects).catch(() => null);
      if (list) await storageSet(KEYS.projects, list.filter(entry => entry.id !== id)).catch(() => {});
      throw error;
    }
    reloadWorkspace();
  }
  $("saveBtn").onclick = async () => {
    if (state.running) return toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum menyimpan proyek.");
    if (folderWriting) return toastDone("Proyek sedang disimpan", "Tunggu penyimpanan selesai.");
    if (!window.showDirectoryPicker) return toastDone("Pemilihan folder tidak tersedia", "Buka aplikasi di Chrome atau Edge.", 7000);
    try {
      let destination = folderDestination?.id === state.project.id ? folderDestination : null;
      if (destination && await destination.handle.queryPermission({ mode: 'readwrite' }) !== 'granted' && await destination.handle.requestPermission({ mode: 'readwrite' }) !== 'granted') throw new Error('Izin menulis folder belum diberikan.');
      if (!destination) {
        const parent = await window.showDirectoryPicker({ mode: 'readwrite' });
        const handle = await createProjectDirectory(parent, state.project.title);
        destination = { id: state.project.id, handle, sourceId: state.project.id, sourceOwner: state.project.id };
        await setProjectDestination(state.project.id, { handle, sourceId: state.project.id, sourceOwner: state.project.id });
        folderDestination = destination;
      }
      folderWriting = true;
      await persistProject();
      const revision = folderRevision;
      toast("Menyimpan proyek…", "Naskah dan media disimpan ke folder masing-masing.");
      await syncProjectFolder(destination.handle, await storageGet(projKey(state.project.id)), MediaStore, destination.sourceId, destination.sourceOwner);
      folderSavedRevision = revision;
      if (revision === folderRevision) { clearTimeout(folderTimer); folderTimer = null; folderPending = false; }
      $("projectDestinationStatus").textContent = revision === folderRevision ? `Proyek tersimpan di folder: ${destination.handle.name}` : `Ada perubahan menunggu disimpan ke ${destination.handle.name}…`;
      toastDone("Proyek tersimpan", `Folder ${destination.handle.name} siap dibuka kembali.`, 7000);
    } catch (error) { if (error.name !== 'AbortError') toastDone("Proyek gagal disimpan", error.message, 7000); }
    finally {
      folderWriting = false;
      if (folderPending) { folderPending = false; scheduleProjectFolder(state.project.id); }
    }
  };
  $("changeProjectFolderBtn").onclick = async () => {
    if (state.running || folderWriting) return toastDone("Proses masih berjalan", "Tunggu proses selesai sebelum mengganti folder.");
    if (!window.showDirectoryPicker) return toastDone("Pemilihan folder tidak tersedia", "Buka aplikasi di Chrome atau Edge.", 7000);
    try {
      const parent = await window.showDirectoryPicker({ mode: 'readwrite' });
      folderWriting = true;
      await persistProject();
      const revision = folderRevision;
      const serial = projectChangeSerial;
      const project = await storageGet(projKey(state.project.id));
      const folder = await createProjectDirectory(parent, project.title);
      toast("Menyalin proyek…", "Menyiapkan naskah dan media di folder baru.");
      await syncProjectFolder(folder, project, MediaStore, project.id, project.id);
      await setProjectDestination(project.id, { handle: folder, sourceId: project.id, sourceOwner: project.id });
      folderDestination = { id: project.id, handle: folder, sourceId: project.id, sourceOwner: project.id };
      folderSavedRevision = revision;
      if (serial !== projectChangeSerial && revision === folderRevision) scheduleProjectFolder(project.id);
      if (revision === folderRevision) { clearTimeout(folderTimer); folderTimer = null; folderPending = false; }
      $("projectDestinationStatus").textContent = revision === folderRevision ? `Proyek tersimpan di folder: ${folder.name}` : `Ada perubahan menunggu disimpan ke ${folder.name}…`;
      toastDone("Folder proyek diubah", `Proyek tersimpan di ${folder.name}.`, 7000);
    } catch (error) { if (error.name !== 'AbortError') toastDone("Folder belum diubah", error.message, 7000); }
    finally {
      folderWriting = false;
      if (folderPending) { folderPending = false; scheduleProjectFolder(state.project.id); }
    }
  };
  $("exportZipProjectBtn").onclick = async () => {
    if (state.running) return toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum mengekspor ZIP.");
    if (!window.showSaveFilePicker) return toastDone("Pemilihan file tidak tersedia", "Buka aplikasi di Chrome atau Edge.", 7000);
    try {
      const handle = await window.showSaveFilePicker({ suggestedName: `${slug(state.project.title || 'proyek')}.zip`, types: [{ description: 'Proyek Tukang Ngonten', accept: { 'application/zip': ['.zip'] } }] });
      await persistProject();
      toast("Mengekspor ZIP…", "Menyiapkan naskah dan media proyek.");
      await saveProjectZip(handle, state.project.id);
      toastDone("ZIP diekspor", `File ${handle.name} siap dibuka kembali.`, 7000);
    } catch (error) { if (error.name !== 'AbortError') toastDone("Ekspor ZIP gagal", error.message, 7000); }
  };
  const openZipProject = async () => {
    if (state.running) return toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum membuka proyek.");
    const fromStart = !$("projectStart").hidden;
    if (fromStart && !startHandle) { $("projectStartFeedback").textContent = 'Pilih folder tujuan terlebih dahulu untuk mengimpor ZIP.'; return; }
    if (!window.showOpenFilePicker) { if (fromStart) $("projectStartFeedback").textContent = 'Buka aplikasi di Chrome atau Edge untuk memilih file ZIP.'; else toastDone("Pemilihan file tidak tersedia", "Buka aplikasi di Chrome atau Edge.", 7000); return; }
    try {
      const [handle] = await window.showOpenFilePicker({ multiple: false, types: [{ description: 'Proyek Tukang Ngonten', accept: { 'application/zip': ['.zip'] } }] });
      if (fromStart) { $("projectStartFields").disabled = true; $("projectStartFeedback").textContent = 'Membuka dan memulihkan proyek ZIP…'; }
      const file = await handle.getFile();
      await persistProject();
      toast("Membuka proyek ZIP…", "Mengirim file ke penyimpanan aplikasi.");
      const imported = await openProjectZip(file, percent => toast("Membuka proyek ZIP…", `Menyalin file ${percent}%`));
      let destination = null;
      if (fromStart) {
        try {
          const folder = await createProjectDirectory(startHandle, imported.title);
          await syncProjectFolder(folder, imported, MediaStore, imported.id, imported.id);
          destination = { handle: folder, sourceId: imported.id, sourceOwner: imported.id };
        } catch (error) {
          await Promise.allSettled((await MediaStore.keys(`${imported.id}:`)).map(key => MediaStore.remove(key)));
          await storageRemove(projKey(imported.id)).catch(() => {});
          throw error;
        }
      }
      await registerImportedProject(imported, destination);
    } catch (error) { if (error.name !== 'AbortError') { if (fromStart) $("projectStartFeedback").textContent = `Proyek gagal dibuka: ${error.message}`; else toastDone("Proyek gagal dibuka", error.message, 7000); } }
    finally { if (fromStart) $("projectStartFields").disabled = false; }
  };
  $("openZipProjectBtn").onclick = () => state.running ? toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum mengimpor proyek.") : showProjectStart();
  $("projectStartOpen").onclick = openZipProject;
  const openFolderProject = async () => {
    if (state.running) return toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum membuka proyek.");
    const fromStart = !$("projectStart").hidden;
    if (!window.showDirectoryPicker) { if (fromStart) $("projectStartFeedback").textContent = 'Buka aplikasi di Chrome atau Edge untuk memilih folder.'; else toastDone("Pemilihan folder tidak tersedia", "Buka aplikasi di Chrome atau Edge.", 7000); return; }
    try {
      const folder = await window.showDirectoryPicker({ mode: 'readwrite' });
      if (fromStart) { $("projectStartFields").disabled = true; $("projectStartFeedback").textContent = 'Membuka folder proyek…'; }
      await persistProject();
      await flushProjectFolder();
      toast("Membuka proyek…", "Menyalin media ke penyimpanan aplikasi.");
      const id = `p_${crypto.randomUUID()}`;
      const { project, sourceId, sourceOwner } = await readProjectFolder(folder, id, MediaStore);
      await registerImportedProject(project, { handle: folder, sourceId, sourceOwner });
    } catch (error) { if (error.name !== 'AbortError') { if (fromStart) $("projectStartFeedback").textContent = `Proyek gagal dibuka: ${error.message}`; else toastDone("Proyek gagal dibuka", error.message, 7000); } }
    finally { if (fromStart) $("projectStartFields").disabled = false; }
  };
  $("openFolderProjectBtn").onclick = openFolderProject;
  $("projectStartOpenFolder").onclick = openFolderProject;
  $("cleanProjectCacheBtn").onclick = async () => {
    if (state.running) return toastDone("Antrean masih berjalan", "Tunggu proses selesai sebelum membersihkan cache.");
    const jobs = await Promise.all(['tk2_pw_voice_job', ...Array.from({ length: 5 }, (_, i) => `tk2_pw_image_job${i ? '_' + i : ''}`)].map(key => LocalFiles.get(key)));
    if (jobs.some(job => ['queued', 'running'].includes(job?.status))) return toastDone("Proses masih berjalan", "Tunggu proses suara dan gambar selesai.");
    if (!confirm('Hapus cache preview suara dan file transfer sementara berusia lebih dari satu hari? Proyek dan media proyek tetap tersimpan.')) return;
    try {
      const result = await cleanProjectCache();
      toastDone("Cache dibersihkan", `${result.removed} file cache · ${(result.bytes / 1048576).toFixed(1)} MB dibebaskan.`, 7000);
    } catch (error) { toastDone("Cache gagal dibersihkan", error.message, 7000); }
  };
  $("historyBtn").onclick = openHistory;
  $("historyClose").onclick = () => ($("historyModal").hidden = true);
  $("quotaClose").onclick = () => ($("quotaModal").hidden = true);
  $("quotaModal").addEventListener("click", (e) => {
    if (e.target.id === "quotaModal") $("quotaModal").hidden = true;
  });
  $("historyModal").addEventListener("click", (e) => {
    if (e.target.id === "historyModal") $("historyModal").hidden = true;
    const b = e.target.closest("[data-hist]");
    if (!b) return;
    const id = b.closest(".hist").dataset.id;
    if (b.dataset.hist === "open") switchProject(id).catch(error => toastDone("Proyek belum dibuka", error.message, 7000));
    if (b.dataset.hist === "delete") {
      const title = b.closest(".hist").querySelector("b").textContent;
      if (confirm(`Hapus project "${title}" beserta audio dan semua gambarnya? Tidak bisa dibatalkan.`)) deleteProject(id);
    }
  });

  // Step 1
  const drop = $("dropZone");
  $("audioInput").addEventListener("change", (e) => e.target.files[0] && loadAudio(e.target.files[0]));
  $("audioDeleteBtn").onclick = deleteAudio;
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("over");
    const f = e.dataTransfer.files[0];
    if (f) loadAudio(f);
  });
  $("styleCats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    styleCat = b.dataset.cat;
    renderStyles();
  });
  $("styleList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-style]");
    if (!b) return;
    state.project.styleId = b.dataset.style;
    saveProject();
    renderStyles();
  });
  bindHeroes();
  bindSeries();
  $("characterInput").addEventListener("input", (e) => { state.project.character = e.target.value; saveProject(); });
  for (const id of ["castS1Name", "castS1Look", "castS2Name", "castS2Look"]) {
    $(id).addEventListener("input", readCast);
    $(id).addEventListener("change", refreshCastPrompts);
  }
  $("castGenBtn").onclick = async () => {
    const script = dialogSource() || $("scriptOut").value;
    if (!script.trim()) return toastDone("Naskah masih kosong", "Tulis naskah drama dulu, atau tempel naskah berlabel Speaker 1/Speaker 2.");
    $("castGenBtn").disabled = true;
    await makeCast(script);
    refreshCastPrompts();
    $("castGenBtn").disabled = false;
  };
  $("castBox").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cast-photo]");
    if (!b) return;
    const who = b.closest(".cast-photo").dataset.who;
    if (b.dataset.castPhoto === "flow") makeCastPortrait(who);
    if (b.dataset.castPhoto === "clear") setCastRef(who, "");
    if (b.dataset.castPhoto === "upload") {
      $("castPhotoInput").dataset.who = who;
      $("castPhotoInput").click();
    }
  });
  $("castPhotoInput").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    try {
      setCastRef(e.target.dataset.who, await toRefDataUrl(f));
      toastDone("Foto tokoh dipasang", "Dipakai sebagai referensi wajah di Canvas.");
    } catch (err) {
      toastDone("Foto tidak terbaca", "Pakai file JPG atau PNG.");
    }
  });
  // Pilih format drama: narasi + gaya visual ikut disetel supaya langsung siap. Format lain: kotak tokoh disembunyikan.
  $("scriptFormat").addEventListener("change", (e) => {
    renderCast();
    $("dialogTip").hidden = !isDialogFormat(e.target.value);
    if (!isDialogFormat(e.target.value)) return;
    if ($("scriptNarration").value !== "auto") $("scriptNarration").value = "drama";
    state.project.styleId = "drakor";
    styleCat = "Semua";
    renderStyles();
    saveProject();
  });
  $("ratioSelect").addEventListener("change", (e) => { state.project.ratio = e.target.value; saveProject(); });
  // Satu bahasa per project: pilihan bahasa naskah (langkah 1) dan bahasa narasi selalu sama, dipakai juga untuk transkrip
  for (const id of ["langSelect", "scriptLang"]) {
    const langOptions = (list) => list.map((l) => `<option value="${l.id}">${esc(l.name)}</option>`).join("");
    $(id).innerHTML = `${langOptions(LANGUAGES.filter((l) => !l.daerah))}<optgroup label="Bahasa daerah Indonesia">${langOptions(LANGUAGES.filter((l) => l.daerah))}</optgroup>`;
    $(id).addEventListener("change", (e) => {
      state.project.lang = $("langSelect").value = $("scriptLang").value = e.target.value;
      saveProject();
      updateScriptEstimate();
      updateSubFontNote();
    });
  }
  $("scriptFormat").innerHTML = '<option value="auto">Otomatis — Sesuaikan dengan judul</option>' + SCRIPT_FORMATS.map((f) => `<option value="${f.id}"${f.hidden ? " hidden" : ""}>${esc(f.name)} — ${esc(f.example)}</option>`).join("");
  $("scriptNarration").innerHTML = '<option value="auto">Otomatis — Sesuaikan dengan judul</option>' + NARRATION_STYLES.map((n) => `<option value="${n.id}">${esc(n.name)}</option>`).join("");
  for (const id of ["scriptMinutes", "sceneLen", "textRatio"]) $(id).addEventListener("change", updateScriptEstimate);
  $("scriptMinutes").addEventListener("change", () => { saveProject(); renderCheck(); });
  $("applyShortsBtn").onclick = applyShortsPreset;
  // Setelan scene & subtitle ikut tersimpan per project
  $("sceneLen").addEventListener("change", (e) => { state.project.sceneLen = e.target.value; saveProject(); });
  $("textRatio").addEventListener("change", (e) => { state.project.textRatio = e.target.value; saveProject(); });
  $("subsCheck").addEventListener("change", (e) => { state.project.subs = e.target.checked; saveProject(); });
  $("writeScriptBtn").onclick = () => withBusy($("writeScriptBtn"), "AI lagi menulis naskah…", async () => {
    $("scriptOut").classList.add("writing");
    try { await writeScript(); } finally { $("scriptOut").classList.remove("writing"); }
  });
  // Naskah lama (4.8) bisa berisi <short pause>: dirapikan dulu supaya tidak ikut terbaca di AI Studio
  $("copyScriptBtn").onclick = () => {
    const raw = $("scriptOut").value;
    const text = cleanExpressionTags(raw);
    if (text !== raw) $("scriptOut").value = text;
    navigator.clipboard.writeText(text).then(() => toastDone("Naskah disalin", "Sekarang klik Buka Google AI Studio lalu tempel."));
  };
  $("scriptOut").addEventListener("input", () => {
    state.project.script = $("scriptOut").value;
    state.project.scriptTitle = $("projectTitle").value.trim();
    saveProject();
    updateStudioBox();
  });
  $("voiceStyleOut").addEventListener("input", () => {
    state.project.voiceStyleInstruction = $("voiceStyleOut").value;
    saveProject();
  });
  $("regenerateVoiceStyleBtn").onclick = async () => {
    const button = $("regenerateVoiceStyleBtn");
    const project = state.project;
    const previous = $("voiceStyleOut").value;
    button.disabled = true;
    button.textContent = "Membuat style…";
    try {
      const result = parseJsonLoose(await callAI(`Write a fresh, concise voice direction for Google AI Studio, in English, 2-4 sentences.
Narration style: ${$("scriptNarration").selectedOptions[0].textContent}. Content format: ${$("scriptFormat").selectedOptions[0].textContent}.
Spoken language: ${$("scriptLang").selectedOptions[0].textContent}.
Match the script's mood with concrete guidance for pace, articulation, emphasis and pauses. Vary the delivery from the previous direction. Do not default to warm, relaxed, friendly or a constant smiling voice. Avoid whispering or a breathy delivery unless the script calls for it. Preserve expression tags as performed sounds, never spoken tag names. Do not rewrite the script.
Previous direction: ${previous}
Script excerpt: ${$("scriptOut").value.slice(0, 8000)}
Return only valid JSON: {"style":"..."}`, 4096));
      if (typeof result.style !== "string" || !result.style.trim() || result.style.length > 5000) throw new Error("Style baru tidak valid. Coba lagi.");
      if (state.project !== project || $("voiceStyleOut").value !== previous) throw new Error("Proyek atau style telah berubah. Perubahan Anda dipertahankan; klik Buat ulang style untuk mencoba lagi.");
      project.voiceStyleInstruction = result.style.trim();
      $("voiceStyleOut").value = project.voiceStyleInstruction;
      await persistProject();
      toastDone("Style baru siap", "Bisa diedit lagi sebelum membuat suara.");
    } catch (e) { toastDone("Style belum bisa dibuat ulang", e.message); }
    finally { button.disabled = false; button.textContent = "Buat ulang style"; }
  };
  for (const id of ["scriptNarration", "scriptFormat", "scriptLang"]) $(id).addEventListener("change", () => {
    delete state.project.voiceStyleInstruction;
    updateStudioBox();
    saveProject();
  });
  $("copyStyleBtn").onclick = () => navigator.clipboard.writeText($("voiceStyleOut").value).then(() => toastDone("Style instruction disalin", "Tempel ke kolom gaya baca di AI Studio."));
  $("toStep2").onclick = () => {
    goStep(2);
    if (!state.clean) applyCut();
  };

  // Step 2
  $("thrInput").addEventListener("input", (e) => ($("thrVal").textContent = `${e.target.value} dB`));
  $("gapInput").addEventListener("input", (e) => ($("gapVal").textContent = `${(e.target.value / 100).toFixed(2).replace(".", ",")} dtk`));
  $("cutBtn").onclick = applyCut;
  $("transcribeBtn").onclick = () => {
    const script = matchingAudioScript();
    return processScenes($("transcribeBtn"), script ? "Menyelaraskan naskah dengan audio…" : "Lagi mendengarkan audio…", script ? () => alignGeneratedAudio(script) : transcribe);
  };
  $("alignBtn").onclick = () => processScenes($("alignBtn"), "Menyusun adegan…", alignManual);
  $("fastAlignBtn").onclick = () => processScenes($("fastAlignBtn"), "Menyusun adegan…", async () => {
    const script = $("scriptOut").value.trim();
    if (!script) throw new Error("Isi naskah terlebih dahulu atau gunakan transkrip otomatis.");
    $("manualScript").value = script;
    progress("procProgress", 0.05, "Menyelaraskan naskah dengan audio…");
    await alignManual();
  });

  // Step 3
  document.querySelector(".filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    state.filter = b.dataset.filter;
    document.querySelectorAll(".filters .chip").forEach((c) => c.classList.toggle("active", c === b));
    renderCards();
  });
  $("planBtn").onclick = async () => {
    if (state.running) return;
    if (!confirm("Tulis ulang semua prompt dengan AI? Prompt yang kamu edit manual akan diganti.")) return;
    $("planBtn").disabled = true;
    try { await planVisuals(undefined, state.project.scenes.some(s => s.prompt || s.kind === "text")); await persistProject(); renderCards(); }
    catch (e) { toastDone("Rebuild prompt gagal", e.message, 8000); }
    finally { $("planBtn").disabled = false; }
  };
  $("exportBtn").onclick = exportPrompts;
  $("translateBtn").onclick = translateCards;
  $("diagBtn").onclick = runDiagnose;
  $("sendAllBtn").onclick = () => runQueue([...(state.media[0] ? [] : [thumbScene()]), ...state.project.scenes.filter((s) => s.kind !== "text" && !state.media[s.n])]);
  // "Gagal" = sudah pernah dikirim (punya take) tapi gambarnya belum masuk, apa pun status terakhirnya
  $("retryFailedBtn").onclick = () => {
    const list = state.project.scenes.filter((s) => s.kind !== "text" && !state.media[s.n] && (s.status === "failed" || s.error || state.project.takes[s.n]));
    if (!list.length) return toastDone("Tidak ada yang perlu diulang", "Scene yang belum pernah dikirim: pakai Kirim semua ke Canvas.");
    runQueue(list);
  };
  $("stopBtn").onclick = () => {
    state.stopFlag = true;
    if (state.onStop) state.onStop();
    toast("Menghentikan…", "Menunggu kiriman terakhir selesai (maks 8 detik).");
  };
  $("refreshWorkersBtn").onclick = async () => {
    $("workerText").textContent = "Canvas: memeriksa…";
    await refreshWorkers(true);
  };
  for (const id of ["perTab", "autoRetry", "imageModel"]) {
    $(id).addEventListener("change", () => storageSet(KEYS.settings, { perTab: $("perTab").value, autoRetry: $("autoRetry").value, imageModel: $("imageModel").value, v48: true, v49: true }));
  }
  $("openFlowBtn").onclick = async () => {
    try { await openCanvas(); await refreshWorkers(); }
    catch (e) { toastDone("Canvas belum siap", e.message); }
  };

  let uploadTarget = null;
  $("cards").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const sc = findScene(b.closest(".card").dataset.n);
    const act = b.dataset.act;
    if (act === "gen") runQueue([sc]);
    if (act === "cancel" && !(state.activeQueue && state.activeQueue.cancel(sc))) setSceneStatus(sc, "");
    if (act === "dl") MediaStore.get(mkey("img:0")).then((rec) => rec && rec.blob && download(rec.blob, `${slug(state.project.title)}-thumbnail.${(rec.blob.type.split("/")[1] || "png").replace("jpeg", "jpg")}`));
    if (act === "resetThumb") {
      sc.customPrompt = false;
      thumbScene();
      saveProject();
      renderCard(0);
    }
    if (act === "upload") {
      uploadTarget = sc;
      $("sceneUpload").click();
    }
    if (act === "kind") {
      sc.kind = sc.kind === "text" ? "image" : "text";
      if (sc.kind === "text" && !sc.cardText) sc.cardText = joinWords(splitWords(sc.text).slice(0, 4));
      if (sc.kind === "image" && !sc.prompt) sc.prompt = buildImagePrompt(sc, state.project);
      saveProject();
      renderCard(sc.n);
    }
  });
  $("cards").addEventListener("change", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const sc = findScene(card.dataset.n);
    if (e.target.classList.contains("prompt")) {
      sc.prompt = e.target.value;
      sc.customPrompt = true;
    }
    if (e.target.classList.contains("card-text")) sc.cardText = e.target.value;
    if (e.target.classList.contains("emo")) {
      // Ganti emosi: ekspresi wajah ikut emosi baru, prompt disusun ulang (prompt yang diedit manual juga ikut diganti)
      sc.visual = { ...(sc.visual || { subject: sc.text }), emotion: e.target.value, expression: "" };
      sc.customPrompt = false;
      sc.prompt = buildImagePrompt(sc, state.project);
      saveProject();
      renderCard(sc.n);
      const opt = EMOTIONS.find((x) => x.id === e.target.value);
      return toastDone(`Emosi: ${opt ? opt.label : "otomatis"}`, "Prompt sudah diperbarui. Klik Generate ulang untuk gambar baru.");
    }
    saveProject();
  });
  $("sceneUpload").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f || !uploadTarget) return;
    if (!(await decodableImage(f))) {
      e.target.value = "";
      return toastDone("Gambar tidak bisa dibuka", "File rusak atau bukan gambar. Pakai JPG, PNG, atau WEBP.", 5000);
    }
    if (uploadTarget.kind === "text") uploadTarget.kind = "image";
    await saveSceneImage(uploadTarget.n, f);
    uploadTarget.status = "";
    saveProject();
    renderCard(uploadTarget.n);
    e.target.value = "";
  });
  $("toStep4").onclick = () => goStep(4);

  // Step 4
  $("renderBtn").onclick = doRender;
  for (const k of FX_KEYS) $(`fx_${k}`).addEventListener("change", (e) => { projectFx()[k] = e.target.checked; saveProject(); syncFxUI(); });
  $("fxLevel").addEventListener("change", (e) => { projectFx().sfxLevel = Number(e.target.value); saveProject(); });
  $("fxIntensity").addEventListener("change", (e) => { projectFx().intensity = e.target.value; if (state.project.dirAt) applyPlan(); else saveProject(); });
  $("fxTheme").addEventListener("change", (e) => { projectFx().theme = e.target.value; if (state.project.dirAt) applyPlan(); else saveProject(); renderDirectorList(); });
  $("previewBtn").onclick = doPreview;
  bindWm();
  bindSub();
  $("assetBtn").onclick = () => withBusy($("assetBtn"), "Membuat aset di Canvas…", generateAssets);
  $("assetList").addEventListener("click", async (e) => {
    const k = e.target.dataset && e.target.dataset.assetDel;
    if (!k) return;
    await MediaStore.remove(k);
    renderAssetList();
  });
  $("labelBtn").onclick = () => withBusy($("labelBtn"), "AI sutradara bekerja…", async () => {
    try {
      await planDirector();
      toastDone("Rencana efek siap", "Cek daftarnya, lalu Preview 15 detik.");
    } catch (e) {
      console.error(e);
      toast("Gagal menyusun efek", e.message, false);
    }
  });
  $("labelList").addEventListener("click", (e) => {
    const n = e.target.dataset && e.target.dataset.unlabel;
    if (!n) return;
    const sc = state.project.scenes.find((s) => String(s.n) === n);
    if (sc && sc.sug) delete sc.sug.el;
    if (sc && sc.dir) sc.dir.el = null;
    saveProject();
    renderDirectorList();
  });
  $("cancelRenderBtn").onclick = () => state.renderAbort && state.renderAbort.abort();
  $("srtBtn").onclick = exportSrt;
  $("musicPromptBtn").onclick = makeMusicPrompt;
  $("musicPromptCopy").onclick = () => navigator.clipboard.writeText($("musicPromptOut").value).then(() => toastDone("Prompt disalin", "Tempel ke flowmusic.app, download lagunya, lalu upload di sini."));
  $("musicPromptOut").addEventListener("input", (e) => { state.project.music.prompt = e.target.value; $("musicPromptCopy").disabled = !e.target.value.trim(); saveProject(); });
  $("musicInput").addEventListener("change", (e) => { if (e.target.files[0]) loadMusic(e.target.files[0]); e.target.value = ""; });
  const mdrop = $("musicDrop");
  mdrop.addEventListener("dragover", (e) => { e.preventDefault(); mdrop.classList.add("over"); });
  mdrop.addEventListener("dragleave", () => mdrop.classList.remove("over"));
  mdrop.addEventListener("drop", (e) => {
    e.preventDefault();
    mdrop.classList.remove("over");
    const f = e.dataTransfer.files[0];
    if (f) loadMusic(f);
  });
  $("musicVol").addEventListener("input", (e) => { state.project.music.volume = Number(e.target.value); $("musicVolLabel").textContent = `${e.target.value}%`; });
  $("musicVol").addEventListener("change", () => { stopMusicPreview(); saveProject(); });
  $("musicDuck").addEventListener("change", (e) => { state.project.music.duck = e.target.checked; stopMusicPreview(); saveProject(); });
  $("musicPreviewBtn").onclick = previewMusic;
  $("musicRemoveBtn").onclick = removeMusic;

  window.addEventListener("beforeunload", (e) => {
    if (state.running) e.preventDefault();
  });
}

// ---------------------------------------------------------------------
// Mulai
// ---------------------------------------------------------------------
async function restoreAudio() {
  const rec = await MediaStore.get(mkey("audio"));
  if (!rec || !rec.blob) return;
  try {
    state.original = await decodeFile(rec.blob);
    showAudioCard(rec.blob, `${state.project.audioName} · ${fmtTime(state.original.duration)}`);
    $("toStep2").disabled = false;
    if (state.project.regions) state.clean = buildCleanBuffer(state.original, state.project.regions);
  } catch (e) {
    console.warn("Audio tersimpan tidak bisa dibaca:", e);
  }
}

async function boot() {
  if (!(await checkSession())) return;
  $("appView").hidden = false;
  state.project = await loadCurrentProject();
  const p = state.project;
  try {
    const saved = await getProjectDestination(p.id);
    const handle = saved?.handle || saved;
    folderDestination = handle?.kind === 'directory' ? { id: p.id, handle, sourceId: saved?.sourceId || p.id, sourceOwner: saved?.sourceOwner || saved?.sourceId || p.id } : null;
    $("projectDestinationStatus").textContent = !folderDestination ? 'Folder proyek belum dipilih. Klik Simpan proyek untuk memilih.' : await handle.queryPermission({ mode: 'readwrite' }) === 'granted' ? `Folder proyek: ${handle.name}` : `Folder ${handle.name} memerlukan izin. Klik Simpan proyek untuk mengizinkan.`;
  } catch { $("projectDestinationStatus").textContent = 'Lokasi folder tidak dapat dibaca. Klik Simpan proyek untuk memilih ulang.'; }
  $("projectTitle").value = p.title;
  $("scriptMinutes").value = String(p.scriptMaxMinutes);
  $("scriptFormat").value = p.scriptFormatMode || "auto";
  $("scriptNarration").value = p.scriptNarrationMode || "auto";
  updateAutoScriptLabels();
  $("developTitleBtn").disabled = !p.title.trim();
  renderIdeas();
  $("characterInput").value = p.character;
  renderHeroes();
  $("ratioSelect").value = p.ratio;
  if (p.sceneLen) $("sceneLen").value = p.sceneLen;
  if (p.textRatio) $("textRatio").value = p.textRatio;
  if (typeof p.subs === "boolean") $("subsCheck").checked = p.subs;
  syncFxUI();
  updateScriptEstimate();
  $("langSelect").value = $("scriptLang").value = p.lang || "id";
  updateScriptEstimate();
  if (p.script) applyScriptToForm(p.script);
  setScriptMode(!!p.series);
  renderSeries();
  storageGet("tk2_series_resume").then((id) => {
    if (id && p.series && p.series.id === id) {
      storageRemove("tk2_series_resume");
      writeSeries();
    }
  });
  updateSubFontNote();
  $("thrInput").value = p.cut.thr;
  $("gapInput").value = Math.round(p.cut.gap * 100);
  $("thrInput").dispatchEvent(new Event("input"));
  $("gapInput").dispatchEvent(new Event("input"));
  renderStyles();
  renderCast();
  let settings = await storageGet(KEYS.settings);
  // 4.8.0: default baru Nano Banana 2.1 + antrean 4 (12 sering bikin Canvas gagal). Setelan lama ditimpa sekali saja.
  if (settings && !settings.v48) {
    settings = { ...settings, imageModel: "nano-banana-2.1", perTab: "4", v48: true };
    await storageSet(KEYS.settings, settings);
  }
  // 4.9.0: antrean 4+ di banyak tab sering memicu "aktivitas mencurigakan" di Canvas. Default baru 2 (mode aman), sekali saja.
  if (settings && !settings.v49) {
    settings = { ...settings, perTab: Number(settings.perTab) > 4 ? "4" : Number(settings.perTab) === 4 ? "2" : settings.perTab, v49: true };
    await storageSet(KEYS.settings, settings);
  }
  if (settings) for (const id of ["perTab", "autoRetry", "imageModel"]) if (settings[id]) $(id).value = settings[id];
  state.wm = normWm(await storageGet(KEYS.watermark));
  state.sub = normSub(await storageGet(KEYS.subtitle));
  await loadWmLogo();
  syncWmUI();
  await restoreAudio();
  await restoreMusic();
  renderMusicUI();
  await loadMedia();
  for (const sc of p.scenes) if (sc.kind === "image" && !sc.customPrompt) sc.prompt = buildImagePrompt(sc, p);
  await persistProject({ syncFolder: false });
  // Status "mengirim/dibuat" dari sesi sebelumnya tidak berlaku lagi
  p.scenes.forEach((s) => { if (BUSY.includes(s.status)) s.status = ""; });
  if (p.thumb && BUSY.includes(p.thumb.status)) p.thumb.status = "";
  renderStats();
  renderMeta();
  goStep(canOpen(p.step) ? p.step : 1);
  loadRemoteConfig();
  refreshWorkers();
  initAssistant();
  setInterval(refreshWorkers, 5000);
}

// ---------------------------------------------------------------------
// Tampilan: panel samping kanan (bawaan) atau layar penuh di tab
// ---------------------------------------------------------------------
function setupLayout() {
  document.body.classList.remove("in-panel");
  $("localStorageStatus").textContent = "Mode lokal · Tanpa login · Data disimpan di folder data · Memeriksa Gemini…";
}

(async function init() {
  try {
    setupLayout();
    bind();
    bindGeminiSettings();
    const autoConnectChrome = bindGoogleProfiles({ isBusy: () => state.running, refresh: () => refreshWorkers(true) });
    bindCharacterStudio({ project: () => state.project, save: persistProject, saveMedia: saveSceneImage, refresh: () => { renderCards(); updateBadge(); } });
    await boot();
    if (sessionStorage.getItem('tk2_skip_project_start_once') === '1') {
      sessionStorage.removeItem('tk2_skip_project_start_once');
      enterWorkspace();
    } else showProjectStart();
    autoConnectChrome(error => toastDone("Chrome belum terhubung", error.message, 8000));
    bindStudioVoice({ project: () => state.project, loadAudio, save: persistProject, validateScript: text => scriptDurationError(text, Number($("scriptMinutes").value), $("scriptLang").value) });
  } catch (err) {
    $("projectStart").hidden = true;
    $("appView").hidden = true;
    const box = $("localStorageStatus");
    box.hidden = false;
    box.textContent = "Aplikasi gagal dibuka: " + err.message + ". Jalankan melalui server PHP lokal.";
    console.error(err);
  }
})();
