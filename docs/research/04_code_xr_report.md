# code.xr Instagram Research Report

**Target:** https://www.instagram.com/code.xr/ (Arastoo, 124K followers, Kashmir/India)
**Date:** 2026-11-18
**Method:** Anonymous Playwright browser, no login
**Output dir:** `/home/hank/UI-Max/references/code.xr/` (17 PNGs, ~9 MB)

---

## What was accessible without login

| Surface | Result |
|---|---|
| Profile page `/code.xr/` | **Fully readable.** Header, bio, highlights, first 12 grid tiles all load. Login modal appears on page load but can be screenshotted around; the full-page screenshot captures the entire 12-tile grid above the fold because the modal only overlays the center column. |
| Individual reel pages `/code.xr/reel/<id>/` | **Partial.** The reel player renders the first frame + the post caption on the right. A "Never miss a post from code.xr" modal pops centred within ~1-3s. Pressing Escape triggers an auto-redirect to another profile (see "Suspicious redirect" below). |
| Reel embed pages `/code.xr/reel/<id>/embed/` | **Best surface.** Shows the reel first frame + caption (partially behind a modal) AND a bonus 9-tile "More posts from code.xr" grid underneath — a second full look at the gallery. Some embed URLs still redirect after a few seconds. |
| Tagged tab, Stories, Highlights | Not attempted — stories/highlights require login; tagged tab was not clicked. |

Bottom line: **the profile grid is wide open** and that is where the most useful UI reference material lives (12 polished thumbnail tiles, each one a self-contained UI mockup for OTP / dashboards / login / sidebar / etc.). The individual reels are gated by modal+redirect but the thumbnail quality on the profile grid is plenty for UI reference.

---

## Suspicious redirect — content provenance

**Finding:** When sitting idle on `/code.xr/reel/<id>/` pages, Instagram repeatedly auto-redirected to `https://www.instagram.com/felvrabr/` (or a specific `/felvrabr/reel/<other-id>/`). One concrete case: `code.xr/reel/DfpIqThzbYt/` redirected to `felvrabr/reel/DfXkf0FhMo8/`.

`@felvrabr` is "Felvra | UI/UX" (4,156 followers, Brazil, website felvra.com.br, admin@felvra.com.br). The grid is a professional UI/UX portfolio — SaaS dashboards, landing pages, mobile app UI, all branded "FELVRA".

This strongly suggests **code.xr is reposting/reuploading UI designs from Felvra** (probably among others). Important if UI-Max wants to credit originals or audit style lineage.

---

## Screenshots captured (17 total)

All paths are under `/home/hank/UI-Max/references/code.xr/`:

| # | Filename | What it shows |
|---|---|---|
| 01 | `01_profile_login_wall.png` | code.xr profile with the login-wall modal overlaying center — evidence of the gate |
| 02 | `02_profile_header_top.png` | Top-of-fold: CodeXr avatar (black circle, pink/gold ring), 124K followers, bio with WhatsApp +91 7006738913, email syedarastoo59@gmail.com, topmate.io/code_xr, plus Sale / Membership / Source Code highlights, plus first row of grid (Animated OTP V2, OTP v5, Payment Checkout) |
| 03 | `03_profile_grid_fullpage.png` | **Best single capture.** Full profile, entire 12-tile grid visible, no modal obstruction. Tiles: Animated OTP Verification V2 / OTP v5 (React+CSS) / Payment Checkout (React+Framer) / Lamp Toggle Login Form / Finance Dashboard Modern UI (Finora) / Dashboard V35 (Nova, purple glassmorphism) / Glassy Menu Navigation (iOS-style glass) / Curved Sidebar UI Component (Lumen) / Dashboard V32 (Ember, dark purple) / Skeuomorphism Dashboard (leather texture) / Dashboard V29 (React+CSS) / Lamp Login V5 (yellow lamp over login form) |
| 04 | `04_redirect_to_felvrabr_evidence.png` | First reel URL auto-redirected to `@felvrabr` profile — evidence of the redirect behavior |
| 05 | `05_reel_redirected_felvra.png` | Same, duplicate during next nav attempt |
| 06 | `06_reel_Dac7xfXzudX.png` | Payment Checkout Animation — reel first frame + caption "Interactive Payment Checkout" (behind modal). Audio: Tame Impala - The Less I Know The Better |
| 07 | `07_reel_DaK6PRHT1f.png` | Another redirect-to-felvra capture |
| 08 | `08_reel_Df2Dqhlz2Xv.png` | Finance Dashboard reel + caption "A stunning and modern finance dashboard UI featuring a clean layout..." (behind modal) |
| 09 | `09_reel_DfzdHj5T56D.png` | Reel page with modal; small file (~59K) |
| 10 | `10_felvrabr_profile_viewport.png` | @felvrabr viewport — redirect landing page |
| 11 | `11_reel_DfuS2Jbzsjt_skeuomorphism.png` | Skeuomorphism Dashboard reel + caption "A stunning and realistic dashboard UI featuring beautiful skeuomorphism design elements..." |
| 12 | `12_reel_DfrtgFyTmOM.png` | Reel page with modal |
| 13 | `13_felvra_reel_DfXkf0FhMo8_redirected.png` | Confirmation that a code.xr reel URL redirected to a specific felvrabr reel |
| 14 | `14_felvrabr_source_profile_fullpage.png` | **Felvra source profile full-page.** 12 tiles: Mega Capotaria Náutica landing / Fulor restaurant landing / Vinora Vineyard OS (green dashboard) / "Só Fogo, Carne e Pão" burger landing (2 tiles) / Bruto Burger house / Verdan Farm OS dashboard (2 tiles) / Maren resort booking / Helion solar dashboard. All branded FELVRA, all Portuguese. Highlights: "Landing pages", "UI & UX" |
| 15 | `15_felvra_embed_test.png` | A Felvra reel in embed form (reached via unexpected redirect while trying topmate) |
| 16 | `16_embed_DbGJsr5TFxN_plus_grid.png` | **High-value embed capture.** OTP Animation V5 reel preview + "More posts from code.xr" showing another 9-tile grid (Animated OTP V2 / Payment Checkout / Lamp Toggle Login Form / Finance Dashboard Modern UI / Dashboard V35 / Glassy Menu Navigation / Curved Sidebar / Dashboard V32 / Skeuomorphism Dashboard). Confirms "Lamp Toggle Login Form" source code is on Topmate. |
| 17 | `17_embed_DY9pE1qzMhv_OTP_V2_caption.png` | OTP Verification reel + caption "Animated OTP Verification V2" (24 weeks old) + same 9-tile grid below |

---

## UI style summary (based on captured tiles)

**code.xr style signature:**
- Bold, poster-style thumbnails with large title text ("Animated OTP Verification V2", "Dashboard V35", etc.) on a dark background with tech-logo accents (React, Framer, CSS).
- Design patterns covered: OTP verification flows, payment checkout, login forms (Lamp Login, Lamp Toggle), finance dashboards (Finora, modern blue UI), analytics dashboards (Nova/Ember in purple glassmorphism), glass menu nav, curved sidebar components, skeuomorphism (leather texture) dashboards.
- Colour palettes: purple glassmorphism, dark-mode neon, warm skeuomorphism, yellow lamp accent.
- Monetisation: "Source code on Topmate" is stamped on tiles; the three highlights ("Sale", "Membership", "Source Code") indicate paid snippet downloads.

**Felvra (likely upstream source) style signature:**
- Mix of landing pages (restaurant, burger, boat capotaria) and full product dashboards (vineyard OS, farm OS, solar OS, resort booking).
- Consistent black/green/red moody palette, serif display typography (Mega, Fulor, Bruto), heavy use of 3D render + real-world photography overlays.
- All branded FELVRA with "Built to be trusted" tagline.

---

## Blockers encountered

1. **Login-wall modal** on all pages (dialog overlay). Cannot be dismissed without triggering a redirect; profile full-page screenshot works around it because the modal only covers the center column.
2. **Auto-redirect** from code.xr reel URLs to @felvrabr (idle timer ~3-5s). Prevents stable browsing of individual code.xr reels anonymously. Workaround: use `/embed/` suffix on reel URLs (some still redirect; others stay).
3. **topmate.io/code_xr** returned HTTP 403 with Cloudflare "Just a moment..." challenge — browser was unable to pass the challenge.
4. **No rate limiting** observed within this 10-minute window (14 distinct Instagram pages loaded successfully).
5. **No geo-block** from this network (WSL2, India-facing account loaded fine).

---

## Alternative sources (bio & cross-platform)

From the code.xr bio page: **only one external link** found — `https://topmate.io/code_xr` (Topmate = Indian creator-monetisation platform, probably sells source-code packs; blocked by CF for us).

Not yet verified (recommended next steps if more references are needed):
- **TikTok:** `@code.xr` not checked (likely exists given reel-style content)
- **YouTube:** not checked
- **Threads:** not checked
- **GitHub:** search for "code.xr" or "syedarastoo" (bio email `syedarastoo59@gmail.com`)
- **Felvra (upstream):** `https://felvra.com.br` — full design studio website; probably the actual UI reference you want if the goal is original, high-quality source material rather than reposts.

---

## Recommendation for UI-Max

- **03_profile_grid_fullpage.png** is the headline capture — 12 polished UI poster tiles in one image, enough to drive style conversations without further fetching.
- **16** and **17** add a second set of thumbnails (same gallery but a fresh render + OTP reel-cover).
- If UI-Max cares about **originals** rather than reposts, prioritise **14_felvrabr_source_profile_fullpage.png** and scraping `felvra.com.br` directly — that studio appears to be the actual source of the dashboard-style aesthetic that code.xr is redistributing.
- Topmate link is a dead end anonymously; would need either a logged-in session or a direct fetch via a non-browser user-agent.

---

*Session ended normally; browser closed. All captures saved to `/home/hank/UI-Max/references/code.xr/`.*
