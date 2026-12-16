// Example: a five-minute livestream talk on Copilot Fusion (the VS Code release livestream, 10 Dec 2026), set in one
// world (a team of models): one dot is one model call, a robot is a model, money is drawn to scale. Eight slides, each
// drawn by a design in designs/gallery-fusion.mjs (gf-*). Everything comes from public sources: the GitHub Blog post of
// 7 Dec 2026, the GitHub Docs page, and the leaderboards as checked on 10 Dec 2026.
// The gallery is inspiration: a new deck invents its own world and draws its own pictures (docs/illustrating.md).
// Real work, public sources.
// Build: node src/build.mjs --deck copilot-fusion
const BLOG = 'GitHub Blog, 7 Dec 2026 | https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/';
const DOCS = 'GitHub Docs, About GitHub Copilot Fusion | https://docs.github.com/en/copilot/concepts/models/copilot-fusion';
const AA = 'Artificial Analysis Coding Agent Index v2.1, 4 Dec 2026 | https://artificialanalysis.ai/agents/coding-agents';
const TB = 'Terminal-Bench 4.1 leaderboard, checked 10 Dec 2026 | https://www.tbench.ai/leaderboard/terminal-bench/4.1';
const TBS = 'Terminal-Bench-Science 0.1 leaderboard, checked 10 Dec 2026 | https://www.tbench.ai/leaderboard/terminal-bench-science/0.1';
const ILLU = { text: 'Illustration', tone: 'neutral', icon: 'info' };
const SPEAKER = { initials: 'FB', name: 'Federico Brancasi', role: 'Microsoft \u00b7 Research Engineer, VS Code' };

export default {
	title: 'Copilot Fusion: the #1 coding agent is a team of models',
	file: 'copilot-fusion',
	ref: 'Copilot Fusion  \u00b7  VS Code release livestream  \u00b7  10 Dec 2026',
	slides: [
		{ id: 'cover', minutes: 0.3, layout: 'gf-cover', bg: 'dark', eyebrow: 'VS Code release livestream  \u00b7  Thu 10 Dec 2026',
			title: 'Copilot\nFusion', sub: 'The #1 coding agent is a team of models.', badge: '#1',
			firsts: ['Artificial Analysis Coding Agent Index', 'Terminal-Bench-Science'],
			speaker: SPEAKER,
			sources: [AA, TBS],
			notes: 'Hi everyone, I\u2019m Federico, a research engineer on VS Code at Microsoft. Today: Copilot Fusion. It\u2019s the number one coding agent on the Artificial Analysis index, and number one on Terminal-Bench Science. The short version: it\u2019s not one model, it\u2019s a team of models. The picture is one task: every dot is a model call (an illustration).' },

		{ id: 'problem', minutes: 0.7, layout: 'gf-calls', eyebrow: 'The problem', title: 'Hundreds of calls; a few decide the task', tag: ILLU,
			columns: [
				{ title: 'One task', note: 'Mostly routine. A few decide.' },
				{ title: 'Strongest model, every call', pill: { text: 'You overpay', tone: 'orange', icon: 'money' } },
				{ title: 'Cheap model, every call', pill: { text: 'Hard calls fail', tone: 'red', icon: 'dismissCircle' } },
				{ title: 'Copilot Fusion', pill: { text: 'Strong only where needed', tone: 'green', icon: 'checkCircle' } },
			],
			legend: [{ kind: 'call', text: 'A model call' }, { kind: 'decide', text: 'A call that decides the task' }, { kind: 'cheap', text: 'Cheap model' }, { kind: 'strong', text: 'Strongest model: bigger dot, bigger bill' }],
			clicks: [
				{ caption: 'One task: hundreds of model calls, and a few decide it.', say: 'One task is hundreds of model calls, and only a few decide it.' },
				{ caption: 'The strongest model on every call: you overpay.', say: 'The strongest model on every call: you overpay for the routine ones.' },
				{ caption: 'A cheap model on every call: the hard ones fail.', say: 'A cheap model on every call: the hard calls fail.' },
				{ caption: 'Copilot Fusion tells them apart, turn by turn.', say: 'Copilot Fusion tells them apart, turn by turn.' },
			],
			sources: [BLOG],
			notes: 'One coding task is hundreds of model calls. Most are routine: read a file, run a test, fix an import. A few decide whether the task succeeds. Use the strongest model on every call: you overpay for all the routine ones. Use a cheap model on every call: the hard calls fail. Copilot Fusion tells them apart, turn by turn: strong models only where they\u2019re needed.' },

		{ id: 'patterns', minutes: 0.7, layout: 'gf-patterns', eyebrow: 'Three patterns', title: 'Easy tasks: one model. Hardest: a team',
			rows: [
				{ name: 'Single', sub: 'One model only', task: 'read a file', model: 'one model', pill: { text: 'Most turns end here' } },
				{ name: 'Cascade', sub: 'Cheap first; if not enough,\na stronger model', task: 'fix the test', cheap: 'cheap', judge: 'judge', scores: 'scores 1 to 5', pass: '3 or more', fail: 'below 3', accepted: 'accepted', stronger: 'stronger', repaired: 'repaired' },
				{ name: 'Critique', sub: 'Drafted, then reviewed', task: 'design the fix', drafts: 'drafts', revises: 'revises', critics: 'Up to 3 critics, another family' },
			],
			clicks: [
				{ caption: 'Single: one model, and most turns end here', say: 'Single: one model, and most turns end here.' },
				{ caption: 'Cascade: a judge scores the draft; below 3, a stronger model repairs', say: 'Cascade: a cheap model first, a judge scores it, and below 3 a stronger model repairs.' },
				{ caption: 'Critique: reviewed in parallel, then revised', say: 'Critique: up to three critics review the draft, then it is revised.' },
			],
			sources: [BLOG, DOCS],
			notes: 'Single: one model handles the turn, and most turns end here. Cascade: a cheap model tries first, a read-only judge scores it from 1 to 5. 3 or more: accepted. If it\u2019s not enough, below 3, a stronger model repairs it. Critique: one model drafts, up to three critics from a different model family review it in parallel, and the first model revises.' },

		{ id: 'policy', minutes: 0.6, layout: 'gf-plans', eyebrow: 'Who picks the plan', title: 'A router reads the turn; a policy picks', tag: ILLU,
			turn: 'This turn',
			router: { title: 'Router', sub: 'what this turn needs', needs: [
				{ text: 'Reasoning', v: 0.62, color: '#8661c5' },
				{ text: 'Code generation', v: 0.4, color: '#03787c' },
				{ text: 'Debugging', v: 0.7, color: '#b4009e' },
				{ text: 'Tool use', v: 0.28, color: '#8a6400' },
			] },
			labels: { pattern: 'Pattern', roles: 'Model per role  \u00b7  Effort' },
			pickLabel: 'This turn\u2019s plan',
			plans: [
				{ name: 'Single', roles: [{ label: 'one model', tone: 'mid', effort: 2 }] },
				{ name: 'Cascade', picked: true, roles: [{ label: 'drafts', tone: 'light', effort: 1 }, { label: 'judges', tone: 'teal', effort: 1 }, { label: 'repairs', tone: 'strong', effort: 3 }] },
				{ name: 'Critique', roles: [{ label: 'drafts', tone: 'mid', effort: 2 }, { label: 'critics', tone: 'teal', effort: 2 }, { label: 'revises', tone: 'mid', effort: 2 }] },
			],
			clicks: [
				{ caption: 'The router scores what this turn needs', say: 'For every turn, a router scores what it needs.' },
				{ caption: 'The policy picks one plan: pattern, model per role, effort', say: 'Then the policy picks one plan: the pattern, the model per role and its effort.' },
			],
			sources: [BLOG, DOCS],
			notes: 'For every turn, a router scores what the turn needs: reasoning, code generation, debugging, tool use. Then the policy, the decision table of the effort level you picked, chooses one plan: the pattern (Single, Cascade or Critique), the model for each role and how hard each one thinks. Here it picks a Cascade: a cheap model drafts, a judge checks, a strong model repairs only if needed. The ring values, the roles and the effort squares are an illustration.' },

		{ id: 'index', minutes: 0.5, layout: 'gf-index', eyebrow: 'Artificial Analysis  \u00b7  Coding Agent Index v2.1', title: '#1 on the index, with the smallest bill',
			badge: '#1', scoreLabel: 'INDEX', perTask: 'PER TASK',
			agents: [
				{ name: 'GitHub Copilot', model: 'Copilot Fusion Max', score: '60', cost: 4.13, costLabel: '$4.13', hi: true },
				{ name: 'Antigravity CLI', model: 'Gemini 4 Neon (xhigh)', score: '59', cost: 6.86, costLabel: '$6.86' },
				{ name: 'Claude Code', model: 'Claude Fable 5.2 (xhigh)', score: '58', cost: 15.47, costLabel: '$15.47' },
				{ name: 'Devin Fusion', model: 'Opus 5.5 (max) + GPT-6 Luna (high)', score: '58', cost: 8.75, costLabel: '$8.75' },
				{ name: 'Claude Code', model: 'Claude Opus 5.5 (max)', score: '58', cost: 12.61, costLabel: '$12.61' },
			],
			sources: [AA, BLOG],
			notes: 'Artificial Analysis is an independent ranking: they run each agent, model plus harness, with its public client on three benchmarks, three attempts per task. 17 agents, and Copilot Fusion Max is first with 60. The receipt under each one is the cost per task, drawn to scale: ours is $4.13, the shortest of the top five. Against Claude Code with Opus 5.5 at max, that\u2019s 67% less per task, about half the tokens (7.7M vs 15.9M) and less than half the time (30 vs 66 minutes). This is the 4 Dec table from the GitHub Blog; the live page on 10 Dec also lists a Claude Code Fable 5.2 (High) entry tied at 58.2 for $7.51.' },

		{ id: 'terminal', minutes: 0.5, layout: 'gf-boards', eyebrow: 'Terminal-Bench  \u00b7  official leaderboards', title: '#1 on Terminal-Bench, and on its science board',
			maxSide: 410,
			boards: [
				{ name: 'Terminal-Bench 4.1', sub: '#1 of 71 entries  \u00b7  square = total eval cost', score: '71.2%', delta: '+5.4 points',
					rows: [
						{ name: 'Copilot Fusion (max)', line: '#1  \u00b7  71.2%', cost: 1987, costLabel: '$2.0k', hi: true },
						{ name: 'Claude Code \u00b7 Opus 5.5 (max)', line: '#2  \u00b7  65.8%', cost: 4719, costLabel: '$4.7k' },
						{ name: 'Claude Code \u00b7 Fable 5.2 (max)', line: '#2  \u00b7  65.8%', cost: 16493, costLabel: '$16.5k' },
					] },
				{ name: 'Terminal-Bench-Science 0.1', sub: '#1 of 18 agents  \u00b7  square = total eval cost', score: '78.1%', delta: '+10 points',
					rows: [
						{ name: 'Copilot Fusion (max)', line: '#1  \u00b7  78.1%', cost: 1279, costLabel: '$1.3k', hi: true },
						{ name: 'Codex \u00b7 GPT-6 Astra (max)', line: '#2  \u00b7  68.1%', cost: 4997, costLabel: '$5.0k' },
					] },
			],
			clicks: [
				{ caption: 'Terminal-Bench 4.1: first, 5.4 points ahead, for less than half the cost', say: 'First on Terminal-Bench 4.1, and much cheaper.' },
				{ caption: 'Terminal-Bench-Science: first, 10 points ahead, at about a quarter of the cost', say: 'And first on the science board: 10 points ahead, a quarter of the cost.' },
			],
			sources: [TB, TBS, BLOG],
			notes: 'Terminal-Bench: long, hard tasks in the terminal. On Terminal-Bench 4.1 Copilot Fusion is first of 71 entries with 71.2%, 5.4 points ahead of Claude Code with Opus 5.5 and with Fable 5.2, for less than half the cost of the Opus 5.5 run ($2.0k vs $4.7k for the whole run; the blog says 57% less than Opus 5.5 and 88% less than Fable 5.2). Terminal-Bench-Science is research workflows across scientific domains: first of 18 agents with 78.1%, 10 points ahead of Codex with GPT-6 Astra, at about a quarter of its cost ($1,279 vs $4,997). The square is the total cost of running the whole benchmark; both boards are drawn to one scale. Scores are \u00b1 about 3 points.' },

		{ id: 'try', minutes: 0.5, layout: 'gf-try', bg: 'blue', eyebrow: 'Try it today', title: 'Pick Copilot Fusion in the model picker',
			chat: 'Chat', ask: 'Ask Copilot', model: 'Copilot Fusion', effortLabel: 'Effort level',
			levels: [
				{ name: 'Standard', use: 'everyday edits, quick fixes' },
				{ name: 'High', use: 'feature work, debugging' },
				{ name: 'Max', use: 'the hardest tasks' },
			],
			bill: { title: 'How it is billed', rows: [
				{ k: 'Available on', v: 'all Copilot plans' },
				{ k: 'Each model it uses', v: 'its standard rate' },
				{ k: 'Copilot Fusion itself', v: 'no separate charge' },
				{ k: 'Paid plans, until 31 Dec 2026', v: '30% off model costs' },
			] },
			qr: { url: 'https://docs.github.com/en/copilot/concepts/models/copilot-fusion', label: 'Scan to open', title: 'About Copilot Fusion', sub: 'GitHub Docs' },
			sources: [DOCS, BLOG],
			notes: 'Update your Copilot client, pick Copilot Fusion in the model picker, choose an effort. Each burst is the set of plans an effort level may use (an illustration): Standard a handful of cheap plans, High a middle ground, Max more than 150, up to the strongest models at their highest effort. A bigger set is not a bigger bill on every turn: Fusion still picks per turn, so easy steps stay cheap even on Max. Available on all Copilot plans, no separate charge: each model is billed at its standard rate, and paid plans get 30% off until 31 Dec 2026.' },

		{ id: 'close', minutes: 0.2, layout: 'gf-close', bg: 'dark',
			text: 'The best AI isn\u2019t always one model.\nSometimes it\u2019s a {{blue|team of models}}.',
			sub: 'And the team can be even cheaper.',
			speaker: SPEAKER,
			notes: 'The best AI isn\u2019t always one model. Sometimes it\u2019s a team of models, and the team can be even cheaper. Thank you.' },
	],
};
