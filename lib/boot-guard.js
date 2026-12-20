/**
 * Penjaga tampilan: kalau app.js gagal dimuat atau error sebelum layar login/aplikasi muncul,
 * tampilkan pesan + tombol muat ulang, jangan biarkan panel kosong.
 * Script biasa (bukan module) supaya tetap jalan walau app.js gagal di-import.
 */
(function () {
  const errors = [];
  const note = (msg) => { if (msg && errors.length < 5) errors.push(String(msg).slice(0, 300)); };
  window.addEventListener("error", (e) => note(e.message || (e.target && e.target.src ? `Gagal memuat ${e.target.src}` : "")), true);
  window.addEventListener("unhandledrejection", (e) => note(e.reason && (e.reason.message || e.reason)));

  function shown() {
    const login = document.getElementById("loginView");
    const app = document.getElementById("appView");
    return (login && !login.hidden) || (app && !app.hidden);
  }

  function showFallback() {
    if (shown() || document.getElementById("bootGuard")) return;
    const box = document.createElement("div");
    box.id = "bootGuard";
    box.className = "boot-guard";
    const title = document.createElement("b");
    title.textContent = "Tuyul belum bisa tampil";
    const text = document.createElement("p");
    text.textContent = "Biasanya karena ekstensi baru diperbarui saat panel masih terbuka. Klik Muat ulang. Kalau tetap kosong, tutup panel lalu buka lagi dari ikon Tuyul.";
    const btn = document.createElement("button");
    btn.className = "btn primary";
    btn.textContent = "Muat ulang";
    btn.addEventListener("click", () => location.reload());
    box.append(title, text, btn);
    if (errors.length) {
      const pre = document.createElement("pre");
      pre.textContent = "Detail untuk admin:\n" + errors.join("\n");
      box.append(pre);
    }
    document.body.append(box);
  }

  window.addEventListener("load", () => setTimeout(showFallback, 5000));
})();
