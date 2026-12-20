export async function openSceneMedia(blob) {
  if (!blob.type.startsWith('video/')) return createImageBitmap(blob);
  const url = URL.createObjectURL(blob);
  const video = document.createElement('video');
  video.muted = true;
  video.preload = 'auto';
  const ready = new Promise((resolve, reject) => {
    video.onloadeddata = resolve;
    video.onerror = () => reject(new Error('Klip video tidak dapat dibaca.'));
  });
  video.src = url;
  try { await ready; } catch (e) { URL.revokeObjectURL(url); throw e; }
  return {
    width: video.videoWidth, height: video.videoHeight,
    async frame(seconds) {
      // shortcut: klip pendek menahan frame terakhir, buat ulang klip untuk scene lebih panjang.
      const time = Math.max(0, Math.min(seconds, video.duration - 0.05));
      if (Math.abs(video.currentTime - time) > 0.001) {
        await new Promise((resolve, reject) => {
          video.onseeked = resolve;
          video.onerror = () => reject(new Error('Frame video gagal dibaca.'));
          video.currentTime = time;
        });
      }
      return video;
    },
    close() { video.removeAttribute('src'); video.load(); URL.revokeObjectURL(url); }
  };
}
