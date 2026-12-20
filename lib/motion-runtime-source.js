import { spring } from 'remotion';
import { gsap } from 'gsap';
import { eases } from 'animejs';
import { Vector3 } from 'three';

const cameraEase = gsap.parseEase('sine.inOut');

// Pure frame-based values: the video renderer can seek or retry without a running animation clock.
export function motionCamera(index, progress, frameRate) {
  const p = Math.max(0, Math.min(1, progress));
  const sweep = cameraEase(p);
  const lift = eases.inOutSine(p);
  const intro = Math.max(0, Math.min(1, spring({ frame: p * frameRate, fps: frameRate, config: { damping: 28, stiffness: 75 } })));
  const start = new Vector3(index % 2 ? 0.015 : -0.015, index % 3 ? -0.006 : 0.006, 1.07);
  const end = new Vector3(-start.x, -start.y, index % 2 ? 1.07 : 1.11);
  const point = start.lerp(end, sweep);
  return { z: point.z + 0.01 * intro, x: point.x, y: point.y * lift };
}
