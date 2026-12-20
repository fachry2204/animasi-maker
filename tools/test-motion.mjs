import assert from 'node:assert/strict';
import { motionCamera } from '../vendor/motion-runtime.mjs';

for (const fps of [10, 24, 30, 60]) {
  for (const index of [0, 1, 2, 3]) {
    const start = motionCamera(index, 0, fps);
    const end = motionCamera(index, 1, fps);
    assert.notEqual(start.x, end.x, 'Camera must move across each scene');
    for (const p of [0, 0.25, 0.5, 0.75, 1]) {
      const camera = motionCamera(index, p, fps);
      assert.ok(Object.values(camera).every(Number.isFinite));
      assert.ok(camera.z >= 1.07 && Math.abs(camera.x) <= 0.015 && Math.abs(camera.y) <= 0.006);
      assert.deepEqual(motionCamera(index, p, fps), camera, 'Motion must be deterministic');
    }
  }
}
console.log('Motion frame checks passed');
