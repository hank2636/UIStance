# UI-Max Research — UI Styles, Component Styles, and Color Schemes (2025–2026)

> Audience: AI coding agents (Claude Code, Cursor, GPT, Gemini) picking a UI direction for a new build.
> Scope: Multi-framework (React / Vue / Svelte / Solid), not shadcn/Tailwind-locked.
> Every URL below is a live reference. Entries marked `?` are weakly sourced and the user should verify.

---

## Section 1 — UI design styles / aesthetics

Each style: EN + ZH name, 2–3 line description, key visual traits, 3+ reference URLs, example brands.

---

### 1.1 Flat Design 2.0 / 扁平設計 2.0

The polished successor to 2013-era flat. Keeps the flatness (no gradients-for-gradients-sake, no skeuomorphic shadows) but adds subtle elevation, soft shadows, and generous whitespace. Current default for most SaaS and dashboards.

- Traits: solid flat fills, 1–2px borders, subtle drop shadows only to signal "clickable", semantic color coding, no bevels.
- References:
  - https://stripe.com
  - https://notion.so
  - https://airbnb.com
  - https://slack.com
- Example brands: Stripe, Slack, Notion, Airbnb, Uber, Google Material (pre-M3).

---

### 1.2 Neumorphism / Soft UI / 新擬態 (柔性 UI)

Monochromatic surfaces that look embossed/debossed via paired inner + outer shadows. Peaked 2020; today used sparingly (toggles, calculators, kids/fintech apps). Accessibility contrast is the main drawback.

- Traits: same background tone as the element, one light inner shadow + one dark inner shadow, pastel palette, ultra-soft corners.
- References:
  - https://neumorphism.io (generator)
  - https://dribbble.com/tags/neumorphism
  - https://codepen.io/collection/XzWvEz (classic examples)
  - https://uiverse.io/elements?tag=neumorphism
- Example brands: concept work on Dribbble; rarely shipped at scale. Alexander Plyuto's calculator concept is the origin reference.

---

### 1.3 Glassmorphism / 玻璃擬態

Frosted translucent panels over colorful/mesh backgrounds. The original 2021 heavy-blur version is largely out; a restrained 2025–2026 revival uses it on nav bars, cards, and CTAs only, with solid-background text panels. Apple's Liquid Glass (iOS/macOS 26, see 1.21) is the big mainstream push.

- Traits: `backdrop-filter: blur(...)`, 1px inset light border, saturation boost, colorful backdrop (usually aurora/mesh gradient), moderate transparency (10–25% background alpha).
- References:
  - https://ui.glass/generator/ (Figma-based generator)
  - https://glassmorphism.com
  - https://css.glass
  - https://hype4.academy/tools/glassmorphism-generator
- Example brands: Apple (Liquid Glass), Microsoft (Fluent 2 Acrylic/Mica), Dribbble concept work, T.RICKS (Webflow showcase, needs re-check).

---

### 1.4 Claymorphism / 黏土擬態

Soft 3D "clay" shapes with inner shadows and large outer drop shadows over a pastel canvas. Playful, friendly. Niche in 2025: onboarding, kids apps, fintech with a friendly face, 3D landing pages built in Spline/Blender.

- Traits: two inner shadows (dark + light), large outer drop shadow, pastel palette (purple/mint/peach), soft Nunito-style type, often paired with 3D illustrations.
- References:
  - https://clay.supply (Blender/3D clay illustrations)
  - https://www.setproduct.com/blog/claymorphism-design-guide
  - https://speckyboy.com/claymorphism-css
  - https://dribbble.com/tags/claymorphism
- Example brands: Hype4 Studio concepts, Glassmorphism-successor tooling pages.

---

### 1.5 Brutalism / Neo-Brutalism / 新粗野主義

Deliberate "anti-design": black borders, hard-offset shadows (no blur), raw sans-serifs, unmodulated primary colors, intentional ugliness. Peaked 2022–2024; still a steady presence for indie brands, portfolios, Web3. Some famous examples (Gumroad) have reportedly moved on — verify.

- Traits: 2–4px solid black borders, flat shadows at 4px x 4px (zero blur), unmodulated yellow/pink/cyan, grid-breaking layouts, pixelated or Inter-Display type.
- References:
  - https://gumroad.com (needs verification per recent sources)
  - https://neobrutalism.dev (Tailwind kit)
  - https://brutalistwebsites.com (gallery)
  - https://retroui.shadcn.io (neo-brutalist shadcn alternative)
  - https://www.awwwards.com/websites/brutalism/
- Example brands: Gumroad (historic), Figma's brand marketing moments, Vercel OSS, many indie SaaS.

---

### 1.6 Bento Grid / Bento UI / 便當盒網格

Modular, asymmetric tile layouts borrowed from Apple's 2022 marketing. The most-adopted layout trend of 2024–2026. Each tile shows one feature with a visual; different sizes signal importance.

- Traits: `grid-template-areas` or CSS Grid with asymmetric spans, soft 16–24px rounded corners, feature-per-tile narrative, mixed media (3D, image, chart) across tiles, light stroke borders.
- References:
  - https://bentogrids.com (dedicated gallery)
  - https://onepagelove.com/tag/bento
  - https://www.lapa.ninja/category/bento-grid/
  - https://www.saasframe.io/patterns/bento-grid
  - https://apple.com (feature pages)
- Example brands: Apple, Linear, Vercel, Framer, Supabase, Raycast, countless 2024–2026 SaaS landing pages.

---

### 1.7 Swiss / International Typographic Style / 瑞士 / 國際主義排版風格

Strict grid, left-aligned sans-serif hierarchy, photography over illustration, flag-left ragged right, numbered sections, red + black + white accent discipline. The granddaddy of modern product design.

- Traits: Akzidenz-Grotesk/Helvetica/Univers/Inter, 12-column strict grid, flush-left text, oversized section numbers, limited palette (often 1 accent).
- References:
  - https://swiss-in-css.vercel.app (Jon Yablonski CSS homage)
  - https://braun-consumer.com (brand archive)
  - https://www.vitsoe.com
  - https://massimovignelli.com (archive)
- Example brands: Vitsoe, Braun, Vignelli work, Apple's early print, Massimo Vignelli's NYC subway signage.

---

### 1.8 Editorial / Magazine-Style / 編輯風 / 雜誌風

Long-form content first: oversized serif headlines, drop caps, pull quotes, multi-column flows, generous line-height, asymmetric layouts. Very current for AI brands (Anthropic, Perplexity) and agencies.

- Traits: display serif (GT Sectra, Freight, Tiempos, Canela, PP Editorial), wide line-heights (1.5–1.7), 60–75ch measure, drop caps, inline footnotes, 2–3 column grid on desktop.
- References:
  - https://www.cereal-magazine.com
  - https://www.newyorker.com
  - https://www.theatlantic.com
  - https://www.aidesigner.ai/references/websites/editorial-websites
  - https://speckyboy.com/modern-magazine-web-layouts.md
- Example brands: The New Yorker, Cereal, Hodinkee, The Verge, Wired, Anthropic marketing.

---

### 1.9 Minimalism / Nothing-Style / 極簡主義 / Nothing 風

Monochrome, dot-matrix typography, extreme whitespace, hidden navigation, "less is more" taken past the usual limit. The Nothing (phone brand) aesthetic — black + white + red/orange accent, dot grid everywhere — is a specific subgenre.

- Traits: single-color palette, hairline strokes, dot-matrix/pixel display fonts (Nothing uses custom Nothing Dot), 8px baseline grid, oversized whitespace margins.
- References:
  - https://nothing.tech
  - https://www.teenage.engineering
  - https://www.rafsimons.com
  - https://a24films.com
- Example brands: Nothing, Teenage Engineering, A24, Raf Simons, many Japanese brands (MUJI).

---

### 1.10 Retro / Y2K / Vaporwave / 復古 / Y2K / 蒸氣波

Metallic chrome, lens flares, gradient blurs, pixelated icons, VHS/CRT scanlines, pastel-purple + cyan + magenta gradients. Fashion and music sites love it; nostalgic for 1998–2004.

- Traits: Comic Sans or pixel display fonts, chrome 3D type, mesh gradients (purple/pink/cyan), scanline overlays, keychain charms, early-2000s photography.
- References:
  - https://y2k.aesthetic.directory
  - https://vaporwave-example.vercel.app (example)
  - https://trickle.so/tools/90s-website-builder
  - https://webflow.com/blog/y2k-aesthetic (with example list)
  - https://aesthetic.vercel.app (various aesthetic showcases) ?
- Example brands: Diesel Y2K, Balenciaga web tests, many fashion-week microsites, Rave by Steve Lacy.

---

### 1.11 Skeuomorphism (Modern Revival) / 擬物化設計（現代復興）

Not the 2008 iOS leather stitching — the 2024+ revival uses tactile 3D materials in micro-interactions and buttons, often via WebGL/Three.js. See also Apple's Liquid Glass as a "digital material" flavor.

- Traits: physically-modeled materials (glass, metal, fabric), light-reactive surfaces, realistic physics on gestures, often WebGL powered.
- References:
  - https://skeuomorphic.co (archive gallery) ?
  - https://www.apple.com/ios/ios-26-preview/ (Liquid Glass)
  - https://basement.studio (showcase site)
  - https://www.yankodesign.com/2025/06/apple-liquid-glass-hands-on/
- Example brands: Apple visionOS/iOS 26, Rive examples, Spline community.

---

### 1.12 Dark Mode / OLED-First / 深色模式 / OLED 優先

Shipping dark first and retrofitting light later. On OLED, true black (#000) saves battery but blurs edges; the practical choice is near-black (#0a0a0a–#111). Linear, Vercel, Supabase, Raycast all default dark.

- Traits: #0a0a0a canvas (not pure black), 1px light-opacity borders (`rgba(255,255,255,0.08)`), reduced saturation on accents, subtle color temperature shifts in surfaces, status colors carry semantic weight.
- References:
  - https://linear.app
  - https://vercel.com
  - https://supabase.com
  - https://raycast.com
  - https://www.arc.net
- Example brands: Linear, Vercel, Supabase, Raycast, Arc, Perplexity (optional), GitHub Dark.

---

### 1.13 Cyber / Futuristic / HUD / 賽博 / 未來 / HUD 風

Data-dense sci-fi overlays: corner brackets, scanlines, neon grids, monospace labels, ASCII diagrams. Common in Web3/AI startups for a "serious engineering" tone.

- Traits: monospace type (Berkeley Mono, JetBrains Mono, IBM Plex Mono), green/cyan/amber on near-black, grid overlays, glitch effects, animated terminal output, fake radar/HUD elements.
- References:
  - https://arcade.ai ?
  - https://rhino.industries
  - https://cognosys.ai ?
  - https://cursor.com (code editor marketing)
  - https://e2b.dev
- Example brands: Cursor, E2B, Replicate, many AI/ML infra brands.

---

### 1.14 Hand-Drawn / Sketch / Doodle / 手繪 / 塗鴉風

SVG-pen illustrations, wobbly borders, handwriting fonts, children's book energy. Often paired with Comic Neue or Caveat/Kalam. Big for education, creative tools, and friendly SaaS onboarding.

- Traits: SVG stroke-dasharray squiggle borders, handwritten fonts (Caveat, Kalam, Patrick Hand), paper-grain backgrounds, intentionally imperfect illustrations.
- References:
  - https://excalidraw.com
  - https://www.tldraw.com
  - https://roughjs.com / https://roughnotation.com
  - https://99designs.com/inspiration/websites/hand-drawn
  - https://www.artmodeste.com ?
- Example brands: Excalidraw, tldraw, Rough Notation, Mailchimp (historic), Tumblr.

---

### 1.15 Organic / Blobby / 有機 / 泡泡風

Flowing SVG blobs, soft asymmetric shapes, animated gradients, biomorphic forms. Common for wellness, beauty, food brands.

- Traits: SVG `<path>` blobs with animated morph, pastel mesh gradients, soft serif display fonts (Fraunces, Recoleta), rounded-corner-heavy UI.
- References:
  - https://www.blobmaker.app
  - https://haikei.app (generator)
  - https://getwaves.io
  - https://bite.ooo ?
  - https://www.feastables.com
- Example brands: Headspace, Oatly, Feastables, Partake Foods, many DTC wellness brands.

---

### 1.16 3D / Spatial UI / visionOS-inspired / 3D / 空間 UI / visionOS 風

Depth, layered glass, z-axis separation, volumetric cards, 3D icons. Pioneered by Apple visionOS/Liquid Glass; percolating into web as "floating card" layouts and WebGL hero sections.

- Traits: z-axis ornaments (toolbars floating ahead of cards), glass materials that adapt to backdrop, 60fps 3D avatars/icons (Spline/Three.js), semibold body text (vs regular on 2D), no light/dark toggle — glass adapts.
- References:
  - https://developer.apple.com/design/human-interface-guidelines/spatial-layout
  - https://developer.apple.com/videos/play/wwdc2024/10086/ (Design great visionOS apps)
  - https://spline.design (community showcase)
  - https://igloo.inc (3D web)
  - https://basement.studio
- Example brands: Apple visionOS, Igloo, Spline, many Awwwards SOTD winners in 2025–2026.

---

### 1.17 Dashboard / Data-Dense / Linear-Style / 儀表板 / 密集資料風

Keyboard-first, 13–14px base type (not 16px), tabular numerals, muted grids, dark-mode-first, status colors doing semantic work, almost no decorative color. The "quiet chrome" look dominant in dev tools.

- Traits: tabular-nums (`font-variant-numeric: tabular-nums`), 1px muted gridlines, right-aligned numeric columns, dense tables, cmdk palette, keyboard shortcuts visible, Inter/Geist type.
- References:
  - https://linear.app
  - https://vercel.com/dashboard
  - https://posthog.com
  - https://supabase.com
  - https://plausible.io
  - https://stripe.com/dashboard
- Example brands: Linear, Vercel, Stripe, Supabase, PostHog, Plausible, Tremor Blocks.

---

### 1.18 AI-Native / AI 原生風 (Anthropic / Perplexity / Claude)

Warm cream canvas, editorial serif display + humanist sans body, content-first (very little chrome), muted accent, generous line-height, long-form prose respected. A reaction to the sterile black-and-white of 2020-era SaaS.

- Traits: warm off-white canvas (`#F5F0E8`-ish for Anthropic, `#FBFAF4` for Claude), custom serif display (Anthropic Serif, Tiempos), custom sans body (Anthropic Sans, Styrene/pplxSans), single muted accent (Anthropic coral `#DA7756`, Perplexity teal/cyan), few decorative elements.
- References:
  - https://www.anthropic.com
  - https://claude.ai
  - https://www.perplexity.ai
  - https://openai.com (adjacent neutral/editorial take)
  - https://www.inflection.ai ?
- Example brands: Anthropic, Claude.ai, Perplexity, Inflection, Runway, Manus — the convergence is real enough that Creative Bloq ran an article about it.

---

### 1.19 Awwwards-Style Motion-Heavy / 獎項級互動動態風

Full-page WebGL, scroll-choreographed sequences, custom cursors, delayed reveal transitions, horizontal scroll sections, very long but intentional load times. Agency/portfolio territory.

- Traits: GSAP ScrollTrigger + Lenis smooth scroll + WebGL (Three.js/OGL), custom cursor, splitting-text animations, heavy use of `clip-path` reveals, mix-blend-mode.
- References:
  - https://www.awwwards.com/sites_of_the_day/
  - https://lusion.co
  - https://basement.studio
  - https://makemepulse.com
  - https://noomoagency.com
  - https://exoape.com
- Example brands: Lusion, Basement, Makemepulse, Noomo, Exo Ape, Resn (Squarespace Foundations was SOTD Sep 2026).

---

### 1.20 Apple HIG — Liquid Glass (iOS/macOS/visionOS 26, 2025+) / 蘋果液態玻璃風

Announced at WWDC 2025. A "digital material" that behaves like physical glass — refracts background, picks up light, morphs on scroll. Tab bars shrink when scrolling. Glass adapts automatically to light/dark surfaces.

- Traits: translucent material with real-time refraction, controls that morph as content changes, lock-screen clock that adapts to wallpaper, Liquid Glass sliders/popovers, no fixed light/dark variants.
- References:
  - https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
  - https://developer.apple.com/design/human-interface-guidelines (updated for 26-series)
  - https://www.apple.com/ios/ios-26-preview/
  - https://www.macrumors.com/2025/11/06/apple-liquid-glass-design-gallery/
  - https://acorn.firefox.com/latest/mobile/patterns/i-os-26-and-liquid-glass-w2oH48nk
- Example apps featured by Apple: AllTrails, Carrot Weather, Fantastical, Kroger, SketchPro, Trello, Le Monde.

---

### 1.21 Material 3 Expressive (Google, 2025+) / 材料設計 3 表現力版

Announced May 2025 at The Android Show: I/O Edition. An update (not a successor) to Material You. Richer colors, bolder shapes, more motion variety. Default on Android 16 and Wear OS 6.

- Traits: richer primary/secondary/tertiary tones, dynamic color from wallpaper (inherited from You), Wear OS round-display centering, larger reactive touch targets, bolder motion curves.
- References:
  - https://m3.material.io
  - https://blog.google/products/android/material-3-expressive-android-wearos-launch/
  - https://androidauthority.com/material-design-expressive-google-io-3545058/
  - https://supercharge.design/blog/material-3-expressive
- Example brands: Google Workspace mobile apps, Android system apps, Wear OS watch faces.

---

### 1.22 Fluent 2 (Microsoft) / Fluent 2 微軟設計系統

Microsoft's single unified language across Windows 11, Microsoft 365, Teams, Xbox, web. Combines Acrylic (strong blur), Mica (subtle background sampling), reveal highlight, depth-of-field. The enterprise take on glass.

- Traits: Mica background (samples desktop color), Acrylic panes (frosted glass), reveal highlight (border glows under cursor), rounded corners (8px), Segoe UI Variable.
- References:
  - https://fluent2.microsoft.design
  - https://react.fluentui.dev
  - https://learn.microsoft.com/en-us/windows/apps/design/
  - https://developer.microsoft.com/en-us/fluentui
- Example brands: Windows 11 shell, Microsoft 365, Teams, Edge, Xbox UI, Visual Studio.

---

### 1.23 Bonus — Emerging Trends to Watch (2026)

- **AI-assisted "generative UI"**: pages that reshape based on user intent (early examples: Claude Artifacts, v0.dev, Vercel's AI UI SDK).
- **Zero-chrome / content-is-UI**: Arc Max, ChatGPT Atlas, Vercel's minimal nav — treating content as the interface.
- **Warm neutrals replacing pure gray**: Anthropic cream, Notion beige — pure gray is reading as sterile in 2026.
- **Physical material textures returning**: paper, cardboard, felt, risograph grain — a reaction to pure digital flatness.

---

## Section 2 — Component Style Variations

For each component, list visual variations seen in the wild with 1–2 reference URLs each.

---

### 2.1 Buttons

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Filled / Solid** | Default call-to-action, solid background. | https://ui.shadcn.com/docs/components/button |
| **Outline / Ghost outline** | Transparent bg, 1px border. | https://ui.shadcn.com/docs/components/button |
| **Ghost** | No border, no bg, hover-reveals bg. Used for toolbar actions. | https://ui.shadcn.com/docs/components/button |
| **Soft / Tonal** | Low-opacity brand-color bg, full-opacity text. Material 3 default. | https://m3.material.io/components/buttons |
| **Gradient** | Multi-stop gradient fill. Common on landing hero CTAs. | https://magicui.design/docs/components/shiny-button |
| **3D / Pressed** | Thick bottom offset that collapses on click. | https://neobrutalism.dev/components/button |
| **Neumorphic** | Dual-shadow embossed. | https://neumorphism.io |
| **Brutalist / Hard-shadow** | 4px offset solid shadow, bold border. | https://retroui.shadcn.io |
| **Shiny / Glow** | Animated conic-gradient border. | https://magicui.design/docs/components/shiny-button |
| **Icon-only square/circle** | Tool-bar style. | https://react.fluentui.dev |
| **Pill / Capsule** | Fully rounded. iOS style. | https://developer.apple.com/design/human-interface-guidelines/buttons |

---

### 2.2 Cards

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Bordered flat** | 1px border, no shadow. shadcn default. | https://ui.shadcn.com/docs/components/card |
| **Elevated** | Shadow, no border. Material default. | https://m3.material.io/components/cards |
| **Glass** | Backdrop-blur over colorful bg. | https://ui.glass |
| **Bento tile** | Asymmetric grid member, mixed-media interior. | https://bentogrids.com |
| **Floating / 3D hover** | Tilts on mousemove. | https://ui.aceternity.com/components/3d-card |
| **Neumorphic** | Soft embossed. | https://neumorphism.io |
| **Brutalist** | Hard shadow, bold border. | https://neobrutalism.dev/components/card |
| **Skeleton grid card** | Loading placeholder shape. | https://ui.shadcn.com/docs/components/skeleton |
| **Interactive hover reveal** | Content changes on hover (gradient, border, cursor glow). | https://magicui.design/docs/components/magic-card |

---

### 2.3 Inputs

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Outlined** | 1px border all around (Fluent/shadcn default). | https://react.fluentui.dev/?path=/docs/components-input |
| **Underlined** | Border-bottom only (Material classic). | https://m3.material.io/components/text-fields |
| **Floating label** | Label slides up when focused/filled. | https://m3.material.io/components/text-fields |
| **Pill** | Fully rounded input (search-focused). | https://heroui.com/docs/components/input |
| **Filled** | Gray tint bg, no visible border. Material filled variant. | https://m3.material.io/components/text-fields |
| **Search with cmdk** | Command-palette style with keyboard shortcut hint. | https://cmdk.paco.me |
| **Combobox / Autocomplete** | Input with inline dropdown. | https://ariakit.org/examples/combobox |
| **OTP input** | Separated digit boxes. | https://input-otp.rodz.dev |

---

### 2.4 Navigation

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Top nav (horizontal)** | Classic logo + links + CTA. | https://vercel.com |
| **Sidebar** | Vertical, collapsible. | https://ui.shadcn.com/docs/components/sidebar |
| **Bottom tab bar** | Mobile iOS/Android. | https://developer.apple.com/design/human-interface-guidelines/tab-bars |
| **Hamburger / drawer** | Hidden behind icon. | https://ui.shadcn.com/docs/components/sheet |
| **Command palette (⌘K)** | Spotlight-style search for actions. | https://cmdk.paco.me |
| **Bottom sheet** | Slide-up mobile modal-nav. | https://vaul.emilkowal.ski |
| **Floating / pill nav** | Centered, detached from top edge. | https://linear.app |
| **Mega menu** | Full-width dropdown with columns. | https://stripe.com |
| **Breadcrumbs** | Hierarchical trail. | https://ui.shadcn.com/docs/components/breadcrumb |

---

### 2.5 Modals / Dialogs

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Center modal** | Classic middle-of-screen. | https://ui.shadcn.com/docs/components/dialog |
| **Side drawer** | Slides from edge. | https://ui.shadcn.com/docs/components/sheet |
| **Bottom sheet** | Mobile-first slide-up. | https://vaul.emilkowal.ski |
| **Command K palette** | Half-width centered. | https://cmdk.paco.me |
| **Popover** | Floating near trigger. | https://ui.shadcn.com/docs/components/popover |
| **Tooltip** | Small, hover-triggered. | https://ui.shadcn.com/docs/components/tooltip |
| **Alert / Confirmation** | Blocking, destructive actions. | https://ui.shadcn.com/docs/components/alert-dialog |
| **HUD / Overlay** | Non-blocking, full-screen info. | https://developer.apple.com/design/human-interface-guidelines/sheets |

---

### 2.6 Toast / Notifications

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Sonner-style stacked** | Stacked toasts bottom-right, collapse on idle. | https://sonner.emilkowal.ski |
| **Rich with action** | Inline Undo/Dismiss buttons. | https://sonner.emilkowal.ski |
| **Banner** | Full-width top/bottom alert. | https://ui.shadcn.com/docs/components/alert |
| **Dot indicator** | Unobtrusive pulse on icon. | https://react.fluentui.dev |
| **Snackbar** | Material bottom-center. | https://m3.material.io/components/snackbar |

---

### 2.7 Tables

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Dense data table** | 13px, tabular-nums, right-aligned numbers. | https://ui.shadcn.com/docs/components/data-table |
| **Card grid (bento)** | Table-of-cards instead of rows. | https://www.tremor.so/docs/components/tracker |
| **Zebra striping** | Alternating row bg. | https://ui.shadcn.com/docs/components/table |
| **Sticky header + virtualized** | For 1k+ rows. | https://tanstack.com/table/latest |
| **Expandable rows** | Row clicks reveal detail. | https://tanstack.com/table |
| **Stripe-style financial** | Muted gridlines, tabular figures, right-aligned $. | https://stripe.com/docs |

---

### 2.8 Charts (one-line distinction each)

- **Recharts** — https://recharts.org — SVG, componentized, MIT, the practical React default for dashboards.
- **Tremor** — https://www.tremor.so — opinionated dashboard components (built on Recharts) with KPI cards + tables.
- **Nivo** — https://nivo.rocks — 30+ chart types, SSR + Canvas variants, strong theming.
- **visx** — https://airbnb.io/visx/ — low-level D3 primitives for React; max control, max build work.
- **Apache ECharts** — https://echarts.apache.org — Canvas, scales to 100k+ points with progressive rendering.
- **Observable Plot** — https://observablehq.com/plot/ — grammar-of-graphics for exploration; concise but weak React SSR story.
- **D3** — https://d3js.org — the underlying toolkit most others build on; raw power, steep learning.
- **Chart.js** — https://chartjs.org — Canvas-based, framework-agnostic, simple API.
- **Plotly.js** — https://plotly.com/javascript/ — scientific/engineering charts with WebGL variants.
- **Apex Charts** — https://apexcharts.com — opinionated modern defaults, framework wrappers for Vue/Svelte.

---

### 2.9 Loading States

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Skeleton** | Gray/shimmer placeholder matching final layout. | https://ui.shadcn.com/docs/components/skeleton |
| **Spinner** | Classic circular rotation. | https://heroui.com/docs/components/spinner |
| **Linear progress** | Top-of-page bar. | https://nprogress.js.org (classic) |
| **Shimmer** | Moving light sweep over skeleton. | https://magicui.design/docs/components/shimmer-button |
| **Dots pulse** | Three bouncing dots (chat/AI responses). | https://ui.shadcn.com |
| **Spinner-in-button** | Button content replaced by loader during submit. | https://ui.shadcn.com/docs/components/button |

---

### 2.10 Empty States

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Illustration + CTA** | Big SVG + copy + button. Dribbble/Shopify Polaris style. | https://polaris.shopify.com/patterns/empty-states |
| **Text-only** | Minimal prose + inline action. Linear/Vercel style. | https://linear.app |
| **Ghost placeholder** | Faded version of the expected content. | https://www.notion.so |
| **Onboarding checklist** | Empty state doubles as "what to do next". | https://supabase.com |

---

### 2.11 Avatars / Badges / Chips / Tags

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Circle photo avatar** | Classic. | https://ui.shadcn.com/docs/components/avatar |
| **Initial-letter avatar** | Colored circle with first letter. | https://ui.shadcn.com |
| **Stacked group avatar** | Overlapping circles with "+N". | https://ui.shadcn.com |
| **Presence dot** | Green/red status dot on avatar edge. | https://react.fluentui.dev |
| **Status badge** | Pill with dot + text. | https://ui.shadcn.com/docs/components/badge |
| **Count badge** | Number on icon (notification). | https://m3.material.io/components/badges |
| **Filter chip** | Rounded pill with X to remove. | https://m3.material.io/components/chips |
| **Tag** | Flat, with optional color. | https://ui.shadcn.com |

---

### 2.12 Lists

| Variation | Description | Reference |
|-----------|-------------|-----------|
| **Row list** | Classic stacked rows with dividers. | https://ui.shadcn.com |
| **Card list** | Each item is a card with shadow. | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables |
| **Bento list** | Mixed-size tile layout. | https://bentogrids.com |
| **Swipeable** | iOS-style reveal on swipe. | https://m3.material.io/components/lists |
| **Drag-reorderable** | dnd-kit style. | https://dndkit.com |
| **Grouped** | Section headers (iOS Settings). | https://developer.apple.com/design/human-interface-guidelines |

---

## Section 3 — Color Palettes / Color Systems

---

### 3.1 Modern Palette Libraries

| Library | What it is | URL |
|---------|------------|-----|
| **Tailwind v4 default** | 50–950 OKLCH-defined scale, CSS-variable native. | https://tailwindcss.com/docs/colors |
| **Radix Colors** | 12-step semantic scale (bg → high-contrast text); each step has a defined purpose. Pairs built for guaranteed contrast. | https://www.radix-ui.com/colors |
| **shadcn themes** | "new-york", "default", "slate", "zinc", "stone", "gray", "neutral" — opinionated neutral-palette presets using HSL/OKLCH tokens. | https://ui.shadcn.com/themes |
| **Open Color** | Open-source scale by yeun, 50–900 steps, 13 hues. | https://yeun.github.io/open-color/ |
| **Material 3 tonal palettes** | Dynamic color generated from a key color — 13 tone stops (0, 10, 20… 100). | https://m3.material.io/styles/color/system/overview |
| **Apple System Colors** | Semantic (systemBlue, systemGray6…) that adapt to light/dark. | https://developer.apple.com/design/human-interface-guidelines/color |
| **Fluent 2 color tokens** | Semantic Fluent neutrals + brand ramps. | https://fluent2.microsoft.design/color |

---

### 3.2 Palette Curation / Discovery Sites

| Site | What it's good for | URL |
|------|-------------------|-----|
| **Coolors** | Fast palette generator, press spacebar to shuffle. | https://coolors.co |
| **Khroma** | AI-trained on your liked hues. | https://khroma.co |
| **Huemint** | AI-generated palettes for brand/design/UI contexts. | https://huemint.com |
| **Color Hunt** | Curated 4-color palette gallery. | https://colorhunt.co |
| **Realtime Colors** | Preview a palette live on a full UI mock. | https://realtimecolors.com |
| **UI Colors** | Generate Tailwind-compatible palette with one brand color. | https://uicolors.app |
| **OKLCH Color Palette Generator** | Oxide-style scale generator in OKLCH. | https://oklch.com |
| **Paletton** | Classic color-wheel harmony generator. | https://paletton.com |
| **Adobe Color** | Industry standard, extracts palette from image. | https://color.adobe.com |

---

### 3.3 Trending Brand Palettes (2025–2026)

Based on reverse-engineered design extractions — verify against official brand kits.

| Brand | Primary approach | Hex (reported) |
|-------|-----------------|----------------|
| **Linear** | Desaturated indigo on near-black | `#5E6AD2` accent, `#222326` bg, `#F4F5F8` text |
| **Vercel** | Black + white; blue only for CTAs | `#000000` / `#FFFFFF` / `#0070F3` |
| **Stripe** | Purple-indigo + deep navy | `#635BFF` / `#0A2540` |
| **Notion** | Warm neutrals + muted hyperlink blue | Off-white canvas + `#0075DE` for actions |
| **Spotify** | Lime green + black | `#1DB954` / `#191414` |
| **Figma** | White + multi-color accents + hard-black CTA | `#000000` CTA, multicolor brand marks |
| **Anthropic** | Warm cream canvas + coral accent | `~#F5F0E8` canvas, `#DA7756` accent (reported) |
| **Perplexity** | Cream canvas + Tropic cyan (marketing) or dark + violet (product) | Conflicting reports — verify |
| **Supabase** | Near-black + emerald | `#1C1C1C` / `#3ECF8E` |
| **Raycast** | Near-black + red accent | `#171717` / `#FF6363` |

---

### 3.4 Color System Theory & References

| Reference | What it teaches | URL |
|-----------|-----------------|-----|
| **Radix 12-step system** | Each step has a job (1=bg, 9=solid, 11=text, 12=high-contrast text). | https://www.radix-ui.com/colors/docs/palette-composition/scales |
| **Material 3 tonal palette** | Algorithmic 13-tone extraction from a key color. | https://m3.material.io/styles/color/system/how-the-system-works |
| **Apple semantic colors** | Named roles (label, systemBackground) adapt by context. | https://developer.apple.com/design/human-interface-guidelines/color#System-colors |
| **Leonardo (Adobe)** | Contrast-target-driven palette generation; APCA support via `wcag3` formula. | https://leonardocolor.io |
| **Lyft ColorBox** | Legacy palette generator; Lyft's internal doc. Low findability in 2026 — check https://colorbox.io (project page) |
| **OKLCH approach** | Perceptually uniform, predictable lightness, better interpolation. | https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl |
| **Harmonizer** | OKLCH + APCA, consistent chroma across hues. | https://harmonizer.evilmartians.io |
| **Huetone** | Chromatic + APCA tooling. | https://huetone.ardov.me |
| **Palettte.app** | Visual palette editor with Lab/Lch. | https://palettte.app |

---

### 3.5 Accessibility / Contrast

- **WCAG 2.1 AA/AAA** — the legal baseline. 4.5:1 for body text, 3:1 for large text. https://www.w3.org/WAI/WCAG21/quickref/
- **APCA (WCAG 3 draft)** — perceptually more accurate; Lc 15 (decorative) → Lc 90 (body text). https://www.myndex.com/APCA/
- **Autocontrast libraries**:
  - `wcag-contrast` — https://github.com/tmcw/wcag-contrast
  - `apca-w3` — https://github.com/Myndex/apca-w3
  - `culori` — https://culorijs.org (perceptual color space math, supports OKLCH)
  - `colorjs.io` — https://colorjs.io (Lea Verou's official Color.js)
- **Tools**:
  - Contrast Grid — https://contrast-grid.eightshapes.com
  - Who Can Use — https://whocanuse.com
  - Accessible Palette — https://accessiblepalette.com

---

## Section 4 — Typography Systems

---

### 4.1 Variable Fonts — Current Favorites (2025–2026)

| Font | Why | Where to get |
|------|-----|--------------|
| **Inter** | The default UI sans. Weight, slant, opt. size axes. | https://rsms.me/inter/ |
| **Geist** | Vercel's house sans + mono; pairs well. | https://vercel.com/font |
| **IBM Plex** | Sans / Serif / Mono — a strong family-pair. | https://www.ibm.com/plex/ |
| **JetBrains Mono** | Favored dev-tool mono. | https://www.jetbrains.com/mono/ |
| **Satoshi** | Free geometric sans from Indian Type Foundry (Fontshare). | https://www.fontshare.com/fonts/satoshi |
| **Söhne** | Klim Type Foundry — paid; used by OpenAI, Vercel marketing. | https://klim.co.nz/retail-fonts/soehne/ |
| **Berkeley Mono** | Favorite among AI/dev tools — paid. | https://berkeleygraphics.com/typefaces/berkeley-mono/ |
| **Switzer** | Clean Swiss-flavored geometric from Fontshare. | https://www.fontshare.com/fonts/switzer |
| **Space Grotesk** | Google Fonts; wide and friendly. | https://fonts.google.com/specimen/Space+Grotesk |
| **Figtree** | Google Fonts; rounded, DTC-friendly. | https://fonts.google.com/specimen/Figtree |
| **Onest** | Modern grotesque, 100–900 variable. | https://github.com/openmaintainer/onest |
| **Instrument Serif / Instrument Sans** | Free display serif + body sans pair. | https://fonts.google.com/specimen/Instrument+Serif |
| **Fraunces** | Expressive variable serif. | https://fonts.google.com/specimen/Fraunces |
| **PP Editorial New / PP Neue Montreal** | Pangram Pangram — editorial classics. | https://pangrampangram.com |
| **Tiempos / Söhne** | Klim — the "AI-brand serif/sans" pair used by Anthropic-adjacent. | https://klim.co.nz |

---

### 4.2 Font Pairing Patterns

| Pattern | Example pair | Who uses it |
|---------|-------------|-------------|
| **Serif display + Sans body** | PP Editorial New + Inter | Editorial sites, Anthropic, Perplexity |
| **All-caps mono label + Sans body** | JetBrains Mono (uppercase labels) + Inter | Linear, Vercel |
| **Mono everything** | Berkeley Mono | Cursor marketing, E2B |
| **Sans display + Serif body** | Geist + Charter | Developer blogs |
| **Variable grotesque only** | Inter display + Inter body (different weights) | Default SaaS |
| **Humanist sans + Serif display** | Figtree + Fraunces | DTC wellness brands |
| **Numeric-first (tabular)** | Inter with `tnum` + mono for IDs | Dashboards (Linear, Stripe) |

---

### 4.3 Fluid Typography / clamp() / Scale Generators

- **Utopia type calculator** — https://utopia.fyi/type/calculator/ — the standard. Produces clamp() scale from min/max viewport + base size + ratio.
- **Utopia clamp calculator** — https://utopia.fyi/clamp/calculator/ — individual fluid tokens.
- **Fluid type-scale.com** — https://fluid-typescale.com (dev Aleksandr) — simpler alt with live preview.
- **Modular Scale** — https://www.modularscale.com (classic, non-fluid but useful for ratio exploration).
- **Min-Max Calculator** — https://min-max-calculator.9elements.com

---

## Section 5 — Motion / Animation

---

### 5.1 Animation Libraries

| Library | Role | URL |
|---------|------|-----|
| **Motion (formerly Framer Motion)** | React/JS declarative animation. `npm i motion`, import from `motion/react`. Default for component/gesture animation. | https://motion.dev |
| **GSAP** | Timelines + ScrollTrigger. MIT-licensed free since Webflow's Nov 2024 acquisition. | https://gsap.com |
| **Lenis** | Smooth scroll (pairs with GSAP ScrollTrigger). | https://github.com/darkroomengineering/lenis |
| **Theatre.js** | Timeline editor; good for choreographed sequences. | https://www.theatrejs.com |
| **View Transitions API** | Native browser page/element transitions. | https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API |
| **Motion One** | Smallest JS animation lib, hardware-accelerated. | https://motion.dev (same team) |
| **AutoAnimate** | Zero-config layout animation. | https://auto-animate.formkit.com |
| **React Spring** | Physics-based spring animation. | https://www.react-spring.dev |
| **Anime.js 4** | Lightweight timeline animation lib (JS-only). | https://animejs.com |
| **Rive** | Interactive state-machine animations (vector + runtime). | https://rive.app |
| **Lottie** | After Effects → JSON vector animation. | https://airbnb.io/lottie |
| **Three.js / R3F** | WebGL. React Three Fiber for React. | https://threejs.org / https://r3f.docs.pmnd.rs |
| **Spline** | 3D design tool with React runtime. | https://spline.design |

---

### 5.2 Motion Principles (common)

- **Ease curves**: `cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint) for exits, `cubic-bezier(0.32, 0.72, 0, 1)` (Apple-ish) for enter.
- **Duration ranges**: UI micro (100–200ms), transitions (250–350ms), choreographed (500–800ms), hero/scroll (1–4s).
- **Choreography**: stagger enter (40–80ms between items), exit faster than enter, no simultaneous conflicting motion.
- **Reduced motion**: always respect `prefers-reduced-motion`.
- References:
  - https://designsystem.digital.gov/components/ (motion guidance)
  - https://m3.material.io/styles/motion/overview
  - https://developer.apple.com/design/human-interface-guidelines/motion

---

### 5.3 Awwwards SOTD Motion-Heavy Examples (2026)

- **Squarespace Foundations** (Resn, Sep 2 2026) — https://www.awwwards.com/sites/squarespace-foundations
- **The state of the gallery** (Majo Puterka, Sep 1 2026)
- **Kononenko Architectural Bureau** (Reksa Andhika, Sep 1 2026)
- **Oimachi** (Aug 2026)
- **Cipher (Magnetism)** (Aug 2026)
- **The Watch (60fps)** (Aug 2026)
- **RISK** by FLOT NOIR (Jul 16 2026)
- **Vectr** by Utsubo (Jul 15 2026)
- **Steven.com** by OFF+BRAND (Jun 12 2026)
- **Vaulk** by LEOLEO (Jun 4 2026)

Studios appearing repeatedly in Awwwards: **Lusion**, **Noomo Agency**, **makemepulse**, **Resn**, **Basement Studio**, **Exo Ape**, **Active Theory**.

---

## Section 6 — Reference Websites by Category

### 6.1 Awards / Inspiration Galleries

- **Awwwards** — https://www.awwwards.com — the industry awards site.
- **SiteInspire** — https://www.siteinspire.com — curated showcase, searchable by style/industry.
- **Lapa Ninja** — https://www.lapa.ninja — landing-page gallery by category.
- **Mobbin** — https://mobbin.com — screenshots of real mobile/web app flows.
- **Godly** — https://godly.website — high-end, trend-forward.
- **SaaS Landing Page** — https://saaslandingpage.com — SaaS-only gallery.
- **Land-book** — https://land-book.com — by industry + style.
- **Httpster** — https://httpster.net — personal-taste gallery from the creators.
- **Dribbble** — https://dribbble.com — shots, not shipped products.
- **Behance** — https://www.behance.net — portfolio-case-study depth.
- **Refero.design** — https://refero.design — Mobbin-alternative with web depth.
- **One Page Love** — https://onepagelove.com — single-page site gallery.
- **SaaSFrame** — https://saasframe.io — 500+ SaaS patterns with Figma files.
- **SaaSUI** — https://saasui.design — real shipped product UI.
- **Page Flows** — https://pageflows.com — recorded user flows.
- **Screenlane** — https://screenlane.com — mobile app screenshots by feature.
- **UI Sources** — https://www.uisources.com — mobile UI flows (freemium).
- **Mindsparkle Mag** — https://mindsparklemag.com — agency/portfolio showcase.
- **AIDesigner** — https://www.aidesigner.ai/references — filterable by style.
- **Refero** — https://refero.design — Mobbin-adjacent.

### 6.2 Component Library Demos

- **shadcn/ui (React)** — https://ui.shadcn.com
- **shadcn-vue** — https://www.shadcn-vue.com
- **shadcn-svelte** — https://www.shadcn-svelte.com
- **shadcn-solid / solidcn** — https://solidcn.pages.dev (port)
- **SolidUI (stefan-karger)** — https://github.com/stefan-karger/solid-ui
- **Aceternity UI** — https://ui.aceternity.com — showpiece animated components.
- **Magic UI** — https://magicui.design — reusable animated building blocks.
- **Origin UI** — https://originui.com — extended shadcn primitives (visual-same).
- **Tremor** — https://www.tremor.so — dashboard blocks.
- **HeroUI (formerly NextUI)** — https://heroui.com
- **Mantine** — https://mantine.dev — 120+ components + 70+ hooks.
- **Chakra UI v3** — https://chakra-ui.com — Panda CSS + Ark UI base.
- **Radix UI** — https://www.radix-ui.com — unstyled React primitives.
- **Base UI (Material UI team)** — https://base-ui.com — unstyled primitives, new project.
- **Ariakit** — https://ariakit.org — unstyled React primitives.
- **React Aria (Adobe)** — https://react-spectrum.adobe.com/react-aria/
- **Park UI (multi-framework)** — https://park-ui.com — React/Vue/Solid/Svelte on Ark UI + Panda.
- **Headless UI** — https://headlessui.com — Tailwind Labs unstyled primitives.
- **Reka UI (Vue)** — https://reka-ui.com — Radix equivalent for Vue.
- **Bits UI (Svelte)** — https://www.bits-ui.com — Radix equivalent for Svelte.
- **Melt UI (Svelte)** — https://www.melt-ui.com — unstyled Svelte builders.
- **Kobalte (Solid)** — https://kobalte.dev — unstyled Solid primitives.
- **corvu (Solid)** — https://corvu.dev — unstyled Solid primitives.
- **Ark UI** — https://ark-ui.com — multi-framework state machines.
- **21st.dev** — https://21st.dev — community component marketplace.
- **React Bits** — https://www.reactbits.dev — animated component collection.
- **Kibo UI** — https://kibo-ui.com — application-level shadcn registry.
- **ReUI** — https://reui.io — shadcn-compatible registry.
- **RetroUI** — https://retroui.shadcn.io — neo-brutalist shadcn alternative.
- **Neobrutalism Components** — https://neobrutalism.dev

### 6.3 Design System Showcases (major orgs)

- **Material 3 (Google)** — https://m3.material.io
- **Material Web** — https://material-web.dev
- **Fluent 2 (Microsoft)** — https://fluent2.microsoft.design + https://react.fluentui.dev
- **Apple HIG** — https://developer.apple.com/design/human-interface-guidelines
- **Carbon (IBM)** — https://carbondesignsystem.com
- **Polaris (Shopify)** — https://polaris.shopify.com
- **Primer (GitHub)** — https://primer.style
- **Spectrum (Adobe)** — https://spectrum.adobe.com
- **Lightning (Salesforce)** — https://www.lightningdesignsystem.com
- **Base Web (Uber)** — https://baseweb.design (maintenance mode as of 2024+)
- **Audi UI** — https://www.audi.com/ci/en.html
- **Atlassian Design** — https://atlassian.design
- **GOV.UK Design System** — https://design-system.service.gov.uk
- **US Web Design System (USWDS)** — https://designsystem.digital.gov
- **Design Systems Gallery** — https://designsystems.surf

### 6.4 Live Apps with Great UI (study targets)

| App | Study this | URL |
|-----|------------|-----|
| **Linear** | Dark-first dashboards, keyboard-first density, cmdk | https://linear.app |
| **Vercel** | Near-monochrome with status-color semantics | https://vercel.com |
| **Stripe** | Dense financial tables, docs, marketing | https://stripe.com |
| **Framer** | Marketing motion + builder UI | https://framer.com |
| **Notion** | Content-first warm neutrals, blocks | https://notion.so |
| **Arc** | Chrome-less browser, color theming | https://arc.net |
| **Raycast** | Command palette as primary UI | https://raycast.com |
| **Anthropic** | Editorial AI aesthetic | https://www.anthropic.com |
| **Claude** | Warm cream chat UI | https://claude.ai |
| **Perplexity** | Hybrid editorial + search UI | https://www.perplexity.ai |
| **Figma** | Design tool UI, canvas | https://figma.com |
| **Replit** | IDE + marketing | https://replit.com |
| **Supabase** | Dev console, dark-first | https://supabase.com |
| **Resend** | Clean dev tool marketing | https://resend.com |
| **Cursor** | AI code editor (cyber-mono marketing) | https://cursor.com |
| **Clerk** | Auth product with excellent docs/marketing | https://clerk.com |
| **PlanetScale** | Dev-tool UI | https://planetscale.com |
| **Pitch** | Presentation app UI | https://pitch.com |
| **Height** | Project management UI | https://height.app |
| **Loops** | Email marketing SaaS | https://loops.so |
| **Dub.co** | Modern link-shortener | https://dub.co |
| **Cal.com** | Scheduling, OSS, shadcn-based | https://cal.com |

---

## Section 7 — Framework-Specific Resources

Each framework: top 3 full-featured component libraries, top 2 "shadcn-equivalent" copy-paste libraries, 1 recommended starter kit.

---

### 7.1 React

**Top 3 full-featured libraries**
1. **Mantine** — https://mantine.dev (120+ components, 70+ hooks, strong docs).
2. **Chakra UI v3** — https://chakra-ui.com (Panda CSS + Ark UI base).
3. **HeroUI** — https://heroui.com (React Aria + Tailwind, polished defaults).

Alternatives: MUI (Material UI) — https://mui.com — the legacy giant; AntD — https://ant.design — strong for CN-market enterprise.

**Top 2 shadcn-equivalent copy-paste**
1. **shadcn/ui** — https://ui.shadcn.com (the original).
2. **Origin UI** — https://originui.com (extends shadcn primitives).

Honorable mentions: Aceternity UI, Magic UI, React Bits, Kibo UI, ReUI, 21st.dev.

**Recommended starter kit**
- **create-t3-app** — https://create.t3.gg (Next.js + Tailwind + tRPC + Prisma + NextAuth) for full-stack typed React.
- Alt: **Next.js SaaS Starter** — https://github.com/nextjs/saas-starter (official)

---

### 7.2 Vue

**Top 3 full-featured libraries**
1. **Nuxt UI (v3, 2025)** — https://ui.nuxt.com (100+ components since merged into free tier).
2. **Vuetify** — https://vuetifyjs.com (Material Design, 100+ components).
3. **Element Plus** — https://element-plus.org (Vue 3 TS, 230k+ weekly downloads).

Alternatives: Quasar (https://quasar.dev, multi-platform), PrimeVue (https://primevue.org), Naive UI (https://www.naiveui.com).

**Top 2 shadcn-equivalent copy-paste**
1. **shadcn-vue** — https://www.shadcn-vue.com (Reka UI + Tailwind).
2. **Park UI (Vue)** — https://park-ui.com (Ark UI + Panda).

**Recommended starter kit**
- **Nuxt** — https://nuxt.com + Nuxt UI (new-nuxt-app with `nuxi init`).
- Alt: **Vitesse** — https://github.com/antfu-collective/vitesse (opinionated Vue starter).

---

### 7.3 Svelte

**Top 3 full-featured libraries**
1. **Skeleton** — https://www.skeleton.dev (Tailwind-based).
2. **Carbon Components Svelte** — https://carbon-components-svelte.onrender.com (IBM Carbon port).
3. **Svelte Material UI (SMUI)** — https://sveltematerialui.com

Alternatives: Flowbite Svelte (https://flowbite-svelte.com), SvelteStrap.

**Top 2 shadcn-equivalent copy-paste**
1. **shadcn-svelte** — https://www.shadcn-svelte.com (Svelte 5 version released).
2. **Melt UI** — https://www.melt-ui.com (unstyled Svelte builders; used as a base).
3. (Bonus) **Bits UI** — https://www.bits-ui.com

**Recommended starter kit**
- **SvelteKit skeleton** — https://kit.svelte.dev (`npm create svelte@latest`).
- Alt: **Create T3 Turbo** w/ SvelteKit variants.

---

### 7.4 Solid

**Top 3 full-featured libraries**
1. **SolidUI (stefan-karger)** — https://github.com/stefan-karger/solid-ui (Kobalte + corvu + Tailwind, copy-paste).
2. **Hope UI** — https://hope-ui.com (early but viable; verify current maintenance).
3. **cui-solid** — https://github.com/cqb325/cui-solid (full component kit).

**Top 2 shadcn-equivalent copy-paste**
1. **solidcn** — https://solidcn.pages.dev (42+ components on Kobalte + corvu).
2. **SolidUI (stefan-karger)** — https://github.com/stefan-karger/solid-ui (same project pulls double duty).

**Recommended starter kit**
- **SolidStart** — https://start.solidjs.com (`npm init solid@latest`).

---

## Section 8 — Quick Decision Matrix

### 8.1 "Which style for which product?"

| Product type | Recommended style | Why |
|--------------|-------------------|-----|
| B2B SaaS dashboard | Dashboard / Linear-style (1.17) | Dense data, keyboard-first, familiar |
| AI product marketing | AI-Native / Editorial (1.18, 1.8) | Warm, content-first, high trust |
| DTC wellness/beauty | Organic / Blobby (1.15) | Soft, approachable |
| Fintech consumer | Flat 2.0 or Claymorphism (1.1, 1.4) | Trust or friendliness |
| Dev tool / infra | Dark + Cyber / HUD (1.12, 1.13) | Serious engineering tone |
| Agency / portfolio | Awwwards motion + Brutalism (1.19, 1.5) | Stand out |
| E-commerce | Editorial + Bento (1.8, 1.6) | Storytelling + feature density |
| Children / education | Hand-drawn / Claymorphism (1.14, 1.4) | Warm, playful |
| Luxury brand | Swiss + Editorial (1.7, 1.8) | Restraint signals quality |
| Gen-Z / music / fashion | Y2K / Vaporwave (1.10) | Cultural match |

### 8.2 "Which color system for which team?"

| Team shape | System | Why |
|-----------|--------|-----|
| Single founder, Tailwind user | Tailwind v4 default | Zero config |
| Design-system team, wants semantic | Radix Colors | 12-step jobs |
| Mobile-first, needs light/dark parity | Apple HIG system colors | Adapts automatically |
| Multi-brand platform | Material 3 tonal | Dynamic from key color |
| Research-driven, APCA-aware | Leonardo or Harmonizer | Contrast targets |
| Want brand palette from an image | Adobe Color / Coolors | Extraction tools |

---

## Section 9 — Notes, Caveats, Verification Flags

- **Entries marked `?`** throughout need verification (brands may have rebranded; some galleries may be stale).
- **Gumroad and Figma** are often cited as neo-brutalism examples but 2026 sources report Gumroad has moved on (verify live).
- **Reverse-engineered design systems** (webdesignhot, open-design.ai, shadcn.io/design/*) for Linear/Perplexity/Anthropic etc. are third-party extractions and conflict with each other — treat as approximate, verify against official brand kits.
- **Hex values for brand palettes** in Section 3.3 come from palette-site extractions; the only authoritative source is the brand's own press kit.
- **Framework library maintenance** fluctuates — Base Web (Uber) is in maintenance mode; Hope UI (Solid) activity should be checked before adopting.
- **"shadcn-equivalent"** means: copy-paste, Tailwind-based, headless-primitive-driven. Not "visually similar to shadcn/ui's default theme" (which is deliberately plain).
- **Apple HIG `systemColors`** semantic names (label, systemBlue, systemBackground, etc.) are the gold standard for native. On web, Radix Colors is the closest analog.
- **APCA vs WCAG 2.x**: WCAG 2.x is still the legal standard (lawsuits, accessibility statutes). APCA is in WCAG 3 draft. Ship WCAG 2.x compliance; use APCA as a guide for perceived contrast.

---

## Section 10 — Starter Showcase Recommendations

If building the HTML showcase and have time to feature only a handful first:

1. **Bento Grid** (1.6) — the dominant 2024–2026 layout; most immediately useful to agents.
2. **AI-Native / Editorial** (1.18) — this is what users are asking for when they say "make it feel like Claude/Anthropic".
3. **Dashboard / Linear-style** (1.17) — B2B SaaS default; shows "serious product" energy.
4. **Apple Liquid Glass** (1.20) — the newest reference material in 2025; agents need primers.
5. **Neo-Brutalism** (1.5) — strongly differentiated, mature kit (neobrutalism.dev, RetroUI).

Pair each style with: 3 reference URLs, example color palette, recommended type pair, and 1–2 component libraries that render that style out of the box. See section mapping above.

---

*Research file compiled 2026-11-18 for UI-Max project.*
*Primary sources: direct web search of 2025–2026 roundups, foundation/brand sites, design-system docs.*
*Gaps / to-verify: see Section 9. User should spot-check live URLs before publishing showcase.*
