# UI-Max — Research shortlist

Goal: feed the UI-Max project (an assistant that continuously improves how AI builds UI/UX) a curated set of GitHub repos, Claude Code plugins/skills, prompt libraries and tooling that it can crawl, learn from, and reuse.

Search dates: 2026-11-18. Where I report star counts I either cite the source or write "~N / unknown". Nothing was installed; this is reconnaissance only.

---

## A. Top 15 GitHub repos (ranked by relevance to UI-Max)

Ranked by: how much signal the repo gives an AI about producing good UI/UX, breadth of reusable patterns, and freshness of maintenance.

### 1. shadcn-ui/ui
- URL: https://github.com/shadcn-ui/ui
- Stars: ~80k+ (industry standard; confirm live)
- Purpose: React + Radix + Tailwind component collection distributed as *copy-paste source* via a CLI + MCP server.
- Why relevant: It is the de-facto target of every LLM-driven UI generator today (v0, bolt, Lovable). Owns a registry spec that other libraries follow.
- How AI uses it: call the shadcn MCP (`pnpm dlx shadcn@latest mcp init --client …`) to query component schemas and install components by name; use the registry JSON as the canonical component catalog.

### 2. anthropics/skills (+ anthropics/knowledge-work-plugins)
- URL: https://github.com/anthropics/skills and https://github.com/anthropics/knowledge-work-plugins
- Stars: unknown (new, but official).
- Purpose: Anthropic's reference Agent Skills. Includes a `design-critique` skill at `design/skills/design-critique/SKILL.md` giving structured feedback on usability, hierarchy, consistency, accessibility. Apache-2.0.
- Why relevant: First-party model of what a well-shaped UI skill looks like; good template for UI-Max's own skills.
- How AI uses it: `/plugin marketplace add anthropics/skills`; mine the SKILL.md files for structure (trigger phrases, output template, references).

### 3. abi/screenshot-to-code
- URL: https://github.com/abi/screenshot-to-code
- Stars: ~71k (one mirror).
- Purpose: Turn a screenshot or mock into HTML/Tailwind, React, Vue, Bootstrap or SVG. Supports GPT-4V and Claude.
- Why relevant: Benchmark for vision→UI code. Prompts, decomposition strategy and evaluation harness are all open.
- How AI uses it: study its system prompts (`backend/prompts/`), use it as a reference pipeline for image→code tasks, and as a baseline competitor to beat.

### 4. stackblitz/bolt.new
- URL: https://github.com/stackblitz/bolt.new (plus community fork `stackblitz-labs/bolt.diy`)
- Stars: ~16k / fork ~56k (community aggregators).
- Purpose: Remix + WebContainer AI builder; generates and runs Node/Vite apps from a prompt.
- Why relevant: Open-source reference for prompt-driven full-stack UI generation with live execution.
- How AI uses it: read prompt architecture under `app/lib/.server/llm` + system prompt — it is one of the few runnable, open end-to-end UI-generation agents.

### 5. magicuidesign/magicui
- URL: https://github.com/magicuidesign/magicui
- Stars: ~20k.
- Purpose: Animated React + Tailwind components (shimmer, marquee, spotlight, 3-D card, etc.) distributed through the shadcn registry.
- Why relevant: Catalog of motion patterns LLMs tend to under-use; drop-in registry means the AI can copy with one CLI call.
- How AI uses it: index component names and demo code; call via `npx shadcn add @magicui/<name>` style URLs.

### 6. aceternity/ui (and its public docs)
- URL: https://ui.aceternity.com/ (OSS components under MIT; Pro paid)
- Stars: ~28k (comparison articles).
- Purpose: Flashy, animation-first React components.
- Why relevant: Fills the "hero/landing wow factor" niche. Pairs well with shadcn baseline for marketing sites.
- Caveat: Pro-tier components are paid; keep UI-Max on the free portion.

### 7. origin-space/originui
- URL: https://github.com/origin-space/originui
- Stars: unknown (newer, ~5–8k class).
- Purpose: Minimal, Radix-based components that extend shadcn primitives; app-style UI rather than marketing eye-candy.
- Why relevant: Complements shadcn for data-dense product surfaces.

### 8. jnsahaj/tweakcn
- URL: https://github.com/jnsahaj/tweakcn
- Stars: ~10.3k. Launched Product Hunt Sep 12 2025.
- Purpose: No-code visual theme editor for shadcn/ui and Tailwind v4; exports component + CSS.
- Why relevant: Theme / design-token exploration the AI can round-trip (JSON in / preview out).
- How AI uses it: generate themes programmatically, import exported CSS variables into target projects.

### 9. style-dictionary/style-dictionary (+ tokens-studio/tokens-studio-for-figma)
- URLs: https://github.com/style-dictionary/style-dictionary ; https://github.com/tokens-studio/figma-plugin
- Stars: Style Dictionary ~4k, Tokens Studio Figma plugin ~3k (approximate).
- Purpose: Transform W3C DTCG design-token JSON into platform outputs (CSS vars, Tailwind config, iOS, Android, etc.). Style Dictionary v5 (Oct 2025) ships the stable 2025.10 DTCG spec.
- Why relevant: Only credible lingua franca between Figma, code, and AI for design tokens.
- How AI uses it: read/write `*.tokens.json`, run the transformer as a build step, map Tokens Studio exports into a project's theme.

### 10. tremorlabs/tremor
- URL: https://github.com/tremorlabs/tremor
- Stars: ~17k.
- Purpose: Dashboard & analytics components (charts, KPI cards, tables) on top of Tailwind/Radix.
- Why relevant: The default "data dashboard" library LLMs pick when asked to build analytics UI; good patterns for charts + tooltips + a11y.

### 11. mantinedev/mantine
- URL: https://github.com/mantinedev/mantine
- Stars: ~27k.
- Purpose: Large React component + hooks library (100+ components, 50+ hooks) with CSS-in-JS and strong a11y defaults.
- Why relevant: Useful contrast to shadcn/Tailwind flavoured projects; AI benefits from knowing multiple idioms.

### 12. radix-ui/primitives (and the emerging Base UI successor)
- URL: https://github.com/radix-ui/primitives
- Stars: ~17k.
- Purpose: Unstyled, accessible headless primitives (dialog, select, tabs, popover, etc.).
- Why relevant: The accessibility floor. UI-Max should prefer Radix/Base UI primitives whenever it hand-rolls components. Note: shadcn CLI defaulted new projects to Base UI styles as of Jul 2026 — treat Radix + Base UI as a pair.

### 13. cult-ui and other third-party shadcn registries (incl. `shadcnblocks`, `kibo-ui`, `reui`, `21st.dev`)
- URLs: https://github.com/nolly-studio/cult-ui, https://21st.dev, https://www.shadcnblocks.com
- Purpose: Curated shadcn-compatible "blocks" (hero, pricing, auth, dashboard) addressable via the shadcn MCP.
- Why relevant: Massively expands the AI's ready-made block vocabulary without new registries.

### 14. dequelabs/axe-core (+ `@axe-core/playwright`)
- URL: https://github.com/dequelabs/axe-core
- Stars: ~6k (core) / popular Playwright binding.
- Purpose: Accessibility rules engine covering ~57% of WCAG checks automatically.
- Why relevant: Non-negotiable quality gate. Pair with the Deque Axe MCP (Feb 2026) so the AI can call a11y checks from within a Claude Code session.

### 15. superdesigndev/superdesign (and `superdesigndev/superdesign-skill`)
- URLs: https://github.com/superdesigndev/superdesign ; https://github.com/superdesigndev/superdesign-skill
- Stars: ~311–319.
- Purpose: Design-agent skill that iterates on UI on an infinite canvas and emits implementable HTML/React. Works with Claude Code, Cursor, Codex.
- Why relevant: Closest existing packaging of "AI that designs then codes". Listed in Anthropic's official plugin marketplace as `superdesign@claude-plugins-official`. Good study target for UI-Max's own skill shape.

### Honorable mentions (not in top 15 but worth crawling)
- `vercel/v0-sdk` and leaked v0 system prompts (`2-fly-4-ai/V0-system-prompt`) — see §C.
- `antonosika/gpt-engineer` — archived Apr 2026 but the prompt corpus is instructive.
- `Pythagora-io/gpt-pilot` — ~34k stars; multi-agent build pipeline.
- `heroui-inc/heroui` (prev NextUI) — ~23k; MIT.
- `chakra-ui/chakra-ui` — mature a11y-first system, ~38k.
- `cschroeter/park-ui` — cross-framework (React/Solid/Vue) on Ark UI primitives.
- `tailwindlabs/headlessui` — ~26k, canonical unstyled components.
- `jhonyrdesouza/awesome-shadcn-ui` and `birobirobiro/awesome-shadcn-ui` (~21k) — crawl indexes.

---

## B. Claude Code plugins / skills discovered

All installed via one of:
- `/plugin marketplace add <owner>/<repo>` then `/plugin install <name>@<marketplace>` (Claude Code), or
- `npx skills add <owner>/<repo> --skill <name> --agent claude-code` (community `skills` CLI), or
- clone into `~/.claude/skills/<name>`.

### First-party (Anthropic)
| Skill | Source | What it does | Install |
|---|---|---|---|
| `design-critique` | github.com/anthropics/knowledge-work-plugins (Apache-2.0) | Structured design feedback across usability, hierarchy, consistency, accessibility. Triggers on "review this design"/"critique this mockup". | `npx skills add https://github.com/anthropics/knowledge-work-plugins --skill design-critique` |
| `superdesign` (listed in `claude-plugins-official`) | Anthropic marketplace | Full design iteration flow + canvas; emits implementable HTML/components. | `/plugin install superdesign@claude-plugins-official` |

### Community UI/UX skills (high-signal candidates — verify before install)
| Skill / plugin | Source | What it does |
|---|---|---|
| `squizai/CC_skillz_marketplace` → `ui-design` | github.com/squizai/CC_skillz_marketplace | Design-system guide (typography, color, spacing, motion) + design reviewer agent. Separate plugins for components, browser testing, a11y. |
| `educlopez/ui-craft` | github.com/educlopez/ui-craft | "Anti-slop" design-quality system — spec-driven design, review agents, MCP quality gates. |
| `gnurio/refactoring-ui-plugin` | github.com/gnurio/refactoring-ui-plugin | Scores a design against the 10 Refactoring UI heuristics and returns targeted fixes. |
| `dekitproject/ux-ui-promax-skill` | marketplace listing | Opinionated catalog: 84 styles, 161 palettes, 73 font pairings, 25 chart styles, 17 stack guidelines. Quality uneven. |
| `composiohq/awesome-claude-plugins` → `frontend-design` | github.com/composiohq/awesome-claude-plugins | Polished-frontend skill bundled in a broader awesome-list. |
| `shajith003/awesome-claude-skills` → `ui-design` | repo | Multi-component HTML artifacts using React + Tailwind + shadcn/ui. |
| `oakoss/agent-skills` → `shadcn-ui`, `tailwind` | repo | Project-aware shadcn/ui and Tailwind context for assistants. |
| `jezweb/claude-skills` → `design-review` | repo (~960 stars) | Design-review pass with heuristic rubric. |
| `kemiljk/ai-output-judgement` | repo | Six-axis rubric: semantics, design tokens, layout, motion, states, product fit. |
| `samhvw8/dot-claude` → `ui-ux-design` | repo | Generalist UI/UX skill. |
| `HermeticOrmus/LibreUIUX-Claude-Code` | repo | Mega-bundle: ~152 agents / 70 plugins / 76 commands / 74 skills. High breadth, mixed depth. |
| `nothing-design-skill` | repo | Monochrome, typographic, Nothing-brand aesthetic — good narrow style example. |
| `cult-ui/components-build` (Skillselion) | marketplace | Build Cult-UI components on request. |
| Deque Axe MCP (not a skill, but relevant) | deque.com, announced 2026-02-11 | Exposes axe-core a11y checks to any MCP client incl. Claude Code. |

### Figma / design-tool bridges
- **Figma Dev Mode MCP server** (official): design → code, code → design two-way sync as of 2026. Rate-limited on free tiers. Pair with Code Connect to map Figma components to real repo components.
- **Framelink MCP for Figma** (community): doesn't require a Dev seat; lower-fidelity but free.
- **shadcn MCP** (official): `pnpm dlx shadcn@latest mcp init --client <cursor|claude-code|…>` — lets the agent install components by name against any shadcn-compatible registry.

---

## C. Prompt libraries / instruction sets

| Name | URL | What it contains | Licence |
|---|---|---|---|
| Leaked v0 system prompts | github.com/2-fly-4-ai/V0-system-prompt and `r/nextjs` Apr 2025 thread | Full Vercel v0 system prompt (~14k tokens in later version). Strong "don't" rules locking output to Next.js + shadcn/ui, placeholder image conventions, multi-file generation rules. | None stated — unofficial copies. Study, don't ship. |
| `abi/screenshot-to-code` prompts | repo, `backend/prompts/` | Vision→code system prompts for HTML/Tailwind, React, Vue. | MIT. |
| `bolt.new` prompts | github.com/stackblitz/bolt.new `app/lib/.server/llm/prompts.ts` | Prompt + tool definitions for a running web-app builder agent. | MIT (confirm on repo). |
| Superdesign SKILL.md | github.com/superdesigndev/superdesign-skill | Reference skill including reviewer loop + canvas-to-code bridge. | MIT. |
| Anthropic `design-critique` SKILL.md | anthropics/knowledge-work-plugins | Trigger phrases + rubric + output template. | Apache-2.0. |
| `aiuxplayground.com/prompts/polish-frontend-ui` | website | Polish-pass critique prompt. | Site ToS. |
| UICrit dataset paper | arxiv.org/html/2407.08850v3 | Research rubric for multi-modal UI critique with bounding boxes + ratings. Good basis for UI-Max's own eval set. | CC-BY on paper (verify dataset licence). |
| `kemiljk/ai-output-judgement` rubric | marketplace listing | Six-axis (semantics / tokens / layout / motion / states / product fit) output judge. | Check repo. |

---

## D. Design tokens / DSL projects — signal vs noise

Signal (keep):
- **Style Dictionary v5** (`style-dictionary/style-dictionary`) — reference transformer; stable DTCG 2025.10 support.
- **Tokens Studio for Figma** (`tokens-studio/figma-plugin`) — most used Figma-side editor; two-way sync with Figma Variables (recent and risky if enabled mid-project — it can overwrite values).
- **W3C Design Tokens Community Group spec** (`design-tokens/community-group`) — authoritative file format.
- **Tailwind v4 `@theme` + CSS variables** — current Tailwind native theming model; most AI code should target this rather than extending `tailwind.config.js`.
- **tweakcn** — practical theme editor that emits CSS vars + components for shadcn projects.
- **Terrazzo** — second DTCG reference implementation; useful cross-check.

Noise (skim, don't depend on):
- A long tail of "token managers" selling Figma→code pipelines that are really thin wrappers over Style Dictionary. Safe to ignore unless they add real value (e.g., Zeroheight for docs, Supernova for governance).
- `@soybeanjs/cva` and similar near-name-collision packages — not the canonical `class-variance-authority`.

Pairings worth knowing:
- `class-variance-authority` + `tailwind-merge` + `clsx` — de-facto trio every shadcn-shaped component uses.
- `tailwind-variants` — alternative, more opinionated, type-safe variant API. Commonly seen in HeroUI codebases.

---

## E. "Install first" shortlist (5–8)

1. **shadcn MCP** — the AI will reach for shadcn components constantly; give it the official MCP from day one. Install: `pnpm dlx shadcn@latest mcp init --client claude-code`.
2. **Anthropic `design-critique` skill** — first-party critique loop; use it as the output QA stage. Install: `/plugin marketplace add anthropics/knowledge-work-plugins`.
3. **`superdesign` skill** — the closest existing "AI product designer" in skill form; good baseline to beat/extend. Install: `/plugin install superdesign@claude-plugins-official`.
4. **Deque Axe MCP + `@axe-core/playwright`** — accessibility gate the AI can self-check against before it declares a task done.
5. **Style Dictionary v5** — makes design-token work round-trippable; necessary groundwork before UI-Max can "continuously improve" tokens.
6. **Figma Dev Mode MCP (if the user has Dev seats)** or **Framelink MCP for Figma** (if not) — turns design artefacts into first-class agent input.
7. **tweakcn (local clone)** — fast theme-iteration loop; its exports slot into shadcn projects cleanly.
8. **`educlopez/ui-craft` or `squizai/CC_skillz_marketplace`** — pick one community UI-quality plugin as a second opinion alongside Anthropic's design-critique. Ui-craft is the better-reviewed anti-slop option.

Optional readings (not installs) for the agent's prompt library:
- v0 leaked system prompt, screenshot-to-code backend prompts, bolt.new prompt source, Refactoring UI heuristics (via gnurio skill), UICrit paper rubric.

---

## F. Open questions / things to confirm before building further

1. **Target framework scope.** Is UI-Max Next.js + Tailwind + shadcn only (matches v0/Lovable/bolt and most skills), or multi-framework (Vue/Svelte/Solid)? The skill ecosystem bends hard toward React/Tailwind/shadcn.
2. **Figma seats available?** Official Figma Dev Mode MCP needs a Dev seat; without one, Framelink is the fallback but weaker. UI-Max's design-ingestion strategy depends on this.
3. **How "continuous" is continuous improvement?** Does UI-Max run evals on every generation (needs UICrit-style rubric + axe + visual-diff baselines), or only on request? That shapes whether to prioritize Chromatic/Percy integration early.
4. **Licensing posture.** v0 leaked prompts are unofficial copies with no licence. OK to *study* but not to redistribute inside UI-Max. Confirm policy.
5. **Design-token source of truth.** Figma-first (Tokens Studio → Style Dictionary) vs code-first (`@theme` in CSS → optional Figma export)? Pick one before writing skills, otherwise UI-Max will fight itself.
6. **Theme bias.** Does UI-Max need to default to Lady Glow brand colors (`brand-gold`, `brand-dark`, `brand-cream`) when generating internal UI? Worth deciding before importing third-party registries that ship their own palettes.
7. **Which community marketplace to trust as a crawl index?** `claudemarketplaces.com`, `claudskills.com`, `skills.sh`, `openskillindex.com` — all unofficial. `anthropics/skills` is the authoritative starting point; the rest should be mined for ideas, not mirrored wholesale.
8. **Star counts and recency.** Most figures above come from third-party aggregators; before the first install, re-check the GitHub repo directly.

---

### Methodology notes
- All searches used WebSearch standard mode; no extended queries were needed.
- No installs performed. No files touched outside this scratchpad.
- Where a date is older than 2026, I either flagged it or excluded the source.
