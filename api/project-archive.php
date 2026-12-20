<?php
declare(strict_types=1);
// Called only after storage.php's loopback and origin checks.
$tempDir = "$root/private/archives";
if (!is_dir($tempDir) && !mkdir($tempDir, 0700, true) && !is_dir($tempDir)) throw new RuntimeException('Folder sementara tidak tersedia.');
$method = $_SERVER['REQUEST_METHOD'];
if ($action === 'cache-clean' && $method === 'POST') {
    $removed = 0; $bytes = 0;
    foreach (glob("$root/media/*.json") as $metaFile) {
        $meta = json_decode(file_get_contents($metaFile), true);
        if (!str_starts_with($meta['key'] ?? '', 'voice-preview:tukang-ngonten:')) continue;
        $bin = substr($metaFile, 0, -5) . '.bin';
        $bytes += is_file($bin) ? filesize($bin) : 0;
        if (is_file($bin) && !unlink($bin)) throw new RuntimeException('Cache suara tidak bisa dihapus.');
        if (!unlink($metaFile)) throw new RuntimeException('Metadata cache tidak bisa dihapus.');
        $removed++;
    }
    foreach (glob("$tempDir/*.tmp") as $file) {
        if (filemtime($file) > time() - 86400 || !is_file($file)) continue;
        $size = filesize($file);
        if (unlink($file)) { $bytes += $size; $removed++; }
    }
    reply(['ok' => true, 'removed' => $removed, 'bytes' => $bytes]);
}
if ($action === 'archive-export' && $method === 'GET') {
    if (!preg_match('/\Ap_[A-Za-z0-9_-]{1,100}\z/', $key)) reply(['error' => 'ID proyek tidak valid.'], 400);
    $projectFile = "$root/projects/tk2_p_$key.json";
    if (!is_file($projectFile)) reply(['error' => 'Proyek tidak ditemukan.'], 404);
    $project = json_decode(file_get_contents($projectFile), true, 512, JSON_THROW_ON_ERROR);
    if (($project['id'] ?? '') !== $key) throw new RuntimeException('Data proyek tidak sesuai.');
    $tmp = "$tempDir/export-" . bin2hex(random_bytes(16)) . '.tmp';
    try {
        $zip = new ZipArchive();
        if ($zip->open($tmp, ZipArchive::CREATE | ZipArchive::EXCL) !== true) throw new RuntimeException('ZIP tidak dapat dibuat.');
        $media = [];
        foreach (glob("$root/media/*.json") as $metaFile) {
            $meta = json_decode(file_get_contents($metaFile), true, 512, JSON_THROW_ON_ERROR);
            $mediaKey = $meta['key'] ?? '';
            if (!str_starts_with($mediaKey, $key . ':')) continue;
            $file = substr($metaFile, 0, -5) . '.bin';
            if (!is_file($file)) throw new RuntimeException('Media proyek tidak lengkap.');
            $name = 'media/' . count($media) . '.bin';
            if (!$zip->addFile($file, $name)) throw new RuntimeException('Media tidak bisa dimasukkan ke ZIP.');
            $media[] = ['suffix' => substr($mediaKey, strlen($key)), 'name' => $name, 'type' => $meta['type'], 'size' => filesize($file)];
        }
        $manifest = json_encode(['format' => 'tukang-ngonten-project', 'version' => 1, 'project' => $project, 'media' => $media], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        if (!$zip->addFromString('tukang-ngonten.json', $manifest) || !$zip->close()) throw new RuntimeException('ZIP tidak selesai dibuat.');
        header('Content-Type: application/zip'); header('Content-Length: ' . filesize($tmp));
        readfile($tmp);
    } finally { if (is_file($tmp)) unlink($tmp); }
    exit;
}
if (in_array($action, ['archive-upload', 'archive-import', 'archive-discard'], true) && $method === 'POST') {
    if (!preg_match('/\A[a-f0-9-]{36}\z/', $key)) reply(['error' => 'ID unggahan tidak valid.'], 400);
    $tmp = "$tempDir/$key.tmp";
    if ($action === 'archive-discard') { if (is_file($tmp)) unlink($tmp); reply(['ok' => true]); }
    if ($action === 'archive-upload') {
        $offset = filter_var($_GET['offset'] ?? null, FILTER_VALIDATE_INT);
        $length = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
        if ($offset === false || $offset < 0 || $length < 1 || $length > 8388608 || $offset + $length > 4294967296) reply(['error' => 'Potongan ZIP tidak valid.'], 400);
        $handle = fopen($tmp, $offset === 0 ? 'xb' : 'r+b');
        if (!$handle) throw new RuntimeException('Unggahan ZIP tidak dapat dibuka.');
        try {
            if (!flock($handle, LOCK_EX) || fstat($handle)['size'] !== $offset || fseek($handle, $offset) !== 0) throw new RuntimeException('Urutan unggahan ZIP tidak sesuai.');
            $input = fopen('php://input', 'rb');
            if (stream_copy_to_stream($input, $handle) !== $length) throw new RuntimeException('Unggahan ZIP tidak lengkap.');
            fclose($input);
        } finally { fclose($handle); }
        reply(['ok' => true]);
    }
    if (!is_file($tmp)) reply(['error' => 'Unggahan ZIP tidak ditemukan.'], 404);
    $zip = new ZipArchive(); $written = []; $opened = false;
    try {
        if ($zip->open($tmp, ZipArchive::CHECKCONS) !== true) throw new RuntimeException('File ZIP rusak atau tidak valid.');
        $opened = true;
        $stat = $zip->statName('tukang-ngonten.json');
        if (!$stat || $stat['size'] > 50 * 1024 * 1024) throw new RuntimeException('Data proyek ZIP tidak ditemukan atau terlalu besar.');
        $data = json_decode($zip->getFromName('tukang-ngonten.json'), true, 512, JSON_THROW_ON_ERROR);
        if (($data['format'] ?? '') !== 'tukang-ngonten-project' || ($data['version'] ?? null) !== 1 || !is_array($data['project'] ?? null) || !is_string($data['project']['title'] ?? null) || !is_array($data['project']['scenes'] ?? null) || !is_array($data['media'] ?? null) || count($data['media']) > 10000 || $zip->numFiles !== count($data['media']) + 1) throw new RuntimeException('Isi proyek ZIP tidak valid.');
        $id = 'p_' . bin2hex(random_bytes(16)); $seen = []; $total = 0;
        foreach ($data['media'] as $i => $item) {
            $suffix = $item['suffix'] ?? ''; $name = $item['name'] ?? ''; $type = $item['type'] ?? ''; $size = $item['size'] ?? -1;
            if (!is_string($suffix) || !preg_match('/\A:[A-Za-z0-9_:.-]{1,120}\z/', $suffix) || str_contains($suffix, '..') || isset($seen[$suffix]) || $name !== "media/$i.bin" || !is_int($size) || $size < 0 || $size > 2147483648 || !is_string($type) || !preg_match('~\A[a-zA-Z0-9.+-]+/[a-zA-Z0-9.+-]+\z~', $type)) throw new RuntimeException('Daftar media ZIP tidak valid.');
            $entry = $zip->statName($name);
            if (!$entry || $entry['size'] !== $size || ($total += $size) > 4294967296) throw new RuntimeException('Media ZIP tidak lengkap atau terlalu besar.');
            $seen[$suffix] = true;
        }
        foreach ($data['media'] as $item) {
            $mediaKey = $id . $item['suffix']; $base = "$root/media/" . hash('sha256', $mediaKey);
            $target = tempnam("$root/media", '.save-'); $input = $zip->getStream($item['name']);
            if (!$target || !$input) throw new RuntimeException('Media ZIP tidak dapat dibaca.');
            $output = fopen($target, 'wb');
            try { if (stream_copy_to_stream($input, $output) !== $item['size']) throw new RuntimeException('Media ZIP tidak lengkap.'); }
            catch (Throwable $error) { unlink($target); throw $error; }
            finally { fclose($input); fclose($output); }
            if (!rename($target, "$base.bin")) { unlink($target); throw new RuntimeException('Media proyek tidak dapat disimpan.'); }
            $written[] = "$base.bin";
            atomicWrite("$base.json", json_encode(['key' => $mediaKey, 'type' => $item['type'], 'savedAt' => round(microtime(true) * 1000)], JSON_THROW_ON_ERROR));
            $written[] = "$base.json";
        }
        $project = $data['project']; $project['id'] = $id; $project['series'] = null;
        atomicWrite("$root/projects/tk2_p_$id.json", json_encode($project, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        $written[] = "$root/projects/tk2_p_$id.json";
    } catch (Throwable $error) {
        foreach ($written as $file) if (is_file($file)) unlink($file);
        throw $error;
    } finally { if ($opened) $zip->close(); if (is_file($tmp)) unlink($tmp); }
    reply(['ok' => true, 'project' => $project]);
}
reply(['error' => 'Operasi arsip tidak dikenal.'], 400);
