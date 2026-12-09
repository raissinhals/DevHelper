const KEY = "devhelper-analysis-history";
export function getHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
export function saveAnalysis(item) {
  const items = [
    { ...item, id: crypto.randomUUID(), date: new Date().toISOString() },
    ...getHistory(),
  ].slice(0, 30);
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* Storage unavailable: keep UI usable */
  }
  return items;
}
export function clearHistory() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* Storage unavailable */
  }
}
