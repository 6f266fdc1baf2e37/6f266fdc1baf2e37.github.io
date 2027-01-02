// Header: squares assemble left to right into the page name, then one random fx pattern
// loops forever; the name is a negative mask on a dark plate so it stays readable.
// Footer: its own independent pattern (no text), full width.
(() => {
	let C = 6,
		ROWS = 30,
		OY = 0;
	const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
	const FONT = {
		// 5x7 glyphs
		A: [14, 17, 17, 31, 17, 17, 17],
		B: [30, 17, 17, 30, 17, 17, 30],
		C: [14, 17, 16, 16, 16, 17, 14],
		D: [30, 17, 17, 17, 17, 17, 30],
		E: [31, 16, 16, 30, 16, 16, 31],
		F: [31, 16, 16, 30, 16, 16, 16],
		G: [14, 17, 16, 23, 17, 17, 15],
		H: [17, 17, 17, 31, 17, 17, 17],
		I: [31, 4, 4, 4, 4, 4, 31],
		J: [7, 2, 2, 2, 2, 18, 12],
		K: [17, 18, 20, 24, 20, 18, 17],
		L: [16, 16, 16, 16, 16, 16, 31],
		M: [17, 27, 21, 21, 17, 17, 17],
		N: [17, 25, 21, 19, 17, 17, 17],
		O: [14, 17, 17, 17, 17, 17, 14],
		P: [30, 17, 17, 30, 16, 16, 16],
		Q: [14, 17, 17, 17, 21, 18, 13],
		R: [30, 17, 17, 30, 20, 18, 17],
		S: [15, 16, 16, 14, 1, 1, 30],
		T: [31, 4, 4, 4, 4, 4, 4],
		U: [17, 17, 17, 17, 17, 17, 14],
		V: [17, 17, 17, 17, 17, 10, 4],
		W: [17, 17, 17, 21, 21, 21, 10],
		X: [17, 17, 10, 4, 10, 17, 17],
		Y: [17, 17, 10, 4, 4, 4, 4],
		Z: [31, 1, 2, 4, 8, 16, 31],
		0: [14, 17, 19, 21, 25, 17, 14],
		1: [4, 12, 4, 4, 4, 4, 31],
		2: [14, 17, 1, 6, 8, 16, 31],
		3: [31, 2, 4, 6, 1, 17, 14],
		4: [2, 6, 10, 18, 31, 2, 2],
		5: [31, 16, 30, 1, 1, 17, 14],
		6: [6, 8, 16, 30, 17, 17, 14],
		7: [31, 1, 2, 4, 8, 8, 8],
		8: [14, 17, 17, 14, 17, 17, 14],
		9: [14, 17, 17, 15, 1, 2, 12],
		".": [0, 0, 0, 0, 0, 12, 12],
		_: [0, 0, 0, 0, 0, 0, 31],
		"-": [0, 0, 0, 31, 0, 0, 0],
		" ": [0, 0, 0, 0, 0, 0, 0],
	};
	const cv = document.getElementById("banner"),
		ctx = cv.getContext("2d");
	const foot = document.getElementById("strip"),
		f = foot.getContext("2d");
	const c = 3,
		FROWS = 6; // footer: 3px cells, 6 rows = 18px
	let cols = 0,
		fcols = 0,
		word = "HOME",
		grains = [],
		start = 0,
		frame = 0,
		hold = 0;
	let id = 0,
		fid = 0,
		fxStart = 0,
		fStart = 0,
		phase = 0,
		geom = { left: 0, top: 0, k: 1, x0: 0, x1: 0, y0: 0, y1: 0 };
	// section <-> file name swap: ?swap=fade (default) or ?swap=scroll
	const SWAP = new URLSearchParams(location.search).get("swap") || "fade";
	let names = [];
	let gen = 0; // bumped on every banner() so a running animation dies immediately
	let did = 0; // pattern that shapes the right-falling dust during assembly
	let FG = "#fff",
		OFF = "#181818";
	const readPal = () => {
		const cs = getComputedStyle(document.documentElement);
		FG = cs.getPropertyValue("--fg").trim() || "#fff";
		OFF = cs.getPropertyValue("--pixoff").trim() || "#181818";
	};
	readPal();
	const inMask = (x, y, word, geom) => {
		const { left, top, k, ky } = geom;
		const gx = x - left,
			gy = y - top;
		if (gx < 0 || gy < 0 || gy >= 7 * ky) return false;
		const col = Math.floor(gx / k),
			row = Math.floor(gy / ky);
		const n = Math.floor(col / 6),
			b = col % 6;
		if (b >= 5 || n >= word.length) return false;
		return !!((FONT[word[n]] || [])[row] & (16 >> b));
	};

	function layout(text) {
		const w = text.length * 6 - 1,
			narrow = cv.clientWidth < 640;
		const k = Math.max(1, Math.min(3, Math.floor((cols - 2) / w), Math.floor((ROWS - 2) / 7)));
		const ky = narrow ? Math.max(k, Math.min(2, Math.floor((ROWS - 2) / 7))) : k;
		const left = Math.floor((cols - w * k) / 2),
			top = Math.floor((ROWS - 7 * ky) / 2);
		return { left, top, k, ky, x0: left - 2, x1: left + w * k + 1, y0: top - 2, y1: top + 7 * ky + 1 };
	}

	// one name on its plate; dy shifts it (scroll), alpha fades it
	function plate(text, alpha, dy) {
		const g = layout(text);
		ctx.globalAlpha = alpha;
		for (let y = g.y0; y <= g.y1; y++)
			for (let x = g.x0; x <= g.x1; x++) {
				const on = inMask(x, y, text, g);
				const edge =
					!on &&
					(inMask(x - 1, y, text, g) || inMask(x + 1, y, text, g) ||
						inMask(x, y - 1, text, g) || inMask(x, y + 1, text, g));
				if (!on && !edge) continue;
				ctx.fillStyle = on ? FG : OFF;
				cell(ctx, x, y + dy, C);
			}
		ctx.globalAlpha = 1;
	}

	function title(s) {
		if (names.length < 2) return plate(word, 1, 0);
		const HOLD = 2,
			MOVE = 0.6;
		const n = Math.floor(s / (HOLD + MOVE)),
			t = s % (HOLD + MOVE);
		const a = names[n % 2],
			b = names[(n + 1) % 2];
		if (t < HOLD) return plate(a, 1, 0);
		let p = (t - HOLD) / MOVE;
		p = p * p * (3 - 2 * p);
		if (SWAP === "scroll") {
			plate(a, 1, -Math.round(p * ROWS));
			plate(b, 1, Math.round((1 - p) * ROWS));
		} else {
			plate(a, 1 - p, 0);
			plate(b, p, 0);
		}
	}

	function build() {
		cancelAnimationFrame(frame);
		const w = word.length * 6 - 1,
			W = cv.clientWidth,
			narrow = W < 640;
		C = narrow ? Math.max(2, Math.min(7, Math.floor(W / (w + 2)))) : 6;
		cols = Math.ceil(W / C);
		ROWS = Math.max(9, Math.floor(cv.clientHeight / C));
		OY = (30 - ROWS) >> 1; // patterns are centred on row 15
		cv.width = cols * C;
		cv.height = ROWS * C;
		fcols = Math.ceil(foot.clientWidth / c);
		foot.width = fcols * c;
		foot.height = FROWS * c;
		const k = Math.max(1, Math.min(3, Math.floor((cols - 2) / w), Math.floor((ROWS - 2) / 7)));
		// on phones a long name is narrow, so stretch it upwards
		const ky = narrow ? Math.max(k, Math.min(2, Math.floor((ROWS - 2) / 7))) : k;
		const left = Math.floor((cols - w * k) / 2),
			top = Math.floor((ROWS - 7 * ky) / 2);
		geom = {
			left,
			top,
			k,
			ky,
			x0: left - 2,
			x1: left + w * k + 1,
			y0: top - 2,
			y1: top + 7 * ky + 1,
		};
		grains = [];
		// the name always breaks away to the right
		[...word].forEach((ch, n) =>
			(FONT[ch] || []).forEach((bits, row) => {
				for (let b = 0; b < 5; b++) {
					if (!(bits & (16 >> b))) continue;
					for (let i = 0; i < k * ky; i++) {
						const x = geom.left + (n * 6 + b) * k + (i % k),
							y = geom.top + row * ky + Math.floor(i / k);
						const pos = (x - geom.left) / Math.max(1, w * k);
						grains.push({
							x,
							y,
							on: pos * 400,
							off: 400 + hold + (1 - pos) * 400 + Math.random() * 60,
							vx: 0,
							vy: 0,
							pt: Math.random() < 0.5,
							life: 0.45 + Math.random() * 0.7,
						});
					}
				}
			}),
		);
		did = fx.pick();
		// Thanos snap: the dust only ever drifts right; each run gets its own
		// wind strength and up/down tilt, each grain its own spread
		const gust = 25 + Math.random() * 55,
			tilt = (Math.random() - 0.5) * 30;
		for (const g of grains) {
			g.vx = gust * (0.4 + Math.random() * 0.9);
			g.vy = tilt + (Math.random() - 0.5) * 36;
		}
		phase = 0;
		fxStart = 0;
		frame = requestAnimationFrame(draw);
	}

	const cell = (g, x, y, w) => g.fillRect(x * w, y * w, w - 1, w - 1);

	function draw(now) {
		const t = still ? 1000 : now - start;
		ctx.clearRect(0, 0, cv.width, cv.height);
		f.clearRect(0, 0, foot.width, foot.height);
		ctx.fillStyle = f.fillStyle = OFF;
		for (let y = 0; y < ROWS; y++)
			for (let x = 0; x < cols; x++) cell(ctx, x, y, C);
		for (let y = 0; y < FROWS; y++)
			for (let x = 0; x < fcols; x++) cell(f, x, y, c);

		if (phase === 0) {
			ctx.fillStyle = FG;
			let alive = false;
			const ts = t / 1000;
			for (const g of grains) {
				if (t < g.on) {
					alive = true;
					continue;
				}
				const s = still ? (t < g.off ? -1 : 1e9) : Math.max(0, (t - g.off) / 1000);
				if (s > g.life) continue;
				alive = true;
				if (still) cell(ctx, g.x, g.y, C);
				else {
					const px = Math.round(g.x + g.vx * s),
						py = Math.round(g.y + g.vy * s);
					// half the dust follows the pattern, half is plain pixels
					if (s === 0 || g.pt || fx.cell(did, px, py + OY, ts, cols))
						cell(ctx, px, py, C);
				}
			}
			if (still || !alive) {
				phase = 1;
				fxStart = now;
				fx.seen(id);
			}
			if (still) return;
		} else {
			const s = (now - fxStart) / 1000;
			// pattern everywhere first
			for (let y = 0; y < ROWS; y++)
				for (let x = 0; x < cols; x++)
					if (fx.cell(id, x, y + OY, s, cols)) {
						ctx.fillStyle = FG;
						cell(ctx, x, y, C);
					}
			title(s);
		}

		// footer: separate pattern, no text
		if (!still && now - fStart > 6000) {
			fid = fx.pick();
			fStart = now;
		}
		const fs = still ? 0 : (now - fStart) / 1000;
		f.fillStyle = FG;
		for (let y = 0; y < FROWS; y++)
			for (let x = 0; x < fcols; x++) {
				let v = !!fx.cell(fid, x, y + 20, fs, fcols);
				if (v) cell(f, x, y, c);
			}
		if (still) return;
		frame = requestAnimationFrame(draw);
	}

	window.banner = (name, file) => {
		names = file ? [name.toUpperCase(), file.toUpperCase()] : [];
		gen++;
		id = fx.pick();
		fid = fx.pick();
		fStart = performance.now();
		if (phase === 1) {
			// running pattern dies fast: one short breath, then the new name builds
			const g = gen;
			phase = 0;
			grains = [];
			cancelAnimationFrame(frame);
			const wipe = () => {
				if (g !== gen) return;
				word = name.toUpperCase();
				hold = 1500 + Math.random() * 1000;
				start = performance.now();
				build();
			};
			if (still) wipe();
			else setTimeout(wipe, 20);
			return;
		}
		word = name.toUpperCase();
		hold = 1500 + Math.random() * 1000;
		start = performance.now();
		build();
	};

	word = "HOME";
	hold = 1500;
	start = performance.now();
	id = fx.pick();
	fid = fx.pick();
	fStart = performance.now();
	build();
	let width = innerWidth;
	addEventListener("themechange", () => {
		readPal();
		if (still) build();
	});
	// clicking the banner rolls a new pattern
	cv.addEventListener("click", () => {
		id = fx.pick();
		fxStart = performance.now();
		did = fx.pick();
		fx.seen(id);
	});
	addEventListener("resize", () => {
		if (innerWidth !== width) {
			width = innerWidth;
			build();
		}
	});
})();
