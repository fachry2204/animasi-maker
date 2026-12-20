const endpoint = new URL('../api/storage.php', import.meta.url);
async function request(action, key, body, extra = {}) {
  const url = new URL(endpoint);
  url.search = new URLSearchParams({ action, key, ...extra });
  const response = await fetch(url, { method: body === undefined ? 'GET' : 'POST', headers: { 'X-Tuyul-Local': '1', ...(body === undefined ? {} : { 'Content-Type': 'application/octet-stream' }) }, body });
  if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || `Penyimpanan gagal (${response.status}).`);
  return response;
}

export async function saveProjectZip(handle, id) {
  const response = await request('archive-export', id);
  const writer = await handle.createWritable();
  try { await response.body.pipeTo(writer); }
  catch (error) { await writer.abort().catch(() => {}); throw error; }
}

export async function openProjectZip(file, progress) {
  if (!file.size || file.size > 4 * 1024 ** 3) throw new Error('Ukuran ZIP harus antara 1 byte dan 4 GB.');
  const id = crypto.randomUUID();
  try {
    for (let offset = 0; offset < file.size; offset += 8 * 1024 ** 2) {
      await request('archive-upload', id, file.slice(offset, offset + 8 * 1024 ** 2), { offset });
      progress?.(Math.min(100, Math.round((offset + 8 * 1024 ** 2) * 100 / file.size)));
    }
    return (await (await request('archive-import', id, new Blob())).json()).project;
  } finally { await request('archive-discard', id, new Blob()).catch(() => {}); }
}

export async function cleanProjectCache() {
  return (await request('cache-clean', 'cache', new Blob())).json();
}
