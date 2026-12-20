/* Media blobs are persisted as files by the local PHP backend. */
const MediaStore = (() => {
  const urls = new Map();
  function drop(key) {
    if (urls.has(key)) URL.revokeObjectURL(urls.get(key));
    urls.delete(key);
  }
  return {
    async put(key, blob) { await LocalFiles.mediaPut(key, blob); drop(key); window.dispatchEvent(new CustomEvent('tk-project-media-change', { detail: { key } })); },
    get: key => LocalFiles.mediaGet(key),
    async url(key) {
      if (urls.has(key)) return urls.get(key);
      const rec = await LocalFiles.mediaGet(key);
      if (!rec) return null;
      const url = URL.createObjectURL(rec.blob);
      urls.set(key, url);
      return url;
    },
    keys: prefix => LocalFiles.mediaKeys(prefix),
    list: prefix => LocalFiles.mediaList(prefix),
    async remove(key) { await LocalFiles.mediaRemove(key); drop(key); window.dispatchEvent(new CustomEvent('tk-project-media-change', { detail: { key } })); }
  };
})();
