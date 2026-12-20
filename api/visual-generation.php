<?php
// Included after the shared loopback, origin, payload and configuration checks.
if (empty($config['apiKey'])) respond(['error' => 'Atur API key di Pengaturan Gemini.'], 503);
$prompt = $input['prompt'] ?? '';
if (!is_string($prompt) || trim($prompt) === '' || strlen($prompt) > 16000) throw new InvalidArgumentException('Deskripsi kosong atau terlalu panjang.');
$model = modelName($input['model'] ?? ($action === 'image' ? 'gemini-nano-banana-3' : 'gemini-omni-1.2-flash'));
$parts = [['type' => 'text', 'text' => $prompt]];
if (!empty($input['reference'])) {
    if (!is_string($input['reference']) || !preg_match('~\Adata:(image/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)\z~', $input['reference'], $m) || base64_decode($m[2], true) === false) throw new InvalidArgumentException('Referensi harus PNG, JPEG atau WebP.');
    $parts[] = ['type' => 'image', 'mime_type' => $m[1], 'data' => $m[2]];
}
$body = ['model' => $model, 'input' => $parts];
if ($action === 'video') {
    $ratio = $input['ratio'] ?? '16:9';
    if (!in_array($ratio, ['16:9', '9:16'], true)) throw new InvalidArgumentException('Video mendukung rasio 16:9 atau 9:16.');
    $body['response_format'] = ['type' => 'video', 'aspect_ratio' => $ratio];
}
$curl = curl_init('https://generativelanguage.googleapis.com/v1beta/interactions');
curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 15, CURLOPT_TIMEOUT => 180, CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Api-Revision: 2026-05-20', 'x-goog-api-key: ' . $config['apiKey']], CURLOPT_POSTFIELDS => json_encode($body, JSON_THROW_ON_ERROR)]);
$raw = curl_exec($curl);
$status = (int)curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);
if ($raw === false) respond(['error' => 'Koneksi terputus. Periksa kuota sebelum mencoba ulang; permintaan mungkin sudah diproses.'], 502);
$result = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
if ($status < 200 || $status >= 300) respond(['error' => 'Gemini: ' . mb_substr(str_replace($config['apiKey'], '[key]', $result['error']['message'] ?? 'Generasi gagal.'), 0, 700)], 502);
foreach ($result['steps'] ?? [] as $step) {
    if (($step['type'] ?? '') !== 'model_output') continue;
    foreach ($step['content'] ?? [] as $part) {
        if (($part['type'] ?? '') === $action && !empty($part['data'])) {
            $bytes = base64_decode($part['data'], true);
            $type = $part['mime_type'] ?? '';
            if ($bytes === false || !in_array($type, ['image/png', 'image/jpeg', 'image/webp', 'video/mp4'], true)) throw new RuntimeException('Media tidak valid.');
            respond(['media' => 'data:' . $type . ';base64,' . base64_encode($bytes)]);
        }
    }
}
respond(['error' => 'Model tidak mengembalikan media. Periksa akses model dan kuota sebelum mencoba ulang.'], 502);
