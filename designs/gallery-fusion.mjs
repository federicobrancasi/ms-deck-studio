// A gallery for inspiration (a team of models): a five-minute livestream talk on Copilot Fusion, drawn as generative
// dot pictures (one dot = one model call), small robots for models, and money drawn to scale (receipts, squares).
// A new deck draws its own pictures in designs/local-<deck>.mjs; do not reuse these as they are. Every visible word comes
// from the slide's fields; examples/copilot-fusion.mjs shows them in a deck.
// One drawing style: flat fills, round caps, no shadows, blur or filters.
//   gf-cover:    a dark cover; one task's calls as a sunflower of dots around the router (teal: cheap, purple: strong)
//   gf-calls:    one task four ways (its calls, the strongest model on all, a cheap one on all, Copilot Fusion) (clicks)
//   gf-patterns: Single, Cascade and Critique as rows: a task slip, robots, a judge's scores, critics (clicks)
//   gf-plans:    the router as rings of what the turn needs, fanning out to three plans; the policy picks one (clicks)
//   gf-index:    the top five of a leaderboard, the score over each, the cost per task as a receipt drawn to scale
//   gf-boards:   one or two leaderboards: the score big, total costs as squares nested in one corner, one scale (clicks)
//   gf-try:      a blue page: a chat with the model picker open, effort levels as bursts, how it is billed, a QR code
//   gf-close:    a dark close: the closing line centred over a dome of the cover's dots
import { W, at, body, bodyHeight, esc, fmt, heading, ic, logo, msLogo, pill, qrSvg, r1, t, wob } from '../src/kit.mjs';

const TEAL = '#03787c', PURPLE = '#8661c5', GOLD = '#c99600', GREEN = '#107c10', RED = '#d13438', ORANGE = '#d83b01';
const ARROW = '#b6c2d3', LINE = '#e3e6eb', SKY = '#6cb8f6';
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const hid = on => (on ? '' : ';visibility:hidden');
const svgOf = (n, w, h, inner, extra = '') => `<svg class="${n}-svg" width="${r1(w)}" height="${r1(h)}" viewBox="0 0 ${r1(w)} ${r1(h)}"${extra}>${inner}</svg>`;
const poly = (pts, color, w = 3, dash = '') => `<path d="M ${pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join(' L ')}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const circle = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const ring = (x, y, r, color, w) => circle(x, y, r, 'none', ` stroke="${color}" stroke-width="${w}"`);
const head = (x, y, dx, dy, color, w = 4, s = 10) => {
	const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
	return poly([[x - s * ux - s * 0.85 * uy, y - s * uy + s * 0.85 * ux], [x, y], [x - s * ux + s * 0.85 * uy, y - s * uy - s * 0.85 * ux]], color, w);
};
const arrow = (x1, y, x2, color = ARROW, w = 4) => poly([[x1, y], [x2, y]], color, w) + head(x2, y, 1, 0, color, w);
const check = (x, y, r = 28) => circle(x, y, r, GREEN) + poly([[x - 0.42 * r, y + 0.02 * r], [x - 0.12 * r, y + 0.32 * r], [x + 0.44 * r, y - 0.32 * r]], '#fff', 0.2 * r);

/** A checked piece of text. align: 'l' | 'c' (centred on x) | 'm' (vertically centred on y) | 'cm' (both). */
function tx(cls, x, y, html, { w, nolint = true, align = 'l', style = '', on } = {}) {
	const tr = { l: '', c: 'transform:translateX(-50%);text-align:center;', m: 'transform:translateY(-50%);', cm: 'transform:translate(-50%,-50%);text-align:center;' }[align];
	return `<div class="${cls}${nolint ? ' nolint' : ''}" style="position:absolute;${at(x, y, w)};${tr}${style}"${on ? ` data-on="${on}"` : ''} data-t>${html}</div>`;
}

/** A box with straight sides and a torn (zigzag) top and bottom: a ticket or a slip of paper. */
function torn(x, y, w, h, { tooth = 22, depth = 9 } = {}) {
	const n = Math.max(2, Math.round(w / tooth)), step = w / n;
	let p = `M ${r1(x)} ${r1(y)}`;
	for (let i = 0; i < n; i++) {
		p += ` L ${r1(x + (i + 0.5) * step)} ${r1(y + depth)} L ${r1(x + (i + 1) * step)} ${r1(y)}`;
	}
	p += ` L ${r1(x + w)} ${r1(y + h)}`;
	for (let i = n - 1; i >= 0; i--) {
		p += ` L ${r1(x + (i + 0.5) * step)} ${r1(y + h - depth)} L ${r1(x + i * step)} ${r1(y + h)}`;
	}
	return `${p} Z`;
}

/** A receipt hanging from y0: w wide, h long, its bottom torn as a zigzag. */
function receipt(cx, y0, w, h, stroke, fill = '#fff') {
	const x0 = cx - w / 2, x1 = cx + w / 2, teeth = 7, tw = w / teeth, d = 9;
	let p = `M ${r1(x0)} ${r1(y0)} L ${r1(x1)} ${r1(y0)} L ${r1(x1)} ${r1(y0 + h)}`;
	for (let i = 0; i < teeth; i++) {
		p += ` L ${r1(x1 - (i + 0.5) * tw)} ${r1(y0 + h - d)} L ${r1(x1 - (i + 1) * tw)} ${r1(y0 + h)}`;
	}
	return `<path d="${p} Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;
}

// A model is a small robot. light: a cheap model drafting; strong: a stronger model; teal: a model of another family
// (a critic or a judge's colour); judge: one big eye instead of two.
const ROBOT = {
	light: { fill: '#f3effa', stroke: PURPLE, eye: PURPLE },
	mid: { fill: '#b9a3e0', stroke: '#b9a3e0', eye: '#fff' },
	strong: { fill: PURPLE, stroke: PURPLE, eye: '#fff' },
	teal: { fill: TEAL, stroke: TEAL, eye: '#fff' },
	judge: { fill: '#fff', stroke: PURPLE, eye: PURPLE },
};

/** A robot whose body (w wide) is centred at (cx, cy), the antenna above it. */
function robot(cx, cy, w = 64, kind = 'light') {
	const c = ROBOT[kind] ?? ROBOT.light, h = 0.6 * w, top = cy - h / 2, sw = Math.max(2.5, w * 0.047);
	let s = `<line x1="${r1(cx)}" y1="${r1(top)}" x2="${r1(cx)}" y2="${r1(top - 0.14 * w)}" stroke="${c.stroke}" stroke-width="${r1(sw)}"/>`
		+ circle(cx, top - 0.16 * w, 0.07 * w, c.stroke)
		+ `<rect x="${r1(cx - w / 2)}" y="${r1(top)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(0.2 * w)}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="${r1(sw)}"/>`;
	if (kind === 'judge') {
		s += `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(0.3 * w)}" ry="${r1(0.15 * w)}" fill="none" stroke="${c.eye}" stroke-width="${r1(sw)}"/>` + circle(cx, cy, 0.08 * w, c.eye);
	} else {
		s += circle(cx - 0.19 * w, cy + 0.02 * w, 0.075 * w, c.eye) + circle(cx + 0.19 * w, cy + 0.02 * w, 0.075 * w, c.eye);
	}
	return s;
}

/** n points of a sunflower (phyllotaxis) of radius R around (cx, cy), in order from the centre out. */
function sunflower(cx, cy, n, R, { start = 0, sy = 1 } = {}) {
	const pts = [];
	for (let i = 0; i < n; i++) {
		const r = R * Math.sqrt((i + start + 0.5) / (n + start)), a = i * GOLDEN;
		pts.push({ i, x: cx + r * Math.cos(a), y: cy + sy * r * Math.sin(a), d: r });
	}
	return pts;
}

/** One task's calls as a galaxy on a dark page (an illustration): dots grow towards the edge; teal is a cheap model,
 * purple a strong one; a ringed, two-colour dot is a turn where a team worked (a line runs to it from the router); gold
 * satellites mark a stronger model at its highest effort. A faint mesh joins neighbours. */
function galaxy(cx, cy, { n, R, dia, clipY = Infinity, seed = 3, sy = 1 }) {
	const pts = sunflower(cx, cy, n, R, { start: 6, sy });
	const size = p => (dia[0] + (dia[1] - dia[0]) * (p.d / R)) / 2;
	const kind = p => (p.i % 14 === 5 ? 'team' : wob(p.i, seed) > 0.86 ? 'strong' : 'cheap');
	const shown = pts.filter(p => p.y - size(p) < clipY);
	let mesh = '';
	for (const p of shown) {
		for (const k of [21, 34]) {
			const q = pts[p.i + k];
			if (q && q.y - size(q) < clipY) {
				mesh += `M${r1(p.x)} ${r1(p.y)}L${r1(q.x)} ${r1(q.y)}`;
			}
		}
	}
	let lines = '', dots = '', marks = '', golds = 0;
	for (const p of shown) {
		const r = size(p), k = kind(p);
		if (k === 'team') {
			lines += `<line x1="${cx}" y1="${cy}" x2="${r1(p.x)}" y2="${r1(p.y)}" stroke="${SKY}" stroke-width="1.4" stroke-opacity=".34"/>`;
			const a = (p.i * 37) % 180;
			dots += `<g transform="rotate(${a} ${r1(p.x)} ${r1(p.y)})">`
				+ `<path d="M ${r1(p.x - r)} ${r1(p.y)} A ${r1(r)} ${r1(r)} 0 0 1 ${r1(p.x + r)} ${r1(p.y)} Z" fill="#3cc6b8"/>`
				+ `<path d="M ${r1(p.x + r)} ${r1(p.y)} A ${r1(r)} ${r1(r)} 0 0 1 ${r1(p.x - r)} ${r1(p.y)} Z" fill="#b197f2"/></g>`;
			marks += ring(p.x, p.y, r + 5, SKY, 1.8);
		} else if (k === 'strong') {
			dots += circle(p.x, p.y, r, '#b197f2');
			if (golds++ % 5 === 2) {
				lines += `<line x1="${cx}" y1="${cy}" x2="${r1(p.x)}" y2="${r1(p.y)}" stroke="#f2c94c" stroke-width="1.4" stroke-opacity=".38"/>`;
				for (let j = 0; j < 3; j++) {
					const a = p.i + j * 2.1;
					marks += circle(p.x + (r + 6) * Math.cos(a), p.y + (r + 6) * Math.sin(a), 2.6, '#f2c94c');
				}
			}
		} else {
			dots += circle(p.x, p.y, r, '#3cc6b8');
		}
	}
	return `<path d="${mesh}" stroke="#fff" stroke-opacity=".09" stroke-width="1.2" fill="none"/>${lines}${dots}${marks}`;
}

/** The router at the centre of a galaxy: a soft halo, a blue disc ringed in light blue (the logo goes on top in HTML). */
const hub = (x, y, r = 42) => circle(x, y, r * 2.3, SKY, ' fill-opacity=".06"') + circle(x, y, r * 1.86, SKY, ' fill-opacity=".1"') + circle(x, y, r * 1.45, SKY, ' fill-opacity=".16"')
	+ circle(x, y, r, 'var(--blue)') + ring(x, y, r + 5, SKY, 2);

// A hash in [0, 1): unlike wob(), its values don't line up with the golden angle, so bursts don't form petals.
const hash = (i, k) => {
	const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
	return x - Math.floor(x);
};

/** One effort level as a burst (an illustration): one ray per allowed plan, a dot at its end, the router at the centre.
 * colours: the families the plans may use (teal, purple, gold). */
function burst(cx, cy, R, n, colours, { w = 1, dot = 2, hubR = 4, seed = 1 } = {}) {
	let s = '';
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * (i + 0.35 * hash(i, seed))) / n + seed, l = R * (n < 10 ? 0.86 + 0.14 * hash(i, seed + 7) : 0.66 + 0.34 * hash(i, seed + 7));
		const c = colours[Math.floor(hash(i, seed + 3) * colours.length) % colours.length];
		const x = cx + l * Math.cos(a), y = cy + l * Math.sin(a);
		s += `<line x1="${r1(cx)}" y1="${r1(cy)}" x2="${r1(x)}" y2="${r1(y)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-opacity=".85"/>` + circle(x, y, dot, c);
	}
	return s + circle(cx, cy, hubR + 1.5, '#fff') + circle(cx, cy, hubR, 'var(--blue)');
}

const speakerHtml = (n, sp) => sp ? `<div class="${n}-sp"><span class="${n}-av" data-t>${esc(sp.initials)}</span><span><span class="${n}-name" data-t>${fmt(sp.name)}</span><span class="${n}-role" data-t>${fmt(sp.role ?? '')}</span></span></div>` : '';
const speakerCss = (n, s = 1) => `
.${n} .${n}-sp { position: absolute; display: flex; align-items: center; gap: ${r1(16 * s)}px; }
.${n} .${n}-sp > span:last-child { display: flex; flex-direction: column; gap: ${r1(4 * s)}px; }
.${n} .${n}-av { width: ${r1(52 * s)}px; height: ${r1(52 * s)}px; border-radius: 50%; background: #2b2e35; color: ${SKY}; display: grid; place-items: center; font-size: ${r1(21 * s)}px; font-weight: 700; flex: none; }
.${n} .${n}-name { font-size: ${r1(25 * s)}px; font-weight: 600; color: #fff; white-space: nowrap; }
.${n} .${n}-role { font-size: ${r1(19 * s)}px; color: #a9adb6; white-space: nowrap; }
`;

export const designs = {
	/** A dark cover: eyebrow, title, a line, the #1 results as rows, the speaker; on the right one task's calls as a
	 * galaxy around the router (an illustration). Fields: eyebrow, title, sub, firsts: [text], badge (on each first),
	 * speaker: { initials, name, role }. Use with bg: 'dark'. */
	'gf-cover': {
		bare: true,
		css: `
.gf-cover { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
.gf-cover .gf-cover-svg { position: absolute; left: 0; top: 0; }
.gf-cover .ms-logo .name { color: #d5d8de; }
.gf-cover .gf-cover-eyebrow { font-size: 21px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: ${SKY}; white-space: nowrap; }
.gf-cover .gf-cover-title { font-size: 164px; font-weight: 700; letter-spacing: -.03em; line-height: .94; color: #fff; }
.gf-cover .gf-cover-sub { font-size: 38px; color: #d5d8de; white-space: nowrap; }
.gf-cover .gf-cover-first { position: absolute; display: flex; align-items: center; gap: 18px; }
.gf-cover .gf-cover-badge { width: 62px; height: 42px; border-radius: 21px; background: ${SKY}; color: #1b1b1f; display: grid; place-items: center; font-size: 23px; font-weight: 700; }
.gf-cover .gf-cover-ftext { font-size: 25px; font-weight: 600; color: #fff; white-space: nowrap; }
.gf-cover .gf-cover-logo { position: absolute; }
` + speakerCss('gf-cover'),
		render(s) {
			const X = 1420, Y = 552;
			const svg = galaxy(X, Y, { n: 540, R: 448, dia: [7.5, 18] }) + hub(X, Y);
			let html = tx('gf-cover-eyebrow', 96, 252, fmt(s.eyebrow ?? ''), { nolint: false })
				+ tx('gf-cover-title', 88, 278, fmt(s.title ?? ''), { nolint: false, w: 900 })
				+ tx('gf-cover-sub', 96, 624, fmt(s.sub ?? ''), { nolint: false });
			(s.firsts ?? []).forEach((f, i) => {
				html += `<div class="gf-cover-first" style="${at(96, 716 + i * 58)}"><span class="gf-cover-badge" data-t>${esc(s.badge ?? '#1')}</span><span class="gf-cover-ftext" data-t>${fmt(f)}</span></div>`;
			});
			html += `<div class="gf-cover-logo" style="${at(X - 27, Y - 27)}">${logo('githubcopilot', 54, '#fff')}</div>`;
			html += speakerHtml('gf-cover', s.speaker).replace('class="gf-cover-sp"', `class="gf-cover-sp" style="${at(96, 894)}"`);
			return `<div class="gf-cover">${svgOf('gf-cover', 1920, 1080, svg)}${msLogo()}${html}</div>`;
		},
	},

	/** One task four ways, one column per click: its calls (a few decide it), the strongest model on every call (big
	 * purple dots: a big bill), a cheap model on every call (the deciding ones fail), Copilot Fusion (strong only where
	 * it decides). Fields: eyebrow, title, tag, columns (4): [{ title, note | pill: { text, tone, icon } }],
	 * legend: [{ kind: 'call' | 'decide' | 'cheap' | 'strong', text }]. */
	'gf-calls': {
		clicks: true,
		css: `
.gf-calls { position: relative; width: 1728px; }
.gf-calls .gf-calls-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.gf-calls .gf-calls-title { font-size: 27px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.gf-calls .gf-calls-note { font-size: 22px; color: var(--body); white-space: nowrap; }
.gf-calls .gf-calls-legend { position: absolute; left: 0; display: flex; align-items: center; gap: 44px; }
.gf-calls .gf-calls-key { display: flex; align-items: center; gap: 12px; font-size: 21px; color: var(--body); white-space: nowrap; }
.gf-calls .gf-calls-key svg { display: block; }
`,
		render(s, ctx = {}) {
			const step = ctx.step ?? Infinity, H = bodyHeight(s);
			const cols = (s.columns ?? []).slice(0, 4), xs = [190, 660, 1104, 1546], cy = 252, R = 160, n = 205;
			const decide = new Set(s.decide ?? [22, 39, 58, 75, 93, 110, 146, 184]);
			const pts = sunflower(0, 0, n, R);
			const kinds = ['task', 'strong', 'cheap', 'fusion'];
			let svg = `<line x1="424" y1="23" x2="424" y2="555" stroke="#d3d8e0" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`;
			let html = '';
			cols.forEach((c, i) => {
				const on = step >= i + 1, x0 = xs[i], k = kinds[i];
				let g = '';
				for (const p of pts) {
					const x = x0 + p.x, y = cy + p.y, d = decide.has(p.i);
					if (k === 'task') {
						g += d ? circle(x, y, 7.4, ORANGE) + ring(x, y, 11.5, ORANGE, 2.2) : circle(x, y, 4.4, '#b9bec7');
					} else if (k === 'strong') {
						g += circle(x, y, 7.4, PURPLE);
					} else if (k === 'cheap') {
						g += d ? circle(x, y, 10.5, '#fff', ` stroke="${RED}" stroke-width="2.4"`) + poly([[x - 5, y - 5], [x + 5, y + 5]], RED, 2.6) + poly([[x - 5, y + 5], [x + 5, y - 5]], RED, 2.6) : circle(x, y, 3.3, TEAL);
					} else {
						g += d ? circle(x, y, 7.4, PURPLE) + ring(x, y, 11.5, GREEN, 2.4) : circle(x, y, 3.3, TEAL);
					}
				}
				svg += `<g${on ? '' : ' visibility="hidden"'}>${g}</g>`;
				let h = tx('gf-calls-title', x0, 6, fmt(c.title ?? ''), { align: 'c' });
				if (c.note) {
					h += tx('gf-calls-note', x0, 502, fmt(c.note), { align: 'c', nolint: false });
				}
				if (c.pill) {
					h += `<div style="position:absolute;${at(x0, 521)};transform:translate(-50%,-50%)">${pill({ size: 'l', ...c.pill })}</div>`;
				}
				html += `<div style="position:absolute;left:0;top:0${hid(on)}">${h}</div>`;
			});
			const sw = { call: circle(13, 13, 4.4, '#b9bec7'), decide: circle(13, 13, 6.4, ORANGE) + ring(13, 13, 10.5, ORANGE, 2.2), cheap: circle(13, 13, 3.3, TEAL), strong: circle(13, 13, 7.4, PURPLE) };
			const keys = (s.legend ?? []).map(l => `<span class="gf-calls-key"><svg width="26" height="26" viewBox="0 0 26 26">${sw[l.kind] ?? ''}</svg><span data-t class="nolint">${fmt(l.text)}</span></span>`).join('');
			html += `<div class="gf-calls-legend" style="top:${H - 84}px">${keys}</div>`;
			return heading(s) + body(`<div class="gf-calls" style="height:${H}px">${svgOf('gf-calls', W, H, svg)}${html}</div>`, { vcenter: false });
		},
	},

	/** The three ways to run a turn, one row per click. Single: a task, one model, done. Cascade: a cheap model drafts,
	 * a judge scores 1 to 5, 3 or more is accepted, below 3 a stronger model repairs. Critique: a model drafts, up to
	 * three critics of another family review it in parallel, the first model revises. Fields: eyebrow, title, rows (3):
	 * [{ name, sub, task, ... }]: single { model, pill }, cascade { cheap, judge, scores, pass, fail, accepted, stronger,
	 * repaired }, critique { drafts, revises, critics }. */
	'gf-patterns': {
		clicks: true,
		css: `
.gf-patterns { position: relative; width: 1728px; }
.gf-patterns .gf-patterns-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.gf-patterns .gf-patterns-name { font-size: 46px; font-weight: 700; color: var(--purple); white-space: nowrap; line-height: 1.2; }
.gf-patterns .gf-patterns-sub { font-size: 25px; line-height: 1.32; color: var(--body); }
.gf-patterns .gf-patterns-task { font-family: var(--mono); font-size: 21px; color: var(--ink); white-space: nowrap; }
.gf-patterns .gf-patterns-lbl { font-size: 21px; font-weight: 600; color: var(--body); white-space: nowrap; }
.gf-patterns .gf-patterns-score { font-size: 20px; font-weight: 700; white-space: nowrap; }
.gf-patterns .gf-patterns-tag { font-size: 19px; font-weight: 700; white-space: nowrap; background: #fff; border: 2px solid; border-radius: 16px; padding: 2px 11px; }
.gf-patterns .gf-patterns-ok { font-size: 26px; font-weight: 600; color: ${GREEN}; white-space: nowrap; }
.gf-patterns .gf-patterns-critics { font-size: 24px; font-weight: 600; color: ${TEAL}; white-space: nowrap; }
`,
		render(s, ctx = {}) {
			const step = ctx.step ?? Infinity, H = bodyHeight(s);
			const rows = (s.rows ?? []).slice(0, 3), ys = [58, 258, 526];
			let svg = `<line x1="0" y1="137" x2="${W}" y2="137" stroke="${LINE}" stroke-width="2"/><line x1="0" y1="389" x2="${W}" y2="389" stroke="${LINE}" stroke-width="2"/>`;
			let html = '';
			rows.forEach((r, i) => {
				const on = step >= i + 1, cy = ys[i];
				const box = torn(402, cy - 32, 236, 64, { tooth: 14, depth: 6 });
				let g = `<path d="${box}" transform="translate(5 5)" fill="${LINE}"/><path d="${box}" fill="#fff" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>` + arrow(646, cy, 704);
				let h = tx('gf-patterns-name', 0, cy - 47, fmt(r.name ?? '')) + tx('gf-patterns-sub', 0, cy + 15, fmt(r.sub ?? ''), { w: 340, nolint: false })
					+ tx('gf-patterns-task', 520, cy, esc(r.task ?? ''), { align: 'cm' });
				if (i === 0) {
					g += robot(760, cy + 11, 64, 'light') + arrow(814, cy, 872) + check(910, cy);
					h += tx('gf-patterns-lbl', 760, cy + 42, fmt(r.model ?? ''), { align: 'c' });
					if (r.pill) {
						h += `<div style="position:absolute;${at(990, cy)};transform:translateY(-50%)">${pill({ tone: 'green', icon: 'checkCircle', size: 'l', ...r.pill })}</div>`;
					}
				} else if (i === 1) {
					g += robot(760, cy + 11, 64, 'light') + arrow(814, cy, 872) + robot(930, cy + 11, 64, 'judge');
					h += tx('gf-patterns-lbl', 760, cy + 42, fmt(r.cheap ?? ''), { align: 'c' }) + tx('gf-patterns-lbl', 930, cy + 42, fmt(r.judge ?? ''), { align: 'c' })
						+ tx('gf-patterns-lbl', 1104, cy - 50, fmt(r.scores ?? ''), { align: 'c' });
					[1, 2, 3, 4, 5].forEach((v, k) => {
						const x = 1012 + k * 46, pass = v >= 3;
						g += circle(x, cy, 19, pass ? GREEN : '#fff', ` stroke="${pass ? GREEN : ORANGE}" stroke-width="3"`);
						h += tx('gf-patterns-score', x, cy, String(v), { align: 'cm', style: `color:${pass ? '#fff' : ORANGE}` });
					});
					g += `<path d="M 1218 ${cy} C 1272 ${cy}, 1292 ${cy - 64}, 1350 ${cy - 64}" stroke="${GREEN}" stroke-width="4" fill="none" stroke-linecap="round"/>`
						+ `<path d="M 1218 ${cy} C 1272 ${cy}, 1292 ${cy + 64}, 1350 ${cy + 64}" stroke="${ORANGE}" stroke-width="4" fill="none" stroke-linecap="round"/>`
						+ check(1380, cy - 64) + robot(1386, cy + 75, 60, 'strong') + arrow(1432, cy + 64, 1484) + check(1518, cy + 64);
					h += tx('gf-patterns-tag', 1286, cy - 32, fmt(r.pass ?? ''), { align: 'cm', style: `color:${GREEN};border-color:${GREEN}` })
						+ tx('gf-patterns-tag', 1286, cy + 32, fmt(r.fail ?? ''), { align: 'cm', style: `color:${ORANGE};border-color:${ORANGE}` })
						+ tx('gf-patterns-ok', 1420, cy - 64, fmt(r.accepted ?? ''), { align: 'm' }) + tx('gf-patterns-lbl', 1386, cy + 104, fmt(r.stronger ?? ''), { align: 'c' })
						+ tx('gf-patterns-ok', 1558, cy + 64, fmt(r.repaired ?? ''), { align: 'm' });
				} else {
					g += robot(760, cy + 11, 64, 'light');
					for (const k of [-1, 0, 1]) {
						const y = cy + k * 66;
						g += `<path d="M 806 ${cy} C 870 ${cy}, 880 ${y}, 956 ${y}" stroke="${ARROW}" stroke-width="4" fill="none" stroke-linecap="round"/>` + head(958, y, 1, 0, ARROW)
							+ robot(1000, y + 6, 50, 'teal')
							+ `<path d="M 1038 ${y} C 1110 ${y}, 1120 ${cy}, 1194 ${cy}" stroke="${TEAL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
					}
					g += head(1196, cy, 1, 0, TEAL) + robot(1262, cy + 11, 64, 'light') + arrow(1316, cy, 1374) + check(1412, cy);
					h += tx('gf-patterns-lbl', 760, cy + 42, fmt(r.drafts ?? ''), { align: 'c' }) + tx('gf-patterns-lbl', 1262, cy + 42, fmt(r.revises ?? ''), { align: 'c' })
						+ tx('gf-patterns-critics', 1000, cy + 110, fmt(r.critics ?? ''), { align: 'c' });
				}
				svg += `<g${on ? '' : ' visibility="hidden"'}>${g}</g>`;
				html += `<div style="position:absolute;left:0;top:0${hid(on)}">${h}</div>`;
			});
			return heading(s) + body(`<div class="gf-patterns" style="height:${H}px">${svgOf('gf-patterns', W, H, svg)}${html}</div>`, { vcenter: false });
		},
	},

	/** The router as four rings of what this turn needs (each filled to its score, an illustration) fans out to three
	 * plans, each a slip: the pattern, then a robot and effort squares per role. Click 2: the policy picks one plan, the
	 * others fade. Fields: eyebrow, title, tag, turn (the chip on the left), router: { title, sub, needs (4):
	 * [{ text, v (0-1), color }] }, labels: { pattern, roles }, plans (3): [{ name, roles: [{ label, tone, effort (0-3) }],
	 * picked }], pickLabel. */
	'gf-plans': {
		clicks: true,
		css: `
.gf-plans { position: relative; width: 1728px; }
.gf-plans .gf-plans-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.gf-plans .gf-plans-turn { position: absolute; display: flex; align-items: center; justify-content: center; gap: 12px; border: 3px solid var(--blue); border-radius: 12px; background: #eef4fd; box-sizing: border-box; }
.gf-plans .gf-plans-turnt { font-size: 26px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.gf-plans .gf-plans-router { font-size: 34px; font-weight: 700; color: var(--ink); white-space: nowrap; }
.gf-plans .gf-plans-rsub { font-size: 24px; color: var(--body); white-space: nowrap; }
.gf-plans .gf-plans-hub { position: absolute; }
.gf-plans .gf-plans-k { font-size: 16px; font-weight: 600; letter-spacing: .2em; color: var(--muted); white-space: nowrap; text-transform: uppercase; }
.gf-plans .gf-plans-name { font-size: 50px; font-weight: 700; letter-spacing: -.01em; color: var(--purple); white-space: nowrap; line-height: 1; }
.gf-plans .gf-plans-role { font-size: 25px; font-weight: 600; color: var(--ink); white-space: nowrap; line-height: 1; }
`,
		render(s, ctx = {}) {
			const step = ctx.step ?? Infinity, picking = step >= 2, H = bodyHeight(s);
			const cx = 450, cy = H / 2, needs = s.router?.needs ?? [], radii = [190, 154, 118, 82], tw = 30;
			let svg = poly([[196, cy], [242, cy]], 'var(--blue)', 6), defs = '', html = '';
			needs.slice(0, 4).forEach((nd, i) => {
				const r = radii[i], a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI * Math.min(0.999, nd.v ?? 0.5);
				const pt = a => `${r1(cx + r * Math.cos(a))} ${r1(cy + r * Math.sin(a))}`;
				svg += ring(cx, cy, r, '#eef0f3', tw)
					+ `<path d="M ${pt(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${pt(a1)}" stroke="${nd.color ?? PURPLE}" stroke-width="${tw}" fill="none" stroke-linecap="round"/>`;
				const l0 = (-200 * Math.PI) / 180, l1 = (-97 * Math.PI) / 180;
				defs += `<path id="gf-plans-ring-${i}" d="M ${pt(l0)} A ${r} ${r} 0 0 1 ${pt(l1)}"/>`;
				svg += `<text font-size="18" font-weight="700" letter-spacing="2.2" fill="#5f6168"><textPath href="#gf-plans-ring-${i}" startOffset="100%" text-anchor="end" dominant-baseline="central">${esc((nd.text ?? '').toUpperCase())}</textPath></text>`;
			});
			svg += circle(cx, cy, 56, '#eef4fd');
			html += `<div class="gf-plans-hub" style="${at(cx - 26, cy - 26)}">${ic('routing', 52, 'var(--blue)')}</div>`
				+ `<div class="gf-plans-turn" style="${at(0, cy - 34, 180, 68)}">${ic('chat', 30, 'var(--blue)')}<span class="gf-plans-turnt" data-t>${fmt(s.turn ?? '')}</span></div>`
				+ tx('gf-plans-router', cx, cy + 220, fmt(s.router?.title ?? ''), { align: 'c' }) + tx('gf-plans-rsub', cx, cy + 268, fmt(s.router?.sub ?? ''), { align: 'c' });
			const plans = s.plans ?? [], rx = cx + radii[0] + tw / 2 + 2;
			const px = 830, pw = W - px - 10, ph = 196, gap = (H - 20 - plans.length * ph) / Math.max(1, plans.length - 1);
			plans.forEach((p, i) => {
				const y = 10 + i * (ph + gap), py = y + ph / 2, dim = picking && !p.picked, hi = picking && p.picked;
				const color = dim ? '#c8cbd2' : 'var(--blue)', lw = hi ? 6 : 4.5;
				svg += `<path d="M ${r1(rx)} ${r1(cy)} C ${r1(rx + 90)} ${r1(cy)}, ${px - 110} ${r1(py)}, ${px - 22} ${r1(py)}" stroke="${color}" stroke-width="${lw}" fill="none" stroke-linecap="round"${dim ? ' stroke-dasharray="2 10"' : ''}/>`
					+ head(px - 16, py, 1, 0, color, lw, 13);
				const slip = torn(px, y, pw, ph);
				let g = `<path d="${slip}" transform="translate(9 9)" fill="#e6e8ed"/><path d="${slip}" fill="#fff" stroke="var(--purple)" stroke-width="${hi ? 5 : 3}" stroke-linejoin="round"/>`;
				let h = tx('gf-plans-k', px + 40, y + 52, fmt(s.labels?.pattern ?? '')) + tx('gf-plans-name', px + 40, y + 86, fmt(p.name ?? ''));
				const dx = px + 310;
				g += `<line x1="${dx - 34}" y1="${y + 30}" x2="${dx - 34}" y2="${y + ph - 30}" stroke="#b9bcc4" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`;
				h += tx('gf-plans-k', dx, y + 40, fmt(s.labels?.roles ?? ''));
				(p.roles ?? []).forEach((r, j) => {
					const rcx = dx + j * 190;
					g += robot(rcx + 22, y + 112, 44, r.tone);
					h += tx('gf-plans-role', rcx + 56, y + 98, fmt(r.label ?? ''));
					for (let k = 0; k < 3; k++) {
						g += `<rect x="${rcx + 56 + k * 32}" y="${y + 134}" width="24" height="24" rx="5" fill="${k < (r.effort ?? 0) ? 'var(--purple)' : '#efe9f8'}"/>`;
					}
				});
				svg += `<g${dim ? ' opacity="0.3"' : ''}>${g}</g>`;
				html += `<div style="position:absolute;left:0;top:0${dim ? ';opacity:.3' : ''}">${h}</div>`;
				if (hi && s.pickLabel) {
					html += `<div style="position:absolute;${at(px + pw - 300, y - 22, 280)};display:flex;justify-content:flex-end">${pill({ text: s.pickLabel, tone: 'blue', icon: 'checkmark', size: 'l', solid: true })}</div>`;
				}
			});
			return heading(s) + body(`<div class="gf-plans" style="height:${H}px">${svgOf('gf-plans', W, H, `<defs>${defs}</defs>${svg}`)}${html}</div>`, { vcenter: false });
		},
	},

	/** The top five of a leaderboard: one centred column per agent (name, model, score, a label), its cost per task as
	 * a receipt hanging from a rail, its length to scale. Fields: eyebrow, title, agents (5): [{ name, model, score,
	 * cost, costLabel, hi }], badge (beside the hi score), scoreLabel, perTask. */
	'gf-index': {
		css: `
.gf-index { position: relative; width: 1728px; }
.gf-index .gf-index-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.gf-index .gf-index-name { font-size: 36px; font-weight: 700; color: var(--ink); text-align: center; white-space: nowrap; }
.gf-index .gf-index-name.hi { color: var(--blue); }
.gf-index .gf-index-model { font-size: 23px; line-height: 1.25; color: var(--body); text-align: center; }
.gf-index .gf-index-score { font-size: 112px; font-weight: 700; letter-spacing: -.03em; line-height: 1; color: var(--ink); text-align: center; }
.gf-index .gf-index-score.hi { color: var(--blue); }
.gf-index .gf-index-badge { position: absolute; width: 58px; height: 58px; border-radius: 50%; background: #ffd335; border: 3px solid #8a6a00; color: #3d2f00; font-size: 21px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-sizing: border-box; }
.gf-index .gf-index-lbl { font-size: 17px; font-weight: 600; letter-spacing: .22em; color: var(--muted); text-align: center; }
.gf-index .gf-index-lbl.hi { color: var(--blue); }
.gf-index .gf-index-cost { font-size: 38px; font-weight: 700; color: var(--ink); text-align: center; white-space: nowrap; }
.gf-index .gf-index-cost.hi { color: var(--blue); }
`,
		render(s) {
			const H = bodyHeight(s), agents = s.agents ?? [], colW = W / agents.length;
			const slotY = 288, recY = slotY + 14, recW = 200, maxCost = Math.max(...agents.map(a => a.cost));
			const k = (H - recY - 16) / maxCost;
			let svg = '', html = '';
			agents.forEach((a, i) => {
				const cx = i * colW + colW / 2, hi = a.hi ? ' hi' : '', h = k * a.cost;
				html += tx(`gf-index-name${hi}`, cx - colW / 2, 0, esc(a.name), { w: colW })
					+ tx('gf-index-model', cx - colW / 2 + 10, 46, fmt(a.model), { w: colW - 20 })
					+ tx(`gf-index-score${hi}`, cx - 95, 112, esc(a.score), { w: 190 })
					+ tx(`gf-index-lbl${hi}`, cx - colW / 2, 234, esc(s.scoreLabel ?? 'INDEX'), { w: colW });
				if (a.hi && s.badge) {
					html += `<div class="gf-index-badge" style="${at(cx + 98, 108)}" data-t>${esc(s.badge)}</div>`;
				}
				svg += `<rect x="${r1(cx - recW / 2 - 14)}" y="${slotY}" width="${recW + 28}" height="16" rx="8" fill="${a.hi ? 'var(--blue)' : '#1b1b1f'}"/>`
					+ receipt(cx, recY, recW, h, a.hi ? 'var(--blue)' : '#1b1b1f', a.hi ? '#eef6fc' : '#fff');
				html += tx(`gf-index-lbl${hi}`, cx - recW / 2, recY + 14, esc(s.perTask ?? 'PER TASK'), { w: recW })
					+ tx(`gf-index-cost${hi}`, cx - recW / 2, recY + Math.max(h - 66, 36), esc(a.costLabel), { w: recW });
			});
			return heading(s) + body(`<div class="gf-index" style="height:${H}px">${svgOf('gf-index', W, H, svg)}${html}</div>`, { vcenter: false });
		},
	},

	/** One or two leaderboards side by side, one per click: the name, a line, the score big with its lead, and the total
	 * cost of each entry as a square nested in one corner (area = cost, all boards to one scale), labelled on the right.
	 * Fields: eyebrow, title, boards (1-2): [{ name, sub, score, delta, rows: [{ name, line, cost, costLabel, hi }] }],
	 * maxSide (the side of the most expensive square, default 410). */
	'gf-boards': {
		clicks: true,
		css: `
.gf-boards { position: relative; width: 1728px; }
.gf-boards .gf-boards-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.gf-boards .gf-boards-name { font-size: 34px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.gf-boards .gf-boards-sub { font-size: 23px; color: var(--body); white-space: nowrap; }
.gf-boards .gf-boards-head { position: absolute; display: flex; align-items: center; gap: 22px; }
.gf-boards .gf-boards-score { font-size: 108px; font-weight: 700; letter-spacing: -.035em; line-height: 1; color: var(--blue); white-space: nowrap; }
.gf-boards .gf-boards-cost { font-size: 26px; font-weight: 700; color: var(--body); white-space: nowrap; text-align: right; line-height: 30px; }
.gf-boards .gf-boards-cost.hi { color: #fff; text-align: center; line-height: 34px; }
.gf-boards .gf-boards-ln { font-size: 24px; font-weight: 600; color: var(--ink); white-space: nowrap; line-height: 1.2; }
.gf-boards .gf-boards-ln.hi { color: var(--blue); }
.gf-boards .gf-boards-l2 { font-size: 23px; color: var(--body); white-space: nowrap; line-height: 1.2; }
.gf-boards .gf-boards-l2.hi { color: var(--blue); font-weight: 600; }
.gf-boards .gf-boards-rule { position: absolute; width: 2px; background: var(--line); }
`,
		render(s, ctx = {}) {
			const step = ctx.step ?? Infinity, H = bodyHeight(s), boards = (s.boards ?? []).slice(0, 2);
			const pw = 790, gap = W - 2 * pw, base = H - 10, maxSide = s.maxSide ?? 410;
			const k = maxSide / Math.sqrt(Math.max(...boards.flatMap(b => b.rows.map(r => r.cost))));
			let svg = '', html = '';
			boards.forEach((b, i) => {
				const px = i * (pw + gap), on = step >= i + 1;
				let g = '';
				let h = tx('gf-boards-name', px, 0, fmt(b.name)) + tx('gf-boards-sub', px, 46, fmt(b.sub ?? ''), { nolint: false });
				h += `<div class="gf-boards-head" style="${at(px, 92)}"><span class="gf-boards-score nolint" data-t>${esc(b.score)}</span>${b.delta ? pill({ text: b.delta, tone: 'green', icon: 'arrowUp', size: 'l' }) : ''}</div>`;
				const rows = [...b.rows].sort((p, q) => q.cost - p.cost), lx = px + k * Math.sqrt(rows[0].cost) + 70;
				let prev = -Infinity;
				rows.forEach((r, j) => {
					const side = k * Math.sqrt(r.cost), y0 = base - side;
					g += `<rect x="${r1(px)}" y="${r1(y0)}" width="${r1(side)}" height="${r1(side)}" rx="6" fill="${r.hi ? 'var(--blue)' : j === 0 ? '#f1f3f6' : '#e3e6eb'}"${r.hi ? '' : ' stroke="#b9bcc4" stroke-width="3"'}/>`;
					h += r.hi ? tx('gf-boards-cost hi', px, y0 + side / 2 - 17, esc(r.costLabel), { w: side }) : tx('gf-boards-cost', px + side - 136, y0 + 12, esc(r.costLabel), { w: 120 });
					const ly = Math.max(y0 - 14, prev + 66);
					prev = ly;
					g += poly([[px + side + 10, y0], [lx - 40, y0], [lx - 14, ly + 15]], r.hi ? 'var(--blue)' : '#b9bcc4', 3, r.hi ? '' : '2 8');
					h += tx(`gf-boards-ln${r.hi ? ' hi' : ''}`, lx, ly, fmt(r.name)) + tx(`gf-boards-l2${r.hi ? ' hi' : ''}`, lx, ly + 30, fmt(r.line ?? ''));
				});
				if (i) {
					h += `<div class="gf-boards-rule" style="left:${px - gap / 2}px;top:0;height:${H}px"></div>`;
				}
				svg += `<g${on ? '' : ' visibility="hidden"'}>${g}</g>`;
				html += `<div style="position:absolute;left:0;top:0${hid(on)}">${h}</div>`;
			});
			return heading(s) + body(`<div class="gf-boards" style="height:${H}px">${svgOf('gf-boards', W, H, svg)}${html}</div>`, { vcenter: false });
		},
	},

	/** How to try it, on a blue page: a chat window with the model picker open (Copilot Fusion ticked) and its effort
	 * levels, each with a burst of the plans it allows (an illustration), the last level tinted; beside it, how it is
	 * billed on a slip with a QR code. Fields: eyebrow, title, chat, ask, model, effortLabel, levels (3): [{ name, use,
	 * rays }], bill: { title, rows: [{ k, v }] }, qr: { url, label, title, sub }. Use with bg: 'blue'. */
	'gf-try': {
		css: `
.gf-try { position: relative; width: 1728px; }
.gf-try .gf-try-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.gf-try .gf-try-chat { font-size: 23px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.gf-try .gf-try-model { font-size: 24px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.gf-try .gf-try-ask { font-size: 22px; color: var(--muted); white-space: nowrap; }
.gf-try .gf-try-chip { position: absolute; display: flex; align-items: center; gap: 10px; background: #eef4fd; border-radius: 10px; padding: 0 14px; box-sizing: border-box; }
.gf-try .gf-try-chipt { font-size: 21px; font-weight: 700; color: var(--blue); white-space: nowrap; }
.gf-try .gf-try-k { font-size: 16px; font-weight: 600; letter-spacing: .2em; color: var(--blue); text-transform: uppercase; white-space: nowrap; }
.gf-try .gf-try-level { font-size: 26px; font-weight: 700; color: var(--ink); white-space: nowrap; }
.gf-try .gf-try-level.max { color: var(--purple); }
.gf-try .gf-try-use { font-size: 23px; color: var(--body); white-space: nowrap; }
.gf-try .gf-try-billk { font-size: 16px; font-weight: 600; letter-spacing: .2em; color: var(--muted); text-transform: uppercase; white-space: nowrap; }
.gf-try .gf-try-bk { font-family: var(--mono); font-size: 20px; color: var(--body); white-space: nowrap; }
.gf-try .gf-try-bv { font-size: 27px; font-weight: 700; color: var(--ink); white-space: nowrap; }
.gf-try .gf-try-qrk { font-size: 16px; font-weight: 600; letter-spacing: .2em; color: var(--blue); text-transform: uppercase; white-space: nowrap; }
.gf-try .gf-try-qrt { position: absolute; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.gf-try .gf-try-qrs { font-size: 19px; color: var(--muted); white-space: nowrap; }
.gf-try .gf-try-ic { position: absolute; }
.gf-try .gf-try-qr { position: absolute; width: 142px; height: 142px; }
.gf-try .gf-try-qr svg { width: 100%; height: 100%; display: block; }
`,
		render(s) {
			const H = bodyHeight(s);
			const rect = (x, y, w, h, rx, fill, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(rx)}" fill="${fill}"${extra}/>`;
			let svg = rect(0, 0, 1060, 686, 20, '#fff') + `<line x1="0" y1="58" x2="1060" y2="58" stroke="${LINE}" stroke-width="2"/>`
				+ rect(640, 88, 396, 60, 14, '#eef4fd') + rect(664, 112, 300, 12, 6, '#c3d9f2') + rect(24, 172, 420, 12, 6, '#eef0f3') + rect(24, 200, 330, 12, 6, '#eef0f3')
				+ rect(25, 277, 398, 234, 14, '#fff', ` stroke="#d3d8e0" stroke-width="2"`) + rect(52, 308, 210, 14, 7, '#eef0f3') + rect(52, 362, 160, 14, 7, '#eef0f3') + rect(52, 416, 186, 14, 7, '#eef0f3')
				+ rect(36, 450, 376, 54, 10, '#eef4fd', ` stroke="var(--blue)" stroke-width="3"`)
				+ poly([[420, 477], [452, 477]], 'var(--blue)', 3, '5 5')
				+ rect(451, 231, 584, 280, 14, '#fff', ` stroke="#d3d8e0" stroke-width="2"`)
				+ `<path d="M 452 434 H 1034 V 498 A 12 12 0 0 1 1022 510 H 464 A 12 12 0 0 1 452 498 Z" fill="#f3effa"/>`
				+ rect(25, 527, 1010, 136, 14, '#fff', ` stroke="#d3d8e0" stroke-width="2"`) + rect(40, 604, 229, 44, 10, '#eef4fd');
			let html = `<span class="gf-try-ic" style="${at(24, 14)}">${logo('vscode', 30)}</span>` + tx('gf-try-chat', 68, 15, fmt(s.chat ?? ''))
				+ `<span class="gf-try-ic" style="${at(52, 462)}">${logo('githubcopilot', 30, '#1b1b1f')}</span>` + tx('gf-try-model', 96, 477, fmt(s.model ?? ''), { align: 'm' })
				+ `<span class="gf-try-ic" style="${at(370, 465)}">${ic('checkmark', 24, '#212121')}</span>`
				+ tx('gf-try-k', 482, 252, fmt(s.effortLabel ?? ''));
			const R = [18, 28, 36], N = [6, 40, 156], C = [[TEAL], [TEAL, PURPLE], [TEAL, PURPLE, GOLD]], Wd = [1.4, 1, 0.8], D = [2.6, 2.2, 1.6];
			(s.levels ?? []).slice(0, 3).forEach((l, i) => {
				const y = 320 + i * 76;
				const on = i === 2 ? '#f3effa' : undefined;
				html += tx(`gf-try-level${i === 2 ? ' max' : ''}`, 482, y, fmt(l.name), { align: 'm', on }) + tx('gf-try-use', 632, y, fmt(l.use), { align: 'm', nolint: false, on });
				svg += burst(979, y, R[i], l.rays ?? N[i], C[i], { w: Wd[i], dot: D[i], hubR: [4, 4.5, 5][i], seed: i + 1 });
			});
			html += tx('gf-try-ask', 48, 546, fmt(s.ask ?? ''))
				+ `<div class="gf-try-chip" style="${at(40, 604, 229, 44)}">${logo('githubcopilot', 24, 'var(--blue)')}<span class="gf-try-chipt" data-t>${fmt(s.model ?? '')}</span><svg width="16" height="10" viewBox="0 0 16 10">${poly([[2, 2], [8, 8], [14, 2]], 'var(--blue)', 2.6)}</svg></div>`
				+ `<span class="gf-try-ic" style="${at(990, 614)}">${ic('send', 26, '#212121')}</span>`;
			const bx = 1116, bw = 602, slip = torn(bx, 4, bw, 628, { tooth: 16, depth: 7 });
			svg += `<path d="${slip}" transform="translate(10 10)" fill="#005a9e"/><path d="${slip}" fill="#fff" stroke="#1b1b1f" stroke-width="3" stroke-linejoin="round"/>`;
			html += tx('gf-try-billk', bx + bw / 2, 42, fmt(s.bill?.title ?? ''), { align: 'c' });
			[82, 172, 254, 336, 418].forEach(y => {
				svg += `<line x1="${bx + 19}" y1="${y}" x2="${bx + bw - 19}" y2="${y}" stroke="#b9bcc4" stroke-width="2.5" stroke-dasharray="0.1 8" stroke-linecap="round"/>`;
			});
			(s.bill?.rows ?? []).slice(0, 4).forEach((r, i) => {
				html += tx('gf-try-bk', bx + 28, 100 + i * 82, fmt(r.k)) + tx('gf-try-bv', bx + 28, 133 + i * 82, fmt(r.v), { nolint: false });
			});
			if (s.qr) {
				html += `<div class="gf-try-qr" style="${at(bx + 30, 448)}">${qrSvg(s.qr.url)}</div>`
					+ tx('gf-try-qrk', bx + 200, 474, fmt(s.qr.label ?? ''))
					+ `<div class="gf-try-qrt" style="${at(bx + 200, 502)}">${logo('github', 24)}<span data-t>${fmt(s.qr.title ?? '')}</span></div>`
					+ tx('gf-try-qrs', bx + 200, 541, fmt(s.qr.sub ?? ''));
			}
			return heading(s) + body(`<div class="gf-try" style="height:${H}px">${svgOf('gf-try', W, H, svg)}<div data-on="#ffffff">${html}</div></div>`, { vcenter: false });
		},
	},

	/** A dark close: the closing line centred at the top ({{blue|marks}} in light blue), a line under it, the speaker,
	 * and the cover's galaxy rising from the bottom edge. Fields: text, sub, speaker. Use with bg: 'dark'. */
	'gf-close': {
		bare: true,
		css: `
.gf-close { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
.gf-close .gf-close-svg { position: absolute; left: 0; top: 0; }
.gf-close .gf-close-text { font-size: 82px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; color: #fff; text-align: center; }
.gf-close .gf-close-text .mark { color: ${SKY}; background: none; padding: 0; }
.gf-close .gf-close-sub { font-size: 38px; color: #d5d8de; white-space: nowrap; }
` + speakerCss('gf-close', 0.88),
		render(s) {
			const svg = galaxy(960, 1077, { n: 650, R: 717, dia: [12, 21], clipY: 1090, seed: 5, sy: 0.745 });
			const sp = speakerHtml('gf-close', s.speaker).replace('class="gf-close-sp"', `class="gf-close-sp" style="left:960px;top:442px;transform:translateX(-50%)"`);
			return `<div class="gf-close">${svgOf('gf-close', 1920, 1080, svg)}${tx('gf-close-text', 960, 140, fmt(s.text ?? ''), { align: 'c', w: 1500, nolint: false })}${tx('gf-close-sub', 960, 360, fmt(s.sub ?? ''), { align: 'c', nolint: false })}${sp}</div>`;
		},
	},
};
