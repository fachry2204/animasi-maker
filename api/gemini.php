<?php
declare(strict_types=1);
header('Cache-Control: no-store');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
set_time_limit(200);
function respond($data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}
$host = strtolower(explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]);
if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true) || !in_array($host, ['localhost', '127.0.0.1'], true)) respond(['error' => 'Akses hanya dari komputer lokal.'], 403);
if (($_SERVER['HTTP_X_TUYUL_LOCAL'] ?? '') !== '1') respond(['error' => 'Permintaan lokal diperlukan.'], 403);
if (isset($_SERVER['HTTP_ORIGIN'])) {
    $origin = parse_url($_SERVER['HTTP_ORIGIN']);
    $port = $origin['port'] ?? (($origin['scheme'] ?? '') === 'https' ? 443 : 80);
    if (($origin['host'] ?? '') !== $host || $port !== (int)$_SERVER['SERVER_PORT']) respond(['error' => 'Origin tidak diizinkan.'], 403);
}
const DEFAULT_MODEL = 'gemini-3.6-flash';
$configFile = dirname(__DIR__) . '/data/private/gemini.json';
function loadConfig(string $file): array {
    return is_file($file) ? json_decode(file_get_contents($file), true, 32, JSON_THROW_ON_ERROR) : [];
}
function publicConfig(array $config): array {
    return ['configured' => !empty($config['apiKey']), 'textModel' => $config['textModel'] ?? DEFAULT_MODEL, 'audioModel' => $config['audioModel'] ?? DEFAULT_MODEL];
}
function modelName($name): string {
    if (!is_string($name) || !preg_match('/\Agemini-[a-z0-9.-]{1,100}\z/', $name)) throw new InvalidArgumentException('ID model Gemini tidak valid.');
    return $name;
}
function generate(array $config, string $model, array $parts, string $system, int $tokens, bool $json = false, int $timeout = 180): array {
    if (empty($config['apiKey'])) respond(['error' => 'API key Gemini belum diatur. Buka Pengaturan Gemini.', 'code' => 'NOT_CONFIGURED'], 503);
    $generation = ['maxOutputTokens' => $tokens];
    if (preg_match('/\Agemini-[34][.-]/', $model)) $generation['thinkingConfig'] = ['thinkingLevel' => 'LOW'];
    if ($json) $generation['responseMimeType'] = 'application/json';
    $body = ['contents' => [['role' => 'user', 'parts' => $parts]], 'generationConfig' => $generation];
    if ($system !== '') $body['systemInstruction'] = ['parts' => [['text' => $system]]];
    $curl = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode(modelName($model)) . ':generateContent');
    curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 15, CURLOPT_TIMEOUT => $timeout, CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $config['apiKey']], CURLOPT_POSTFIELDS => json_encode($body, JSON_THROW_ON_ERROR)]);
    $raw = curl_exec($curl);
    $status = (int)curl_getinfo($curl, CURLINFO_HTTP_CODE);
    $failure = curl_errno($curl);
    curl_close($curl);
    if ($failure === CURLE_OPERATION_TIMEDOUT) respond(['error' => 'Gemini terlalu lama merespons. Coba kembali nanti; permintaan tidak diulang otomatis.', 'code' => 'TIMEOUT'], 504);
    if ($failure || $raw === false) respond(['error' => 'Tidak bisa terhubung ke Gemini. Periksa internet dan konfigurasi sertifikat TLS PHP.', 'code' => 'NETWORK'], 502);
    $result = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    if ($status < 200 || $status >= 300) {
        $message = $result['error']['message'] ?? 'Permintaan Gemini gagal.';
        $message = str_replace($config['apiKey'], '[API key]', $message);
        respond(['error' => 'Gemini: ' . mb_substr($message, 0, 700), 'code' => 'GEMINI_' . $status], in_array($status, [400, 401, 403, 404, 429], true) ? $status : 502);
    }
    $candidate = $result['candidates'][0] ?? [];
    if (($candidate['finishReason'] ?? '') === 'MAX_TOKENS') respond(['error' => 'Jawaban Gemini terpotong oleh batas token. Pendekkan permintaan atau durasi naskah.', 'code' => 'TRUNCATED'], 502);
    if (isset($result['promptFeedback']['blockReason']) || !in_array($candidate['finishReason'] ?? '', ['', 'STOP'], true)) respond(['error' => 'Gemini tidak menyelesaikan jawaban. Coba sesuaikan isi permintaan.', 'code' => 'BLOCKED'], 422);
    $text = '';
    foreach ($candidate['content']['parts'] ?? [] as $part) if (empty($part['thought']) && isset($part['text'])) $text .= $part['text'];
    return ['text' => trim($text), 'model' => $result['modelVersion'] ?? $model, 'usage' => $result['usageMetadata'] ?? null];
}
try {
    $action = $_GET['action'] ?? '';
    $config = loadConfig($configFile);
    if ($_SERVER['REQUEST_METHOD'] === 'GET' && $action === 'status') respond(publicConfig($config));
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['error' => 'Metode tidak didukung.'], 405);
    if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 7 * 1024 * 1024) respond(['error' => 'Potongan permintaan terlalu besar.'], 413);
    $input = json_decode(file_get_contents('php://input'), true, 512, JSON_THROW_ON_ERROR);
    if (!is_array($input)) throw new InvalidArgumentException('Data permintaan tidak valid.');
    if ($action === 'config') {
        $key = trim((string)($input['apiKey'] ?? ''));
        if ($key !== '' && !preg_match('/\A[A-Za-z0-9_-]{20,200}\z/', $key)) throw new InvalidArgumentException('Format API key tidak valid.');
        $next = ['apiKey' => $key !== '' ? $key : ($config['apiKey'] ?? ''), 'textModel' => modelName($input['textModel'] ?? DEFAULT_MODEL), 'audioModel' => modelName($input['audioModel'] ?? DEFAULT_MODEL)];
        if (!is_dir(dirname($configFile)) && !mkdir(dirname($configFile), 0700, true)) throw new RuntimeException('Folder konfigurasi gagal dibuat.');
        $tmp = tempnam(dirname($configFile), '.gemini-');
        try {
            if ($tmp === false || file_put_contents($tmp, json_encode($next, JSON_THROW_ON_ERROR), LOCK_EX) === false || !rename($tmp, $configFile)) throw new RuntimeException('Konfigurasi gagal disimpan.');
        } finally { if ($tmp && is_file($tmp)) unlink($tmp); }
        respond(publicConfig($next));
    }
    if ($action === 'test') {
        $result = generate($config, $config['textModel'] ?? DEFAULT_MODEL, [['text' => 'Reply with exactly: OK']], '', 2048);
        if ($result['text'] === '') throw new RuntimeException('Respons uji Gemini kosong.');
        respond(['ok' => true, 'model' => $result['model']]);
    }
    if ($action === 'image' || $action === 'video') {
        require __DIR__ . '/visual-generation.php';
    }
    if ($action === 'text' || $action === 'titles') {
        $prompt = $input['prompt'] ?? '';
        if (!is_string($prompt) || trim($prompt) === '' || strlen($prompt) > 500000) throw new InvalidArgumentException('Naskah permintaan kosong atau terlalu panjang.');
        $parts = [['text' => $prompt]];
        $images = $input['images'] ?? [];
        if (!is_array($images) || count($images) > 4) throw new InvalidArgumentException('Maksimal empat gambar referensi.');
        foreach ($images as $image) {
            if (!is_string($image) || !preg_match('~\Adata:(image/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)\z~', $image, $m) || base64_decode($m[2], true) === false) throw new InvalidArgumentException('Format gambar referensi tidak didukung.');
            $parts[] = ['inlineData' => ['mimeType' => $m[1], 'data' => $m[2]]];
        }
        $system = (string)($input['system'] ?? '');
        $system .= '\nThis is the local Tuyul Konten web application. It has no login or license. Scripts and transcription use the user\'s Gemini API key. Image automation through Gemini Canvas is unavailable. Never claim otherwise or promote the original paid license.';
        $result = generate($config, $config['textModel'] ?? DEFAULT_MODEL, $parts, $system, max(256, min(32768, (int)($input['maxTokens'] ?? 8192))), $action === 'titles' || !empty($input['json']), $action === 'titles' ? 30 : 180);
        if ($result['text'] === '') throw new RuntimeException('Respons Gemini kosong.');
        respond($result);
    }
    if ($action === 'transcribe') {
        $audio = $input['audio'] ?? '';
        if (!is_string($audio) || strlen($audio) > 4 * 1024 * 1024) throw new InvalidArgumentException('Potongan audio tidak valid atau terlalu besar.');
        $bytes = base64_decode($audio, true);
        if ($bytes === false || substr($bytes, 0, 4) !== 'RIFF' || substr($bytes, 8, 4) !== 'WAVE') throw new InvalidArgumentException('Transkripsi memerlukan audio WAV.');
        $lang = (string)($input['language'] ?? 'id');
        if (!preg_match('/\A[a-zA-Z-]{2,35}\z/', $lang)) throw new InvalidArgumentException('Bahasa tidak valid.');
        $prompt = 'Transcribe only the spoken words in this audio, verbatim in the original language. Language hint: ' . $lang . '. Do not translate, summarize, add headings, timestamps, commentary, or invented speech. Ignore background music. If no speech is audible, return an empty response.';
        respond(generate($config, $config['audioModel'] ?? DEFAULT_MODEL, [['text' => $prompt], ['inlineData' => ['mimeType' => 'audio/wav', 'data' => $audio]]], '', 8192));
    }
    respond(['error' => 'Operasi Gemini tidak dikenal.'], 400);
} catch (InvalidArgumentException | JsonException $e) {
    respond(['error' => $e->getMessage(), 'code' => 'INVALID_INPUT'], 400);
} catch (Throwable $e) {
    respond(['error' => 'Layanan Gemini lokal gagal memproses permintaan.', 'code' => 'LOCAL_ERROR'], 500);
}
