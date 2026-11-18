# Felvra (@felvrabr) Instagram UI Scrape - Report

## Account summary
- Handle: `@felvrabr` — Felvra | UI/UX
- Followers: ~4,154  |  Following: 3  |  Posts: 37
- Bio: "Built to be trusted. UI/UX - Landing Pages - Web - Mobile - SaaS. For new projects: admin@felvra.com.br"
- Website in bio: **https://felvra.com.br** (public, no login)
- Brand mark: a pair of inverted diamond/rhombus glyphs; wordmark "FELVRA" with a stylized A.

## What was accessible without login
- The profile page itself renders in the DOM: avatar, bio, follower count, website, Story highlight thumbnails ("Landing pages", "UI & UX"), and the **first 12 posts** of the grid (3x4 preview tiles with alt text, hrefs, and thumbnail CDN URLs).
- Individual post / reel pages: the first post view renders the media and caption behind a "Sign up / Log in" modal dialog. The modal is dismissable visually but the content behind is partially covered; captions and dates still readable. The "More posts from felvrabr" grid under each post is also rendered.
- Thumbnail CDN URLs (scontent.cdninstagram.com) are **public signed URLs** — downloadable with curl without any auth, bypassing the login wall entirely. Signatures appear to be short-lived; refetch may require re-extracting fresh URLs from the page.
- OpenGraph metadata (`og:image`, `og:description`) is exposed and gives clean per-post cover + like/comment count + caption.
- **"Show more posts from felvrabr"** button at the bottom of the grid — clicking it (and scrolling) does NOT load more posts; account forces login for anything beyond the first 12.

## Blockers encountered
- **Shared browser instance**: the parallel agent working on `code.xr` is using the same Playwright browser session. When my tool calls were split across messages, the other agent's navigations frequently landed between my `navigate` and `take_screenshot`, so the screenshot captured code.xr content, not felvrabr. Mitigation: bundle `navigate` + `evaluate` + `take_screenshot` in a single assistant message (sequential-in-turn). This was reliable.
- **Login modal** blocks all post detail views after the first click-through. Captured one screenshot as evidence of the wall (`02_loginwall_morePosts.png`). No region block or rate-limit was hit in this session.
- **Signed CDN URLs** rotate per page load — if curl returns "URL signature mismatch" just re-extract.

## Files captured (16 total, in `/home/hank/UI-Max/references/felvrabr/`)

### Full-page browser screenshots (PNG, 1280 wide)
1. `01_profile.png` — Clean profile page: avatar, bio, website, Story highlights, 12-tile grid showing Mega Capotaria Náutica, Fulor de Kjú, Vinora Vineyard OS (x2), Só Fogo burger (x2), Bruto Burger house, Verdan Farm OS (x2), Maren resort (x2), Helion solar. Best overview of the brand's visual language: dark/earthy palette (olive green, cream, oxblood), editorial serif ("Mega", "Fulor"), "DASHBOARD CONCEPT / LANDING PAGE CONCEPT" captions, and the consistent "FELVRA" wordmark + "UI DESIGN - UI MOTION / BUILT TO BE TRUSTED" footer treatment.
2. `02_loginwall_morePosts.png` — Evidence of the Instagram login-wall modal ("Never miss a post from felvrabr") laid over a reel detail view, plus the full "More posts" 3x3 grid underneath.
3. `03_post_vinora_vineyard_os.png` — Carousel post detail for Vinora Vineyard OS (dark green vineyard dashboard mockup on iPad, dot-pager visible, caption "Click the link in the bio to request a quote!"). Shows the Instagram post-detail layout + modal composition.
4. `04_post_bruto_burger.png` — Carousel post detail for Bruto Burger house (dark cinematic "SEM FRESCURA" plate hero shot). Same post-page UI treatment as above.

### Clean CDN post thumbnails (JPG, 640-wide, no login overlay)
Each one is the first slide / cover of that post in production quality:

| # | File | Post URL | UI pattern |
|---|------|----------|-----------|
| 05 | `05_reel_DfXkf0FhMo8_sofogo_meme.jpg` | /reel/DfXkf0FhMo8/ | Só Fogo meme/poster card, editorial sans headline |
| 06 | `06_reel_DfaGZiohW9K_sofogo_poster.jpg` | /reel/DfaGZiohW9K/ | Só Fogo brand poster, bold display type |
| 07 | `07_reel_Df11SNlBqyY_mega_capotaria.jpg` | /reel/Df11SNlBqyY/ | **Mega Capotaria Náutica** - cream/black landing page hero with italic serif "Feito sob medida para o seu barco" |
| 08 | `08_post_Df11OjZFT5G_vinora_vineyard.jpg` | /p/Df11OjZFT5G/ | **Vinora Vineyard OS dashboard** - iPad mockup, olive green, satellite vineyard map + harvest forecast bar chart + varietal mix donut + recent messages panel |
| 09 | `09_reel_Dfz3pTBByuS_sofogo_laptop.jpg` | /reel/Dfz3pTBByuS/ | Só Fogo landing page on laptop over burger hero photo |
| 10 | `10_reel_DfzNi0Dh5nQ_sofogo_carne_pao.jpg` | /reel/DfzNi0Dh5nQ/ | Só Fogo "CARNE E PÃO" poster hero |
| 11 | `11_post_DfxuCOvmTJw_bruto_burger.jpg` | /p/DfxuCOvmTJw/ | Bruto Burger house hero (dark cinematic plate) |
| 12 | `12_reel_Dfui4V5BMbz_verdan_farm_map.jpg` | /reel/Dfui4V5BMbz/ | Verdan Farm OS - satellite farm map UI with field overlay pills (Fields / Health / Irrigation / Messages / Insights sidebar) |
| 13 | `13_post_DfuhN08lTWN_verdan_farm_dash.jpg` | /p/DfuhN08lTWN/ | **Verdan Farm OS dashboard** - iPad, olive green, farm-overview + pivot status + crop mix donut + 12-month harvest-forecast bars + recent messages |
| 14 | `14_reel_Dfr9S5yhlvX_maren_resort.jpg` | /reel/Dfr9S5yhlvX/ | Maren resort reservations - tablet UI with photo hero + reservation timeline bars (coral/mint accents) |
| 15 | `15_post_Dfr4RMBlaPH_maren_resort_dash.jpg` | /p/Dfr4RMBlaPH/ | Maren resort full-width UI — "MAREN / RESORT - RESERVAS" lockup, calendar tiles, timeline Gantt-style reservation bars |
| 16 | `16_reel_DfpCOjIB1Rb_helion_solar.jpg` | /reel/DfpCOjIB1Rb/ | **Helion solar** - iPad over solar-panel field photograph; dark glass sidebar (Overview/Alerts/Arrays/Crews/Messages/Insights), inverter telemetry chips (C-07 1.18 MW, A-04 1.21 MW, etc.), Energy Mix radial + Generation bar chart |

## Felvra's visual/UI style - summary for UI-Max reference
- **Palette**: earthy & cinematic. Core trio = deep olive/forest green, warm cream, off-black. Accent oxblood red and muted coral. Photography-heavy backgrounds with a matte brand overlay.
- **Typography**: large editorial italic serif for brand/product names (Mega, Fulor), clean geometric sans for body + dashboard chrome. Big tracked-out display wordmarks fading behind the mockup ("VINORA", "VERDAN") as a negative-space signature layer.
- **Dashboard pattern (recurring)**: left rail icons + rounded chip buttons; top search bar; hero-left card (map / satellite photo / overview chart) + right-column stat-pair cards; donut gauge + bar chart row at bottom; "Recent Messages" panel pinned bottom-right. Nearly every dashboard is presented inside an iPad mockup, slightly rotated, on a monochrome photo backdrop that matches the industry (vineyard, farm, solar field).
- **Consistent footer lockup on every shot**: `UI DESIGN - UI MOTION / BUILT TO BE TRUSTED` bottom-right; `FELVRA` + "DASHBOARD CONCEPT" / "LANDING PAGE CONCEPT" top.
- **Caption pattern**: short Portuguese CTA ("Clica no link da bio, e solicite seu orcamento!").

## Alternative sources if IG tightens further
- **Website**: `https://felvra.com.br` — publicly accessible single-scroll landing site with sections 01-05 (Ideia -> Forma -> Codigo -> No ar). Links to **`/portfolio`** (case studies) and `/contato`; a PT/EN language toggle, WhatsApp CTA, and an Instagram link back to @felvrabr. The portfolio page is the strongest public source for larger-resolution project case studies — WebFetch confirmed the site resolves without auth.
- **Other handles**: not searched during this task. If IG tightens, try the same handle (`felvrabr`) on TikTok / YouTube / Threads / Behance / Dribbble; the account is Brazilian and the bio email domain (`felvra.com.br`) suggests Behance/Dribbble presence is plausible but unverified.
- **Instagram embed** (`/embed/` suffix): tried — Instagram still served the full page with login modal rather than a clean embed card.

## Working method that beat the shared-browser race
Within a single assistant message, calls run sequentially before any other agent's call lands. So the reliable pattern was:
```
navigate(https://www.instagram.com/felvrabr/...)
evaluate(... grab og:image / grid links ...)
take_screenshot(fullPage=true -> .playwright-mcp/...)
```
all in one tool-use block, saved to `/home/hank/Lady_Glow/.playwright-mcp/` (Playwright MCP root constraint), then copied via `cp` to `/home/hank/UI-Max/references/felvrabr/`. For bulk clean thumbnails, extracting the CDN signed URLs and curl-downloading them was both faster and avoided the login modal entirely.
