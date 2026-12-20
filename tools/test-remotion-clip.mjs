import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFile, mkdtemp, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';

const temp = await mkdtemp(resolve(tmpdir(), 'tk-motion-clip-'));
try {
  const clip = resolve(temp, 'clip.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=size=160x90:rate=10:duration=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', clip]);
  const serveUrl = await bundle({ entryPoint: resolve('remotion/index.js'), publicDir: temp });
  await copyFile(clip, resolve(serveUrl, 'clip.mp4'));
  const props = { width: 160, height: 90, fps: 10, scenes: [{ start: 0, end: 2, video: 'clip.mp4', videoDuration: 1 }] };
  const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const composition = await selectComposition({ serveUrl, id: 'TukangNgonten', inputProps: props, browserExecutable });
  const outputLocation = resolve(temp, 'output.mp4');
  await renderMedia({ serveUrl, composition, codec: 'h264', outputLocation, inputProps: props, browserExecutable });
  assert.ok((await stat(outputLocation)).size > 1000);
  const frames = execFileSync('ffmpeg', ['-v', 'error', '-i', outputLocation, '-an', '-f', 'framemd5', '-'], { encoding: 'utf8' }).split('\n').filter(x => /^0,/.test(x));
  assert.equal(frames.length, 20);
  const hashes = frames.map(line => line.split(',').at(-1).trim());
  assert.notEqual(hashes[2], hashes[6], 'Klip harus bergerak');
  const comparison = spawnSync('ffmpeg', ['-hide_banner', '-i', outputLocation, '-filter_complex', '[0:v]split[a][b];[a]select=eq(n\\,12),setpts=PTS-STARTPTS[x];[b]select=eq(n\\,16),setpts=PTS-STARTPTS[y];[x][y]psnr', '-f', 'null', '-'], { encoding: 'utf8' });
  assert.equal(comparison.status, 0);
  const psnr = /average:([\d.]+|inf)/.exec(comparison.stderr);
  assert.ok(psnr && (psnr[1] === 'inf' || Number(psnr[1]) > 35), 'Klip pendek harus mempertahankan frame terakhir');
  console.log('Klip bergerak dan frame terakhir bertahan setelah klip berakhir.');
} finally { await rm(temp, { recursive: true, force: true }); }
