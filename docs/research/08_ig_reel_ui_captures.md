# UI-Max — Instagram UI Captures Report

Captured first-frame / cover thumbnails for the first ~10 reels of each account. All 40 images saved under `/home/hank/UI-Max/references/<handle>/ui/`.

**Method:** navigated to each public profile with Playwright (no login), harvested the thumbnail CDN URLs from `<img src>` on the grid tiles, and `curl`-ed them with an IG `Referer`. The `/embed/` URL approach was not needed — direct CDN fetch works for all four accounts.

**Format note:** saved as `.png` per task convention; the actual bytes are JPEG (IG's CDN only serves JPEGs for thumbnails). Image viewers (Preview, VSCode, browsers, Pillow, ImageMagick) read them correctly off magic bytes. Dimensions are 360x640 cover crops.

---

## Totals

| Account | Captured | Notes |
|---|---|---|
| code.xr | 10/10 | Mix of real UI screens + React/CSS component "title card" covers |
| felvrabr | 10/10 | Every cover is a tablet/device-mockup of a landing page or dashboard concept |
| thearseniodev | 10/10 | Selfie-with-device + full-frame landing shots with color-swatch overlays |
| ui.iliasmiah000 | 10/10 | Every cover is a full desktop dashboard screen from one product (Wayline fleet SaaS) |
| **Total** | **40/40** | |

---

## @code.xr (10/10)

| File | Post URL | UI shown |
|---|---|---|
| 01_DY9pE1qzMhv.png | https://www.instagram.com/code.xr/reel/DY9pE1qzMhv/ | Title card — "Animated OTP Verification V2" (React + Framer Motion), no UI yet |
| 02_DbGJsr5TFxN.png | https://www.instagram.com/code.xr/reel/DbGJsr5TFxN/ | Title card — "OTP v5 NEW FEATURE" React + CSS3 logo lockup |
| 03_Dac7xfXzudX.png | https://www.instagram.com/code.xr/reel/Dac7xfXzudX/ | Browser-window title card — "PAYMENT CHECKOUT" built with React + Framer |
| 04_DaK6PRHT1f_.png | https://www.instagram.com/code.xr/reel/DaK6PRHT1f_/ | Browser-window title card — "LAMP TOGGLE LOGIN FORM" React + Framer |
| 05_Df2Dqhlz2Xv.png | https://www.instagram.com/code.xr/reel/Df2Dqhlz2Xv/ | Full "Finora" finance dashboard UI — sidebar nav, 4 KPI tiles (Balance/Income/Expenses/Savings), Income-vs-Expenses bar chart, Expense Breakdown donut, Recent Transactions list, Upgrade-to-Pro CTA |
| 06_DfzdHj5T56D.png | https://www.instagram.com/code.xr/reel/DfzdHj5T56D/ | Full "Nova" ecommerce admin dashboard — sidebar, greeting header, 4 KPI tiles, Sales Overview line chart, Top Products list; glassmorphism light theme |
| 07_DfyxaGyThls.png | https://www.instagram.com/code.xr/reel/DfyxaGyThls/ | "Glassy Menu Navigation" — three stacked pill navigation components (Dashboard/Users/Analytics/Settings variants) on blue gradient |
| 08_Dfw4gEmz87N.png | https://www.instagram.com/code.xr/reel/Dfw4gEmz87N/ | "Curved Sidebar UI Component" — Lumen app, premium glass sidebar with profile card, nested menu (Bookings/Upcoming/Calendar/History/Services/Profile/Memberships/Earnings/Share&Grow/Analytics), notice card, Settings/Log out |
| 09_DfwyYB6TGO2.png | https://www.instagram.com/code.xr/reel/DfwyYB6TGO2/ | "Ember" ecommerce admin dashboard — purple glassmorphism, sidebar, KPI tiles, Sales Overview line chart, Visitors bar chart, Conversion Rate card |
| 10_DfuS2Jbzsjt.png | https://www.instagram.com/code.xr/reel/DfuS2Jbzsjt/ | Skeuomorphism dashboard — tactile wooden/leather "Welcome Back" admin UI, physical knob control, embossed KPI tiles |

---

## @felvrabr (10/10)

Every cover is "FELVRA" project branding + a device-mockup of the actual UI concept.

| File | Post URL | UI shown |
|---|---|---|
| 01_DfXkf0FhMo8.png | https://www.instagram.com/felvrabr/reel/DfXkf0FhMo8/ | "Mega Capotaria Náutica" — landing page hero in browser mockup, lakeside photo with serif headline "Feito sob medida para o seu barco" |
| 02_DfaGZiohW9K.png | https://www.instagram.com/felvrabr/reel/DfaGZiohW9K/ | "Fulor de Kjú" digital menu — dark-green card UI on red background, logo + tagline + CTA button |
| 03_Df4Shdgmafx.png | https://www.instagram.com/felvrabr/p/Df4Shdgmafx/ | "Caféra Coffee Farm OS" — tablet dashboard with aerial-farm hero, sidebar, Plot cards, Harvest Overview (Ripe cherries 71%, Crews in field 3, Brix 260 bags, Season progress 68%), Variety Mix donut, Harvest Forecast bars, Recent Messages |
| 04_Df11SNlBqyY.png | https://www.instagram.com/felvrabr/reel/Df11SNlBqyY/ | "Mega Capotaria" scroll-motion landing — full-bleed photo + serif typography (browser mockup) |
| 05_Df11OjZFT5G.png | https://www.instagram.com/felvrabr/p/Df11OjZFT5G/ | "Vinora Vineyard OS" — tablet dashboard, aerial-vineyard hero, Vintage Overview (Avg sugar 24.1, Crews 3, Primavera 26, Progress 68%), Varietal Mix donut, Harvest Forecast bars, Recent Messages |
| 06_Dfz3pTBByuS.png | https://www.instagram.com/felvrabr/reel/Dfz3pTBByuS/ | "Caféra Coffee Farm OS" — same dashboard as 03 shown as a full-sheet landscape still with FELVRA watermark typography |
| 07_DfzNi0Dh5nQ.png | https://www.instagram.com/felvrabr/reel/DfzNi0Dh5nQ/ | "Sofogo Carne e Pão" — dark burger-house landing page in browser mockup, oversized orange/white type "SÓ FOGO, CARNE E PÃO" |
| 08_DfxuCOvmTJw.png | https://www.instagram.com/felvrabr/p/DfxuCOvmTJw/ | "Bruto Burger house" — landing-page concept, iPad mockup with burger drop-shot + oversized "SEM FRESCURA" headline |
| 09_Dfui4V5BMbz.png | https://www.instagram.com/felvrabr/reel/Dfui4V5BMbz/ | "Verdan" farm dashboard detail — tablet, aerial-field hero, collapsed sidebar (Overview/Fields/Health/Irrigation/Messages/Insights), floating map labels (Field 02 Corn, HQ Silo 82%), Crop Mix donut, Harvest Forecast bars |
| 10_DfuhN08lTWN.png | https://www.instagram.com/felvrabr/p/DfuhN08lTWN/ | "Verdan Farm OS" — full-sheet landscape still of the Verdan tablet dashboard, Farm Overview KPIs (Avg NDVI 0.78, Pivots running 3, Soil moisture 31%, Crop health 92%), Crop Mix/Harvest Forecast/Recent Messages |

---

## @thearseniodev (10/10)

(Skipped one collab cross-post `/vadimship.dev/reel/Db6fXd7Nlwz/` — not on this account.)

| File | Post URL | UI shown |
|---|---|---|
| 01_Dd9nhiOyrZU.png | https://www.instagram.com/thearseniodev/reel/Dd9nhiOyrZU/ | "Opus 5.5 absolutely cooked" — "Relay" landing-page screenshot: hero "The handoffs run themselves." + green flowy-wave illustration + floating node-graph UI card (Amount over $500, Log to warehouse, status log) |
| 02_DchCTyCiNOH.png | https://www.instagram.com/thearseniodev/reel/DchCTyCiNOH/ | "Creative Studio®" portfolio landing — dark hero "Design that moves the way your brand should", orange particle-sphere visualization, bottom bar with timezone + stats (4.9 User Reviews / 30k Active clients / 15k Good Feedback) |
| 03_Dfpt4GoKDRG.png | https://www.instagram.com/thearseniodev/reel/Dfpt4GoKDRG/ | Laptop-in-lounge photo — "Holder" fintech landing: "Company cash that earns while it waits" with pastel kanban-card illustration |
| 04_Dfm3qcggx3m.png | https://www.instagram.com/thearseniodev/reel/Dfm3qcggx3m/ | Laptop-in-studio photo — "NFT Wallet" dark NFT marketplace landing: "RARE CARDS BEHIND STEEL" with holographic card hero and neon rails |
| 05_DfkKdXSgYXU.png | https://www.instagram.com/thearseniodev/reel/DfkKdXSgYXU/ | Laptop-on-desk photo — "Relay" landing again with green neon sweep over the handoff node-graph |
| 06_Dfh-rDuABDb.png | https://www.instagram.com/thearseniodev/reel/Dfh-rDuABDb/ | Toy figure in a chair + "Creative Studio" landing below, with three color-token cards floating (Base — flat red / Layer — Shade / Layer — Glow) |
| 07_DfcfdZwAAEM.png | https://www.instagram.com/thearseniodev/reel/DfcfdZwAAEM/ | Selfie + "Lumen" fintech landing: "Money that moves with you" with purple holographic debit card hero; color-token cards (Lights off / Stars & glints / Moon) floating on the left |
| 08_DfaPe8TKE1X.png | https://www.instagram.com/thearseniodev/reel/DfaPe8TKE1X/ | Selfie + "Creative Studio" landing; two red/orange color tokens (Flat color / Shade) overlaid — "Add the glow" |
| 09_DfVlIwHISSv.png | https://www.instagram.com/thearseniodev/reel/DfVlIwHISSv/ | Selfie + dark "Motion instead of chrome" landing with teal/green motion-torus visualization; Deep Purple + Soft Teal color tokens |
| 10_DfSdLMWulm1.png | https://www.instagram.com/thearseniodev/reel/DfSdLMWulm1/ | Selfie + "Relay" landing with glass/depth tokens (Aa Acid Lime / Stream & Glass) overlaid — "behind the glass." |

---

## @ui.iliasmiah000 (10/10)

All ten covers are different screens of the same product — "Wayline" dispatch/fleet SaaS (Fort Worth, TX; agent-assisted). Extremely consistent light theme, left icon rail, sticky header with search + "Ask Wayline", orange brand accent. Together they form a near-complete multi-screen dashboard reference set.

| File | Post URL | UI shown |
|---|---|---|
| 01_Df4IlpFhXCF.png | https://www.instagram.com/ui.iliasmiah000/reel/Df4IlpFhXCF/ | Settings → Team and roles — 5-member roster (Admin/Owner/Safety lead/Billing/Dispatcher), approval limits, role permission matrix, Fleet plan upsell card |
| 02_Df365W6BoUF.png | https://www.instagram.com/ui.iliasmiah000/reel/Df365W6BoUF/ | Settings → Agents and approvals — six agents (Dispatch/Route/Compliance/Customer/Maintenance/Billing) with Suggest/Ask first/Act alone toggles, "Rules every agent follows", "When agents reach you" notification rules |
| 03_Df3tG82BMVl.png | https://www.instagram.com/ui.iliasmiah000/reel/Df3tG82BMVl/ | Reports — Weekly performance KPIs (Revenue $158,420 +6.2%, Margin 18.6%, Delivered 94.2%, Revenue/loaded mile $5.12, Agent time saved 31.5h), Revenue-and-Margin bar+line combo chart, Lanes this week table, Top customers list, "What changed this week" side rail |
| 04_Df3fV90BvwP.png | https://www.instagram.com/ui.iliasmiah000/reel/Df3fV90BvwP/ | Billing — 11-row invoice table (Sent/Paid/Needs proof/Overdue statuses), KPI strip ($68,420 invoiced / $41,980 waiting / $6,240 overdue / 27-day DSO), Billing-agent action panel (file $225 detention claim), Cash coming in bar chart, Overdue follow-ups list |
| 05_Df3Rt9phLdG.png | https://www.instagram.com/ui.iliasmiah000/reel/Df3Rt9phLdG/ | Detail: DC-0312 detention claim — timeline bar (arrived/free time/billable), 4 evidence thumbnails (GPS geofence log, check-in photo, bill of lading, rate confirmation), amount breakdown, draft email-to-customer with billing-agent chain, Send claim CTA |
| 06_Df3D5T7hdt-.png | https://www.instagram.com/ui.iliasmiah000/reel/Df3D5T7hdt-/ | Compliance — "0 hours violations in the last 7 days" header KPIs, "Drivers near a limit today" cards (Ray Dawson, Jake Miller), Pre-trip inspection reports table, Expiring soon side panel, Fuel tax Q4, Safety scores bars |
| 07_Df22JZVhNYB.png | https://www.instagram.com/ui.iliasmiah000/reel/Df22JZVhNYB/ | Maintenance — kanban (Waiting on you / Scheduled / In the shop) of truck work orders, Done this week / Active faults, right-side T-118 WO-2291 detail with multi-agent plan (Maintenance/Dispatch/Customer/Billing) and Soot-load bar chart |
| 08_Df2odOohsZh.png | https://www.instagram.com/ui.iliasmiah000/reel/Df2odOohsZh/ | Driver profile — Marcus Reed detail; Hours today bars, Duty log timeline (yesterday), Safety list, Documents list (Medical card, CDL Class A), Recent loads table; right side Current load (LD-48190 in transit), compliance alert, Pay this week, Contact preferences, Pay last 8 weeks bars |
| 09_Df2avFbh2q9.png | https://www.instagram.com/ui.iliasmiah000/reel/Df2avFbh2q9/ | Fleet — "42 of 58 trucks working now" header KPIs, 8 truck cards (photo + ID + role + fuel/next-service/health), filter chips (All / On the road / In yard / In shop), Add truck CTA |
| 10_Df2NDFnhH7l.png | https://www.instagram.com/ui.iliasmiah000/reel/Df2NDFnhH7l/ | Route agent — Permissions tab, Suggest/Ask with approval/Act alone radio cards with details, Limits form (Extra distance 25mi, Extra cost $60, Reroutes per day 2, Quiet hours 10PM-5AM), right side This week KPIs + Recent activity log + Approved-last-8-weeks bars + Data sources tags |

---

## Blockers / notes

- No login wall hit; profile grids loaded fully on first navigation and IG's `scontent.cdninstagram.com` CDN served thumbnails without auth.
- `code.xr` grid: all 10 pulled from the same account. The parent-agent note about a `/code.xr/` → `/felvrabr/` redirect did not reproduce — all 10 reel URLs resolve to `instagram.com/code.xr/reel/...`. (Possible prior hit was on a single cross-posted item; the first 12 I scraped included none from other accounts.)
- `thearseniodev` grid: one cross-promoted reel (`/vadimship.dev/reel/Db6fXd7Nlwz/`) appeared in position 3 — skipped and continued from position 4 so the final list is 10 posts all on `thearseniodev`.
- `felvrabr` had 16 earlier captures in `/home/hank/UI-Max/references/felvrabr/` (not the `ui/` subdir) under a different filename convention; `felvrabr/ui/` was empty and is now populated 01-10 per the task convention. No existing file was overwritten.
- `code.xr` tiles 01-04 are promotional "title cards" (brand lockup + feature name) rather than in-reel UI frames. These are the covers IG displays on the grid; the actual code demo starts a frame or two in. The remaining 6 (05-10) are clean in-app UI shots.
- Files are JPEG bytes saved with `.png` extension (CDN serves JPEG only). All standard viewers handle this.

---

*Report path: `/tmp/claude-1000/-home-hank-Lady-Glow/dbeb9a00-f4bc-4cb6-bea6-a27055671286/scratchpad/ig_ui_captures_report.md`*
