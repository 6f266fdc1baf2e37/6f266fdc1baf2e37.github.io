// Header scenes: 20 base animations x 262144 variants = 5242880.
// (id, x, y, t, w) -> is the square on. Grid is 30 rows high, centred on row 15.
(() => {
	const { sin, abs, floor, round, hypot, min, max } = Math;
	let seed = 0; // set per variant, changes every random layout
	const h = (n) => { const s = sin((n + seed * 17.31) * 127.1) * 43758.5453; return s - floor(s); };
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
			// bouncing balls
		(x, y, t, w) => {
			for (let i = 0; i < 5; i++) {
				const bx = m(h(i) * w + t * (8 + h(i + 9) * 14), w);
				const by = 26 - abs(sin(t * (2 + h(i + 4) * 2) + i)) * 20;
				if (hypot(x - bx, y - by) < 2.6) return true;
			}
			return y === 29;
		},
		// rising bubbles
		(x, y, t) => {
			const c = floor(x / 8), r = 1 + floor(h(c + 2) * 3);
			const by = 34 - m(t * (5 + h(c) * 8) + h(c + 1) * 40, 40);
			return abs(hypot(x - c * 8 - 4 - sin(t * 2 + c) * 1.5, y - by) - r) < 0.6;
		},
		// equalizer
		(x, y, t) => {
			const b = floor(x / 4);
			const top = 28 - abs(sin(t * (2 + h(b) * 5) + h(b + 1) * 6)) * (6 + h(b + 2) * 20);
			return x % 4 < 3 && y >= top && y % 2 === 0;
		},
		// ripples
		(x, y, t, w) => {
			const d = min(hypot(x - w * 0.25, y - 15), hypot(x - w * 0.75, y - 15));
			return m(d - t * 9, 9) < 1.4;
		},
		// rocket in space
		(x, y, t, w) => {
			const rx = floor(m(t * 18, w + 30)) - 12, dx = x - rx, dy = y - 15 - round(sin(t * 3) * 5);
			if (dx >= 0 && dx < 11 && abs(dy) <= (dx > 7 ? 10 - dx : 2)) return !(dx === 6 && dy === 0);
			if (dx >= 0 && dx < 3 && abs(dy) <= 4 - dx) return true;
			if (dx < 0 && dx > -9) return abs(dy) < 2 && h(x + floor(t * 20) * 7 + y * 31) > -dx / 10;
			return h(floor(x + t * 30) + y * 57) > 0.985;
		},
		// fish tank
		(x, y, t, w) => {
			for (let i = 0; i < 4; i++) {
				const dir = i % 2 ? -1 : 1;
				const fx = m(h(i) * w + dir * t * (6 + h(i + 1) * 9), w + 16) - 8;
				const dx = round((x - fx) * dir), dy = y - 5 - i * 6;
				if (abs(dx) <= 4 && abs(dy) <= 2 - floor(abs(dx) / 2)) return !(dx === 2 && dy === 0);
				if (dx < -4 && dx > -8 && abs(dy) <= -dx - 4) return true;
			}
			return x % 17 === 0 && y > 22 + h(x) * 5;
		},
		// rotating windmills
		(x, y, t) => {
			const c = floor(x / 30), dx = x - c * 30 - 15, dy = y - 13;
			if (y > 13 && abs(dx) < 1.5) return true;
			const r = hypot(dx, dy);
			return r < 11 && (r < 2 || sin(Math.atan2(dy, dx) * 4 - t * (2 + h(c) * 3)) > 0.75);
		},
		// interference waves
		(x, y, t) => sin(x / 6 + t * 2) + sin(y / 3 - t * 3) + sin((x + y) / 9 + t) > 1.4,
	];

	// A variant id packs: base (20) + 18 bits of options.
	const COUNT = SCENES.length * 262144; // 5242880
	const decode = (id) => {
		const v = floor(id / SCENES.length);
		return {
			base: id % SCENES.length,
			mirror: v & 1,
			speed: [0.6, 0.85, 1.15, 1.5][(v >> 1) & 3],
			wide: 1 + ((v >> 3) & 1),
			motion: (v >> 4) & 3,
			extra: (v >> 6) & 7,
			fill: (v >> 9) & 7,
			seed: (v >> 12) & 63,
		};
	};

	const MOTION = [
		(x, y) => y,
		(x, y, t) => y + round(sin(x / 9 + t * 2) * 2), // wave
		(x, y) => y + (floor(x / 12) % 2 ? 2 : -2), // steps
		(x, y, t) => y + round(sin(t * 3) * 2), // bounce
	];

	const EXTRA = [
		() => false,
		(x, y, t) => h(x * 7 + y * 113) > 0.985 && sin(t * 3 + x) > 0, // stars
		(x, y, t) => y < 2 && m(x - floor(t * 12), 8) < 4, // top ticker
		(x, y, t) => y > 27 && m(x + floor(t * 12), 6) < 3, // road
		(x, y, t) => h(x * 3) > 0.9 && m(y - floor(t * 9) - x, 30) === 0, // drizzle
		(x, y, t) => h(x * 5) > 0.9 && m(y + floor(t * 7) + x, 30) === 0, // sparks
		(x, y, t, w) => x === floor(m(t * 40, w)) && y % 2 === 0, // scan line
		(x, y, t) => (y === 0 || y === 29) && m(x + (y ? -1 : 1) * floor(t * 8), 4) === 0, // dots
	];

	// how lit squares of the base scene are textured
	const FILL = [
		() => true,
		(x, y) => (x + y) % 2 === 0, // checker
		(x, y) => y % 3 !== 0, // horizontal stripes
		(x, y) => x % 3 !== 0, // vertical stripes
		(x, y) => m(x + y, 4) !== 0, // diagonal
		(x, y, t) => m(x - y - floor(t * 10), 6) !== 0, // moving diagonal
		(x, y) => !(x % 3 === 1 && y % 3 === 1), // holes
		(x, y, t) => h(x * 31 + y * 17 + floor(t * 10)) > 0.12, // flicker
	];

	let cache = { id: -1 };
	const cell = (id, x, y, t, w) => {
		if (cache.id !== id) cache = { id, ...decode(id) };
		const o = cache;
		seed = o.seed;
		const tt = t * o.speed;
		let sx = o.mirror ? w - 1 - x : x;
		sx = floor(sx / o.wide);
		const sy = MOTION[o.motion](x, y, t);
		if (SCENES[o.base](sx, sy, tt + seed * 0.37, Math.ceil(w / o.wide)) && FILL[o.fill](x, y, t)) return true;
		return EXTRA[o.extra](x, y, t, w);
	};

	// Per-visitor memory, stored only in this browser (localStorage).
	// Each base scene, motion, extra and fill remembers when it was last shown:
	// just shown -> blocked for a few picks, long unseen -> higher chance.
	const KEY = "fx-seen2", RECENT = 500, DAY = 24 * 3600e3;
	const PARTS = { base: SCENES.length, motion: MOTION.length, extra: EXTRA.length, fill: FILL.length };
	const BLOCK = { base: 8, motion: 1, extra: 3, fill: 3 };
	let mem = null;

	const fresh = () => {
		const v = { step: 0, recent: [] };
		for (const k in PARTS) v[k] = Array.from({ length: PARTS[k] }, () => [0, 0]); // [step, time]
		return v;
	};
	const load = () => {
		const v = fresh();
		try {
			const s = JSON.parse(localStorage.getItem(KEY));
			if (s) {
				v.step = Number(s.step) || 0;
				if (Array.isArray(s.recent)) v.recent = s.recent.slice(-RECENT);
				for (const k in PARTS)
					v[k] = v[k].map((d, i) => (Array.isArray(s[k]?.[i]) ? s[k][i] : d));
			}
			mem = v;
		} catch {
			mem ||= v; // storage blocked: remember until the tab closes
		}
	};

	const choose = (k) => {
		const now = Date.now();
		const weights = mem[k].map(([step, time]) => {
			if (!step) return 40; // never shown: strongly preferred
			const gap = mem.step - step;
			if (gap < BLOCK[k]) return 0;
			return 1 + min(gap, 100) + 20 * min(max(0, now - time) / DAY, 2);
		});
		let r = Math.random() * weights.reduce((a, b) => a + b, 0), i = 0;
		while (i < weights.length - 1 && r >= weights[i]) r -= weights[i++];
		return i;
	};

	let last = -1;
	window.fx = {
		count: COUNT,
		pick() {
			load();
			let id;
			do {
				let base = choose("base");
				if (base === last) base = (base + 1) % SCENES.length;
				const rnd = (n) => floor(Math.random() * n);
				const v = rnd(2) | (rnd(4) << 1) | (rnd(2) << 3) | (choose("motion") << 4) |
					(choose("extra") << 6) | (choose("fill") << 9) | (rnd(64) << 12);
				id = v * SCENES.length + base;
			} while (mem.recent.includes(id));
			last = id % SCENES.length;
			return id;
		},
		// call when a scene is really shown in the header
		seen(id) {
			load();
			const o = decode(id);
			mem.step++;
			for (const k in PARTS) mem[k][o[k]] = [mem.step, Date.now()];
			mem.recent = [...mem.recent, id].slice(-RECENT);
			try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {}
		},
		cell,
	};
})();
