export function createTracker(start = 0) {
  let total = start;
  return {
    add(...minutes) { total += minutes.reduce((s, m) => s + m, 0); return total; },
    current: () => total,
    reset() { total = start; return total; }
  };
}
