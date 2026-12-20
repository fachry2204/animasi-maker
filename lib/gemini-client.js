const endpoint = new URL('../api/gemini.php', import.meta.url);

export async function geminiRequest(action, data) {
  const url = new URL(endpoint);
  url.searchParams.set('action', action);
  let response, result;
  try {
    response = await fetch(url, {
      method: data === undefined ? 'GET' : 'POST',
      headers: { 'X-Tuyul-Local': '1', ...(data === undefined ? {} : { 'Content-Type': 'application/json' }) },
      body: data === undefined ? undefined : JSON.stringify(data),
      signal: AbortSignal.timeout(action === 'titles' ? 45000 : 195000)
    });
    result = await response.json();
  } catch (e) {
    if (e instanceof SyntaxError) throw new Error('Respons backend Gemini tidak valid.');
    throw new Error(e.name === 'TimeoutError' ? 'Gemini terlalu lama merespons. Coba lagi.' : 'Backend Gemini lokal tidak terjangkau. Pastikan server PHP aktif.');
  }
  if (!response.ok) {
    const error = new Error(result.error || `Permintaan Gemini gagal (${response.status}).`);
    error.code = result.code;
    error.status = response.status;
    throw error;
  }
  return result;
}
