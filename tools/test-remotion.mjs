import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { resolve } from 'node:path';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';

const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#063b30"/><circle cx="160" cy="90" r="50" fill="#36d6a1"/></svg>';
const props = { width: 320, height: 180, fps: 10, scenes: [{ start: 0, end: 1, image: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`, text: 'Tes gerakan' }] };
const temp = await mkdtemp(resolve(tmpdir(), 'tukang-remotion-'));
try {
  const serveUrl = await bundle({ entryPoint: resolve('remotion/index.js') });
  const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const composition = await selectComposition({ serveUrl, id: 'TukangNgonten', inputProps: props, browserExecutable });
  const outputLocation = resolve(temp, 'test.mp4');
  await renderMedia({ serveUrl, composition, codec: 'h264', outputLocation, inputProps: props, browserExecutable });
  assert.ok((await stat(outputLocation)).size > 1000, 'Video uji kosong');
  console.log('Render Remotion berhasil:', composition.durationInFrames, 'frame');
} finally { await rm(temp, { recursive: true, force: true }); }
