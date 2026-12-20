// Only directory handles are stored here; project and media data remain in local storage files.
function openHandles() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('tukang-ngonten-destinations', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('handles');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getProjectDestination(id) {
  const db = await openHandles();
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction('handles', 'readonly').objectStore('handles').get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } finally { db.close(); }
}

export async function setProjectDestination(id, handle) {
  const db = await openHandles();
  try {
    await new Promise((resolve, reject) => {
      const transaction = db.transaction('handles', 'readwrite');
      transaction.objectStore('handles').put(handle, id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error || new Error('Lokasi tidak dapat disimpan.'));
    });
  } finally { db.close(); }
}
