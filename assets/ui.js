// small reactions: clicks, downloads, copying, back to top
(() => {
	const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
	const toast = document.getElementById("toast");
	let timer;
	const say = (text) => {
		toast.textContent = text;
		toast.animate(
			[
				{ transform: "translateY(10px)", opacity: 0 },
				{ transform: "none", opacity: 1 },
			],
			{ duration: still ? 1 : 180, easing: "ease-out" },
		);
		toast.classList.add("on");
		clearTimeout(timer);
		timer = setTimeout(() => toast.classList.remove("on"), 2200);
	};
	// thin pixel line sweeps across the bottom on download
	const sweep = () => {
		if (still) return;
		const bar = document.body.appendChild(document.createElement("i"));
		bar.style.cssText =
			"position:fixed;left:0;bottom:0;height:3px;width:100%;background:var(--fg);transform-origin:left;z-index:3;pointer-events:none";
		bar.animate(
			[
				{ transform: "scaleX(0)", opacity: 1 },
				{ transform: "scaleX(1)", opacity: 1, offset: 0.7 },
				{ transform: "scaleX(1)", opacity: 0 },
			],
			{ duration: 900, easing: "ease-out" },
		).onfinish = () => bar.remove();
	};
	document.addEventListener("click", async (e) => {
		// markdown anchors (foo.md#bar and #bar) stay on the page: scroll instead
		const anc = e.target.closest('a[href^="#"]');
		if (anc && !anc.getAttribute("href").startsWith("#/")) {
			e.preventDefault();
			const id = decodeURIComponent(anc.getAttribute("href").slice(1)),
				t = document.getElementById(id);
			if (t) t.scrollIntoView({ behavior: still ? "auto" : "smooth" });
			return;
		}
		const file = e.target.closest("a[download]");
		if (file) {
			sweep();
			say("Downloading " + decodeURIComponent(file.pathname.split("/").pop()));
		}
		if (e.target.matches(".copy")) {
			try {
				await navigator.clipboard.writeText(
					e.target.parentNode.querySelector("pre").innerText,
				);
				say("Copied");
			} catch {
				say("Copy failed. Select the text and copy it by hand.");
			}
		}
	});
	// --- site alive: hover glitch, #top pixel lift ---
	const GLYPH = "#@%&$!?01<>/\\|=+*";
	const glitching = new WeakSet();
	addEventListener(
		"pointerover",
		(e) => {
			if (still) return;
			const el = e.target.closest && e.target.closest("a, h2, h3");
			const node = el && el.firstChild;
			if (!node || el.childNodes.length !== 1 || node.nodeType !== 3 || glitching.has(el)) return;
			const orig = node.data;
			if (!orig.trim() || orig.length > 48) return;
			glitching.add(el);
			let n = 0;
			const iv = setInterval(() => {
				n++;
				const now = [...orig]
					.map((c) =>
						c === " " || Math.random() > 0.35
							? c
							: GLYPH[(Math.random() * GLYPH.length) | 0],
					)
					.join("");
				node.data = now;
				if (n >= 6) {
					clearInterval(iv);
					node.data = orig;
					glitching.delete(el);
				}
			}, 34);
		},
		{ passive: true },
	);

})();

// capability checks: if JS modules or CSS are missing, keep the site usable
(() => {
	const warn = (text, ms = 3000) => {
		let el = document.getElementById("warnbox");
		if (!el) {
			el = document.createElement("div");
			el.id = "warnbox";
			el.setAttribute("role", "status");
			document.body.appendChild(el);
		}
		el.textContent = text;
		el.classList.add("on");
		clearTimeout(el._t);
		el._t = setTimeout(() => el.classList.remove("on"), ms);
	};
	window.warnSite = warn;
	addEventListener("load", () => {
		const miss = [];
		if (!window.Vue) miss.push("vue");
		if (!window.marked) miss.push("marked");
		if (!window.DOMPurify) miss.push("dompurify");
		if (!window.fx) miss.push("fx");
		if (!window.hl) miss.push("hl");
		if (miss.length) {
			// turn off the modules that cannot work without their libs
			document.documentElement.classList.add("degraded");
			// without these nothing renders: show the #warn text again
			if (!window.Vue || !window.marked || !window.DOMPurify)
				document.documentElement.classList.remove("js");
			warn(
				"Scripts missing (" +
					miss.join(", ") +
					") - some features are off. Plain version: plain/",
				6000,
			);
		}
		if (!("animate" in Element.prototype) && document.body)
			document.body.classList.add("noanim");
	});
})();
