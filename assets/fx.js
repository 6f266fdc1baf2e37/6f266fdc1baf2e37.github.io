// Header scenes: 12 hand-made animations. (x, y, t, w) -> is the square on.
// The grid is 30 rows high (y = 0..29), centred on row 15.
(() => {
	const { sin, abs, floor, round, hypot, min } = Math;
	const h = (n) => { const s = sin(n * 127.1) * 43758.5453; return s - floor(s); };
	const m = (a, b) => ((a % b) + b) % b;
	const bit = (rows, x, y) =>
		y >= 0 && y < rows.length && x >= 0 && x < rows[y].length && rows[y][x] === "#";

	const CAT = [
		["..........#.#", "#.........###", "#........##.#", ".#.......####", ".##########..", "..########...", "..#.#..#.#...", ".#..#..#..#.."],
		["..........#.#", "..........###", "##.......##.#", "..#......####", "..#########..", "..########...", "...##...##...", "...##...##..."],
	];

	const SCENES = [
		// rain with splashes
		(x, y, t) => {
			if (x % 3) return false;
			const p = m(t * (22 + h(x) * 10) + h(x + 1) * 40, 40);
			if (y < 28) return y <= p && y > p - 3;
			return p > 28 && p < 34 && (y === 28 || p < 31);
		},
		// running cat
		(x, y, t, w) => {
			if (y === 28) return m(x + floor(t * 30), 9) < 5;
			const cx = floor(m(t * 22, w + 13)) - 13;
			return bit(CAT[floor(t * 7) % 2], x - cx, y - 20);
		},
		// sea and a boat
		(x, y, t, w) => {
			const sea = (a) => 24 + round(sin(a / 7 - t * 2.5) * 1.6);
			const bx = floor(m(t * 7, w + 16)) - 8, by = sea(bx) - 1, dx = x - bx, dy = y - by;
			if (dy <= 0 && dy > -2 && abs(dx) <= 5 + dy) return true;
			if (dx === 0 && dy < 0 && dy > -12) return true;
			if (dx > 0 && dy > -11 && dy < -2 && dx <= (dy + 11) * 0.8) return true;
			const s = sea(x);
			return y === s || (y > s + 2 && m(x - floor(t * 6) + y * 5, 11) < 2);
		},
		// pac-man eats dots, a ghost follows
		(x, y, t, w) => {
			const px = floor(m(t * 20, w + 40)) - 6, dx = x - px, dy = y - 23;
			if (hypot(dx, dy) < 5.5) return !(dx > 0 && abs(dy) < dx * abs(sin(t * 9)));
			const gx = x - (px - 17);
			if (abs(gx) <= 5 && abs(dy) <= 5) {
				if (dy < 0) return hypot(gx, dy) < 5.5 && !(abs(abs(gx) - 2) < 1 && dy === -1);
				return dy < 5 || m(gx + floor(t * 6), 3) > 0;
			}
			return dx > 6 && x % 6 === 0 && y === 23;
		},
		// night sky: stars, moon, shooting star
		(x, y, t, w) => {
			if (hypot(x - w + 12, y - 7) < 5 && hypot(x - w + 9, y - 5) >= 5) return true;
			const u = m(t, 3), d = u * 60 - (x - h(floor(t / 3)) * w * 0.6);
			if (d >= 0 && d < 12 && y === floor((x % w) / 6 % 12) + 2) return true;
			const s = h(x * 13 + y * 101);
			return s > 0.975 && sin(t * 2 + s * 900) > -0.4;
		},
		// city, windows switch on and off
		(x, y, t) => {
			const b = floor(x / 9), u = x % 9, top = 12 + floor(h(b) * 12);
			if (u === 8 || y < top) return false;
			if (y === top || u === 0 || u === 7) return true;
			return u % 2 === 0 && (y - top) % 3 === 2 && h(b * 99 + u * 7 + y + floor(t * 0.7 + h(u + y))) > 0.5;
		},
		// heartbeat line
		(x, y, t) => {
			const beat = (a) => {
				const p = m(a, 40);
				const pts = [[0, 0], [14, 0], [17, -3], [19, 0], [21, 3], [23, -12], [25, 7], [27, 0], [33, -2], [36, 0], [40, 0]];
				const i = pts.findIndex((q) => q[0] > p), [a0, y0] = pts[i - 1], [a1, y1] = pts[i];
				return 17 + round(y0 + ((y1 - y0) * (p - a0)) / (a1 - a0));
			};
			const a = beat(x), b = beat(x + 1);
			return y >= min(a, b) && y <= Math.max(a, b) && m(x - t * 40, 120) > 30;
		},
		// DNA helix
		(x, y, t) => {
			const a = x / 7 - t * 3, y1 = 15 + round(sin(a) * 11), y2 = 30 - y1;
			return y === y1 || y === y2 || (x % 5 === 0 && y > min(y1, y2) && y < Math.max(y1, y2) && y % 2 === 0);
		},
		// snow piling up
		(x, y, t, w) => {
			const pile = min(8, t * 0.5) * (0.7 + 0.3 * sin(x / 11));
			if (y > 29 - pile) return true;
			const sx = m(x - round(sin(t * 1.5 + y / 5) * 2), w);
			return h(sx * 7.3) > 0.5 && m(y - t * (4 + h(sx) * 5) - h(sx + 3) * 30, 15) < 1;
		},
		// matrix columns
		(x, y, t) => {
			if (x % 2) return false;
			const d = m(t * (10 + h(x) * 18) + h(x + 5) * 50, 50) - y;
			return d >= 0 && d < 14 && (d < 3 || h(x * 31 + y + floor(t * 8)) > d / 16);
		},
		// snake slithering
		(x, y, t, w) => {
			const head = floor(m(t * 26, w + 50)), d = head - x;
			const cy = 22 + round(sin(x / 6) * 4);
			if (d >= 0 && d < 45) return abs(y - cy) <= (d < 4 ? 2 : d < 32 ? 1 : 0) && !(d === 2 && y === cy - 1);
			return d < -2 && x % 23 === 0 && abs(y - cy) < 1;
		},
		// fireworks (rarest)
		(x, y, t, w) => {
			for (let i = 0; i < 5; i++) {
				const s = t * 0.8 + i / 5, k = floor(s) * 5 + i, p = s - floor(s);
				const cx = round(h(k) * w), cy = 5 + floor(h(k + 2) * 14), dx = x - cx, dy = y - cy;
				if (p < 0.35) {
					if (dx === 0 && abs(y - round(29 - ((29 - cy) * p) / 0.35)) < 2) return true;
				} else {
					const r = (p - 0.35) * 18, a = Math.atan2(dy, dx);
					if (abs(hypot(dx, dy) - r) < 0.9 && sin(a * 10) > 0.4) return true;
				}
			}
			return false;
		},
	];

	// 12 different weights, common -> rare, total exactly 3141593 (pi * 1e6)
	const WEIGHT = SCENES.map((_, i) => 40276 * (12 - i) + 5 + (i < 5));
	const TOTAL = WEIGHT.reduce((a, b) => a + b, 0);
	let last = -1;

	// Per-visitor memory (this browser only): a scene seen often gets picked less.
	// The penalty halves every HALF_LIFE, so it comes back with time.
	const KEY = "fx-seen", HALF_LIFE = 6 * 3600e3;
	let mem = { at: Date.now(), n: [] };
	const load = () => {
		try {
			const v = JSON.parse(localStorage.getItem(KEY));
			if (v && Array.isArray(v.n) && Number.isFinite(v.at)) mem = v;
		} catch {}
		const now = Date.now(), k = 0.5 ** (Math.max(0, now - mem.at) / HALF_LIFE);
		mem = { at: now, n: SCENES.map((_, i) => (Number(mem.n[i]) || 0) * k) };
	};

	window.fx = {
		pick() {
			load();
			const own = WEIGHT.map((w, i) => (i === last ? 0 : w / (1 + mem.n[i]) ** 2));
			let r = Math.random() * own.reduce((a, b) => a + b, 0), id = 0;
			while (id < own.length - 1 && r >= own[id]) r -= own[id++];
			return (last = id);
		},
		// call when a scene is really shown in the header
		seen(id) {
			load();
			mem.n[id]++;
			try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {}
		},
		cell: (id, x, y, t, w) => SCENES[id](x, y, t, w),
		weights: WEIGHT,
	};
})();
