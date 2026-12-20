import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { createHash } from 'node:crypto';
import { readFile, mkdtemp, rm, mkdir, copyFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';

const id = process.argv[2];
if (!/^p_[A-Za-z0-9_]+$/.test(id || '')) throw new Error('Berikan ID proyek yang valid.');
const project = JSON.parse(await readFile(resolve('data/projects', `tk2_p_${id}.json`), 'utf8'));
async function media(key) {
  const base = resolve('data/media', createHash('sha256').update(key).digest('hex'));
  const info = JSON.parse(await readFile(`${base}.json`, 'utf8'));
  return { type: info.type, bytes: await readFile(`${base}.bin`) };
}
const duration = Math.min(4, project.scenes[0].end);
const image = await media(`${id}:img:${project.scenes[0].n}`);
const audio = await media(`${id}:audio`);
const temp = await mkdtemp(resolve(tmpdir(), 'tk-remotion-project-'));
try {
  const audioPath = resolve(temp, 'audio.wav');
  await (await import('node:fs/promises')).writeFile(audioPath, audio.bytes);
  const trimmed = resolve(temp, 'trimmed.wav');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', audioPath, '-t', String(duration), '-ac', '1', '-ar', '24000', trimmed]);
  const props = { width: 360, height: 640, fps: 10,
    scenes: [{ start: 0, end: duration, image: `data:${image.type};base64,${image.bytes.toString('base64')}`, text: project.scenes[0].text, words: project.scenes[0].words }],
    audio: `data:audio/wav;base64,${(await readFile(trimmed)).toString('base64')}`,
    watermark: 'UJI WATERMARK' };
  const serveUrl = await bundle({ entryPoint: resolve('remotion/index.js') });
  if (process.argv.includes('--synthetic-clip')) {
    const clip = resolve(temp, 'test-clip.mp4');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=size=360x640:rate=10:duration=2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', clip]);
    await copyFile(clip, resolve(serveUrl, 'test-clip.mp4'));
    props.scenes[0].video = 'test-clip.mp4';
    props.scenes[0].videoDuration = 2;
    delete props.scenes[0].image;
  }
  const clipIndex = process.argv.indexOf('--clip-key');
  if (clipIndex !== -1) {
    const key = process.argv[clipIndex + 1];
    if (!/^ltx:[0-9a-f-]{36}$/i.test(key || '')) throw new Error('Kunci klip tidak valid.');
    const clip = await media(key);
    if (clip.type !== 'video/mp4') throw new Error('Hasil bukan MP4.');
    const clipPath = resolve(serveUrl, 'ltx-test.mp4');
    await (await import('node:fs/promises')).writeFile(clipPath, clip.bytes);
    props.scenes[0].video = 'ltx-test.mp4';
    props.scenes[0].videoDuration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', clipPath], { encoding: 'utf8' }).trim());
    delete props.scenes[0].image;
  }
  const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const composition = await selectComposition({ serveUrl, id: 'TukangNgonten', inputProps: props, browserExecutable });
  await mkdir('qa', { recursive: true });
  const outputLocation = resolve(`qa/remotion-proyek-asli-uji-${Date.now()}.mp4`);
  await renderMedia({ serveUrl, composition, codec: 'h264', outputLocation, inputProps: props, browserExecutable });
  console.log(`Render uji proyek asli selesai: ${outputLocation}`);
} finally { await rm(temp, { recursive: true, force: true }); }
