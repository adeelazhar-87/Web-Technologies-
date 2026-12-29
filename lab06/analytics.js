export function analyseMarks(rawMarks) {
  const marks = rawMarks.map(raw => {
    const n = Number(raw);
    if (String(raw).trim() === "" || !Number.isFinite(n) || n < 0 || n > 100) throw new Error(`Invalid mark: "${raw}"`);
    return n;
  });
  const count = marks.length;
  const total = marks.reduce((s, m) => s + m, 0);
  return { count, total, average: count ? total / count : 0, passed: marks.filter(m => m >= 50).length, highest: count ? Math.max(...marks) : null };
}
export function buildReport(products, searchText, discount = 0.10) {
  const q = searchText.trim().toLowerCase();
  const items = products.map(p => ({ ...p, title: p.title.trim().replace(/\s+/g, " ") }));
  return {
    matches: items.filter(p => p.title.toLowerCase().includes(q)),
    discounted: items.map(p => ({ ...p, price: Math.round(p.price * (1 - discount)) })),
    stockValue: items.reduce((s, p) => s + p.price * p.stock, 0),
    ranking: [...items].sort((a, b) => a.price - b.price).map(p => p.title),
    anyOut: items.some(p => p.stock === 0),
    allPriced: items.every(p => p.price > 0),
    first: items.find(p => p.title.toLowerCase().includes(q)) ?? null
  };
}
