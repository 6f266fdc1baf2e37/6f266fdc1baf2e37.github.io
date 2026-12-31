// Tiny syntax highlighter — no deps. Classes: hl-kw hl-str hl-com hl-num hl-ty hl-fn hl-op hl-pre
(() => {
	const esc = (s) =>
		s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
	const w = (s) => new Set(s.split(/\s+/).filter(Boolean));
	const L = {
		rust: {
			sl: ["//"],
			mb: [["/*", "*/"]],
			q: ['"'],
			ch: true,
			raw: true,
			kw: w(
				"as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while",
			),
			ty: w(
				"i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize f32 f64 bool char str String Vec Option Result Box Rc Arc HashMap u128",
			),
		},
		c: {
			sl: ["//"],
			mb: [["/*", "*/"]],
			q: ['"', "'"],
			preproc: true,
			kw: w(
				"auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union unsigned signed void volatile while _Bool",
			),
			ty: w(
				"char short int long float double size_t ssize_t uint8_t uint16_t uint32_t uint64_t int8_t int16_t int32_t int64_t bool",
			),
		},
		cpp: {
			sl: ["//"],
			mb: [["/*", "*/"]],
			q: ['"', "'"],
			preproc: true,
			kw: w(
				"alignas alignof auto bool break case catch class const constexpr const_cast continue decltype default delete do dynamic_cast else enum explicit export extern false for friend goto if inline mutable namespace new noexcept nullptr operator or private protected public register reinterpret_cast return sizeof static static_assert struct switch template this throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while",
			),
			ty: w(
				"char short int long float double signed bool size_t uint8_t uint16_t uint32_t uint64_t int8_t int16_t int32_t int64_t std string vector map set pair unique_ptr shared_ptr",
			),
		},
		go: {
			sl: ["//"],
			mb: [["/*", "*/"]],
			q: ['"', "`"],
			ch: true,
			kw: w(
				"break default func interface select case defer go map struct chan else goto package switch const fallthrough if range type continue for import return var",
			),
			ty: w(
				"bool byte complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr any",
			),
		},
		lua: {
			sl: ["--"],
			mb: [["--[[", "]]"]],
			q: ['"', "'"],
			kw: w(
				"and break do else elseif end false for function goto if in local nil not or repeat return then true until while",
			),
			ty: w("string number table boolean nil function"),
		},
		python: {
			sl: ["#"],
			q: ['"', "'"],
			triple: true,
			kw: w(
				"and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield False None True self",
			),
			ty: w(
				"str int float bool list dict set tuple bytes object range len print",
			),
		},
		js: {
			sl: ["//"],
			mb: [["/*", "*/"]],
			q: ['"', "'", "`"],
			kw: w(
				"async await break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return super switch this throw try typeof var void while with yield static get set null true false undefined",
			),
			ty: w(
				"Object Array String Number Boolean Promise Map Set WeakMap JSON Math Date",
			),
		},
		sh: {
			caps: false,
			sl: ["#"],
			q: ['"', "'"],
			kw: w(
				"if then else elif fi for in do done while until case esac function return local export readonly declare echo exit set unset cd",
			),
			ty: w("true false"),
		},
		json: {
			caps: false, q: ['"'], kw: w("true false null") },
		toml: {
			caps: false, sl: ["#"], q: ['"', "'"], kw: w("true false") },
		yaml: {
			caps: false, sl: ["#"], q: ['"', "'"], kw: w("true false null yes no") },
		css: {
			caps: false,
			mb: [["/*", "*/"]],
			q: ['"', "'"],
			kw: w("important media supports import keyframes font-face root"),
			ty: w("px em rem vh vw % deg s ms"),
		},
		html: { tag: true },
	};
	const KW_GAS = w(
			"mov add sub imul idiv div inc dec and or xor not neg shl shr sal sar cmp test jmp je jne jz jnz jg jl jge jle ja jb jae jbe jc jnc call ret push pop lea nop cli sti hlt int syscall leave enter cld std rep repe repne cqo cdq",
		),
		KW_INTEL = w(
			"mov add sub imul idiv div inc dec and or xor not neg shl shr sal sar cmp test jmp je jne jz jnz jg jl jge jle ja jb jae jbe jc jnc call ret push pop lea nop cli sti hlt int syscall leave enter cld std rep section global extern bits org equ db dw dd dq resb resw resd resq byte word dword qword times",
		),
		REG_GAS = /^%[a-z0-9]+$/i,
		REG_INTEL =
			/^(r[0-9]+[a-z]?|e[a-z]{2}|r[abcd]x|[abcd][xlh]|[sd]il|[sb]pl|rip|xmm\d+|ymm\d+|zmm\d+|cs|ds|es|fs|gs|ss)$/i;

	function asm(code, gas) {
		const out = [];
		for (let line of code.split("\n")) {
			// label
			const lm = line.match(/^(\s*)([A-Za-z_.$][\w.$]*):/);
			if (lm) {
				out.push(
					esc(lm[1]) +
						`<span class="hl-ty">${esc(lm[2])}</span><span class="hl-op">:</span>`,
				);
				line = line.slice(lm[0].length);
			}
			// mnemonic / directive
			const mm = line.match(/^(\s*)([A-Za-z_.][\w.]*)?([\s\S]*)$/);
			if (mm && mm[2]) {
				const t = mm[2],
					low = t.toLowerCase();
				const isKw = gas
					? KW_GAS.has(low) || /^j[a-z]+$/.test(low)
					: KW_INTEL.has(low);
				const isDir =
					t.startsWith(".") ||
					/^(section|global|extern|bits|org|equ|db|dw|dd|dq|times|res[bwdq])$/i.test(
						t,
					);
				out.push(
					esc(mm[1]) +
						`<span class="${isKw ? "hl-kw" : isDir ? "hl-pre" : "hl-fn"}">${esc(t)}</span>`,
				);
				line = mm[3];
			} else {
				line = mm ? mm[3] : line;
				if (mm && mm[1]) out.push(esc(mm[1]));
			}
			let i = 0;
			while (i < line.length) {
				const c = line[i];
				if ((!gas && c === ";") || (gas && c === "#")) {
					out.push(`<span class="hl-com">${esc(line.slice(i))}</span>`);
					break;
				}
				if (c === '"' || c === "'") {
					let j = i + 1;
					while (j < line.length && line[j] !== c)
						j += line[j] === "\\" ? 2 : 1;
					out.push(`<span class="hl-str">${esc(line.slice(i, j + 1))}</span>`);
					i = j + 1;
					continue;
				}
				if (/[0-9]/.test(c)) {
					const n = line.slice(i).match(/^(0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/);
					out.push(`<span class="hl-num">${esc(n[0])}</span>`);
					i += n[0].length;
					continue;
				}
				if (/[A-Za-z_%$.]/.test(c)) {
					const n = line.slice(i).match(/^[%$]?[A-Za-z_.][\w.$]*/);
					if (n) {
						const t = n[0];
						out.push(
							/^[%$]/.test(t) || REG_GAS.test(t) || REG_INTEL.test(t)
								? `<span class="hl-ty">${esc(t)}</span>`
								: esc(t),
						);
						i += t.length;
						continue;
					}
				}
				out.push(
					/[+\-*/&|^<>!=]/.test(c)
						? `<span class="hl-op">${esc(c)}</span>`
						: esc(c),
				);
				i++;
			}
			out.push("\n");
		}
		return out.join("").replace(/\n$/, "");
	}

	function highlight(code, lang) {
		lang = (lang || "").toLowerCase().replace(/^language-/, "");
		const map = {
			rs: "rust",
			cxx: "cpp",
			cc: "cpp",
			hpp: "cpp",
			py: "python",
			mjs: "js",
			ts: "js",
			jsx: "js",
			tsx: "js",
			bash: "sh",
			htm: "html",
			asm: "nasm",
			inc: "c",
			hh: "cpp",
		};
		lang = map[lang] || lang;
		if (lang === "gas" || lang === "s") return asm(code, true);
		if (lang === "nasm") return asm(code, false);
		const cfg = L[lang];
		if (!cfg) return null;
		if (cfg.tag) {
			return code.replace(
				/(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w-]*)|([a-zA-Z-]+)(=)("[^"]*"|'[^']*')|(\/?>)/g,
				(m, com, p, tag, attr, eq, val, close) => {
					if (com) return `<span class="hl-com">${esc(com)}</span>`;
					if (tag)
						return `<span class="hl-op">${esc(p)}</span><span class="hl-kw">${esc(tag)}</span>`;
					if (attr)
						return `<span class="hl-ty">${esc(attr)}</span><span class="hl-op">=</span><span class="hl-str">${esc(val)}</span>`;
					return `<span class="hl-op">${esc(close)}</span>`;
				},
			);
		}
		const out = [];
		let i = 0;
		while (i < code.length) {
			const rest = code.slice(i),
				c0 = code[i];
			let hit = false;
			for (const c of cfg.sl || [])
				if (rest.startsWith(c)) {
					let e = code.indexOf("\n", i);
					if (e < 0) e = code.length;
					out.push(`<span class="hl-com">${esc(code.slice(i, e))}</span>`);
					i = e;
					hit = true;
					break;
				}
			if (hit) continue;
			for (const b of cfg.mb || [])
				if (rest.startsWith(b[0])) {
					const x = code.indexOf(b[1], i + b[0].length),
						e = x < 0 ? code.length : x + b[1].length;
					out.push(`<span class="hl-com">${esc(code.slice(i, e))}</span>`);
					i = e;
					hit = true;
					break;
				}
			if (hit) continue;
			if (cfg.triple && (rest.startsWith('"""') || rest.startsWith("'''"))) {
				const q = rest.slice(0, 3),
					x = code.indexOf(q, i + 3),
					e = x < 0 ? code.length : x + 3;
				out.push(`<span class="hl-str">${esc(code.slice(i, e))}</span>`);
				i = e;
				continue;
			}
			if (cfg.raw && c0 === "r" && (rest[1] === '"' || rest[1] === "#")) {
				const rm = rest.match(/^r(#*)"/);
				if (rm) {
					const end = code.indexOf('"' + rm[1], i + rm[0].length),
						e = end < 0 ? code.length : end + 1 + rm[1].length;
					out.push(`<span class="hl-str">${esc(code.slice(i, e))}</span>`);
					i = e;
					continue;
				}
			}
			if ((cfg.q || []).includes(c0)) {
				if (c0 === "'" && cfg.ch && !/^'(?:\\.|[^'\\])'/.test(rest)) {
					out.push(esc(c0));
					i++;
					continue;
				}
				let j = i + 1;
				while (j < code.length && code[j] !== c0) {
					if (code[j] === "\\") j++;
					else if (code[j] === "\n" && c0 !== "`") break;
					j++;
				}
				out.push(`<span class="hl-str">${esc(code.slice(i, j + 1))}</span>`);
				i = j + 1;
				continue;
			}
			if (cfg.preproc && c0 === "#") {
				let e = code.indexOf("\n", i);
				if (e < 0) e = code.length;
				out.push(`<span class="hl-pre">${esc(code.slice(i, e))}</span>`);
				i = e;
				continue;
			}
			const nm = rest.match(
				/^(0x[0-9a-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?(?:[uif](?:8|16|32|64|size))?)(?![0-9A-Za-z_])/,
			);
			if (nm) {
				out.push(`<span class="hl-num">${esc(nm[0])}</span>`);
				i += nm[0].length;
				continue;
			}
			const im = rest.match(/^[A-Za-z_][\w]*/);
			if (im) {
				const t = im[0];
				const after = code.slice(i + t.length).match(/^\s*\(/);
				let cls = cfg.kw.has(t)
					? "hl-kw"
					: cfg.ty && cfg.ty.has(t)
						? "hl-ty"
						: after
							? "hl-fn"
							: cfg.caps !== false && /^[A-Z][a-z0-9]/.test(t)
								? "hl-ty"
								: "";
				out.push(cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t));
				i += t.length;
				continue;
			}
			if (
				(cfg || {}).kw &&
				c0 === "[" &&
				(lang === "toml" || lang === "yaml")
			) {
				const e = code.indexOf("]", i),
					end = e < 0 ? code.length : e + 1;
				out.push(`<span class="hl-kw">${esc(code.slice(i, end))}</span>`);
				i = end;
				continue;
			}
			if ("+-*/%=<>!&|^~?:.,;(){}[]".includes(c0)) {
				const om = rest.match(
					/^(===|!==|==|!=|<=|>=|=>|->|::|&&|\|\||<<|>>|[+\-*/%=<>!&|^~?:.,;(){}[\]])/,
				);
				out.push(`<span class="hl-op">${esc(om ? om[0] : c0)}</span>`);
				i += om ? om[0].length : 1;
				continue;
			}
			out.push(esc(c0));
			i++;
		}
		return out.join("");
	}
	window.hl = {
		highlight,
		has: (l) => !!L[String(l).toLowerCase()] || /^(s|nasm|gas|asm)$/i.test(l),
	};
})();
