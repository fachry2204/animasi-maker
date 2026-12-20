export const DEFAULT_CANVAS_URL = 'https://share.gemini.google/PiBDG0o666iD';

export function findCanvasTab(tabs, url, previous) {
  const matches = tab => tab.url === url ||
    (previous?.url === url && previous.tab === tab.tab && previous.actualUrl === tab.url);
  return tabs.find(tab => tab.lent && matches(tab)) ||
    tabs.find(tab => tab.id === 'tuyul-auto-image' && matches(tab));
}
