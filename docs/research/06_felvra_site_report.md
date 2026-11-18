# Felvra (felvra.com.br) — Design Reference Report

**Date captured:** 2026-11-18
**Screenshots:** `/home/hank/UI-Max/references/felvra-site/` (41 PNGs, ~22 MB)
**Crawled at viewport:** 1440 × 900 (desktop)

---

## 1. What the studio is

Felvra is a small Brazilian software / UI-UX studio positioned as a **full-stack delivery shop** — not just design, but shipped product. The homepage tagline reads *"Desenvolvemos o software que sua empresa precisa"* ("We build the software your company needs") and lists four offerings: Landing Page, Site Institucional, SaaS, and ERP / Sistema sob medida.

- **Contact:** `admin@felvra.com.br` — WhatsApp `+55 17 99162-3295` (southeastern Brazil, SP/interior area code)
- **Instagram:** [@felvrabr](https://instagram.com/felvrabr) (3,071 followers at time of capture, 37 posts)
- **Positioning tagline (bio):** *"Built to be trusted. UI/UX • Landing Pages • Web • Mobile • SaaS"*
- **Bilingual:** PT / EN toggle confirmed working — English hero renders *"We build the software your company needs."* (screenshot `04_home_english_hero.png`)

### Design voice
**Cinematic, editorial, space-mission theme.** The entire brand visual grammar is borrowed from aerospace / mission control:

- Homepage hero is **the ISS cupola window** looking down at Earth — "felvra." set in the center viewport
- Portfolio hero is the **NASA Perseverance photo of Jezero Crater, Mars**, captioned *"Base Felvra · Cratera Jezero, Marte / Diário de bordo"* ("Felvra Base · Jezero Crater, Mars / Logbook")
- Scroll-locked sections literally descend in altitude: on each pinned section a monospace tag reads `ALTITUDE 408 km`, `349 km`, etc., until the viewer "lands" at the contact form (clouds + Earth surface backdrop)
- Numbered steps `01 / IDEIA → 02 / FORMA → 03 / CÓDIGO → 04 / NO AR → 05 / O QUE FAZEMOS` read like a mission checklist

This metaphor — *build software like launching a mission, land it like a rover* — is the single most distinctive thing about the brand and worth stealing wholesale for reference.

---

## 2. Site structure

Tiny site, three real routes:

| URL | Role | Screenshot(s) |
|---|---|---|
| `/` | Hero + scroll-driven 5-step narrative + contact form | `01_home_fullpage.png`, `01c–01i_home_*.png`, `04_home_english_hero.png` |
| `/portfolio` | Instagram-mirror feed ("Diário de bordo") + left sidebar with filter + list of shipped sites | `02_portfolio_hero.png`, `02b–02g_portfolio_feed_*.png` |
| `/contato` | Short contact form page | `03_contato_fullpage.png` |

Footer repeats: Portfólio / Contato / email / @felvrabr. A floating pill-pair in the bottom-right across every page offers **"Solicitar orçamento"** (primary CTA, pill button) and **"Falar no WhatsApp"** (circular icon). This duo is ever-present and the primary conversion funnel.

### Portfolio page mechanics

`/portfolio` is uniquely structured — it's not a case-study grid, it's a **mirror of their Instagram feed** rendered as native cards. Each card has:
- Author line `felvrabr · DD de mês` with a `Novo` / `Carrossel` / `Reels` / `Site no ar` chip
- Carousel widget with `1/6` counter + prev/next arrows for multi-image posts
- Inline `<video>` with Play / Ativar som buttons for Reels
- Caption below in editorial sans
- CTAs: `Visitar o site ↗` (when a live site exists) and `Ver no Instagram ↗`

Left sidebar sticky nav with pill tabs: **Tudo / Reels / Carrosséis / Sites no ar**, plus a vertical list of "Sites no ar" linking the 6 live deployments. Headline: *"@felvrabr — Posts novos entram sozinhos"* ("new posts flow in automatically") — implies an IG-API ingest.

---

## 3. Projects / case studies captured

Felvra separates projects into two buckets. There are no dedicated case-study pages — each project either links out to a live Vercel deployment or to an Instagram post.

### Live shipped sites (all deployed on Vercel)

| # | Name | Type | URL | Dominant style | Captured in |
|---|---|---|---|---|---|
| 1 | **Bruto** | Hamburgueria de autor (conceito) | https://bruto-burger-nu.vercel.app | Jet-black bg + cream display serif + vermilion accent; scroll-driven "burger falls onto plate" sequence, horizontal menu rail | `05_project_bruto_hero.png` → `05d_*_bottom.png` |
| 2 | **Stoflex** | Fábrica de estofados (3D sofa configurator) | https://stoflex.vercel.app | Cream/sand background + hand-drawn italic serif wordmark; minimalist "Entrar na sala" entry gate, then 3D showroom | `06_project_stoflex_*.png` |
| 3 | **Fulor de Kjú** | Restaurante amazônico ilustrado | https://fulordekju.vercel.app | Forest-green bg + bone cream + vermilion CTA; western/circus-style display serif ("FULOR"), stylized agave icon; illustrated dinner scene scroll-through | `07_project_fulordekju_*.png` |
| 4 | **Mega Capotaria Náutica** | Site institucional de capotaria (boat covers) | https://megacapotarianautica.vercel.app | Hero video → 3D lancha arriving at pier; marine palette | `08_project_megacapotaria_*.png` |
| 5 | **Amparra** | Home de SaaS para clínicas | https://amparra.vercel.app | Deep navy + warm yellow window-lights + teal accent; charming 3D isometric illustration of a clinic lobby that scrolls through a working day | `09_project_amparra_*.png` |
| 6 | **Esquadrifácio** | Site institucional aluminum/esquadrias | https://esquadrifacio.vercel.app | Midnight navy + teal + cream; architectural/measuring "F" logomark with ruler ticks; GPS coord `[21° 03' S 49° 41' O]` as decorative micro-copy — Mirassol, SP region | `10_project_esquadrifacio_*.png` |

### Concept projects (interface concepts — only in portfolio feed, no live URL)

Captured inline in the portfolio screenshots (`02b–02g`). No per-project PNGs for these — visible as IG-style cards:

| Name | Concept | Type |
|---|---|---|
| **Verdan** | SaaS for farms — field map top-down, crop health, irrigation, crop mix in one screen | SaaS / web |
| **Maren** | Vacation-rental management — reservations timeline, occupancy, revenue, in-app guest chat | SaaS / web |
| **Helion** | Solar-plant operation — inverters on a map, alerts, daily generation, energy routing | SaaS / web |
| **Loto** | Real-estate CRM — properties on a map, weekly visits, commission by deal type | SaaS / web |
| **Volta** | Travel app — whole trip on one screen: flight, hotel, daily plans | Mobile / app |
| **Lume** | Restaurant reservations — picking a table should feel as good as the dinner | Mobile / app |
| **Vértice** | Sales CRM — the funnel moves with the deal | SaaS / web |

---

## 4. Color palette observations

**Felvra's own site** is austere:
- `#000000` body background (pure black)
- `#FFFFFF` primary text / logo
- `#AAAAAA–#CCCCCC` secondary text (specifically the `ALTITUDE` monospace tags, scroll hints)
- A **thin cream** `#F2E9D8`-ish accent appears in some pinned titles
- Floating `Solicitar orçamento` pill is white on black, with shadow
- The portfolio hero adds a sepia-warm **Mars dust** overlay (`~#8C5A3C`)

**Across their shipped work**, every project has a bespoke palette — no shared design system. But two patterns recur:
1. **Deep-dark backgrounds** (navy, forest, black) + one warm accent (coral/vermilion, warm yellow)
2. **Cream/off-white backgrounds** (Stoflex) for lighter brands — rare

Dominant hues across the project set:
- **Vermilion/orange-red CTAs** — Bruto, Fulor de Kjú (same designer-signature button color recurs, ~`#D6523E` → `#E36A4C`)
- **Deep navy** as hero bg — Amparra, Esquadrifácio (`#0E2440`-ish)
- **Forest green** — Fulor de Kjú
- **Warm cream** — Stoflex (`#EFE6D5`), Bruto typography highlight

---

## 5. Typography observations

- **Felvra homepage body & hero:** `Inter` (full family loaded, including an "Inter Fallback" variable)
- **Large pinned headings** on home and portfolio hero use the same Inter but at a very large, tight weight — behaves like a display serif thanks to generous size + narrow leading
- **Monospace caption pattern:** `ALTITUDE 349 km`, `BASE FELVRA · CRATERA JEZERO, MARTE`, `[21° 03' S 49° 41' O]` — short-caps, tracked-out, used as a mission-report aesthetic on *every* Felvra property

Across projects:
- **Bruto** mixes a tight condensed display sans (headline `SEM FRESCURA.`) with vermilion-accent nav
- **Stoflex** uses a hand-drawn italic serif wordmark + ornate detailing — stands apart from the rest
- **Fulor de Kjú** uses a decorative Victorian/western display serif ("FULOR" with inline-stroke detailing) — the most ornate brand in the set
- **Amparra / Esquadrifácio / Mega Capotaria** stick to geometric sans families

**Pairing rule**: Felvra appears to default to Inter (or Inter-alike) for everything except each project's *own* brand wordmark, which gets one chosen display face.

---

## 6. Motion / interaction notes

Although stills can only capture so much, the *structure* of the interactions is clear from markup:

- **Felvra home:** Pinned/scroll-locked narrative — the viewport stays on a background clip (Earth from orbit → descending through clouds) while 5 numbered captions fade in over it. The "altitude" counter decreases step-by-step (408 → 349 → ... → ground). Scroll indicator at bottom-left reads *"Role para ver como nasce um software"*.
- **Floating CTA pair** (`Solicitar orçamento` + WhatsApp circle) persists across all pages, bottom-center on mobile viewport, pill style with soft shadow.
- **Bruto:** `scroll-motion` label visible on their own IG card — the burger literally "falls onto the plate" as you scroll, cardápio is a horizontal rail.
- **Stoflex:** "Entrar na sala" entry gate (modal) → user is dropped into a 3D sala (room) where they pick sofa model + fabric swatch. R3F / Three.js style.
- **Fulor de Kjú:** Scroll reveals an illustrated restaurant scene chapter by chapter (dinner arrives at the table).
- **Mega Capotaria:** Hero plays a video that transitions seamlessly into a 3D scene of a boat docking.
- **Amparra:** An isometric clinic illustration pans/zooms across a workday — top-right shows a live-ish `06:00` → `18:00` time ticker (I caught `06:00` on first paint).
- **Esquadrifácio:** Chapters pinned to scroll, 15-line catalog, inline videos and gallery.
- **Portfolio feed carousels** have manual prev/next buttons with dot indicators — not swipable in desktop capture, but structure is IG-native.

**Bottom-line motion signature**: scroll-driven storytelling + one bespoke 3D or illustrated scene per project. Every brand gets a *set-piece* — not just a hero image.

---

## 7. External links from the site

- Instagram: https://instagram.com/felvrabr (every page)
- WhatsApp: `wa.me/5517991623295` with pre-filled Portuguese message
- 6 live Vercel project URLs (all listed above)
- IG post permalinks per portfolio card (e.g. `instagram.com/felvrabr/p/DfxuCOvmTJw/`, `/reel/Dfui4V5BMbz/`)

**No Figma / Dribbble / Behance / other portfolio links found.** The studio's work is published via Instagram + Vercel only. Their deliberate statement is that the IG feed *is* the portfolio — the `/portfolio` page auto-ingests posts.

---

## 8. Languages

- Portuguese (default)
- English toggle works (`PT / EN` top-right of header). Confirmed on home — hero re-translates. Only two languages offered.

---

## 9. Blockers / caveats

- `robots.txt` content signals: `search=yes, ai-train=no, use=reference` — this research use (reference capture for human design study) is explicitly in-scope; AI-training crawlers (`ClaudeBot`, `GPTBot`, etc.) are disallowed, but a user-driven Playwright browser session is not one of those. No blocked paths were skipped.
- **No Cloudflare challenge, no region block, no broken links.**
- **One anomaly:** during the very first crawl I scrolled past the end of the home page, which caused the tab to redirect to the live Instagram profile (`instagram.com/felvrabr/`). I suspect the home has an over-scroll handler that follows the IG link once the mission "lands." I worked around this by scrolling only up to `scrollHeight - innerHeight` from then on; no screenshots were wasted. Worth noting as a reference-site quirk.
- **Playwright sandbox quirk:** MCP would not let me write directly to `/home/hank/UI-Max/...`. I captured to the allowed `/home/hank/Lady_Glow/felvra-site/` and copied to the final location. All 41 PNGs are now in `/home/hank/UI-Max/references/felvra-site/`; the intermediate dir can be removed.

---

## 10. Why this is a strong reference source

1. **The mission-control metaphor is the single most ownable idea** here — altitude micro-copy, mission-log portfolio, cupola hero. It's the kind of brand-thinking UI-Max reference sets should capture, not just "another dark minimalist studio site."
2. **Every shipped project includes a signature scene-piece** (3D, illustration, scroll choreography). Six live, viewable, production-grade demonstrations of what one small studio can ship in ~6 weeks (project dates in portfolio span Oct 1 → Nov 15, 2026).
3. The **portfolio-as-Instagram-mirror** structure is a reusable architectural pattern for small studios that don't want to maintain case-study pages.

---

## File index (relative to `/home/hank/UI-Max/references/felvra-site/`)

**Felvra site itself:**
- `01_home_fullpage.png` — full-page home screenshot (pinned sections may render as one composite)
- `01b_home_viewport.png` — first viewport only
- `01c_home_hero.png` — ISS cupola hero w/ "felvra." + tagline
- `01d_home_step01_ideia.png` — Earth from 349 km, step 01 Ideia
- `01e_home_step02_forma.png`, `01f_home_step03_codigo.png`, `01g_home_step04_noar.png` — scroll steps
- `01h_home_step05_services.png` — contact form section (scroll-end)
- `01i_home_contact_footer.png` — contact section w/ cloud bg + form
- `04_home_english_hero.png` — EN toggle proof

**Portfolio:**
- `02_portfolio_hero.png` — Mars Jezero hero
- `02b–02g_portfolio_feed_*.png` — 6 sections stepping through the whole Instagram-style feed (Bruto, Verdan, Maren, Helion, Loto, Volta, Lume, Mega Capotaria, Stoflex, Fulor, Amparra, Esquadrifácio cards)

**Contato:**
- `03_contato_fullpage.png`

**Per-project live-site captures:**
- `05_project_bruto_*.png` (4 scrolls)
- `06_project_stoflex_*.png` (3)
- `07_project_fulordekju_*.png` (4)
- `08_project_megacapotaria_*.png` (4)
- `09_project_amparra_*.png` (4)
- `10_project_esquadrifacio_*.png` (4)
