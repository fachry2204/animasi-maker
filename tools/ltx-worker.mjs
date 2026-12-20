import fs from 'node:fs/promises';
import { unlinkSync } from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const base = 'D:/remotion/ltx';
const key = 'tk2_ltx_job';
const heartbeat = 'tk2_ltx_worker';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function storage(action, name, body, type = 'application/json') {
  const url = new URL('http://127.0.0.1:8088/api/storage.php');
  url.search = new URLSearchParams({ action, key: name });
  const res = await fetch(url, { method: body === undefined ? 'GET' : 'POST', headers: { 'X-Tuyul-Local': '1', 'Content-Type': type }, body });
  if (!res.ok) throw new Error(`Penyimpanan gagal (${res.status})`);
  return action === 'media-get' ? Buffer.from(await res.arrayBuffer()) : res.json();
}
const get = name => storage('get', name);
const set = (name, value) => storage('set', name, JSON.stringify(value));
async function run(job) {
  if (!/^[0-9a-f-]{36}$/i.test(job.id) || !/^p_[A-Za-z0-9_]+$/.test(job.projectId) || !Number.isInteger(job.scene) || job.scene < 1 || job.scene > 10000 || job.imageKey !== `${job.projectId}:img:${job.scene}` || typeof job.prompt !== 'string' || job.prompt.length > 3000) throw new Error('Permintaan tidak valid.');
  const dir = path.join(base, 'jobs', job.id);
  await fs.mkdir(dir, { recursive: true });
  const input = await storage('media-get', job.imageKey);
  if (input.length > 20 * 1024 * 1024) throw new Error('Gambar terlalu besar.');
  const image = path.join(dir, 'scene.png');
  await fs.writeFile(image, input);
  const python = path.join(base, 'env-new/Scripts/python.exe');
  const script = path.join(base, 'source/inference.py');
  const config = path.join(base, 'ltx-test.yaml');
  const portrait = job.ratio !== '16:9';
  const args = [script, '--pipeline_config', config, '--prompt', job.prompt, '--conditioning_media_paths', image, '--conditioning_start_frames', '0', '--height', portrait ? '384' : '224', '--width', portrait ? '224' : '384', '--num_frames', '25', '--frame_rate', '8', '--offload_to_cpu', 'true', '--output_path', dir];
  let log = '';
  const child = spawn(python, args, { cwd: base, windowsHide: true, env: { ...process.env, PYTHONUTF8: '1', HF_HOME: path.join(base, 'hf-cache'), HF_HUB_OFFLINE: '1', TEMP: base, TMP: base } });
  child.stderr.on('data', b => { log = (log + b.toString()).slice(-3000); });
  child.stdout.on('data', b => { log = (log + b.toString()).slice(-3000); });
  const timeout = setTimeout(() => child.kill(), 20 * 60 * 1000);
  const exit = await new Promise((resolve, reject) => { child.once('error', reject); child.once('exit', resolve); }).finally(() => clearTimeout(timeout));
  if (exit !== 0) throw new Error(/out of memory/i.test(log) ? 'Memori GPU atau RAM tidak cukup untuk membuat klip.' : 'LTX gagal membuat klip. Periksa instalasi dan ruang disk.');
  const files = (await fs.readdir(dir)).filter(x => x.endsWith('.mp4'));
  if (files.length !== 1) throw new Error('Hasil LTX tidak ditemukan.');
  const result = await fs.readFile(path.join(dir, files[0]));
  const mediaKey = `ltx:${job.id}`;
  await storage('media-put', mediaKey, result, 'video/mp4');
  return mediaKey;
}
let busy = false;
async function tick() {
  if (busy) return;
  busy = true;
  try {
    await set(heartbeat, { at: Date.now() });
    const job = await get(key);
    if (job?.status === 'queued') {
      await set(key, { ...job, status: 'running', message: 'LTX sedang membuat klip di komputer ini. Proses dapat memakan beberapa menit.' });
      try { const mediaKey = await run(job); await set(key, { id: job.id, status: 'done', mediaKey }); }
      catch (e) { await set(key, { id: job.id, status: 'failed', message: e.message }); }
      return;
    }
  } catch (e) { console.error(e.message); }
  finally { busy = false; }
}
const lock = path.join(base, 'worker.lock');
try { await fs.writeFile(lock, String(process.pid), { flag: 'wx' }); }
catch {
  const pid = Number(await fs.readFile(lock, 'utf8').catch(() => '0'));
  let alive = false;
  if (pid > 0) try { process.kill(pid, 0); alive = true; } catch (e) { if (e.code !== 'ESRCH') alive = true; }
  if (alive) { console.error('Penghubung LTX sudah berjalan.'); process.exit(1); }
  await fs.unlink(lock);
  await fs.writeFile(lock, String(process.pid), { flag: 'wx' });
}
process.on('exit', () => { try { unlinkSync(lock); } catch {} });
try {
  const job = await get(key);
  if (job?.status === 'running') await set(key, { id: job.id, status: 'failed', message: 'Penghubung LTX terhenti. Periksa hasil sebelum mencoba lagi.' });
} catch {}
await tick();
setInterval(tick, 5000);
