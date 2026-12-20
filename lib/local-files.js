/* Shared file storage used by the browser editor and media store. */
(() => {
  const base = new URL('../api/storage.php', document.currentScript.src);
  let queue = Promise.resolve();
  let pending = 0;
  async function request(action, key = '', body, raw = false, prefix = '') {
    const url = new URL(base);
    url.search = new URLSearchParams({ action, key, prefix });
    const headers = { 'X-Tuyul-Local': '1' };
    if (body !== undefined) headers['Content-Type'] = raw ? body.type || 'application/octet-stream' : 'application/json';
    const res = await fetch(url, { method: body === undefined ? 'GET' : 'POST', headers, body: body === undefined ? undefined : raw ? body : JSON.stringify(body) });
    if (raw && action === 'media-get' && res.status === 404) return null;
    if (!res.ok) {
      const info = await res.json().catch(() => ({}));
      throw new Error(info.error || `Penyimpanan lokal gagal (${res.status}).`);
    }
    return raw && action === 'media-get' ? res.blob() : res.json();
  }
  function write(action, key, value, raw = false) {
    pending++;
    const result = queue.then(() => request(action, key, value, raw)).finally(() => pending--);
    queue = result.catch(() => {});
    return result;
  }
  window.LocalFiles = {
    get: async key => { await queue; return request('get', key); },
    set: (key, value) => write('set', key, value),
    remove: key => write('remove', key, null),
    mediaPut: (key, blob) => write('media-put', key, blob, true),
    mediaGet: async key => { await queue; const blob = await request('media-get', key, undefined, true); return blob ? { blob, type: blob.type } : null; },
    mediaKeys: async prefix => { await queue; return request('media-keys', '', undefined, false, prefix); },
    mediaList: async prefix => { await queue; return request('media-list', '', undefined, false, prefix); },
    mediaRemove: key => write('media-remove', key, null),
    flush: () => queue
  };
  window.addEventListener('beforeunload', e => {
    if (pending) { e.preventDefault(); e.returnValue = ''; }
  });
  window.addEventListener('unhandledrejection', e => {
    if (!String(e.reason?.message).includes('Penyimpanan')) return;
    const box = document.getElementById('localStorageStatus');
    if (box) { box.hidden = false; box.textContent = e.reason.message; }
  });
})();
