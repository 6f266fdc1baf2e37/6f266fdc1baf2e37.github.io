const USER = "6f266fdc1baf2e37";

// text files the site can read: extension -> highlighter language
const CODE_LANG = {
	rs: "rust",
	c: "c",
	h: "c",
	cpp: "cpp",
	cc: "cpp",
	cxx: "cpp",
	hpp: "cpp",
	go: "go",
	lua: "lua",
	py: "python",
	js: "js",
	mjs: "js",
	sh: "sh",
	bash: "sh",
	json: "json",
	toml: "toml",
	yaml: "yaml",
	css: "css",
	html: "html",
	s: "gas",
	asm: "nasm",
};
const langOf = (p) => CODE_LANG[(p.split(".").pop() || "").toLowerCase()] || "";

// plain text files (keys, signatures): shown in the code reader, no highlighting
const isText = (p) => /\.(asc|txt|pub|sig)$/i.test(p);

// "Guides/../About/./index.md" -> "About/index.md"
function normPath(p) {
	const out = [];
	for (const seg of p.replace(/\\/g, "/").split("/")) {
		if (!seg || seg === ".") continue;
		if (seg === "..") out.pop();
		else out.push(seg);
	}
	return out.join("/");
}

// > [!NAME] callouts. name -> [title, glyph, color]
const CALLOUTS = {
	note: ["Note", "info", "#4493f8"],
	info: ["Info", "info", "#3b82f6"],
	tip: ["Tip", "bulb", "#3fb950"],
	hint: ["Hint", "bulb", "#2dd4bf"],
	important: ["Important", "imp", "#ab7df8"],
	warning: ["Warning", "warn", "#d29922"],
	caution: ["Caution", "warn", "#e3b341"],
	attention: ["Attention", "warn", "#f59e0b"],
	danger: ["Danger", "x", "#f85149"],
	error: ["Error", "x", "#ef4444"],
	failure: ["Failure", "x", "#e11d48"],
	fail: ["Fail", "x", "#be123c"],
	bug: ["Bug", "bug", "#f97316"],
	question: ["Question", "q", "#a78bfa"],
	help: ["Help", "q", "#8b78f8"],
	faq: ["FAQ", "q", "#c084fc"],
	success: ["Success", "checkc", "#22c55e"],
	check: ["Check", "check", "#16a34a"],
	done: ["Done", "checkc", "#10b981"],
	todo: ["Todo", "box", "#eab308"],
	task: ["Task", "box", "#facc15"],
	example: ["Example", "term", "#38bdf8"],
	quote: ["Quote", "quote", "#9ca3af"],
	cite: ["Cite", "quote", "#6b7280"],
	abstract: ["Abstract", "file", "#06b6d4"],
	summary: ["Summary", "list", "#0ea5e9"],
	tldr: ["TL;DR", "list", "#0284c7"],
	definition: ["Definition", "book", "#7dd3fc"],
	theorem: ["Theorem", "book", "#93c5fd"],
	proof: ["Proof", "book", "#bfdbfe"],
	lemma: ["Lemma", "book", "#a5b4fc"],
	remark: ["Remark", "info", "#a3a3a3"],
	idea: ["Idea", "bulb", "#fbbf24"],
	remember: ["Remember", "star", "#fde047"],
	key: ["Key", "key", "#facc15"],
	security: ["Security", "shield", "#34d399"],
	privacy: ["Privacy", "lock", "#14b8a6"],
	perf: ["Perf", "bolt", "#f59e0b"],
	config: ["Config", "gear", "#94a3b8"],
	install: ["Install", "down", "#60a5fa"],
	usage: ["Usage", "term", "#818cf8"],
	output: ["Output", "term", "#a5b4fc"],
	input: ["Input", "term", "#c4b5fd"],
	link: ["Link", "link", "#38bdf8"],
	file: ["File", "file", "#9ca3af"],
	code: ["Code", "code", "#22d3ee"],
	math: ["Math", "math", "#c084fc"],
	formula: ["Formula", "math", "#e879f9"],
	deprecated: ["Deprecated", "x", "#f87171"],
	experimental: ["Experimental", "flask", "#a3e635"],
	beta: ["Beta", "flask", "#bef264"],
	api: ["API", "link", "#2dd4bf"],
	version: ["Version", "tag", "#a1a1aa"],
	update: ["Update", "up", "#4ade80"],
	release: ["Release", "up", "#22c55e"],
	plan: ["Plan", "list", "#60a5fa"],
	goal: ["Goal", "star", "#f472b6"],
	answer: ["Answer", "checkc", "#34d399"],
	hack: ["Hack", "gear", "#fb923c"],
	workaround: ["Workaround", "gear", "#fdba74"],
	gotcha: ["Gotcha", "warn", "#fbbf24"],
};


const IC = (d) =>
	`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
	info: IC('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
	imp: IC('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>'),
	check: IC('<path d="M20 6 9 17l-5-5"/>'),
	checkc: IC('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
	warn: IC('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
	x: IC('<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>'),
	q: IC('<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
	bulb: IC('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.5 1 2.5h6c0-1 .4-1.9 1-2.5A6 6 0 0 0 12 3z"/>'),
	star: IC('<path d="m12 3 2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/>'),
	quote: IC('<path d="M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6"/>'),
	list: IC('<path d="M4 6h16M4 12h16M4 18h10"/>'),
	key: IC('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8 3 3-3 3-2-2"/>'),
	shield: IC('<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/>'),
	lock: IC('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
	bolt: IC('<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'),
	gear: IC('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
	down: IC('<path d="M12 4v12M6 12l6 6 6-6M4 21h16"/>'),
	up: IC('<path d="M12 20V8M6 12l6-6 6 6M4 3h16"/>'),
	ext: IC('<path d="M14 4h6v6M20 4l-9 9M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>'),
	file: IC('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
	book: IC('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7"/>'),
	code: IC('<path d="m9 8-5 4 5 4M15 8l5 4-5 4M13 5l-2 14"/>'),
	math: IC('<path d="M6 4h12M6 4l7 8-7 8M13 12h7"/>'),
	flask: IC('<path d="M9 3h6M10 3v6L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2l-5-10V3"/>'),
	link: IC('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L11 7"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7L13 17"/>'),
	tag: IC('<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="7.5" r="1"/>'),
	term: IC('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>'),
	box: IC('<rect x="4" y="4" width="16" height="16" rx="2"/>'),
	bug: IC('<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M9 8a3 3 0 0 1 6 0M3 12h5M16 12h5M3 17h5M16 17h5"/>'),
};

async function load(path) {
	const r = await fetch(encodeURI(path));
	if (!r.ok) throw new Error(path + ": " + r.status);
	let text = await r.text(),
		date = "",
		updated = "",
		tags = [];
	const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
	if (fm) {
		text = text.slice(fm[0].length);
		date = fm[1].match(/^date:[ \t]*(.+)$/m)?.[1].trim() || "";
		updated =
			fm[1].match(/^updated:[ \t]*(.+)$/m)?.[1].trim() || "";
		const t = fm[1].match(/^tags:[ \t]*(.*(?:\r?\n[ \t]*-.*)*)/m)?.[1] || "";
		tags = t
			.split(/[,\n]/)
			.map((x) => x.replace(/^\s*-\s*|[\[\]"']/g, "").trim())
			.filter(Boolean);
	}
	const box = document.createElement("template");
	box.innerHTML = DOMPurify.sanitize(marked.parse(text), {
		ADD_ATTR: ["target", "style"],
		ADD_TAGS: ["details", "summary"],
	});
	const plain = box.content.textContent;
	const dir = path.slice(0, path.lastIndexOf("/") + 1);
	// heading ids so markdown links like page.md#section can jump to them
	box.content.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((h) => {
		if (h.id) return;
		const base =
			(h.textContent || "")
				.toLowerCase()
				.replace(/[^a-z0-9\u0400-\u04ff]+/g, "-")
				.replace(/^-+|-+$/g, "") || "section";
		let id = base,
			n = 2;
		while (box.content.querySelector("#" + CSS.escape(id))) id = base + "-" + n++;
		h.id = id;
	});
	// links inside markdown work across the whole project: relative to the file,
	// ../ and ./ resolved, a leading / means the site root, #frag jumps to a heading
	box.content.querySelectorAll("a[href], img[src]").forEach((el) => {
		const a = el.tagName === "A" ? "href" : "src",
			v = (el.getAttribute(a) || "").trim();
		if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(v)) return;
		if (a === "href" && v.startsWith("#")) return; // in-page anchor, ui.js scrolls
		const hi = a === "href" ? v.indexOf("#") : -1;
		const frag = hi >= 0 ? v.slice(hi + 1) : "";
		const raw = (hi >= 0 ? v.slice(0, hi) : v).split("?")[0];
		if (!raw) return;
		const full = normPath(
			raw.startsWith("/") ? raw.slice(1) : dir + decodeURIComponent(raw),
		);
		if (!full) return;
		const ext = /\.[a-z0-9]+$/i.test(full)
			? full.split(".").pop().toLowerCase()
			: "";
		// markdown / code files / extension-less links open inside the site
		if (a === "href" && (ext === "md" || CODE_LANG[ext] || !ext)) {
			el.setAttribute(a, "#/" + encodeURI(full) + (frag ? "#" + frag : ""));
			return;
		}
		el.setAttribute(a, encodeURI(full));
		// plain files (keys, archives) download; html pages open as sites
		if (a === "href" && ext && ext !== "html" && ext !== "htm")
			el.setAttribute("download", "");
		if (a === "href" && (ext === "html" || ext === "htm")) {
			el.setAttribute("target", "_blank");
			el.setAttribute("rel", "noopener");
		}
	});
	// > [!NOTE] and friends become callouts
	box.content.querySelectorAll("blockquote").forEach((q) => {
		const p = q.firstElementChild;
		if (!p) return;
		const m = p.innerHTML.match(
			/^\s*\[!([A-Za-z0-9_-]+)\]\s*(.*?)(?:<br\s*\/?>|$)/i,
		);
		if (!m) return;
		const name = m[1].toLowerCase();
		const [defTitle, icon, color] = (Object.hasOwn(CALLOUTS, name) && CALLOUTS[name]) || [name, "info", "#8c8c8c"];
		p.innerHTML = p.innerHTML.slice(m[0].length);
		if (!p.innerHTML.trim()) p.remove();
		const head = document.createElement("div");
		head.className = "ch";
		const g = document.createElement("span");
		g.className = "g";
		g.innerHTML = ICONS[icon] || ICONS.info;
		const s = document.createElement("strong");
		s.textContent = m[2].replace(/<[^>]+>/g, "").trim() || defTitle;
		head.append(g, document.createTextNode(" "), s);
		q.prepend(head);
		q.style.setProperty("--c", color);
		q.className = "callout " + name;
	});
	// code fences get syntax colors
	box.content.querySelectorAll("pre code").forEach((cd) => {
		const m = cd.className.match(/language-([\w+#.-]+)/i);
		const lang = m && langOf("x." + m[1].toLowerCase());
		if (lang && window.hl) {
			const html = hl.highlight(cd.textContent, lang);
			if (html) cd.innerHTML = html;
		}
	});
	box.content.querySelectorAll("pre").forEach((pre) => {
		const wrap = document.createElement("div"),
			b = document.createElement("button");
		wrap.className = "code";
		b.className = "copy";
		b.type = "button";
		b.textContent = "Copy";
		pre.replaceWith(wrap);
		wrap.append(pre, b);
	});
	return {
		path,
		md: true,
		date,
		updated,
		tags,
		text: plain,
		html: box.innerHTML,
	};
}

const esc = (s) =>
	s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

// highlighted html -> one html string per source line (spans stay open across newlines)
function splitHL(html) {
	const t = document.createElement("template");
	t.innerHTML = html;
	const out = [],
		stack = [];
	let cur = "";
	const openAll = () => stack.map((s) => s.tag).join("");
	const closeAll = () =>
		stack
			.slice()
			.reverse()
			.map((s) => "</" + s.name + ">")
			.join("");
	const walk = (node) => {
		for (const n of node.childNodes) {
			if (n.nodeType === 3) {
				n.data.split("\n").forEach((p, i) => {
					if (i) {
						out.push(cur + closeAll());
						cur = openAll();
					}
					cur += esc(p);
				});
			} else if (n.nodeType === 1) {
				const tag = n.cloneNode(false).outerHTML.replace(/<\/[\w-]+>$/, "");
				stack.push({ name: n.tagName.toLowerCase(), tag });
				cur += tag;
				walk(n);
				cur += "</" + n.tagName.toLowerCase() + ">";
				stack.pop();
			}
		}
	};
	walk(t.content);
	out.push(cur);
	while (out.length > 1 && !out[out.length - 1]) out.pop();
	return out;
}

// line diff: same / mod (changed on the line) / add / del (from the old version)
function diffLines(oldHL, newHL, oldRaw, newRaw) {
	const n = oldRaw.length,
		m = newRaw.length;
	let changed = 0;
	for (let i = 0; i < Math.min(n, m); i++)
		if (oldRaw[i] !== newRaw[i]) changed++;
	if (!changed && n === m) return newHL.map((h) => ({ k: "same", h }));
	if (n * m > 400000) return newHL.map((h) => ({ k: "mod", h }));
	const dp = [];
	for (let i = 0; i <= n; i++) dp.push(new Uint32Array(m + 1));
	for (let i = n - 1; i >= 0; i--)
		for (let j = m - 1; j >= 0; j--)
			dp[i][j] =
				oldRaw[i] === newRaw[j]
					? dp[i + 1][j + 1] + 1
					: Math.max(dp[i + 1][j], dp[i][j + 1]);
	let i = 0,
		j = 0;
	const pairs = [];
	while (i < n && j < m) {
		if (oldRaw[i] === newRaw[j]) {
			pairs.push([i, j]);
			i++;
			j++;
		} else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
		else j++;
	}
	const out = [];
	const gap = (ie, je) => {
		const k = Math.min(ie - i, je - j);
		for (let t = 0; t < k; t++)
			out.push({ k: "mod", h: newHL[j + t], old: oldHL[i + t] });
		for (let t = k; t < ie - i; t++) out.push({ k: "del", h: oldHL[i + t] });
		for (let t = k; t < je - j; t++) out.push({ k: "add", h: newHL[j + t] });
	};
	for (const [pi, pj] of pairs) {
		if (pi > i || pj > j) gap(pi, pj);
		out.push({ k: "same", h: newHL[pj] });
		i = pi + 1;
		j = pj + 1;
	}
	if (i < n || j < m) gap(n, m);
	return out;
}

async function loadCode(path, line) {
	const r = await fetch(encodeURI(path));
	if (!r.ok) throw new Error(path + ": " + r.status);
	const text = await r.text(),
		lang = langOf(path);
	const via = (t) => (window.hl && hl.highlight(t, lang)) || esc(t);
	let prev = null;
	try {
		prev = localStorage.getItem("snap:" + path);
	} catch {}
	let lines;
	const cur = splitHL(via(text));
	if (prev !== null && prev !== text) {
		const rl = (s) => {
			const a = s.split("\n");
			while (a.length > 1 && !a[a.length - 1]) a.pop();
			return a;
		};
		const ops = diffLines(splitHL(via(prev)), cur, rl(prev), rl(text));
		let num = 0;
		lines = ops.map((o) =>
			o.k === "del"
				? { c: " del", n: "", h: o.h }
				: { c: o.k === "same" ? "" : " " + o.k, n: ++num, h: o.h },
		);
	} else lines = cur.map((h, i) => ({ c: "", n: i + 1, h }));
	if (line > 0) {
		if (lines.length >= line) lines[line - 1].c += " hl";
	}
	try {
		localStorage.setItem("snap:" + path, text);
	} catch {}
	return { path, date: "", updated: "", tags: [], lang, lines, text, line };
}

// extra syntax: ==mark==  ++underline++  ^sup^  ~sub~
const inline = (name, mark, re, tag) => ({
	name,
	level: "inline",
	start: (s) => s.indexOf(mark),
	tokenizer(s) {
		const m = re.exec(s);
		if (m)
			return { type: name, raw: m[0], tokens: this.lexer.inlineTokens(m[1]) };
	},
	renderer(t) {
		return `<${tag}>${this.parser.parseInline(t.tokens)}</${tag}>`;
	},
});
marked.use({
	extensions: [
		inline("mark", "==", /^==(?=\S)([^\n]*?\S)==/, "mark"),
		inline("ins", "++", /^\+\+(?=\S)([^\n]*?\S)\+\+/, "u"),
		inline("sup", "^", /^\^([^\^\s]+)\^/, "sup"),
		inline("sub", "~", /^~(?!~)([^~\s]+)~(?!~)/, "sub"),
	],
	// "text" followed by "---" is a paragraph and a line, not a heading
	tokenizer: { lheading() {} },
});

const app = Vue.createApp({
	template: "#app-template",
	data: () => ({
		user: USER,
		files: [],
		route: "",
		anchor: "",
		line: 0,
		doc: null,
		code: null,
		theme: (() => {
			try {
				return localStorage.getItem("theme") || "dark";
			} catch {
				return "dark";
			}
		})(),
		wrap: (() => {
			try {
				return localStorage.getItem("wrap") === "1";
			} catch {
				return false;
			}
		})(),
		posts: [],
		error: "",
		loading: true,
		sections: [
			"About",
			"News",
			"Projects",
			"Guides",
			"keys",
			"FAQ",
			"Web-Assets",
			"Manuals",
			"Search",
		],
		query: "",
		all: [],
	}),
	computed: {
		found() {
			const q = this.query.trim().toLowerCase();
			return this.all.filter(
				(p) =>
					!q ||
					[this.name(p.path), ...p.tags, p.text]
						.join(" ")
						.toLowerCase()
						.includes(q),
			);
		},
		section() {
			return this.route.split("/")[0];
		},
		where() {
			if (this.doc) return this.doc.path;
			if (this.code) return this.code.path;
			if (this.section === "Manuals") return "Manuals/";
			if (this.section === "Search") return "Search/";
			if (this.section === "Web-Assets") return "Web-Assets/";
			return (this.route || "News") + "/";
		},
		// clickable path pieces for the path line
		crumbs() {
			const w = this.where.replace(/\/$/, "");
			const parts = w.split("/");
			return parts.map((p, i) => ({
				t: p,
				h: "#/" + parts.slice(0, i + 1).join("/"),
			}));
		},
		manuals() {
			const out = {};
			for (const p of this.files)
				if (p.startsWith("Manuals/") && p.endsWith(".md"))
					(out[p.split("/").slice(1, -1).join("/") || "General"] ||= []).push(
						p,
					);
			return out;
		},
		// Web-Assets/<name>/index.html is a mini site opened on its own
		sites() {
			const out = [];
			for (const p of this.files) {
				const parts = p.split("/");
				if (
					parts.length === 3 &&
					parts[0] === "Web-Assets" &&
					parts[2] === "index.html"
				) {
					const prefix = "Web-Assets/" + parts[1] + "/";
					out.push({
						name: parts[1],
						entry: p,
						prefix,
						files: this.files.filter((f) => f.startsWith(prefix)),
					});
				}
			}
			return out.sort((a, b) => a.name.localeCompare(b.name));
		},
		loose() {
			const pref = this.sites.map((s) => s.prefix);
			return this.files.filter(
				(p) =>
					p.startsWith("Web-Assets/") && !pref.some((x) => p.startsWith(x)),
			);
		},
	},
	methods: {
		name: (p) =>
			p
				.split("/")
				.pop()
				.replace(/\.(md|link)$/i, "")
				.replace(/_/g, " "),
		toggleTheme() {
			if (this.busy) return;
			const next = this.theme === "light" ? "dark" : "light";
			const root = document.documentElement;
			const apply = (t) => (root.dataset.theme = t);
			try {
				localStorage.setItem("theme", next);
			} catch {}
			this.theme = next;
			const repaint = () => dispatchEvent(new Event("themechange"));
			if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
				apply(next);
				return repaint();
			}
			// dark -> grey -> light (and back); canvases follow the CSS colours
			this.busy = true;
			root.classList.add("theming");
			apply("grey");
			const end = performance.now() + 700;
			const tick = () => {
				repaint();
				if (performance.now() < end) return requestAnimationFrame(tick);
				root.classList.remove("theming");
				this.busy = false;
			};
			requestAnimationFrame(tick);
			setTimeout(() => apply(next), 320);
		},
		toggleWrap() {
			this.wrap = !this.wrap;
			try {
				localStorage.setItem("wrap", this.wrap ? "1" : "0");
			} catch {}
		},
		link: (p) => "#/" + p,
		isCode: (p) => !!langOf(p) || isText(p),
		label: (s) => s[0].toUpperCase() + s.slice(1).replace("-", " "),
		async show() {
			let route = "",
				anchor = "",
				line = 0;
			try {
				const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
				const i = h.indexOf("#");
				route = i < 0 ? h : h.slice(0, i);
				anchor = i < 0 ? "" : h.slice(i + 1);
				const qi = route.indexOf("?");
				if (qi >= 0) {
					const q = new URLSearchParams(route.slice(qi + 1));
					line = parseInt(q.get("l"), 10) || 0;
					route = route.slice(0, qi);
				}
			} catch {}
			this.line = line;
			const title = (route.split("/")[0] || "Home").replace(/\.md$/i, "");
			const hit = this.files.find((f) => f === route || f === route + ".md");
			window.banner(
				title[0].toUpperCase() + title.slice(1),
				route.includes("/") && hit ? hit.split("/").pop() : "",
			);
			this.route = route;
			this.anchor = anchor;
			this.doc = null;
			this.code = null;
			this.posts = [];
			this.error = "";
			this.loading = true;
			try {
				const file = this.files.find(
					(f) =>
						f === route || f === route + ".md" || f === route + "/index.md",
				);
				if (file) {
					if (file.endsWith(".md")) {
						const doc = await load(file);
						if (this.route === route) this.doc = doc;
					} else if (langOf(file) || isText(file) || file.endsWith(".link")) {
						const c = await loadCode(file, line);
						if (this.route === route) this.code = c;
					} else throw new Error("no reader for this file type");
				} else if (route === "Search") {
					const all = await Promise.all(
						this.files
							.filter((p) => p.endsWith(".md") && !p.startsWith("Web-Assets/"))
							.map(load),
					);
					if (this.route === route) this.all = all;
				} else if (!["Manuals", "Web-Assets"].includes(route)) {
					const dir = (route || "News") + "/";
					const md = this.files.filter(
						(p) => p.startsWith(dir) && p.endsWith(".md"),
					);
					const list = await Promise.all(md.map(load));
					const codes = this.files
						.filter((p) => p.startsWith(dir) && langOf(p) && !p.endsWith(".link"))
						.map((p) => ({ path: p, date: "", tags: [], lang: langOf(p) }));
					const links = await Promise.all(
						this.files
							.filter((p) => p.startsWith(dir) && p.endsWith(".link"))
							.map(async (p) => {
								const r = await fetch(encodeURI(p));
								const url = (await r.text()).trim().split(/\s+/)[0] || "#";
								if (!/^https?:\/\//i.test(url)) throw new Error(p + ": not an http link");
								return { path: p, date: "", tags: [], url };
							}),
					);
					const merged = [...list, ...codes, ...links].sort((a, b) =>
						(b.date || "").localeCompare(a.date || "") || a.path.localeCompare(b.path),
					);
					if (this.route === route) this.posts = merged;
				}
			} catch (e) {
				this.error = "Could not open this page (" + e.message + ").";
			}
			if (this.route === route) {
				this.loading = false;
				this.$nextTick(() => {
					document.querySelectorAll("main hr").forEach((h) => {
						const n = Math.max(1, Math.floor(h.clientWidth / 16));
						h.style.backgroundSize = `calc(100% / ${n}) 2px`;
					});
					const hl = document.querySelector(".ln.hl");
					const t = anchor && document.getElementById(anchor);
					if (hl) hl.scrollIntoView({ block: "center" });
					else if (t) t.scrollIntoView({ block: "start" });
					else scrollTo(0, 0);
				});
			}
		},
	},
	async mounted() {
		document.documentElement.dataset.theme = this.theme;
		this.files = window.FILES || [];
		if (!this.files.length) {
			this.error = "File list is empty (assets/files.js).";
			return;
		}
		addEventListener("hashchange", () => this.show());
		this.show();
	},
});
app.mount("#app");
