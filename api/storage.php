<?php
declare(strict_types=1);
// Local application only: no account, no remote storage.
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function reply($value, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($value, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}
$host = strtolower(explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]);
if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)
    || !in_array($host, ['localhost', '127.0.0.1'], true)) reply(['error' => 'Akses hanya dari komputer lokal.'], 403);
if (($_SERVER['HTTP_X_TUYUL_LOCAL'] ?? '') !== '1') reply(['error' => 'Permintaan lokal diperlukan.'], 403);
if (isset($_SERVER['HTTP_ORIGIN'])) {
    $origin = parse_url($_SERVER['HTTP_ORIGIN']);
    $originHost = strtolower($origin['host'] ?? '');
    $originPort = $origin['port'] ?? (($origin['scheme'] ?? '') === 'https' ? 443 : 80);
    if ($originHost !== $host || $originPort !== (int)$_SERVER['SERVER_PORT']) reply(['error' => 'Origin tidak diizinkan.'], 403);
}
$root = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'data';
foreach (['projects', 'settings', 'media'] as $dir) {
    if (!is_dir("$root/$dir") && !mkdir("$root/$dir", 0700, true) && !is_dir("$root/$dir")) reply(['error' => 'Folder data tidak bisa dibuat.'], 500);
}
function atomicWrite(string $path, string $content): void {
    $tmp = tempnam(dirname($path), '.save-');
    if ($tmp === false) throw new RuntimeException('Gagal membuat file sementara.');
    try {
        if (file_put_contents($tmp, $content, LOCK_EX) !== strlen($content)) throw new RuntimeException('Penyimpanan tidak lengkap. Periksa ruang disk.');
        if (!rename($tmp, $path)) throw new RuntimeException('Gagal mengganti file data.');
    } finally { if (is_file($tmp)) unlink($tmp); }
}
try {
    $action = $_GET['action'] ?? '';
    $key = $_GET['key'] ?? '';
    if (str_starts_with($action, 'archive-') || $action === 'cache-clean') {
        require __DIR__ . '/project-archive.php';
    }
    if ($action === 'media-keys' || $action === 'media-list') {
        $keys = [];
        foreach (glob("$root/media/*.json") as $file) {
            $entry = json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
            if (str_starts_with($entry['key'], $_GET['prefix'] ?? '')) {
                if ($action === 'media-keys') $keys[] = $entry['key'];
                else {
                    $bin = substr($file, 0, -5) . '.bin';
                    if (!is_file($bin)) throw new RuntimeException('Media proyek tidak lengkap.');
                    $keys[] = ['key' => $entry['key'], 'type' => $entry['type'], 'size' => filesize($bin), 'revision' => $entry['revision'] ?? (string)($entry['savedAt'] ?? '')];
                }
            }
        }
        reply($keys);
    }
    if (!preg_match('/\A[A-Za-z0-9_:.-]{1,180}\z/', $key) || str_contains($key, '..')) reply(['error' => 'Kunci file tidak valid.'], 400);
    $isMedia = str_starts_with($action, 'media-');
    $file = $isMedia ? "$root/media/" . hash('sha256', $key) : "$root/" . (str_starts_with($key, 'tk2_p_') || str_starts_with($key, 'tk2_series_') ? 'projects' : 'settings') . "/$key";
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'GET' && $action === 'get') {
        reply(is_file("$file.json") ? json_decode(file_get_contents("$file.json"), true, 512, JSON_THROW_ON_ERROR) : null);
    }
    if ($method === 'GET' && $action === 'media-get') {
        if (!is_file("$file.bin") || !is_file("$file.json")) reply(null, 404);
        $meta = json_decode(file_get_contents("$file.json"), true, 512, JSON_THROW_ON_ERROR);
        header('Content-Type: ' . $meta['type']);
        header('Content-Length: ' . filesize("$file.bin"));
        readfile("$file.bin"); exit;
    }
    if ($method === 'POST' && $action === 'set') {
        $body = file_get_contents('php://input');
        json_decode($body, true, 512, JSON_THROW_ON_ERROR);
        atomicWrite("$file.json", $body);
        reply(['ok' => true]);
    }
    if ($method === 'POST' && $action === 'media-put') {
        $type = $_SERVER['CONTENT_TYPE'] ?? 'application/octet-stream';
        if (!preg_match('~\A[a-zA-Z0-9.+-]+/[a-zA-Z0-9.+-]+\z~', $type)) $type = 'application/octet-stream';
        atomicWrite("$file.bin", file_get_contents('php://input'));
        atomicWrite("$file.json", json_encode(['key' => $key, 'type' => $type, 'savedAt' => round(microtime(true) * 1000), 'revision' => bin2hex(random_bytes(16))], JSON_THROW_ON_ERROR));
        reply(['ok' => true]);
    }
    if ($method === 'POST' && in_array($action, ['remove', 'media-remove'], true)) {
        foreach ($isMedia ? ["$file.bin", "$file.json"] : ["$file.json"] as $path) if (is_file($path) && !unlink($path)) throw new RuntimeException('File gagal dihapus.');
        reply(['ok' => true]);
    }
    reply(['error' => 'Operasi tidak dikenal.'], 400);
} catch (Throwable $e) { reply(['error' => 'Penyimpanan lokal gagal: ' . $e->getMessage()], 500); }
