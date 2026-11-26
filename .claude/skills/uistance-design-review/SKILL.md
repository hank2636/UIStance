---
name: uistance-design-review
description: Review a UI (screenshot, HTML source, live URL, or Figma frame) against three rubrics — anti-AI-slop, Refactoring UI heuristics, and accessibility. Returns specific, prioritized fixes with code or spec snippets. Use when asked to critique, review, score, audit, or polish a UI. Don't use for brand strategy or copywriting.
---

# uistance:design-review

Review a UI against three stacked rubrics and return prioritized, specific fixes — never "it looks nice" or "consider improving spacing". Every finding names what's wrong, why it reads as AI-generated or careless, and the exact one-line or one-token fix.

## When to use

Invoke when the user asks for any of: review, critique, audit, polish, "does this look OK", "what's wrong with", "make this not look AI", "accessibility check", "design review". Also run automatically before declaring any new UI component or page "done" in the same session.

Do NOT use for: brand naming, product copy, information architecture, or technical code review unrelated to presentation. Those are separate tasks.

## Inputs accepted

Pick whichever the user provides. If multiple are available, prefer live URL > HTML source > screenshot > Figma.

1. **Screenshot** (PNG/JPG, with an attached `<image>` or saved file path) — render the subject's bounding box at ≥1200px wide; crop out browser chrome.
2. **Live URL** — fetch at three viewports (375 / 768 / 1280) via Playwright. Wait for fonts and images; scroll once to trigger lazy loads.
3. **HTML source** (file path or snippet) — render in a headless browser before reviewing. Don't review from text alone — color contrast, overflow, and real line-wrapping need pixels.
4. **Figma frame** (URL or selection) — read via Figma MCP if available; otherwise ask for a screenshot.

Never review from a description. "The user said it has a hero and a Bento grid" is not enough. Get pixels.

## The three rubrics (in order)

### Rubric A — Anti-AI-slop (10 checks)

Spots the tells that mark a UI as LLM-generated. Score each 0 (fail) or 1 (pass). A UI with ≥7 passes clears this rubric.

| # | Check | Fail signal | Fix |
|---|-------|-------------|-----|
| A1 | Headline copy is specific, not generic | "Welcome to our platform", "Streamline your workflow", "Powerful features" | Rewrite with concrete product verb + concrete object |
| A2 | Button labels are verbs, not confirmations | "Submit action", "Confirm selection", "Proceed to next step" | `Save` / `Delete` / `Add column` — one or two words |
| A3 | Empty-state copy is natural, not formal | "No items have been added to this list yet" | "沒有項目" / "Nothing here yet" |
| A4 | Error copy is specific, not reassuring | "Something went wrong. Please try again." | "Email 格式不正確" / "Payment declined — check CVV" |
| A5 | No decorative emoji in UI chrome | Emoji in nav items, section headings, button labels | Remove. Keep emoji only if it's a category icon that's part of the design system |
| A6 | Icons are from one family, not mixed | Emoji + Material + Lucide in the same page | Pick one icon library; stick to it |
| A7 | Spacing uses 2–3 scale values, not 10 | Random 7px, 13px, 23px paddings | Collapse to 4/8/12/16/24/32 or Tailwind scale |
| A8 | Color accent is one, not three | Gradient purple-blue + green CTA + red destructive + yellow "new" tag | One brand accent + semantic status colors only |
| A9 | Headings follow a scale, not a spread | H1 42px, H2 28px, H3 26px, H4 24px (flat ladder) | Modular scale 1.25 or 1.333 — e.g. 48/32/24/18/14 |
| A10 | Copy respects Taiwan Mandarin punctuation if zh-TW | 美式逗號 `,` 或空格分隔中文；中英文之間沒半形空白 | 用全形「，。！？」；中英文間加半形空白 |
| A11 | Dropdowns have ≥7 states + keyboard support designed | 只做了「開」「關」；focus-visible、selected ✓、disabled、loading、empty、hover vs focused 任一缺席 | 清單見 showcase `#dropdowns`；至少補上 focus-visible、selected ✓、item-focused、disabled 四個 |

### Rubric B — Refactoring UI (10 heuristics)

Steve Schoger and Adam Wathan's book, reduced. Each either passes clearly or fails with a specific fix.

| # | Heuristic | What to check | Example fix |
|---|-----------|---------------|------------|
| B1 | Start with features, not layout | Does each component serve a clear user action? | If a Card has "Lorem ipsum" or placeholder — rework the spec first |
| B2 | Hierarchy via size AND weight AND color | Does the user know what matters at 2m viewing distance? | Primary 600 weight + accent color; secondary 400 weight + mute color |
| B3 | Emphasize by de-emphasizing | Primary wins by letting everything else fade | Soften muted text to 50-60% ink; borders to 12-15% |
| B4 | Labels are the worst way to show structure | Replace labels with grouping, color, position | Replace "Status:" with a status pill in a fixed column |
| B5 | Font size is a design decision, not a default | 16px body is one answer, not the only answer | Dashboard: 13-14px. Editorial: 17-19px. Marketing hero: 72-128px |
| B6 | Color — use HSL / OKLCH, not hex | Define hue once, vary L and S | Use Radix 12-step or Tailwind v4 OKLCH |
| B7 | Depth = shadow + offset + blur stack | Single shadow is amateur | Stack 2-3 shadows: close/tight + mid + ambient |
| B8 | Images don't need borders | Photos own their edges | Remove border on thumbnails; add border only on broken-image placeholders |
| B9 | Use fewer borders | Replace 1px line with spacing + bg change | Group items by whitespace, not divider lines |
| B10 | Supercharge the defaults | Button has 10 states beyond `:hover` | Add `:focus-visible` ring, `:disabled` state, loading spinner slot |

### Rubric C — Accessibility floor (6 non-negotiables)

Run axe-core if available; these are the ones that LLMs ship broken most often.

| # | Check | How to verify | Fix |
|---|-------|---------------|-----|
| C1 | Text contrast ≥ 4.5:1 (body) / 3:1 (large) | axe-core, or spot-check with https://whocanuse.com | Darken text or lighten bg until compliant |
| C2 | Every interactive element has visible focus | Tab through; look for ring | `:focus-visible { outline: 2px solid; outline-offset: 2px; }` |
| C3 | Form inputs have `<label>` or aria-label | HTML inspect | Add `<label for="id">` or `aria-label="..."` |
| C4 | Images have alt text, decorative ones have `alt=""` | HTML inspect | Add `alt` describing content, or empty for decorative |
| C5 | Touch targets ≥ 44x44 on mobile | Inspect at 375px viewport | Pad small icon buttons; don't rely on hit area outside visible bounds |
| C6 | Respects `prefers-reduced-motion` | Enable system setting; verify animations pause | Wrap transitions in `@media (prefers-reduced-motion: no-preference)` |

## Output format

Return exactly this structure. No preamble, no closing summary.

```markdown
# Design review — <subject identifier>

**Scored at:** <viewport, e.g. 1280 desktop> · **Rubric:** A/B/C
**Overall:** <PASS | NEEDS WORK | FAIL> — <1-sentence verdict>

## 🔴 Must fix (<n>)

1. **<rubric id>: <what's wrong>**
   - Where: <selector / x,y / line number>
   - Why it reads as <AI-slop | sloppy | inaccessible>: <1 sentence>
   - Fix:
     ```css
     /* or whatever language */
     <exact code or value>
     ```

## 🟡 Should fix (<n>)

<same structure, lower severity>

## 🟢 Nice to have (<n>)

<same structure, polish items>

## What's right (<n>)

- <1-line celebrations of what the agent got correct — keeps this from being purely negative>

## Deferred

- <items that need more info, out of scope, or waiting on product decisions>
```

Report only findings you can defend with a pixel-location, selector, or token value. If a finding is "feels off" with no anchor, drop it.

## House rules

1. **No vague praise or vague criticism.** "Great spacing" and "spacing could be better" are both failures. Give the px value and the fix.
2. **Fix snippets must be copy-paste ready.** CSS declarations, Tailwind class strings, hex/OKLCH values — not prose.
3. **Rubric C is a hard gate.** Any C failure blocks "PASS" regardless of A/B scores.
4. **A ≥ 7 passes AND B ≥ 7 passes AND C = 6/6** → PASS. Anything else → NEEDS WORK or FAIL.
5. **Review once, deliver once.** Don't negotiate with the user mid-review. If they push back, re-run on the updated subject.
6. **Never invent context.** If a button is partially obscured in the screenshot, say "truncated — cannot judge" instead of guessing.
7. **Taiwan Mandarin first for zh projects.** 全形標點、中英文間距、不用「您」等 AI 常用敬語。

## Example review (abbreviated)

> **Subject:** User's login form at `/app/login`, screenshot at 1280px desktop.
>
> **Overall:** NEEDS WORK — 4 must-fix accessibility and slop issues.
>
> ## 🔴 Must fix (4)
>
> 1. **A1: Headline copy is generic — "Welcome back! Please sign in to continue."**
>    - Where: `<h1>` at the top of form
>    - Why it reads as AI: "Welcome back" + "please" + "continue" is the LLM trifecta
>    - Fix: `<h1>登入</h1>` — one word is fine for a form the user just navigated to
>
> 2. **C1: Email placeholder contrast 2.8:1 — fails AA.**
>    - Where: `input[type=email]::placeholder`, `#9AA0A6` on `#FFFFFF`
>    - Fix: `color: #606367` (contrast 6.1:1)
>
> 3. **C2: Primary button has no focus ring.**
>    - Where: `.btn-primary`
>    - Fix:
>      ```css
>      .btn-primary:focus-visible {
>        outline: 2px solid currentColor;
>        outline-offset: 2px;
>      }
>      ```
>
> 4. **B3: Secondary "Forgot password?" link and primary button are same visual weight.**
>    - Why: both are full-opacity brand color
>    - Fix: link uses `color: var(--ink-mute)` with underline on hover; primary stays saturated
>
> ## What's right (2)
>
> - Form stacks cleanly, labels above inputs (not placeholder-as-label).
> - Submit button at full width is correct for a single-focus form.

## Notes for non-Claude agents

This SKILL.md's rubrics and output format are self-contained. Strip the `---` frontmatter and paste the rest as a system prompt for GPT-5 / Gemini / Cursor. It works unchanged. The only Claude-specific hook is that Claude Code auto-loads this when the user types trigger phrases listed in the frontmatter `description`.
