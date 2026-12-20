const configKey = 'tk2_pw_profiles';
const defaultProfile = { id: 'utama', name: 'Profil Utama' };

export function bindGoogleProfiles({ isBusy, refresh }) {
  const el = id => document.getElementById(id);
  const dialog = el('googleProfilesDialog');
  const opener = el('googleProfilesBtn');
  const select = el('googleProfileSelect');
  const open = el('googleProfileOpen');
  const connect = el('googleChromeConnect');
  const add = el('googleProfileAdd');
  const name = el('googleProfileName');
  const feedback = el('googleProfileFeedback');
  let config;

  async function read() {
    return await LocalFiles.get(configKey) || { selected: defaultProfile.id, profiles: [defaultProfile] };
  }
  function render() {
    select.replaceChildren(...config.profiles.map(profile => new Option(profile.name, profile.id)));
    select.value = config.selected;
    opener.textContent = 'Profil Google';
  }
  async function working() {
    if (isBusy()) return true;
    const jobs = await Promise.all(['tk2_pw_voice_job', ...Array.from({ length: 5 }, (_, i) => 'tk2_pw_image_job' + (i ? '_' + i : '')), 'tk2_pw_canvas_open', 'tk2_pw_profile_open', 'tk2_pw_active_chrome_connect'].map(key => LocalFiles.get(key)));
    return jobs.some(job => ['queued', 'running'].includes(job?.status));
  }
  async function change(action, onError) {
    select.disabled = add.disabled = open.disabled = connect.disabled = true;
    try {
      if (await working()) throw new Error('Tunggu proses generasi atau pembukaan profil selesai.');
      await action();
    } catch (error) { feedback.textContent = error.message; onError?.(error); }
    finally { if (config) render(); select.disabled = add.disabled = open.disabled = connect.disabled = false; }
  }
  opener.onclick = async () => {
    dialog.showModal();
    feedback.textContent = 'Memuat profil…';
    try {
      config = await read();
      render();
      feedback.textContent = '';
    } catch (error) { feedback.textContent = error.message; }
  };
  el('googleProfilesClose').onclick = () => dialog.close();
  select.onchange = () => {
    const selected = select.value;
    return change(async () => {
      config = { ...await read(), selected };
      await LocalFiles.set(configKey, config);
      feedback.textContent = 'Profil aktif tersimpan.';
      refresh().catch(() => {});
    });
  };
  el('googleProfilesForm').onsubmit = event => {
    event.preventDefault();
    const label = name.value.trim();
    if (!label) { feedback.textContent = 'Masukkan nama profil.'; return; }
    return change(async () => {
      const profile = { id: crypto.randomUUID(), name: label };
      const current = await read();
      config = { selected: profile.id, profiles: [...current.profiles, profile] };
      await LocalFiles.set(configKey, config);
      name.value = '';
      feedback.textContent = 'Profil ditambahkan. Klik Buka profil / Login Google.';
      refresh().catch(() => {});
    });
  };
  const connectChrome = onError => change(async () => {
    const heartbeat = await LocalFiles.get('tk2_pw_worker');
    if (!heartbeat || Date.now() - heartbeat.at > 15000) throw new Error('Worker Playwright belum aktif. Jalankan server lokal.');
    const id = crypto.randomUUID();
    const originalUrl = location.href;
    const marker = new URL(location.href);
    marker.hash = 'tk-chrome-' + id;
    history.replaceState(null, '', marker);
    try {
      await LocalFiles.set('tk2_pw_active_chrome_connect', { id, status: 'queued' });
      feedback.textContent = 'Menyiapkan koneksi Chrome…';
      const until = Date.now() + 230000;
      while (Date.now() < until) {
        const job = await LocalFiles.get('tk2_pw_active_chrome_connect');
        if (job?.id === id) {
          if (job.status === 'failed') throw new Error(job.message);
          if (job.status === 'done') {
            config = await read();
            feedback.textContent = job.loginRequired ? 'Chrome terhubung. Gemini pada profil ini masih perlu login.' : 'Chrome aktif terhubung. Sesi Google siap digunakan.';
            refresh().catch(() => {});
            return;
          }
          feedback.textContent = job.message || 'Menunggu koneksi Chrome…';
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      throw new Error('Koneksi Chrome belum selesai. Periksa dialog izin Chrome.');
    } finally {
      if (location.hash === marker.hash) history.replaceState(null, '', originalUrl);
    }
  }, onError);
  connect.onclick = () => connectChrome();
  open.onclick = () => change(async () => {
    const heartbeat = await LocalFiles.get('tk2_pw_worker');
    if (!heartbeat || Date.now() - heartbeat.at > 15000) throw new Error('Worker Playwright belum aktif. Jalankan server lokal.');
    const id = crypto.randomUUID();
    config = await read();
    await LocalFiles.set('tk2_pw_profile_open', { id, profileId: config.selected, status: 'queued' });
    feedback.textContent = 'Membuka Chrome profil khusus…';
    const until = Date.now() + 70000;
    while (Date.now() < until) {
      const job = await LocalFiles.get('tk2_pw_profile_open');
      if (job?.id === id && job.status === 'done') {
        feedback.textContent = job.loginRequired === false ? 'Chrome sudah terbuka. Sesi Google dapat digunakan.' : 'Chrome khusus sudah terbuka. Klik Login pada halaman Gemini tersebut. Login di profil Chrome biasa tidak berlaku di profil khusus ini.';
        refresh().catch(() => {});
        return;
      }
      if (job?.id === id && job.status === 'failed') throw new Error(job.message);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    throw new Error('Chrome belum selesai dibuka. Periksa jendela profil.');
  });
  return async onError => {
    try {
      if ((await read()).selected === 'chrome-aktif') await connectChrome(onError);
    } catch (error) { onError?.(error); }
  };
}
