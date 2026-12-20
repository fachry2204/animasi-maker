import { updateTaskProgress, startProgressClock } from './task-progress.js';

export function bindStudioVoice({ project, loadAudio, save, validateScript }) {
  const button = document.getElementById('generateStudioVoiceBtn');
  const previewButton = document.getElementById('previewStudioVoiceBtn');
  const recoverButton = document.getElementById('recoverStudioVoiceBtn');
  const voiceSelect = document.getElementById('studioVoiceSelect');
  const loading = document.getElementById('studioVoiceLoading');
  const loadingHint = loading.querySelector('small');
  const feedback = document.getElementById('studioVoiceFeedback');
  const jobKey = 'tk2_pw_voice_job';
  let previewAudio, previewUrl;
  voiceSelect.value = project().studioVoice || 'Fola';

  function stopPreview() {
    if (previewAudio) {
      previewAudio.onpause = previewAudio.onplay = previewAudio.onended = null;
      previewAudio.pause();
      previewAudio.src = '';
      URL.revokeObjectURL(previewUrl);
      previewAudio = null;
    }
    previewButton.textContent = 'Preview suara';
  }

  voiceSelect.onchange = async () => {
    stopPreview();
    feedback.textContent = '';
    project().studioVoice = voiceSelect.value;
    if (save) await save();
  };

  async function playPreview(media) {
    if (media) {
      stopPreview();
      previewUrl = URL.createObjectURL(media.blob);
      previewAudio = new Audio(previewUrl);
      previewAudio.onended = () => { previewButton.textContent = 'Preview suara'; };
      previewAudio.onpause = () => { previewButton.textContent = 'Preview suara'; };
      previewAudio.onplay = () => { previewButton.textContent = 'Jeda preview'; };
    }
    try {
      await previewAudio.play();
      previewButton.textContent = 'Jeda preview';
      feedback.textContent = '';
    } catch {
      previewButton.textContent = 'Preview suara';
      feedback.textContent = 'Klik Preview suara untuk memutar sampel yang sudah siap.';
    }
  }

  async function start(preview = false, recoverResult = false) {
    const voice = voiceSelect.value;
    const script = preview ? 'Halo! Ini contoh suara dari Tukang Ngonten. Yuk, kita mulai ceritanya.' : document.getElementById('scriptOut').value.trim();
    const style = preview ? 'Speak in natural conversational Indonesian, with clear pronunciation and a natural pace.' : document.getElementById('voiceStyleOut').value;
    if (!script) { feedback.textContent = 'Isi naskah terlebih dahulu.'; return; }
    if (!preview && /Speaker\s*[12]\s*:/i.test(script)) { feedback.textContent = 'Generasi otomatis ini memakai satu narator. Untuk dialog dua suara, gunakan AI Studio manual.'; return; }
    const durationError = !preview && !recoverResult && validateScript?.(script);
    if (durationError) { feedback.textContent = durationError; return; }
    const projectId = project().id;
    document.getElementById('audioPlayer')?.pause();
    button.disabled = previewButton.disabled = voiceSelect.disabled = true;
    if (recoverButton) recoverButton.disabled = true;
    let stopClock;
    try {
      if (preview) {
        const cached = await LocalFiles.mediaGet('voice-preview:tukang-ngonten:' + voice);
        if (cached) { await playPreview(cached); return; }
      } else stopPreview();
      updateTaskProgress(loading, 0, recoverResult ? 'Sedang mengambil hasil audio…' : preview ? 'Sedang menyiapkan preview suara…' : 'Sedang membuat suara…');
      stopClock = startProgressClock(loading);
      loadingHint.textContent = preview ? 'Sampel suara akan diputar setelah siap.' : 'Audio akan masuk ke editor setelah selesai. Putar atau jeda melalui pemutar aplikasi.';
      feedback.textContent = '';
      const heartbeat = await LocalFiles.get('tk2_pw_worker');
      if (!heartbeat || Date.now() - heartbeat.at > 15000) throw new Error('Penghubung suara belum aktif. Jalankan start-local.ps1, lalu coba lagi.');
      const previous = await LocalFiles.get(jobKey);
      if (previous && ['queued', 'running'].includes(previous.status)) throw new Error('Generasi suara masih berjalan. Tunggu sampai selesai.');
      const id = crypto.randomUUID();
      const config = await LocalFiles.get('tk2_pw_profiles');
      await LocalFiles.set(jobKey, { id, projectId, profileId: config?.selected || 'utama', status: 'queued', voice, preview, recoverResult, script, style, at: Date.now() });
      let fraction = 0.05;
      updateTaskProgress(loading, fraction, 'Menunggu penghubung lokal…');
      const deadline = Date.now() + 9 * 60000;
      let nextHeartbeatCheck = Date.now() + 6000;
      while (Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const job = await LocalFiles.get(jobKey);
        if (!job || job.id !== id) throw new Error('Status generasi berubah. Periksa Google AI Studio sebelum mencoba lagi.');
        if (job.status === 'failed') throw new Error(job.message);
        if (job.status !== 'done' && Date.now() >= nextHeartbeatCheck) {
          const worker = await LocalFiles.get('tk2_pw_worker');
          if (!worker || Date.now() - worker.at > 15000) throw new Error('Penghubung suara berhenti merespons. Periksa hasil di AI Studio sebelum memulai ulang penghubung atau mencoba lagi.');
          nextHeartbeatCheck = Date.now() + 6000;
        }
        const message = job.message || 'Menunggu penghubung lokal…';
        const stage = job.status === 'done' ? 0.95 : /Memindahkan hasil/i.test(message) ? 0.85 : /Run ditekan|memproses audio|belum menampilkan audio/i.test(message) ? 0.55 : /Mengirim perintah Run/i.test(message) ? 0.45 : /dipilih\. Mengisi/i.test(message) ? 0.3 : job.status === 'running' ? 0.15 : 0.05;
        fraction = Math.max(fraction, stage);
        updateTaskProgress(loading, fraction, message);
        if (job.status !== 'done') continue;
        if (project().id !== projectId) throw new Error('Proyek sudah berubah. Audio tersimpan di disk, tetapi tidak dimasukkan ke proyek lain.');
        if (!preview && document.getElementById('scriptOut').value.trim() !== script) throw new Error('Naskah berubah saat generasi berlangsung. Audio tersimpan di disk; periksa kesesuaiannya sebelum impor manual.');
        const media = await LocalFiles.mediaGet(job.mediaKey);
        if (!media) throw new Error('Audio hasil generasi tidak ditemukan di disk.');
        if (preview) { await playPreview(media); updateTaskProgress(loading, 1, 'Sampel suara siap.'); return; }
        if (await loadAudio(new File([media.blob], `voiceover-${voice.toLowerCase()}.wav`, { type: 'audio/wav' }), script) === false) throw new Error('Audio selesai dibuat, tetapi gagal dimasukkan. Periksa pesan editor; hasil tetap tersimpan di disk.');
        feedback.textContent = `Voice over ${voice} selesai dan dimasukkan ke editor. Hasil juga tersimpan di disk.`;
        updateTaskProgress(loading, 1, 'Voice over selesai.');
        return;
      }
      throw new Error('Batas tunggu tercapai. Periksa AI Studio sebelum mencoba lagi agar tidak membuat audio ganda.');
    } catch (e) { feedback.textContent = e.message; }
    finally { stopClock?.(); loading.hidden = true; button.disabled = previewButton.disabled = voiceSelect.disabled = false; if (recoverButton) recoverButton.disabled = false; }
  }
  button.onclick = () => start();
  if (recoverButton) recoverButton.onclick = () => start(false, true);
  previewButton.onclick = async () => {
    if (!previewAudio) return start(true);
    if (previewAudio.paused) return playPreview();
    previewAudio.pause();
    previewButton.textContent = 'Preview suara';
  };
}
