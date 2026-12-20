import React from 'react';
import { AbsoluteFill, Audio, Composition, Freeze, Img, OffthreadVideo, Sequence, interpolate, registerRoot, useCurrentFrame, useVideoConfig } from 'remotion';

const h = React.createElement;

function MotionVideo({ scenes = [], audio = null, watermark = null }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;
  const index = scenes.findIndex(s => time >= s.start && time < s.end);
  const scene = scenes[index];
  if (!scene) return h(AbsoluteFill, { style: { background: '#000' } }, audio && h(Audio, { src: audio }));
  const local = time - scene.start;
  const duration = Math.max(0.001, scene.end - scene.start);
  const wordIndex = (scene.words || []).findIndex((word, i, all) => time >= word[1] && (i === all.length - 1 || time < all[i + 1][1]));
  const caption = wordIndex >= 0 ? scene.words.slice(Math.floor(wordIndex / 3) * 3, Math.floor(wordIndex / 3) * 3 + 3).map(word => word[0]).join(' ') : scene.words?.length ? '' : scene.text;
  const fade = Math.min(1, local / 0.2, (duration - local) / 0.2);
  const scale = interpolate(local, [0, duration], index % 2 ? [1.08, 1.01] : [1.01, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const localFrame = Math.max(0, frame - Math.round(scene.start * fps));
  const lastFrame = Number.isFinite(scene.videoDuration) && scene.videoDuration > 0 ? Math.max(0, Math.ceil(scene.videoDuration * fps) - 1) : null;
  const video = scene.video && h(OffthreadVideo, { src: scene.video, muted: true, style: { width: '100%', height: '100%', objectFit: 'cover' } });
  const media = scene.video
    ? h(Sequence, { from: Math.round(scene.start * fps), durationInFrames: Math.max(1, Math.ceil(duration * fps)) }, lastFrame !== null && localFrame > lastFrame ? h(Freeze, { frame: lastFrame }, video) : video)
    : scene.image ? h(Img, { src: scene.image, style: { width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})` } }) : null;
  return h(AbsoluteFill, { style: { background: '#000', overflow: 'hidden' } },
    h(AbsoluteFill, { style: { opacity: Math.max(0, fade) } }, media),
    caption && h('div', { style: { position: 'absolute', bottom: '8%', left: '8%', right: '8%', color: 'white', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 700, fontSize: Math.max(12, Math.round(Math.min(width, height) * 0.06)), textShadow: '0 2px 6px black', opacity: Math.max(0, fade) } }, caption),
    watermark && h('div', { style: { position: 'absolute', top: '3%', right: '3%', color: 'white', opacity: 0.8, fontFamily: 'sans-serif', fontSize: 20, textShadow: '0 2px 6px black' } }, watermark),
    audio && h(Audio, { src: audio }));
}

function Root() {
  return h(Composition, { id: 'TukangNgonten', component: MotionVideo, width: 720, height: 1280, fps: 30, durationInFrames: 30,
    defaultProps: { scenes: [], audio: null },
    calculateMetadata: ({ props }) => ({ durationInFrames: Math.max(1, Math.ceil((props.scenes.at(-1)?.end || 1) * (props.fps || 30))), fps: props.fps || 30, width: props.width || 720, height: props.height || 1280 }) });
}
registerRoot(Root);
