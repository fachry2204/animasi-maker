// Executed by Browse in its browser sandbox; no API requests or credentials.
export async function studioFlow(input, runtime = globalThis) {
  const { page, browse, snapshot, captureStudioAudio, muteStudioAudio } = runtime;
  if (input.recoverResult && runtime.playwright) return recoverStudioAudio(input, runtime);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const click = async locator => {
    await locator.evaluate(button => button.click());
  };
  await page.goto('https://aistudio.google.com/generate-speech', { waitUntil: 'domcontentloaded' });
  if (await runtime.googleSignInRequired?.() || page.url && /accounts\.google\.com/.test(page.url())) throw new Error("AI Studio belum login. Login langsung di profil Tukang Ngonten yang dipilih.");
  await browse.eval({ world: 'main', expression: `(${muteStudioAudio.toString()})()` });
  await snapshot();
  const newDialog = page.getByRole('button', { name: 'Create new dialog', exact: true });
  if (runtime.playwright) {
    let ready = false;
    for (let i = 0; i < 90; i++) {
      if (await runtime.googleSignInRequired()) throw new Error('AI Studio belum login. Klik Login di jendela Chrome profil Tukang Ngonten.');
      if (await newDialog.isVisible()) { ready = true; break; }
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    if (!ready) throw new Error('Halaman dialog AI Studio belum siap.');
  } else await newDialog.waitFor({ timeout: 45000 });
  await click(newDialog);
  const speech = page.getByRole('textbox', { name: 'Speech block text', exact: true });
  const initialVoicePanel = page.getByRole('button', { name: 'Close panel', exact: true });
  for (let i = 0; i < 20; i++) {
    await snapshot();
    if (await initialVoicePanel.isVisible()) await click(initialVoicePanel);
    if (await speech.isVisible()) break;
    if (i % 3 === 0 && await newDialog.isVisible()) await click(newDialog);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  await speech.waitFor({ timeout: 5000 });
  const voice = input.voice || 'Fola';
  const speaker = page.getByRole('button', { name: /^Speaker 1 -/ });
  const selectedSpeaker = page.getByRole('button', { name: 'Speaker 1 - ' + voice, exact: true });
  const close = page.getByRole('button', { name: 'Close panel', exact: true });
  // Wait for the animation/initial default voice to settle before testing selection.
  await speaker.waitFor({ state: 'visible', timeout: 10000 });
  if (!await selectedSpeaker.isVisible()) {
    await click(speaker);
    await snapshot();
    const search = page.getByRole('textbox', { name: 'Search voices', exact: true });
    await search.waitFor({ state: 'visible', timeout: 10000 });
    const currentVoice = page.getByRole('button', { name: voice + ' (Current)', exact: true });
    const candidate = page.getByRole('button', { name: voice, exact: true });
    // AI Studio labels a selected voice "Fola (Current)" rather than "Fola".
    // A current voice is already correct; do not search for or click it again.
    if (!await currentVoice.count()) {
      if (!await candidate.isVisible()) {
        await search.fill(voice);
        try { await candidate.or(currentVoice).first().waitFor({ state: 'visible', timeout: 10000 }); }
        catch { throw new Error('Suara ' + voice + ' tidak ditemukan di AI Studio. Periksa daftar suara.'); }
      }
      if (!await currentVoice.count()) await click(candidate);
    }
    if (await close.isVisible()) await click(close);
  }
  try { await selectedSpeaker.waitFor({ state: 'visible', timeout: 10000 }); }
  catch { throw new Error('AI Studio belum memilih suara ' + voice + '. Periksa panel Speaker settings.'); }
  await runtime.report?.('Suara ' + voice + ' dipilih. Mengisi naskah dan style…');
  await speech.fill(input.script, { force: true });
  await click(page.getByRole('button', { name: 'Style', exact: true }));
  await snapshot();
  await page.getByRole('textbox', { name: 'Describe the voice style', exact: true }).fill(input.style || 'Natural Indonesian narration, warm, expressive, clear articulation.', { force: true });
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await snapshot();
  if (!await selectedSpeaker.isVisible()) throw new Error('Suara pilihan belum dipilih.');
  if (runtime.playwright) {
    const backdrop = page.locator('.cdk-overlay-backdrop.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing');
    if (await backdrop.count() && await backdrop.first().isVisible()) {
      await backdrop.first().evaluate(element => element.click(), undefined, { timeout: 5000 });
      try { await backdrop.first().waitFor({ state: 'hidden', timeout: 5000 }); }
      catch { throw new Error('Menu AI Studio masih menutupi tombol Run. Tutup menu di AI Studio sebelum mencoba lagi.'); }
    }
  }
  const run = page.getByRole('button', { name: /^Run(?:\s|$)/i });
  // The Run button can exist while AI Studio is still validating the speech block.
  // Wait for the actual enabled state before sending exactly one generation request.
  let runReady = false;
  for (let i = 0; i < 30; i++) {
    if (await run.count() === 1 && await run.isVisible() && await run.isEnabled() && await run.getAttribute('aria-disabled') !== 'true') {
      runReady = true;
      break;
    }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  if (!runReady) throw new Error('Tombol Run AI Studio belum aktif setelah 15 detik. Periksa naskah, style, dan pengaturan model di tab AI Studio.');
  await runtime.report?.('Mengirim perintah Run ke AI Studio…');
  // Background Chrome tabs can fail pointer-stability checks; send Run once through the button.
  if (runtime.playwright) await run.evaluate(button => button.click(), undefined, { timeout: 10000 });
  else await click(run);
  // Never retry Run automatically: the first request may already consume quota.
  await runtime.report?.('Run ditekan. Menunggu konfirmasi AI Studio…');
  const download = page.getByRole('button', { name: 'Download', exact: true });
  const minimumDuration = input.preview ? 1.5 : 0.25;
  let generationStarted = false;
  let idleSeconds = 0;
  let downloadWithoutAudio = 0;
  for (let i = 0; i < 360; i++) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const audioCount = await browse.eval({ world: 'main', expression: `[...document.querySelectorAll("audio")].filter(a => a.currentSrc && a.duration >= ${minimumDuration}).length` });
    const ready = audioCount === 1;
    const stop = page.getByRole('button', { name: /^Stop(?:\s|$)/i });
    const generating = await stop.count() > 0 && await stop.isVisible();
    const runAvailable = await run.count() === 1 && await run.isVisible() && await run.isEnabled() && await run.getAttribute('aria-disabled') !== 'true';
    if (generating || ready || !runAvailable) {
      idleSeconds = 0;
      if (!generationStarted) {
        generationStarted = true;
        await runtime.report?.('AI Studio sedang memproses audio…');
      }
    } else {
      idleSeconds++;
      if (idleSeconds === 15) await runtime.report?.('AI Studio belum menampilkan audio. Tetap menunggu hasil tanpa mengirim Run ulang…');
    }
    const downloadReady = !generating && await download.count() && await download.isVisible() && await download.isEnabled() && await download.getAttribute('aria-disabled') !== 'true';
    if (downloadReady && audioCount > 1) throw new Error('AI Studio menampilkan lebih dari satu audio; hasil tidak dapat dipilih dengan aman. Periksa tab AI Studio sebelum menggunakan Ambil hasil audio.');
    downloadWithoutAudio = downloadReady && !ready ? downloadWithoutAudio + 1 : 0;
    if (downloadWithoutAudio >= 30) throw new Error('Audio selesai di AI Studio tetapi pemutarnya belum terbaca. Biarkan tab AI Studio terbuka dan gunakan Ambil hasil audio.');
    if (downloadReady && ready) {
      await runtime.report?.('Audio selesai. Memindahkan hasil ke aplikasi…');
      await snapshot();
      await browse.eval({ world: 'main', expression: 'document.querySelectorAll("audio").forEach(a => a.pause())' });
      if (runtime.playwright) return captureReadyStudioAudio(input.audioFileName, runtime);
      return await captureStudioAudio(input.audioFileName);
    }
    if (i % 10 === 0) {
      const body = await page.locator('body').innerText();
      if (/Go further with AI Studio|Set up API billing|quota exceeded|Something went wrong|Too many requests/i.test(body)) throw new Error('AI Studio meminta akses tambahan atau melaporkan kuota/error. Periksa tab AI Studio.');
    }
  }
  throw new Error('AI Studio belum menyelesaikan suara dalam enam menit. Periksa tab sebelum mencoba lagi.');
}

export function muteStudioAudio() {
  const quiet = () => document.querySelectorAll('audio,video').forEach(media => { media.muted = true; });
  quiet();
  document.addEventListener('play', quiet, true);
  new MutationObserver(quiet).observe(document.documentElement, { childList: true, subtree: true });
}

export async function captureStudioAudio(filename, runtime = globalThis) {
  const { browse, files } = runtime;
  const main = fn => browse.eval({ world: 'main', expression: '(' + fn.toString() + ')()' });
  try {
    let count = 0;
    for (let i = 0; i < 60; i++) {
      count = await main(() => [...document.querySelectorAll('audio')].filter(audio => audio.currentSrc && audio.duration >= 0.25).length);
      if (count) break;
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    if (count !== 1) throw new Error('Pemutar hasil AI Studio belum siap atau terdapat beberapa audio.');
    const length = await main(async () => {
      const candidates = [...document.querySelectorAll('audio')].filter(audio => audio.currentSrc && audio.duration >= 0.25);
      if (candidates.length !== 1) throw new Error('Audio hasil generasi belum terbaca atau lebih dari satu audio ditemukan.');
      const src = candidates[0].currentSrc;
      if (!/^(data:audio\/|blob:)/.test(src)) throw new Error('Sumber audio AI Studio tidak didukung.');
      let audio = src;
      if (src.startsWith('blob:')) {
        const blob = await (await fetch(src)).blob();
        if (blob.size > 80 * 1024 * 1024) throw new Error('Audio terlalu besar untuk dipindahkan.');
        audio = await new Promise((resolve, reject) => {
          const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob);
        });
      }
      if (audio.length > 112 * 1024 * 1024) throw new Error('Audio terlalu besar untuk dipindahkan.');
      window.__tuyulVoiceTransfer = audio;
      return audio.length;
    });
    let audio = '';
    const parts = Math.ceil(length / 600000);
    const chunkSize = runtime.playwright ? 600000 : 60000;
    for (let part = 0; part < parts; part++) {
      let audio = '';
      const end = Math.min((part + 1) * 600000, length);
      for (let offset = part * 600000; offset < end; offset += chunkSize) {
        audio += await browse.eval({ world: 'main', expression: `window.__tuyulVoiceTransfer.slice(${offset},${Math.min(offset + chunkSize, end)})` });
      }
      await files.write(filename + '.' + part, audio);
    }
    return { captured: true, parts };
  } finally { await main(() => { delete window.__tuyulVoiceTransfer; }); }
}


async function recoverStudioAudio(input, runtime) {
  const { page, files } = runtime;
  const opener = await page.opener();
  const normalize = value => String(value || '').replace(/\s+/g, ' ').trim();
  const matching = [];
  for (const candidate of page.context().pages()) {
    if (candidate === page || candidate.isClosed() || !/^https:\/\/aistudio\.google\.com\/generate-speech/.test(candidate.url())) continue;
    if (input.profileId === 'chrome-aktif' && (!opener || await candidate.opener() !== opener)) continue;
    const speech = candidate.getByRole('textbox', { name: 'Speech block text', exact: true });
    if (await speech.count() !== 1) continue;
    const text = await speech.evaluate(el => el.value ?? el.innerText ?? el.textContent).catch(() => '');
    if (normalize(text) !== normalize(input.script)) continue;
    const speaker = candidate.getByRole('button', { name: 'Speaker 1 - ' + input.voice, exact: true });
    if (!await speaker.isVisible()) continue;
    const download = candidate.getByRole('button', { name: 'Download', exact: true });
    if (!await download.isVisible() || !await download.isEnabled()) continue;
    matching.push(candidate);
  }
  if (!matching.length) throw new Error('Tidak ditemukan hasil audio yang cocok dengan naskah dan suara ini. Biarkan tab hasil AI Studio terbuka.');
  if (matching.length > 1) throw new Error('Ada beberapa hasil audio yang cocok. Sisakan tab hasil yang ingin diambil.');
  const candidate = matching[0];
  await runtime.report?.('Menemukan audio yang sudah dibuat. Memindahkan ke aplikasi…');
  const transfer = { ...runtime, page: candidate, files, browse: { eval: ({ expression }) => candidate.evaluate(expression) } };
  return captureReadyStudioAudio(input.audioFileName, transfer);
}

async function captureReadyStudioAudio(filename, runtime) {
  try {
    return await captureStudioAudio(filename, runtime);
  } catch (error) {
    throw new Error('Audio sudah tersedia, tetapi transfer belum berhasil. Biarkan tab AI Studio terbuka dan gunakan Ambil hasil audio. ' + error.message);
  }
}
