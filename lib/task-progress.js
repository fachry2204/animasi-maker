export function updateTaskProgress(element, fraction, message) {
  element.hidden = false;
  element.querySelector('span').textContent = message;
  if (fraction == null) return;
  const percent = Math.round(fraction * 100);
  element.querySelector('.bar i').style.width = `${percent}%`;
  element.querySelector('.bar').setAttribute('aria-valuenow', String(percent));
  element.querySelector('[data-progress-percent]').textContent = `${percent}% tahap`;
}

export function startProgressClock(element) {
  const start = Date.now();
  const clock = element.querySelector('[data-progress-time]');
  const tick = () => {
    const seconds = Math.floor((Date.now() - start) / 1000);
    clock.textContent = `Waktu berjalan ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  };
  element.classList.add('progress-active');
  tick();
  const timer = setInterval(tick, 1000);
  return () => {
    clearInterval(timer);
    tick();
    clock.textContent = clock.textContent.replace('Waktu berjalan', 'Total waktu');
    element.classList.remove('progress-active');
  };
}
