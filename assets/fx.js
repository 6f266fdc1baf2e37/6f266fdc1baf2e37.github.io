(() => {
  const { sin, abs, floor, sqrt, atan2, max, hypot } = Math;
  const h = n => { const s = sin(n * 127.1) * 43758.5453; return s - floor(s); };
  const m = (a, b) => ((a % b) + b) % b;

  // (x, y, t, width) -> is the square on; u and v are measured from the centre
  const A = [
    (x, y, t) => abs(y - 15 - 9 * sin(x / 9 - t * 5)) < 1.5,
    (x, y, t, w) => sin(hypot(x - w / 2, (y - 15) * 2) / 3 - t * 7) > 0.7,
    (x, y, t) => m(y - t * (12 + h(x) * 22) - h(x + 9) * 60, 34) < 5,
    (x, y, t) => h(x * 31 + y * 57 + floor(t * 9)) > 0.95,
    (x, y, t) => m(x + y - t * 24, 12) < 4,
    (x, y, t) => (floor((x - t * 14) / 5) + floor(y / 4)) % 2 === 0,
    (x, y, t, w) => sin(atan2(y - 15, (x - w / 2) / 3) * 3 + hypot((x - w / 2) / 3, y - 15) / 2 - t * 7) > 0.6,
    (x, y, t) => sin(x / 7 + t * 2) + sin(y / 4 - t * 3) + sin((x + y) / 9 + t) > 1.1,
    (x, y, t) => x % 4 !== 3 && 29 - y < 14 + 13 * sin(floor(x / 4) * 1.7 + t * (4 + h(floor(x / 4)) * 5)),
    (x, y, t) => { const a = 10 * sin(x / 7 - t * 4), v = y - 15; return abs(abs(v) - abs(a)) < 1 || (x % 6 === 0 && abs(v) < abs(a)); },
    (x, y, t) => ((x - floor(t * 16)) & y) === 0,
    (x, y, t, w) => m(abs(x - w / 2) / 2 + abs(y - 15) - t * 16, 11) < 2.5,
    (x, y, t, w) => m(max(abs(x - w / 2) / 4, abs(y - 15)) - t * 11, 6) < 2,
    (x, y, t, w) => { const d = m(t * (30 + h(y) * 70) + h(y + 3) * w, w + 30) - x; return y % 3 < 2 && d >= 0 && d < 6 + h(y) * 20; },
    (x, y, t, w) => {
      for (let i = 0; i < 6; i++) {
        const k = i * 13 + floor(t * 1.3 + i / 6), r = m(t * 1.3 + i / 6, 1) * 18;
        const dx = x - h(k) * w, dy = y - 5 - h(k + 1) * 20;
        if (abs(sqrt(dx * dx + dy * dy) - r) < 0.8 && sin(atan2(dy, dx) * 9) > 0) return true;
      }
      return false;
    },
    (x, y, t) => m((x ^ y) + floor(t * 20), 32) < 6
  ];

  const B = [
    (f, x, y, t, w) => f(x, y, t, w),
    (f, x, y, t, w) => f(w - 1 - x, y, t, w),
    (f, x, y, t, w) => f(x, 29 - y, t, w),
    (f, x, y, t, w) => f(abs(x - (w >> 1)), y, t, w),
    (f, x, y, t, w) => !f(x, y, t, w),
    (f, x, y, t, w) => f(x, y, t * 0.35, w),
    (f, x, y, t, w) => f(x, y, t * 2.3, w),
    (f, x, y, t, w) => f(x >> 1, y >> 1, t, w >> 1),
    (f, x, y, t, w) => f(x + floor(h(y >> 2) * 14), y, t, w),
    (f, x, y, t, w) => f(x + floor(sin(y / 3 + t * 6) * 5), y, t, w),
    (f, x, y, t, w) => y % 3 !== 0 && f(x, y, t, w),
    (f, x, y, t, w) => f(abs(x - (w >> 1)), abs(y - 15), t, w),
    (f, x, y, t, w) => f(x, y, t, w) && !(f(x + 1, y, t, w) && f(x, y + 1, t, w)),
    (f, x, y, t, w) => (x + y) % 2 === 0 && f(x, y, t, w),
    (f, x, y, t, w) => f(x, y, 3.2 - t, w),
    (f, x, y, t, w) => f(x, y, t, w) !== f(w - 1 - x, 29 - y, t, w)
  ];

  const N = [128, 64, 32, 20, 8, 4], P = [55, 25, 12, 5, 2.5, 0.5];

  window.fx = {
    pick(r = Math.random() * 100, q = Math.random()) {
      let i = 0, base = 0;
      while (i < 5 && r >= P[i]) { r -= P[i]; base += N[i]; i++; }
      return ((base + floor(q * N[i])) * 167 + 43) & 255;
    },
    cell: (id, x, y, t, w) => B[id >> 4](A[id & 15], x, y, t, w)
  };
})();
