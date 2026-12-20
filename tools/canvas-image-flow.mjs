let canvasPrepareQueue = Promise.resolve();

export async function selectCanvasMode(runtime = globalThis) {
  const { page, snapshot } = runtime;
  const selected = page.getByRole('button', { name: /Batalkan pilihan Canvas|Deselect Canvas|Remove Canvas/i });
  if (await selected.count()) return;
  const tools = page.getByRole('button', { name: /Upload & alat|Upload & tools|Upload and tools|Add files and tools/i });
  if (runtime.playwright) {
    let ready = false;
    for (let i = 0; i < 60; i++) {
      if (await runtime.googleSignInRequired()) throw new Error('Gemini belum login. Klik Login pada jendela Chrome profil Tukang Ngonten.');
      if (await tools.isVisible()) { ready = true; break; }
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    if (!ready) throw new Error('Alat Canvas belum tersedia di Gemini pada profil ini.');
  } else await tools.waitFor({ timeout: 30000 });
  if (runtime.playwright) {
    // Background tabs may never satisfy Playwright's pointer-stability check.
    if (await tools.getAttribute('aria-expanded') !== 'true') {
      if (!await tools.isEnabled()) throw new Error('Menu alat Gemini sedang nonaktif. Tunggu dan coba kembali.');
      await tools.evaluate(el => el.click(), undefined, { timeout: 5000 });
    }
    try { await page.getByRole('menuitem', { name: /Alat lainnya|More tools/i }).or(page.getByRole('menuitemcheckbox', { name: 'Canvas', exact: true })).first().waitFor({ state: 'visible', timeout: 10000 }); }
    catch { throw new Error('Menu alat Gemini belum terbuka. Periksa tab Canvas.'); }
  } else await tools.evaluate(el => el.click());
  await snapshot();
  const canvas = page.getByRole('menuitemcheckbox', { name: 'Canvas', exact: true });
  if (!await canvas.count() || !await canvas.isVisible()) {
    const more = page.getByRole('menuitem', { name: /Alat lainnya|More tools/i });
    if (runtime.playwright) await more.evaluate(el => {
      el.focus();
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', code: 'ArrowRight', bubbles: true }));
      el.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight', code: 'ArrowRight', bubbles: true }));
    }, undefined, { timeout: 10000 });
    else await more.evaluate(el => el.click());
    await snapshot();
  }
  await canvas.waitFor({ timeout: 15000 });
  if (await canvas.getAttribute('aria-checked') === 'true') await tools.evaluate(el => el.click());
  else if (runtime.playwright) {
    if (!await canvas.isEnabled()) throw new Error('Pilihan Canvas sedang nonaktif.');
    await canvas.evaluate(el => el.click(), undefined, { timeout: 5000 });
  }
  else await canvas.evaluate(el => el.click());
  await snapshot();
  try { await selected.waitFor({ timeout: 20000 }); }
  catch { throw new Error('Gemini belum mengaktifkan mode Canvas. Periksa tab Gemini dan coba lagi.'); }
}

// Runs in the Browse browser sandbox using Gemini's Canvas mode.
export async function canvasImageFlow(job, filename, runtime = globalThis) {
  const { page, files } = runtime;
  const images = page.locator('img[alt$="buatan AI"], img[alt*="AI-generated" i], img[alt*="AI generated" i], img[alt*="generated image" i]');
  const prepare = async () => {
  await page.goto('https://gemini.google.com/app', { waitUntil: 'domcontentloaded' });
  if (await runtime.googleSignInRequired?.() || page.url && /accounts\.google\.com/.test(page.url())) throw new Error('Gemini belum login. Login langsung di profil Tukang Ngonten yang dipilih.');
  const textbox = page.getByRole('textbox', { name: /Masukkan perintah untuk Gemini|Enter a prompt|Ask Gemini|Prompt Gemini/i });
  await textbox.waitFor({ timeout: 30000 });
  await (runtime.selectCanvasMode ? runtime.selectCanvasMode() : selectCanvasMode(runtime));
  if (job.references?.length) {
    const uploads = job.references.map((ref, index) => {
      const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(ref.dataUrl || '');
      if (!match || match[2].length > 3 * 1024 * 1024) throw new Error('Referensi karakter harus PNG, JPEG, atau WebP dan berukuran maksimal 2 MB.');
      return { name: `character-${index + 1}.${match[1] === 'jpeg' ? 'jpg' : match[1]}`, data: match[2] };
    });
    await page.locator('input[type="file"][accept*="image/"]').setInputFiles(runtime.playwright ? uploads.map(file => ({ name: file.name, mimeType: file.name.endsWith('.jpg') ? 'image/jpeg' : 'image/' + file.name.split('.').pop(), buffer: Buffer.from(file.data, 'base64') })) : uploads);
  }
  await textbox.fill(job.prompt);
  await page.getByRole('button', { name: /^(Kirim pesan|Send message|Send)$/i }).waitFor({ timeout: 15000 });
  const send = page.getByRole('button', { name: /^(Kirim pesan|Send message|Send)$/i });
  if (runtime.playwright) {
    const until = Date.now() + 15000;
    while ((!await send.isEnabled() || await send.getAttribute('aria-disabled') === 'true') && Date.now() < until) await new Promise(resolve => setTimeout(resolve, 250));
    if (!await send.isEnabled() || await send.getAttribute('aria-disabled') === 'true') throw new Error('Tombol kirim Gemini belum aktif. Periksa prompt dan referensi gambar.');
  }
  // Tabs running in the background may not satisfy pointer stability checks.
  await send.evaluate(el => el.click());
  try {
    const stop = page.getByRole('button', { name: /Hentikan respons|Stop response|Stop generating/i });
    if (runtime.playwright) await stop.or(images.first()).first().waitFor({ timeout: 15000 });
    else await stop.waitFor({ timeout: 15000 });
  }
  catch { throw new Error('Status pengiriman prompt belum jelas. Periksa tab Gemini sebelum mencoba lagi.'); }
  };
  if (runtime.playwright) {
    // Prepare menus one at a time; image generation can run concurrently after submission.
    const prepared = canvasPrepareQueue.then(prepare);
    canvasPrepareQueue = prepared.catch(() => {});
    await prepared;
  } else await prepare();
  for (let attempt = 0; attempt < 180; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (!await images.count()) {
      if (attempt % 10 === 0 && /Permission denied|Access denied|Akses ditolak|quota exceeded|You have reached your limit/i.test(await page.locator('body').innerText())) throw new Error('Gemini menolak akses atau kuota gambar telah habis. Periksa profil Google.');
      continue;
    }
    const image = images.last();
    const length = await image.evaluate(el => {
      if (!el.complete || el.naturalWidth < 256 || el.naturalHeight < 256) return 0;
      const canvas = document.createElement('canvas');
      canvas.width = el.naturalWidth; canvas.height = el.naturalHeight;
      canvas.getContext('2d').drawImage(el, 0, 0);
      el.__tuyulTransfer = canvas.toDataURL('image/png');
      return el.__tuyulTransfer.length;
    });
    if (!length) continue;
    let part = '', parts = 0;
    try {
      for (let offset = 0; offset < length; offset += 60000) {
        part += await image.evaluate((el, start) => el.__tuyulTransfer.slice(start, start + 60000), offset);
        if (part.length >= 600000 || offset + 60000 >= length) {
          await files.write(filename + '.' + parts++, part); part = '';
        }
      }
      return { captured: true, parts };
    } finally { await image.evaluate(el => { delete el.__tuyulTransfer; }); }
  }
  throw new Error('Gemini belum menghasilkan gambar. Periksa tab sebelum mencoba kembali.');
}
