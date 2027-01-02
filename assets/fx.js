// Header scenes: 9 hand-made groups plus a generator, 16384 in total.
// Every animation is shown on its own, nothing is mixed.
// (x, y, t, w) -> is the square on. Grid is 30 rows high, centred on row 15.
(() => {
	const { sin, cos, abs, floor, round, hypot, min, max } = Math;
	const h = (n) => { const s = sin(n * 127.1) * 43758.5453; return s - floor(s); };
	const m = (a, b) => ((a % b) + b) % b;
	const bit = (rows, x, y) =>
		y >= 0 && y < rows.length && x >= 0 && x < rows[y].length && rows[y][x] === "#";

	const CAT = [
		["..........#.#", "#.........###", "#........##.#", ".#.......####", ".##########..", "..########...", "..#.#..#.#...", ".#..#..#..#.."],
		["..........#.#", "..........###", "##.......##.#", "..#......####", "..#########..", "..########...", "...##...##...", "...##...##..."],
	];

	// 5 rows high; 3 wide (15 bits), M and W are 5 wide (25 bits)
	const F = {
		A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110",
		E: "111100110100111", F: "111100110100100", G: "011100101101011", I: "111010010010111",
		K: "101101110101101", L: "100100100100111", M: "1000111011101011000110001", N: "110101101101101",
		O: "010101101101010", P: "110101110100100", Q: "010101101111011", R: "110101110101101",
		S: "011100010001110", T: "111010010010010", U: "101101101101111", V: "101101101101010",
		W: "1000110001101011101110001", X: "101101010101101", H: "101101111101101", Y: "101101010010010",
		J: "001001001101010", Z: "111001010100111",
		1: "010110010010111", 2: "110001010100111", 3: "110001010001110", 5: "111100110001110",
		6: "011100111101111", 7: "111001010010010", 8: "111101111101111", 4: "101101111001001", 9: "111101111001110", 0: "111101101101111",
		"-": "000000111000000", "/": "001001010100100", ">": "100010001010100", ":": "000010000010000",
		"%": "101001010100101", ".": "000000000000010", ",": "000000000010100", "!": "010010010000010",
		"'": "010010000000000", "(": "001010010010001", ")": "100010010010100", " ": "000000000000000", "?": "110001010000010", "_": "000000000000111",
	};
	const size = (ch) => (F[ch]?.length ?? 15) / 5;
	const width = (str) => [...str].reduce((a, ch) => a + size(ch) + 1, -1);
	// is (x, y) lit when str is written with its top left corner at (0, 0)
	const text = (str, x, y) => {
		if (x < 0 || y < 0 || y > 4) return false;
		for (const ch of str) {
			const n = size(ch);
			if (x < n) return F[ch]?.[y * n + x] === "1";
			if ((x -= n + 1) < 0) return false;
		}
		return false;
	};
	const ticker = (str, x, y, t, w) => text(str, x - w + floor(m(t * 24 + w * 0.4, w + width(str))), y - 20);
	const say = (str) => (x, y, t, w) => ticker(str, x, y, t, w) || y === 27 && m(x - floor(t * 8), 6) < 3;
	const rows30 = new Map();
	let dragon = null, koch = null;

	// [chance, scenes]
	const GROUPS = [
		// 1. просто
		[22, [
			(x, y, t) => {
				if (x % 3) return false;
				const p = m(t * (22 + h(x) * 10) + h(x + 1) * 40, 40);
				if (y < 28) return y <= p && y > p - 3;
				return p > 28 && p < 34 && (y === 28 || p < 31);
			},
			(x, y, t, w) => {
				const sea = (a) => 24 + round(sin(a / 7 - t * 2.5) * 1.6);
				const bx = floor(m(t * 7, w + 16)) - 8, by = sea(bx) - 1, dx = x - bx, dy = y - by;
				if (dy <= 0 && dy > -2 && abs(dx) <= 5 + dy) return true;
				if (dx === 0 && dy < 0 && dy > -12) return true;
				if (dx > 0 && dy > -11 && dy < -2 && dx <= (dy + 11) * 0.8) return true;
				const s = sea(x);
				return y === s || (y > s + 2 && m(x - floor(t * 6) + y * 5, 11) < 2);
			},
			(x, y, t, w) => {
				if (hypot(x - w + 12, y - 7) < 5 && hypot(x - w + 9, y - 5) >= 5) return true;
				const u = m(t, 3), d = u * 60 - (x - h(floor(t / 3)) * w * 0.6);
				if (d >= 0 && d < 12 && y === floor((x % w) / 6 % 12) + 2) return true;
				const s = h(x * 13 + y * 101);
				return s > 0.975 && sin(t * 2 + s * 900) > -0.4;
			},
			(x, y, t) => {
				const b = floor(x / 9), u = x % 9, top = 12 + floor(h(b) * 12);
				if (u === 8 || y < top) return false;
				if (y === top || u === 0 || u === 7) return true;
				return u % 2 === 0 && (y - top) % 3 === 2 && h(b * 99 + u * 7 + y + floor(t * 0.7 + h(u + y))) > 0.5;
			},
			(x, y, t, w) => {
				const pile = min(8, t * 0.5) * (0.7 + 0.3 * sin(x / 11));
				if (y > 29 - pile) return true;
				const sx = m(x - round(sin(t * 1.5 + y / 5) * 2), w);
				return h(sx * 7.3) > 0.5 && m(y - t * (4 + h(sx) * 5) - h(sx + 3) * 30, 15) < 1;
			},
			(x, y, t, w) => {
				for (let i = 0; i < 5; i++) {
					const bx = m(h(i) * w + t * (8 + h(i + 9) * 14), w);
					const by = 26 - abs(sin(t * (2 + h(i + 4) * 2) + i)) * 20;
					if (hypot(x - bx, y - by) < 2.6) return true;
				}
				return y === 29;
			},
			(x, y, t) => {
				const c = floor(x / 8), r = 1 + floor(h(c + 2) * 3);
				const by = 34 - m(t * (5 + h(c) * 8) + h(c + 1) * 40, 40);
				return abs(hypot(x - c * 8 - 4 - sin(t * 2 + c) * 1.5, y - by) - r) < 0.6;
			},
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
		]],
		// 2. отсылки
		[8, [
			(x, y, t, w) => {
				const dx = floor((x - w / 2 + 14) / 4), dy = floor((y - 5) / 4);
				if (text("42", dx, dy)) return true;
				return h(x * 13 + y * 101) > 0.97 && sin(t * 3 + x + y) > 0;
			},
			(x, y, t) => {
				const A = [[0, 1], [0, 1], [2, 3], [2, 3]].flat();
				const q = x + floor(t * 18), d = A[m(floor(q / 12), 8)];
				const u = m(q, 12) - 5, v = y - 22;
				if (abs(u) > 4 || abs(v) > 4) return false;
				const a = d < 2 ? u : v, b = (d < 2 ? v : u) * (d % 2 ? -1 : 1);
				return b < 0 ? abs(a) <= b + 4 : abs(a) <= 1;
			},
			(x, y, t) => {
				if (x % 2) return false;
				const d = m(t * (10 + h(x) * 18) + h(x + 5) * 50, 50) - y;
				return d >= 0 && d < 14 && (d < 3 || h(x * 31 + y + floor(t * 8)) > d / 16);
			},
			(x, y, t, w) => {
				const tri = (a, n) => abs(m(a, 2 * n) - n);
				const bx = floor(tri(t * 17, max(1, w - 17))), by = floor(tri(t * 11, 30 - 9));
				const dx = x - bx, dy = y - by;
				if (dx < 0 || dy < 0 || dx > 16 || dy > 8) return false;
				return dx === 0 || dy === 0 || dx === 16 || dy === 8 || text("VIM", dx - 3, dy - 2);
			},
			// follow the white rabbit
			(x, y, t, w) => {
				const px = floor(m(t * 18, w + 20)) - 10, dx = x - px, dy = y - 13 + round(abs(sin(t * 6)) * 5);
				const body = hypot(dx / 1.6, dy) < 3.6 || hypot(dx - 6, dy + 3) < 2.6;
				const ears = (dx === 5 || dx === 8) && dy < -4 && dy > -11;
				return body || ears || ticker("FOLLOW THE WHITE RABBIT", x, y, t, w);
			},
			say('HELLO, WORLD!'),
			say('WINTER IS COMING'),
			say('MAY THE SOURCE BE WITH YOU'),
		]],
		// 3. unix/linux/gnu
		[8, [
			(x, y, t, w) => ticker("HOW TO EXIT VIM?   :WQ   :Q   PLS", x, y, t, w),
			(x, y, t, w) => {
				const dx = x - (w - floor(m(t * 20, w + 70))), dy = y - 16;
				if (y === 28) return true;
				if (dx >= 4 && dx < 8 && dy >= -3 && dy < 2) return true; // chimney
				if (dx >= 0 && dx < 22 && dy >= 2 && dy < 8) return true; // boiler
				if (dx >= 22 && dx < 34 && dy >= -3 && dy < 8) return !(dx > 24 && dx < 31 && dy >= -1 && dy < 3);
				if (dx >= 36 && dx < 56 && dy >= 1 && dy < 8) return dy > 2 || dx % 3 > 0; // coal car
				if ([4, 13, 27, 41, 50].some((c) => hypot(dx - c, dy - 9.5) < 2.4)) return true;
				const s = m(x - floor(t * 6), 7);
				return dx > 5 && dx < 50 && dy < -3 && hypot(s - 3, dy + 7 - sin(dx / 5) * 2) < 2.5 - dx / 30;
			},
			(x, y, t, w) => {
				const s = "> SUDO RM -RF /", p = m(t, 7);
				const x0 = floor((w - width(s)) / 2);
				const fall = p > 3.5 ? floor((p - 3.5) * (6 + h(x) * 14)) : 0;
				const n = min(s.length, floor(p * 6));
				if (text(s.slice(0, n), x - x0, y - fall - 20)) return true;
				return p <= 3.5 && y - 20 >= 0 && y - 20 < 5 && x === x0 + width(s.slice(0, n)) + 2 && m(t, 0.6) < 0.3;
			},
			(x, y, t, w) => {
				const depth = floor(m(t * 1.5, 7));
				const row = floor((29 - y) / 5);
				if (row < 0 || row > depth || row > 5) return false;
				const span = w / 2 ** row, i = floor(x / span), mid = floor((i + 0.5) * span);
				const v = (29 - y) % 5;
				if (v < 3) return x === mid;
				return abs(x - mid) <= span / 4 && (v === 3 || abs(x - mid) >= floor(span / 4));
			},
			(x, y, t, w) => ticker("KERNEL PANIC - NOT SYNCING", x, y, t, w) || (y === 28 && m(t, 1) < 0.5),
			(x, y, t, w) => {
				const p = floor(m(t * 12, 101)), s = ">>> EMERGING " + p + "%";
				if (text(s, x - floor((w - width(s)) / 2), y - 18)) return true;
				const l = floor(w * 0.1), r = floor(w * 0.9);
				return y >= 25 && y < 28 && x >= l && x <= r && (y !== 26 || x === l || x === r || x < l + ((r - l) * p) / 100);
			},
			(x, y, t, w) => ticker("BTW I USE GENTOO   COMPILING SINCE 2002", x, y, t, w),
			(x, y, t, w) => {
				const k = floor(t * 9), band = floor(y / 3);
				const shift = h(band + k * 13) > 0.8 ? round((h(k + band) - 0.5) * 14) : 0;
				if (text("SEGFAULT", x - shift - floor((w - width("SEGFAULT")) / 2), y - 21)) return true;
				return h(floor((x + shift) / 5) + band * 71 + k * 7) > 0.96;
			},
			say('EMACS IS A GREAT OS. IT ONLY LACKS A GOOD EDITOR'),
			say('SUDO MAKE ME A SANDWICH'),
			say('CHMOD 777 FIXES EVERYTHING'),
			say("GNU'S NOT UNIX. GNU'S NOT UNIX NOT UNIX..."),
			say('MAN LIFE: NO MANUAL ENTRY'),
		]],
		// 4. старые игры
		[8, [
			(x, y, t, w) => {
				const head = floor(m(t * 26, w + 50)), d = head - x;
				const cy = 22 + round(sin(x / 6) * 4);
				if (d >= 0 && d < 45) return abs(y - cy) <= (d < 4 ? 2 : d < 32 ? 1 : 0) && !(d === 2 && y === cy - 1);
				return d < -2 && x % 23 === 0 && abs(y - cy) < 1;
			},
			(x, y, t, w) => {
				const rx = floor(m(t * 18, w + 30)) - 12, dx = x - rx, dy = y - 15 - round(sin(t * 3) * 5);
				if (dx >= 0 && dx < 11 && abs(dy) <= (dx > 7 ? 10 - dx : 2)) return !(dx === 6 && dy === 0);
				if (dx >= 0 && dx < 3 && abs(dy) <= 4 - dx) return true;
				if (dx < 0 && dx > -9) return abs(dy) < 2 && h(x + floor(t * 20) * 7 + y * 31) > -dx / 10;
				return h(floor(x + t * 30) + y * 57) > 0.985;
			},
			// pong
			(x, y, t, w) => {
				const tri = (a, n) => abs(m(a, 2 * n) - n);
				const bx = 3 + tri(t * 40, w - 8), by = 1 + tri(t * 23, 27);
				const pad = (side) => (abs(x - side) < 2 && abs(y - by - sin(t * 3 + side) * 2) < 4);
				return (abs(x - bx) < 1.5 && abs(y - by) < 1.5) || pad(1) || pad(w - 2) || (x === floor(w / 2) && y % 3 === 0);
			},
			// brick breaker
			(x, y, t, w) => {
				const tri = (a, n) => abs(m(a, 2 * n) - n);
				const bx = tri(t * 31, w - 2), by = 27 - tri(t * 27, 17);
				if (y < 10) return y % 3 !== 2 && x % 8 !== 7 && h(floor(x / 8) + floor(y / 3) * 97 + floor(t / 9)) > (t % 9) / 14;
				return hypot(x - bx, y - by) < 1.5 || (y === 29 && abs(x - bx) < 7);
			},
			// alien wave against one cannon
			(x, y, t, w) => {
				const A = [["..#..#..", "...##...", ".######.", "##.##.##", "########", ".#....#."], ["..#..#..", "#..##..#", "#.####.#", "###..###", ".######.", "#......#"]];
				const ax = x - round(sin(t) * 10), row = floor((y - 2) / 8);
				if (row >= 0 && row < 2 && bit(A[floor(t * 3) % 2], m(ax, 14), (y - 2) % 8)) return true;
				const gx = floor(w / 2 + sin(t * 1.4) * w * 0.4);
				const shot = floor(27 - m(t * 40, 30));
				return (x === gx && y >= shot - 2 && y <= shot) || (y >= 27 && abs(x - gx) <= (y - 26) * 2);
			},
			// asteroids
			(x, y, t, w) => {
				for (let i = 0; i < 6; i++) {
					const ax = m(h(i) * w + t * (h(i + 7) - 0.5) * 30, w), ay = m(h(i + 3) * 30 + t * (h(i + 5) - 0.5) * 16, 30);
					if (abs(hypot(x - ax, y - ay) - 2 - h(i + 1) * 3) < 0.6) return true;
				}
				const dx = x - floor(w / 2), dy = y - 15, a = t * 2, r = dx * cos(a) + dy * sin(a), q = dy * cos(a) - dx * sin(a);
				return (r > -3 && r < 5 && abs(q) < (5 - r) / 2.5) || (abs(q) < 0.6 && r > 6 && m(r - t * 40, 12) < 3);
			},
			// road racing
			(x, y, t) => {
				if (y === 3 || y === 27) return true;
				if (y === 15) return m(x + floor(t * 50), 12) < 6;
				const car = (cx, cy) => abs(x - cx) < 6 && abs(y - cy) < 3 && !(abs(x - cx) < 2 && abs(y - cy) < 2);
				const lane = sin(t * 1.7) > 0 ? 9 : 21;
				return car(16, lane) || car(140 - m(t * 45, 150), 30 - lane);
			},
			// platform runner: jumps over blocks
			(x, y, t) => {
				const s = floor(t * 24);
				if (y >= 27) return y === 27 || (x + s) % 6 === 0;
				if (y >= 22 && m(x + s, 50) >= 40 && m(x + s, 50) < 45) return true;
				const d = m(s + 18, 50), j = d > 30 && d < 48 ? round(sin(((d - 30) / 18) * Math.PI) * 10) : 0;
				const dx = x - 18, dy = y - 22 + j;
				return (dy >= -5 && dy < -2 && abs(dx) < 2) || (dy >= -2 && dy < 2 && abs(dx) < 3) || (dy >= 2 && dy < 5 && abs(dx) === (floor(t * 8) % 2 ? 2 : 1));
			},
		]],
		// 5. цитаты
		[8, [
			say('TALK IS CHEAP. SHOW ME THE CODE. (LINUS TORVALDS)'),
			say('PREMATURE OPTIMIZATION IS THE ROOT OF ALL EVIL (DONALD KNUTH)'),
			say('MAKE IT WORK, MAKE IT RIGHT, MAKE IT FAST (KENT BECK)'),
			say('SIMPLICITY IS PREREQUISITE FOR RELIABILITY (DIJKSTRA)'),
			say('THE BEST WAY TO PREDICT THE FUTURE IS TO INVENT IT (ALAN KAY)'),
			say('GIVEN ENOUGH EYEBALLS, ALL BUGS ARE SHALLOW (ERIC RAYMOND)'),
		]],
		// 6. шутки
		[8, [
			say('IT WORKS ON MY MACHINE'),
			say("THERE ARE 10 TYPES OF PEOPLE: THOSE WHO KNOW BINARY AND THOSE WHO DON'T"),
			say('WHY DARK MODE? LIGHT ATTRACTS BUGS'),
			say('99 BUGS IN THE CODE. FIX 1. NOW 127 BUGS'),
			say('SQL QUERY WALKS UP TO 2 TABLES: CAN I JOIN YOU?'),
			say("!FALSE  IT'S FUNNY BECAUSE IT'S TRUE"),
			say('I WOULD TELL A UDP JOKE BUT YOU MIGHT NOT GET IT'),
		]],
		// 7. эффекты
		[22, [
			(x, y, t) => {
				if (x % 4 === 3) return false;
				const b = floor(x / 4);
				const lvl = (a) => 2 + 22 * abs(sin(a * (1.7 + h(b) * 3) + b * 0.7) * sin(a * 0.9 + b * 0.23));
				const now = lvl(t);
				let peak = now;
				for (let i = 1; i < 6; i++) peak = max(peak, lvl(t - i * 0.12) - i);
				return y >= 29 - now || y === floor(28 - peak);
			},
			(x, y, t, w) => {
				if (x % 3 === 2) return false;
				const b = floor(abs(x - w / 2) / 3);
				const a = 1 + 13 * abs(sin(t * 3 + b * 0.5) * sin(t * 1.3 - b * 0.17 + h(b)));
				return abs(y - 15) <= a;
			},
			(x, y, t) =>
				abs(y - 15 - sin(x / 8 + t * 4) * 9 * sin(t * 0.7)) < 0.8 ||
				abs(y - 15 - sin(x / 3 - t * 6) * 4) < 0.6,
			(x, y, t) => {
				const heat = (y - 6) / 23 + (h(x + floor(t * 12 + y) * 57) - 0.5) * 0.7 + sin(x / 5 + t * 3) * 0.12;
				return heat > 0.6 || (heat > 0.35 && (x + y) % 2 === 0);
			},
			(x, y, t, w) => sin(x / 9 + t) + sin(hypot(x - w / 2, (y - 15) * 2) / 7 - t * 2) + sin((x - y * 2) / 11 + t) > 0.8,
			(x, y, t, w) => {
				const dx = x - w / 2, dy = y - 15, d = hypot(dx, dy);
				const a = floor((Math.atan2(dy, dx) + Math.PI) * 40);
				const p = m(t * (0.6 + h(a)) + h(a + 9), 1);
				const r = p * p * w * 0.55;
				return h(a + 3) > 0.45 && d <= r && d > r - 1 - p * 8;
			},
			(x, y, t, w) => {
				const d = max(abs(x - w / 2) / 2.5, abs(y - 15));
				return m(Math.log(d + 1) * 5 - t * 4, 3) < 1;
			},
			(x, y, t) => {
				const a = x / 7 - t * 3, y1 = 15 + round(sin(a) * 11), y2 = 30 - y1;
				return y === y1 || y === y2 || (x % 5 === 0 && y > min(y1, y2) && y < Math.max(y1, y2) && y % 2 === 0);
			},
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
			(x, y, t, w) => {
				const d = min(hypot(x - w * 0.25, y - 15), hypot(x - w * 0.75, y - 15));
				return m(d - t * 9, 9) < 1.4;
			},
			(x, y, t) => sin(x / 6 + t * 2) + sin(y / 3 - t * 3) + sin((x + y) / 9 + t) > 1.4,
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
			(x, y, t) => {
				const c = floor(x / 30), dx = x - c * 30 - 15, dy = y - 13;
				if (y > 13 && abs(dx) < 1.5) return true;
				const r = hypot(dx, dy);
				return r < 11 && (r < 2 || sin(Math.atan2(dy, dx) * 4 - t * (2 + h(c) * 3)) > 0.75);
			},
			(x, y, t) => {
				const b = floor(x / 4);
				const top = 28 - abs(sin(t * (2 + h(b) * 5) + h(b + 1) * 6)) * (6 + h(b + 2) * 20);
				return x % 4 < 3 && y >= top && y % 2 === 0;
			},
		]],
		// 8. фракталы
		[8, [
			(x, y, t) => ((x + floor(t * 6)) & (y + floor(t * 3))) === 0,
			// sierpinski carpet
			(x, y, t) => {
				let a = floor(x + t * 8), b = y + 26;
				a = m(a, 81);
				for (let i = 0; i < 4; i++, a = floor(a / 3), b = floor(b / 3)) if (a % 3 === 1 && b % 3 === 1) return false;
				return true;
			},
			// fractal tree swaying in the wind
			(x, y, t, w) => {
				const near = (px, py, a, len, d) => {
					const ex = px + sin(a) * len, ey = py - cos(a) * len;
					const k = max(0, min(1, ((x - px) * (ex - px) + (y - py) * (ey - py)) / (len * len)));
					if (hypot(x - px - (ex - px) * k, y - py - (ey - py) * k) < 0.6) return true;
					if (d === 0 || hypot(x - ex, y - ey) > len * 2.6) return false;
					const s = 0.55 + sin(t) * 0.25, wind = sin(t * 2.3) * 0.08;
					return near(ex, ey, a - s + wind, len * 0.72, d - 1) || near(ex, ey, a + s + wind, len * 0.72, d - 1);
				};
				return near(w * 0.25, 29, 0, 9, 5) || near(w * 0.75, 29, 0, 9, 5);
			},
			// mandelbrot, breathing zoom
			(x, y, t, w) => {
				const z = 0.085 * (0.25 + 0.75 * (0.5 + 0.5 * cos(t * 0.4)));
				const cr = -0.745 + (x - w / 2) * z * 0.6 + (z - 0.02) * 2, ci = 0.11 + (y - 15) * z;
				let a = 0, b = 0, i = 0;
				while (i < 40 && a * a + b * b < 4) [a, b, i] = [a * a - b * b + cr, 2 * a * b + ci, i + 1];
				return i === 40 || (i > 3 && i % 2 === 0);
			},
			// julia set, slowly morphing
			(x, y, t, w) => {
				let a = (x - w / 2) / 28, b = (y - 15) / 13, i = 0;
				const cr = 0.7885 * cos(t * 0.3 + 2), ci = 0.7885 * sin(t * 0.3 + 2);
				while (i < 24 && a * a + b * b < 4) [a, b, i] = [a * a - b * b + cr, 2 * a * b + ci, i + 1];
				return i > 7;
			},
			// rule 30
			(x, y, t, w) => {
				if (!rows30.has(w)) {
					let r = Array.from({ length: w }, (_, i) => +(i === floor(w / 2)));
					rows30.set(w, Array.from({ length: 150 }, () => {
						const cur = r;
						r = cur.map((c, i) => (cur[i - 1] | 0) ^ (c | (cur[i + 1] | 0)));
						return cur;
					}));
				}
				return !!rows30.get(w)[y + floor(m(t * 12, 120))]?.[x];
			},
			// dragon curve, drawing itself
			(x, y, t, w) => {
				if (!dragon) {
					dragon = new Map();
					let px = 0, py = 0, d = 0;
					for (let n = 1; n < 600; n++) {
						for (let k = 0; k < 2; k++) {
							px += [1, 0, -1, 0][d];
							py += [0, 1, 0, -1][d];
							if (!dragon.has(px + "," + py)) dragon.set(px + "," + py, n);
						}
						d = (d + ((((n & -n) << 1) & n) !== 0 ? 3 : 1)) % 4;
					}
				}
				const n = dragon.get(x - floor(w / 2) + "," + (y - 15));
				return n !== undefined && n < m(t * 120, 800);
			},
			// koch snowflakes
			(x, y, t, w) => {
				if (!koch) {
					const pts = new Set();
					const line = (ax, ay, bx, by, d) => {
						if (!d) {
							for (let i = 0; i <= 8; i++) pts.add(round(ax + ((bx - ax) * i) / 8) + "," + round(ay + ((by - ay) * i) / 8));
							return;
						}
						const dx = (bx - ax) / 3, dy = (by - ay) / 3, px = ax + dx, py = ay + dy;
						const qx = px + dx / 2 + dy * 0.866, qy = py + dy / 2 - dx * 0.866;
						line(ax, ay, px, py, d - 1); line(px, py, qx, qy, d - 1);
						line(qx, qy, px + dx, py + dy, d - 1); line(px + dx, py + dy, bx, by, d - 1);
					};
					line(-12, -6, 12, -6, 3); line(12, -6, 0, 15, 3); line(0, 15, -12, -6, 3);
					koch = pts;
				}
				const dx = m(x - floor(t * 7), 40) - 20;
				return koch.has(dx + "," + (y - 13));
			},
		]],
		// 9. приколы
		[8, [
			(x, y, t, w) => {
				if (y === 28) return m(x + floor(t * 30), 9) < 5;
				const cx = floor(m(t * 22, w + 13)) - 13;
				return bit(CAT[floor(t * 7) % 2], x - cx, y - 20);
			},
			// eyes watching a fly
			(x, y, t, w) => {
				const fx = w / 2 + sin(t * 1.3) * w * 0.4, fy = 7 + sin(t * 4.1) * 5;
				if (hypot(x - fx, y - fy) < 1.2) return true;
				return [w * 0.35, w * 0.65].some((c) => {
					const d = hypot(x - c, y - 19), a = Math.atan2(fy - 19, fx - c);
					return abs(d - 8) < 0.7 || hypot(x - c - cos(a) * 4, y - 19 - sin(a) * 4) < 2.6;
				});
			},
			// loading, stuck at 99%
			(x, y, t, w) => {
				const p = min(99, floor(m(t, 12) * 30)), s = "LOADING " + p + "%";
				const l = floor(w * 0.15), r = floor(w * 0.85);
				if (text(s, x - floor((w - width(s)) / 2), y - 18)) return true;
				return y >= 24 && y <= 27 && x >= l && x <= r && (y === 24 || y === 27 || x === r || x < l + ((r - l) * p) / 100);
			},
			// sad screen
			(x, y, t, w) => {
				if (text(":(", floor((x - 6) / 3), floor((y - 5) / 3))) return true;
				return ticker("YOUR BANNER RAN INTO A PROBLEM. JUST KIDDING", x, y, t, w);
			},
			// duck going for a walk
			(x, y, t, w) => {
				const D = ["......###...", ".....##.##..", ".....#######", ".....####...", "#....###....", "##########..", "###########.", ".#########..", "..#######..."];
				const px = floor(m(t * 10, w + 14)) - 12, step = floor(t * 6) % 2;
				if (bit(D, x - px, y - 17 - step)) return true;
				if (y >= 26 && y < 29) return x - px === (step ? 3 : 4) || x - px === (step ? 7 : 6);
				return y === 29;
			},
			// something eats the squares
			(x, y, t, w) => {
				const n = floor(m(t * 90, w * 5 + 60)), row = floor(y / 6), col = floor(n / w);
				const pos = row % 2 ? w - 1 - (n % w) : n % w;
				if (row === col) return row % 2 ? x < pos - 3 || hypot(x - pos, y - row * 6 - 3) < 3 : x > pos + 3 || hypot(x - pos, y - row * 6 - 3) < 3;
				return row > col && (x + y) % 2 === 0;
			},
		]],
	];

	const SCENES = GROUPS.flatMap((g) => g[1]);
	const FIRST = GROUPS.map((_, i) => GROUPS.slice(0, i).reduce((a, g) => a + g[1].length, 0));
	const groupOf = (id) => (id >= HAND ? GEN : FIRST.findLastIndex((f) => f <= id));

	// ---- Generator: 16 families, up to 1024 variants each, one pattern per variant ----
	const TOTAL = 16384;
	const TAU = Math.PI * 2;
	const bits = (v, from, n) => (v >> from) & ((1 << n) - 1);
	const tri = (a, n) => abs(m(a, 2 * n) - n);
	const memo = new Map(); // tables needed by a variant
	const cached = (key, make) => {
		if (!memo.has(key)) {
			if (memo.size > 12) memo.delete(memo.keys().next().value);
			memo.set(key, make());
		}
		return memo.get(key);
	};
	const RULES = [18, 22, 26, 30, 45, 54, 57, 60, 62, 73, 75, 82, 86, 89, 90, 99,
		101, 105, 106, 109, 110, 122, 124, 126, 129, 146, 150, 153, 165, 169, 182, 225];

	const gcd = (a, b) => (b ? gcd(b, a % b) : a);
	const PAIRS = [];
	for (let n = 2; PAIRS.length < 64; n++)
		for (let a = 1; a < n && PAIRS.length < 64; a++) if (gcd(a, n - a) === 1) PAIRS.push([a, n - a]);

	// each entry: (variant) -> (x, y, t, w) -> on
	const FAMILIES = [
		// self-similar carpets: 9 bits say which of the 3x3 blocks stay
		(v) => {
			const mask = v & 511, dir = v & 512 ? -1 : 1;
			return (x, y, t) => {
				let a = m(x + floor(t * 7) * dir, 243), b = y + (dir < 0 ? 105 : 100), n = 0;
				if (mask === 0) return (a + b) % 4 === 0;
				if (mask === 511) return (a - b + 243) % 5 < 2;
				for (let i = 0; i < 5; i++, a = floor(a / 3), b = floor(b / 3)) n += (mask >> ((b % 3) * 3 + (a % 3))) & 1;
				return n % 2 === 1;
			};
		},
		// cellular automata: rule x starting row
		(v) => (x, y, t, w) => {
			const rows = cached("ca" + v + ":" + w, () => {
				const rule = RULES[v & 31], density = 0.08 + (v >> 5) / 80;
				let r = Array.from({ length: w }, (_, i) => +(h(i + v * 977) < density));
				return Array.from({ length: 150 }, () => {
					const cur = r;
					r = cur.map((c, i) => (rule >> (((cur[(i - 1 + w) % w]) << 2) | (c << 1) | cur[(i + 1) % w])) & 1);
					return cur;
				});
			});
			return !!rows[y + floor(m(t * 10, 120))]?.[x];
		},
		// julia sets
		(v) => {
			const ang = ((bits(v, 0, 6) + bits(v, 6, 4) / 16) / 64) * TAU, rad = 0.68 + bits(v, 6, 4) * 0.012;
			return (x, y, t, w) => {
				let a = (x - w / 2) / 28, b = (y - 15) / 13, i = 0;
				const g = ang + sin(t * 0.5) * 0.08, cr = rad * cos(g), ci = rad * sin(g);
				while (i < 24 && a * a + b * b < 4) [a, b, i] = [a * a - b * b + cr, 2 * a * b + ci, i + 1];
				return i > 6;
			};
		},
		// fractal trees
		(v) => {
			const spread = 0.25 + bits(v, 0, 4) * 0.08, ratio = 0.6 + bits(v, 4, 3) * 0.025;
			const forks = 2 + bits(v, 7, 1), trees = 1 + bits(v, 8, 2);
			return (x, y, t, w) => {
				const near = (px, py, a, len, d) => {
					const ex = px + sin(a) * len, ey = py - cos(a) * len;
					const k = max(0, min(1, ((x - px) * (ex - px) + (y - py) * (ey - py)) / (len * len)));
					if (hypot(x - px - (ex - px) * k, y - py - (ey - py) * k) < 0.6) return true;
					if (!d || hypot(x - ex, y - ey) > len * 3) return false;
					const a0 = a - spread + sin(t * 2) * 0.1;
					for (let i = 0; i < forks; i++)
						if (near(ex, ey, a0 + (i * 2 * spread) / (forks - 1), len * ratio, d - 1)) return true;
					return false;
				};
				for (let i = 0; i < trees; i++) if (near((w * (i + 0.5)) / trees, 29, 0, 10, 4)) return true;
				return false;
			};
		},
		// lissajous figures
		(v) => {
			const [a, b] = PAIRS[bits(v, 0, 6)], speed = 0.3 + bits(v, 6, 2) * 0.35, copies = 1 + bits(v, 8, 2);
			return (x, y, t, w) => {
				const pts = cached("li" + v + ":" + w + ":" + t, () => {
					const set = new Set(), half = w / copies / 2;
					for (let i = 0; i < 700; i++) {
						const p = (i / 700) * TAU;
						set.add(round(half + sin(a * p + t * speed) * (half - 2)) + "," + round(15 + sin(b * p) * 13));
					}
					return set;
				});
				return pts.has(floor(m(x, w / copies)) + "," + y);
			};
		},
		// rose curves
		(v) => {
			const k = 2 + bits(v, 0, 4), hole = bits(v, 4, 3) * 1.6, twist = (bits(v, 7, 3) - 3.5) / 12;
			return (x, y, t, w) => {
				const dx = x - w / 2, dy = y - 15, r = hypot(dx, dy);
				const edge = 14 * abs(cos((k * (Math.atan2(dy, dx) + t * 0.6 + r * twist)) / 2));
				return r <= edge && r >= hole && (r > edge - 2 || m(r - t * 6, 5) < 1.5);
			};
		},
		// spirals
		(v) => {
			const arms = 1 + bits(v, 0, 4), tight = 2 + bits(v, 4, 3) * 1.4, dir = v & 128 ? -1 : 1, thick = 0.15 + bits(v, 8, 2) * 0.17;
			return (x, y, t, w) => {
				const dx = (x - w / 2) / 2, dy = y - 15;
				return m((Math.atan2(dy, dx) / TAU) * arms * dir + Math.log(hypot(dx, dy) + 1) * tight - t * 2, 1) < thick;
			};
		},
		// cava bars in different shapes
		(v) => {
			const wide = 1 + bits(v, 0, 2), gap = bits(v, 2, 1), style = bits(v, 3, 2), s = bits(v, 5, 5);
			return (x, y, t) => {
				const step = wide + gap + 1, b = floor(x / step);
				if (x % step >= wide + (gap ? 0 : 1)) return false;
				const a = abs(sin(t * (1 + h(b + s * 131) * 4) + b * (0.1 + s * 0.06)));
				if (style === 0) return y >= 29 - a * 27;
				if (style === 1) return abs(y - 15) <= a * 14;
				if (style === 2) return y <= a * 13 || y >= 29 - a * 13;
				return abs(y - (28 - a * 26)) < 1.5;
			};
		},
		// sums of waves
		(v) => {
			const f = 4 + bits(v, 0, 4) * 2, g = 3 + bits(v, 4, 3) * 3, amp = 3 + bits(v, 7, 3) * 1.4;
			return (x, y, t) => abs(y - 15 - sin(x / f + t * 3) * amp - sin(x / g - t * 2) * (13 - amp)) < 1;
		},
		// polygon tunnels
		(v) => {
			const n = 3 + bits(v, 0, 3), gap = 3 + bits(v, 3, 2) * 2, spin = (bits(v, 5, 3) - 3.5) / 4, twist = bits(v, 8, 2) / 14;
			return (x, y, t, w) => {
				const dx = (x - w / 2) / 2, dy = y - 15, r = hypot(dx, dy);
				const sector = TAU / n, a = m(Math.atan2(dy, dx) + t * spin + r * twist, sector) - sector / 2;
				return m(r * cos(a) - t * 5, gap) < 1.2;
			};
		},
		// interference of point sources
		(v) => {
			const n = 2 + bits(v, 0, 2), len = 3 + bits(v, 2, 3), s = bits(v, 5, 5);
			return (x, y, t, w) => {
				let sum = 0;
				for (let i = 0; i < n; i++) sum += sin(hypot(x - h(s * 31 + i) * w, y - h(s * 57 + i + 9) * 30) / (len / 3) - t * 4);
				return sum > 0.6;
			};
		},
		// truchet tiles
		(v) => {
			const size = 4 + bits(v, 0, 2) * 2, kind = bits(v, 2, 3), s = bits(v, 5, 5);
			return (x, y, t) => {
				const p = x + floor(t * 5), cx = floor(p / size), cy = floor(y / size);
				const flip = h(cx * 37 + cy * 91 + s * 13) < 0.5;
				const u = flip ? size - 1 - (p % size) : p % size, q = y % size, e = size - 1;
				if (kind === 0) return u === q;
				if (kind === 1) return u <= q;
				if (kind === 2) return abs(hypot(u, q) - size / 2) < 0.7 || abs(hypot(e - u, e - q) - size / 2) < 0.7;
				if (kind === 3) return flip ? q === size >> 1 : u === size >> 1;
				if (kind === 4) return hypot(u, q) < e;
				if (kind === 5) return (u === q && q < size / 2) || u === 0;
				if (kind === 6) return u === 0 || q === u >> 1;
				return max(u, q) % 2 === 0;
			};
		},
		// modular arithmetic patterns
		(v) => {
			const op = bits(v, 0, 2), n = 3 + bits(v, 2, 5), move = bits(v, 7, 3);
			return (x, y, t) => {
				const a = x + floor(t * [8, -7, 0, 0, 5, -5, 3, 12][move]), b = y + floor(t * [0, 0, 6, -5, 5, 4, -3, 2][move]) + 600 + move;
				const p = (a + 6000) | 0;
				const value = [p ^ b, p & b, p * b, (p * p + b * b) >> 2][op];
				return value % n < n / 3;
			};
		},
		// planets on orbits
		(v) => {
			const n = 2 + bits(v, 0, 3), s = bits(v, 3, 5), style = bits(v, 8, 2);
			return (x, y, t, w) => {
				const dx = (x - w / 2) / 2.5, dy = y - 15;
				if (hypot(dx, dy) < 2) return true;
				for (let i = 0; i < n; i++) {
					const r = 4 + (i * 10) / max(1, n - 1), a = t * (0.5 + h(s * 7 + i) * 2.5) + h(s + i * 53) * TAU;
					const near = hypot(dx - cos(a) * r, dy - sin(a) * r) < 0.8 + h(s * 3 + i) * 1.4;
					const d = abs(hypot(dx, dy) - r);
					if (near) return true;
					if (style === 1 && d < 0.25) return true;
					if (style === 2 && d < 0.5 && m(a - Math.atan2(dy, dx), TAU) < 1.5) return true;
					if (style === 3 && d < 0.3 && (x + y) % 3 === 0) return true;
				}
				return false;
			};
		},
		// bouncing shapes
		(v) => {
			const shape = bits(v, 0, 2), n = 1 + bits(v, 2, 3), r = 2 + bits(v, 5, 2), s = bits(v, 7, 3);
			return (x, y, t, w) => {
				for (let i = 0; i < n; i++) {
					const px = r + tri(h(s * 11 + i) * 500 + t * (9 + h(s + i * 3) * 25), max(1, w - 2 * r));
					const py = r + tri(h(s * 23 + i) * 60 + t * (5 + h(s + i * 7) * 14), 29 - 2 * r);
					const dx = abs(x - px), dy = abs(y - py);
					const d = [hypot(dx, dy), max(dx, dy), dx + dy, min(max(dx * 3, dy), max(dx, dy * 3))][shape];
					if (d <= r && (shape === 3 || d > r - 1.3)) return true;
				}
				return false;
			};
		},
		// moire of two gratings
		(v) => {
			const ang = (bits(v, 0, 5) / 32) * Math.PI, gap = 3 + bits(v, 5, 3), kind = bits(v, 8, 2);
			return (x, y, t, w) => {
				const dx = x - w / 2, dy = y - 15;
				const line = (a) => dx * cos(a) + dy * sin(a);
				const p = kind & 1 ? hypot(dx, dy) : line(0.35);
				const q = kind & 2
					? hypot(dx - cos(ang * 2) * 25 - sin(t) * 10, dy - sin(ang * 2) * 12)
					: line(ang + 0.4 + t * 0.15);
				return (m(p - t * 3, gap) < gap / 2) !== (m(q, gap) < gap / 2);
			};
		},
	];

	const HAND = SCENES.length, GEN = GROUPS.length, GEN_CHANCE = 80, RECENT = 1000;
	// how many variants family f has, so that hand-made + generated = TOTAL
	const sizeOf = (f) => min(1024, TOTAL - HAND - f * 1024);

	// Per-visitor memory, stored only in this browser. Each group has its own queue
	// (front = not shown for the longest), and counts the shows it has been skipped.
	const KEY = "fx-groups2";
	const rnd = (n) => floor(Math.random() * n);
	let mem = null;
	const load = () => {
		let v = null;
		try {
			v = JSON.parse(localStorage.getItem(KEY));
		} catch {}
		v ||= mem;
		const order = (saved, n) => {
			const q = [...new Set(saved)].filter((i) => Number.isInteger(i) && i >= 0 && i < n);
			for (let i = 0; i < n; i++) if (!q.includes(i)) q.splice(rnd(q.length + 1), 0, i);
			return q;
		};
		const sizes = [...GROUPS.map((g) => g[1].length), FAMILIES.length];
		mem = {
			last: v?.last ?? -1,
			skip: sizes.map((_, g) => Number(v?.skip?.[g]) || 0),
			queue: sizes.map((n, g) => order(v?.queue?.[g], n)),
			recent: Array.isArray(v?.recent) ? v.recent.slice(-RECENT) : [],
		};
	};
	const save = () => {
		try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {}
	};

	window.fx = {
		count: TOTAL,
		pick() {
			load();
			save();
			// never the same group twice in a row; a long skipped group gets likelier
			const weights = [...GROUPS.map((g) => g[0]), GEN_CHANCE].map((chance, g) => (g === mem.last ? 0 : chance * (1 + min(mem.skip[g], 20) / 10)));
			let r = Math.random() * weights.reduce((a, b) => a + b, 0), g = 0;
			while (g < weights.length - 1 && r >= weights[g]) r -= weights[g++];
			const q = mem.queue[g];
			const i = q[rnd(Math.ceil(q.length / 2))];
			if (g !== GEN) return FIRST[g] + i;
			let id;
			do id = HAND + i * 1024 + rnd(sizeOf(i));
			while (mem.recent.includes(id));
			return id;
		},
		// call when a scene is really shown in the header
		seen(id) {
			load();
			const g = groupOf(id);
			const i = g === GEN ? (id - HAND) >> 10 : id - FIRST[g];
			if (g === GEN) mem.recent = [...mem.recent, id].slice(-RECENT);
			mem.queue[g] = [...mem.queue[g].filter((q) => q !== i), i];
			mem.skip = mem.skip.map((n, k) => (k === g ? 0 : n + 1));
			mem.last = g;
			save();
		},
		cell(id, x, y, t, w) {
			if (id < HAND) return SCENES[id](x, y, t, w);
			const n = id - HAND;
			return cached("v" + n, () => FAMILIES[n >> 10](n & 1023))(x, y, t, w);
		},
	};
})();
