import { geminiRequest } from './gemini-client.js';
import { setCanvasOverride, currentCanvasUrl } from './canvas.js';

export async function refreshGeminiStatus() {
  const status = await geminiRequest('status');
  document.getElementById('localStorageStatus').textContent = 'Mode lokal · Tanpa login · Data disimpan di folder data · ' + (status.configured ? 'Naskah & transkripsi: Gemini API' : 'Atur API key Gemini untuk naskah dan transkripsi');
  return status;
}

export function bindGeminiSettings() {
  const dialog = document.getElementById('geminiDialog');
  const opener = document.getElementById('geminiSettingsBtn');
  const form = document.getElementById('geminiForm');
  const key = document.getElementById('geminiKey');
  const textModel = document.getElementById('geminiTextModel');
  const audioModel = document.getElementById('geminiAudioModel');
  const feedback = document.getElementById('geminiFeedback');
  const test = document.getElementById('geminiTestBtn');
  const save = document.getElementById('geminiSaveBtn');
  const show = document.getElementById('geminiShowKey');
  const canvasLink = document.getElementById('canvasLink');
  const saveCanvas = document.getElementById('canvasLinkSave');
  function clearKey() { key.value = ''; key.type = 'password'; show.checked = false; }
  dialog.addEventListener('close', () => { clearKey(); opener.focus(); });
  document.getElementById('geminiCloseBtn').onclick = () => dialog.close();
  show.onchange = () => { key.type = show.checked ? 'text' : 'password'; };
  opener.onclick = async () => {
    clearKey();
    feedback.textContent = 'Membaca pengaturan…';
    dialog.showModal();
    canvasLink.value = currentCanvasUrl();
    saveCanvas.disabled = true;
    try {
      canvasLink.value = await LocalFiles.get('tk2_canvas_override') || currentCanvasUrl();
      const status = await refreshGeminiStatus();
      textModel.value = status.textModel;
      audioModel.value = status.audioModel;
      feedback.textContent = status.configured ? 'API key sudah tersimpan. Kosongkan kolom key untuk tetap memakainya.' : 'Masukkan API key Gemini Anda untuk mengaktifkan naskah dan transkripsi.';
    } catch (e) { feedback.textContent = e.message; }
    finally { saveCanvas.disabled = false; }
  };
  saveCanvas.onclick = async () => {
    const url = canvasLink.value.trim();
    if (!/^https:\/\/(share\.gemini\.google|gemini\.google\.com)\//.test(url)) {
      feedback.textContent = 'Masukkan tautan HTTPS Gemini Canvas yang valid.';
      return;
    }
    try {
      await setCanvasOverride(url);
      feedback.textContent = 'Tautan Canvas tersimpan. Gunakan Kirim semua ke Canvas untuk membuat gambar.';
    } catch (e) { feedback.textContent = e.message; }
  };
  form.onsubmit = async e => {
    e.preventDefault();
    save.disabled = test.disabled = true;
    feedback.textContent = 'Menyimpan pengaturan…';
    try {
      await geminiRequest('config', { apiKey: key.value.trim(), textModel: textModel.value.trim(), audioModel: audioModel.value.trim() });
      clearKey();
      await refreshGeminiStatus();
      feedback.textContent = 'Pengaturan tersimpan di komputer ini. Klik Tes koneksi untuk memeriksa akses Gemini.';
    } catch (e) { feedback.textContent = e.message; }
    finally { save.disabled = test.disabled = false; }
  };
  test.onclick = async () => {
    if (key.value.trim()) { feedback.textContent = 'Simpan API key terlebih dahulu sebelum menguji koneksi.'; return; }
    save.disabled = test.disabled = true;
    feedback.textContent = 'Menguji koneksi Gemini…';
    try {
      const result = await geminiRequest('test', {});
      feedback.textContent = `Koneksi berhasil. Model: ${result.model}.`;
    } catch (e) { feedback.textContent = e.message; }
    finally { save.disabled = test.disabled = false; }
  };
}
