import { geminiRequest } from './gemini-client.js';

export function bindCharacterStudio(api) {
  const el = id => document.getElementById(id);
  const dialog = el('characterDialog');
  const feedback = el('characterFeedback');
  let busy = false;
  const dataURL = blob => new Promise((resolve, reject) => {
    const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob);
  });
  async function run(task) {
    if (busy) return;
    busy = true;
    dialog.setAttribute('aria-busy', 'true');
    dialog.querySelectorAll('button:not(#characterClose),input,textarea,select').forEach(x => x.disabled = true);
    feedback.textContent = 'Memproses dan menyimpan ke disk… Jangan tutup halaman.';
    try { await task(); feedback.textContent = 'Tersimpan di disk. Hasil dapat ditinjau di panel ini.'; }
    catch (e) { feedback.textContent = e.message; }
    finally { busy = false; dialog.removeAttribute('aria-busy'); dialog.querySelectorAll('button,input,textarea,select').forEach(x => x.disabled = false); }
  }
  el('characterClose').onclick = () => dialog.close();
  async function preview(key, target) {
    const url = await MediaStore.url(key);
    target.hidden = !url;
    if (url) target.src = url; else target.removeAttribute('src');
  }
  function scene() {
    const sc = api.project().scenes.find(s => String(s.n) === el('characterScene').value);
    if (!sc) throw new Error('Buat scene terlebih dahulu di editor.');
    return sc;
  }
  async function showScene() {
    const sc = api.project().scenes.find(s => String(s.n) === el('characterScene').value);
    el('characterAction').value = sc?.characterAction || '';
    el('characterVideoPreview').hidden = true;
    if (sc?.videoClip) await preview(`${api.project().id}:img:${sc.n}`, el('characterVideoPreview'));
  }
  el('characterStudioBtn').onclick = async () => {
    dialog.showModal();
    if (busy) return;
    el('characterDescription').value = api.project().characterDescription || '';
    el('characterScene').replaceChildren(...api.project().scenes.filter(s => s.kind !== 'text').map(s => new Option(`Scene ${s.n}: ${s.text.slice(0, 70)}`, s.n)));
    try {
      await Promise.all([preview(`${api.project().id}:character`, el('characterPreview')), showScene()]);
    } catch (e) { feedback.textContent = e.message; }
  };
  el('characterScene').onchange = () => run(showScene);
  el('characterDescription').onchange = () => run(async () => { api.project().characterDescription = el('characterDescription').value; await api.save(); });
  el('characterAction').onchange = () => run(async () => { scene().characterAction = el('characterAction').value; await api.save(); });
  async function reference() {
    const rec = await MediaStore.get(`${api.project().id}:character`);
    if (!rec) throw new Error('Buat atau impor referensi karakter terlebih dahulu.');
    return dataURL(rec.blob);
  }
  async function saveReference(blob) {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(blob.type) || blob.size > 4 * 1024 * 1024) throw new Error('Referensi harus PNG/JPEG/WebP maksimal 4 MB.');
    await MediaStore.put(`${api.project().id}:character`, blob);
    api.project().characterDescription = el('characterDescription').value;
    await api.save(); await preview(`${api.project().id}:character`, el('characterPreview'));
  }
  el('characterUpload').onchange = e => { const file = e.target.files[0]; if (file) run(() => saveReference(file)); e.target.value = ''; };
  el('characterForm').onsubmit = e => {
    e.preventDefault(); run(async () => {
      const result = await geminiRequest('image', { model: el('characterModel').value, prompt: `Create a character reference sheet: front, side, back full body and facial expressions on a plain background. Same identity, proportions and outfit in every view. ${el('characterDescription').value}` });
      await saveReference(await (await fetch(result.media)).blob());
    });
  };
  async function saveVideo(sc, blob) {
    if (blob.type !== 'video/mp4' || blob.size > 100 * 1024 * 1024) throw new Error('Klip harus MP4 maksimal 100 MB.');
    await api.saveMedia(sc.n, blob); sc.videoClip = true;
    sc.characterAction = el('characterAction').value;
    await api.save(); api.refresh(); await showScene();
  }
  el('characterGenerateVideo').onclick = () => run(async () => {
    const sc = scene();
    if (!el('characterAction').value.trim()) throw new Error('Isi aksi tubuh dan ekspresi terlebih dahulu.');
    const result = await geminiRequest('video', { model: el('characterVideoModel').value, ratio: api.project().ratio, reference: await reference(), prompt: `Animate one character from this reference sheet in one continuous scene, never animate the sheet layout. Preserve identity and clothing. Real body movement and interaction. Duration about ${Math.max(3, Math.min(15, sc.end - sc.start))} seconds. Character: ${el('characterDescription').value}. Scene: ${sc.text}. Action: ${el('characterAction').value}` });
    await saveVideo(sc, await (await fetch(result.media)).blob());
  });
  el('characterGenerateLocalVideo').onclick = () => run(async () => {
    const sc = scene(), projectId = api.project().id, action = el('characterAction').value.trim();
    if (!action) throw new Error('Isi aksi tubuh dan ekspresi terlebih dahulu.');
    const imageKey = `${projectId}:img:${sc.n}`;
    const original = await MediaStore.get(imageKey);
    if (!original?.blob?.type.startsWith('image/')) throw new Error('Scene harus memiliki gambar sebelum dibuat bergerak.');
    const worker = await LocalFiles.get('tk2_ltx_worker');
    if (!worker || Date.now() - worker.at > 20000) throw new Error('Penghubung LTX belum aktif. Jalankan ulang start-local.ps1.');
    const previous = await LocalFiles.get('tk2_ltx_job');
    if (previous && ['queued', 'running'].includes(previous.status)) throw new Error('LTX sedang memproses scene lain.');
    const id = crypto.randomUUID();
    const digest = async blob => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()))).join(',');
    const before = await digest(original.blob);
    await LocalFiles.set('tk2_ltx_job', { id, projectId, scene: sc.n, imageKey, ratio: api.project().ratio, prompt: `${action}. ${sc.text}`.slice(0, 3000), status: 'queued' });
    feedback.textContent = 'LTX sedang membuat klip di komputer ini. Proses dapat memakan beberapa menit.';
    const deadline = Date.now() + 21 * 60000;
    while (Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 2500));
      const job = await LocalFiles.get('tk2_ltx_job');
      if (!job || job.id !== id) throw new Error('Status LTX berubah; hasil belum diterapkan.');
      if (job.status === 'failed') throw new Error(job.message || 'LTX gagal membuat klip.');
      if (job.status !== 'done') continue;
      const result = await LocalFiles.mediaGet(job.mediaKey);
      const current = await MediaStore.get(imageKey);
      if (api.project().id !== projectId || !current?.blob || await digest(current.blob) !== before) throw new Error('Proyek atau gambar berubah; hasil tidak diterapkan.');
      if (!result?.blob) throw new Error('Klip LTX tidak ditemukan.');
      await MediaStore.put(`${projectId}:ltx-original:${sc.n}:${id}`, original.blob);
      await saveVideo(sc, result.blob);
      return;
    }
    throw new Error('LTX belum selesai; periksa proses sebelum mencoba lagi.');
  });
  el('characterVideoUpload').onchange = e => { const file = e.target.files[0]; if (file) run(() => saveVideo(scene(), file)); e.target.value = ''; };
}
