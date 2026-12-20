// Memuat satu adegan pustaka. Parameter URL: js = nama bundel, id = SCENE_ID.
// Halaman ekstensi melarang skrip inline, jadi nilai yang dulu ditulis inline di HTML adegan diisi dari sini.
const q = new URLSearchParams(location.search);
window.SCENE_ID = q.get("id") || "";
try { if (window.parent && window.parent.__CUES) window.CUES = window.parent.__CUES; } catch (e) {}
try { if (window.parent && window.parent.__SPEC) window.SPEC = JSON.parse(JSON.stringify(window.parent.__SPEC)); } catch (e) {}
window.addEventListener("error", (e) => { window.sceneError = String(e.message || e.error || e); });
window.addEventListener("unhandledrejection", (e) => { window.sceneError = String(e.reason); });
import("./scenes/" + q.get("js") + ".js").catch((e) => { window.sceneError = String(e); });
