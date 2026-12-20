const MANIFEST = 'tukang-ngonten.json';
const CATEGORIES = ['naskah', 'audio', 'musik', 'gambar', 'video', 'karakter', 'aset', 'lainnya'];

async function writeFile(dir, name, data) {
  const handle = await dir.getFileHandle(name, { create: true });
  const stream = await handle.createWritable();
  try { await stream.write(data); await stream.close(); }
  catch (error) { await stream.abort().catch(() => {}); throw error; }
}

async function ensureTrackedOrAbsent(directory, name, tracked) {
  if (tracked) return;
  try { await directory.getFileHandle(name); }
  catch (error) { if (error.name === 'NotFoundError') return; throw error; }
  throw new Error(`File ${name} sudah ada dan bukan bagian dari proyek. Pilih folder lain.`);
}

export async function createProjectDirectory(parent, title) {
  const safe = String(title || 'Proyek').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 50) || 'Proyek';
  return parent.getDirectoryHandle(`TukangNgonten-${safe}-${crypto.randomUUID()}`, { create: true });
}

function mediaCategory(suffix, type) {
  if (suffix.startsWith(':character')) return 'karakter';
  if (suffix.startsWith(':asset:')) return 'aset';
  if (suffix === ':music') return 'musik';
  if (type.startsWith('audio/')) return 'audio';
  if (type.startsWith('video/')) return 'video';
  if (type.startsWith('image/')) return 'gambar';
  return 'lainnya';
}

async function mediaName(suffix, type) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(suffix));
  const hash = [...new Uint8Array(bytes)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('');
  const label = suffix.slice(1).replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 35) || 'media';
  const extensions = { 'audio/wav': 'wav', 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'video/mp4': 'mp4', 'video/webm': 'webm' };
  return `${label}-${hash}.${extensions[type] || 'bin'}`;
}

async function saveCharacterReferences(directory, project, previous) {
  const references = [];
  for (const [index, hero] of (project.heroes || []).entries()) {
    if (hero?.ref) references.push([`tokoh-${index + 1}`, hero.ref]);
    if (hero?.sourceRef) references.push([`sumber-tokoh-${index + 1}`, hero.sourceRef]);
  }
  for (const speaker of ['s1', 's2']) if (project.cast?.[speaker]?.ref) references.push([`dialog-${speaker}`, project.cast[speaker].ref]);
  const old = new Map((previous?.characterRefs || []).map(item => [item.name, item]));
  const saved = [];
  for (const [label, value] of references) {
    const match = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.exec(value);
    if (!match) throw new Error('Referensi karakter tidak valid.');
    const name = `${label}.${match[1] === 'jpeg' ? 'jpg' : match[1]}`;
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
    const revision = [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, '0')).join('');
    let current = false;
    if (old.get(name)?.revision === revision) {
      try { await directory.getFileHandle(name); current = true; } catch (error) { if (error.name !== 'NotFoundError') throw error; }
    }
    if (!current) {
      await ensureTrackedOrAbsent(directory, name, old.has(name));
      await writeFile(directory, name, await (await fetch(value)).blob());
    }
    saved.push({ name, revision });
  }
  return saved;
}

export async function syncProjectFolder(folder, project, mediaStore, sourceId = project.id, sourceOwner = sourceId) {
  let previous = null;
  try {
    const file = await (await folder.getFileHandle(MANIFEST)).getFile();
    if (file.size > 50 * 1024 * 1024) throw new Error('Data proyek folder terlalu besar.');
    previous = JSON.parse(await file.text());
    if (previous?.format !== 'tukang-ngonten-project' || previous.project?.id !== sourceId) throw new Error('Folder ini berisi proyek lain. Pilih folder baru.');
    if (previous.owner && ![project.id, sourceOwner].includes(previous.owner)) throw new Error('Folder ini sudah digunakan oleh salinan proyek lain. Pilih folder baru untuk menyimpan.');
  } catch (error) { if (error.name !== 'NotFoundError') throw error; }
  const dirs = {};
  for (const name of CATEGORIES) dirs[name] = await folder.getDirectoryHandle(name, { create: true });
  const entries = await mediaStore.list(`${project.id}:`);
  const old = new Map((previous?.media || []).map(item => [item.suffix, item]));
  const media = [];
  for (const entry of entries) {
    const suffix = entry.key.slice(project.id.length);
    const category = mediaCategory(suffix, entry.type);
    // Keep the previous asset intact until the new manifest is committed.
    const name = await mediaName(`${suffix}:${entry.revision}`, entry.type);
    const oldEntry = old.get(suffix);
    let current = false;
    if (oldEntry?.category === category && oldEntry.name === name && oldEntry.revision === entry.revision && oldEntry.size === entry.size) {
      try { current = (await (await dirs[category].getFileHandle(name)).getFile()).size === entry.size; } catch (error) { if (error.name !== 'NotFoundError') throw error; }
    }
    if (!current) {
      await ensureTrackedOrAbsent(dirs[category], name, oldEntry?.category === category && oldEntry.name === name);
      const record = await mediaStore.get(entry.key);
      if (!record?.blob || record.blob.size !== entry.size) throw new Error('Media berubah saat menyimpan. Coba lagi.');
      await writeFile(dirs[category], name, record.blob);
    }
    media.push({ suffix, category, name, type: entry.type, size: entry.size, revision: entry.revision });
  }
  const characterRefs = await saveCharacterReferences(dirs.karakter, project, previous);
  await ensureTrackedOrAbsent(dirs.naskah, 'naskah.txt', previous?.version === 2);
  await writeFile(dirs.naskah, 'naskah.txt', String(project.script || ''));
  await writeFile(folder, MANIFEST, JSON.stringify({ format: 'tukang-ngonten-project', version: 2, owner: project.id, project: { ...project, id: sourceId }, media, characterRefs }));
}

export async function readProjectFolder(folder, newId, mediaStore) {
  const manifestFile = await (await folder.getFileHandle(MANIFEST)).getFile();
  if (manifestFile.size > 50 * 1024 * 1024) throw new Error('Data proyek terlalu besar.');
  const data = JSON.parse(await manifestFile.text());
  if (data?.format !== 'tukang-ngonten-project' || ![1, 2].includes(data.version) || !data.project ||
      typeof data.project.title !== 'string' || !/^p_[a-zA-Z0-9_-]+$/.test(data.project.id || '') || (data.owner && !/^p_[a-zA-Z0-9_-]+$/.test(data.owner)) || !Array.isArray(data.project.scenes) ||
      !Array.isArray(data.media) || data.media.length > 10000 || !/^p_[a-zA-Z0-9_-]+$/.test(newId))
    throw new Error('Folder ini bukan proyek Tukang Ngonten yang valid.');
  const seen = new Set();
  for (const [i, item] of data.media.entries()) {
    if (!item || !/^:[A-Za-z0-9_:.-]{1,120}$/.test(item.suffix) || item.suffix.includes('..') ||
        seen.has(item.suffix) || (data.version === 1 ? item.name !== `media-${i}.bin` : !CATEGORIES.includes(item.category) || !/^[a-zA-Z0-9_-]+-[a-f0-9]{24}\.[a-z0-9]+$/.test(item.name)) || !Number.isSafeInteger(item.size) || item.size < 0 ||
        typeof item.type !== 'string' || !/^[a-zA-Z0-9.+-]+\/[a-zA-Z0-9.+-]+$/.test(item.type))
      throw new Error('Daftar media proyek tidak valid.');
    seen.add(item.suffix);
  }
  const written = [];
  try {
    for (const item of data.media) {
      const directory = data.version === 1 ? folder : await folder.getDirectoryHandle(item.category);
      const file = await (await directory.getFileHandle(item.name)).getFile();
      if (file.size !== item.size) throw new Error('Ukuran media tidak sesuai; folder proyek mungkin tidak lengkap.');
      const key = newId + item.suffix;
      await mediaStore.put(key, new Blob([file], { type: item.type }));
      written.push(key);
    }
    return { project: { ...data.project, id: newId, series: null }, sourceId: data.project.id, sourceOwner: data.owner || data.project.id };
  } catch (error) {
    await Promise.allSettled(written.map(key => mediaStore.remove(key)));
    throw error;
  }
}
