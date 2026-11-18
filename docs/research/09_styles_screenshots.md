# UI-Max Style Screenshots Report

Captured: **23 / 23** style hero screenshots. All saved to `/home/hank/UI-Max/references/styles/`.

Viewport: 1280x800, waited 3-5s for load, Escape pressed to dismiss popups where needed.

## Results

| Slug | URL Actually Used | Status | Note |
|---|---|---|---|
| 01-flat | https://stripe.com | success | Clean flat-color hero, works well |
| 02-neumorphism | https://neumorphism.io | success | Perfect — soft-shadow demo card front-and-center |
| 03-glassmorphism | https://css.glass | fallback used | Primary ui.glass/generator had `ERR_NETWORK_CHANGED` + timeout; css.glass fallback shows gradient + frosted card |
| 04-claymorphism | https://www.setproduct.com/blog/claymorphism-design-guide | fallback used | Primary clay.supply → `ERR_NAME_NOT_RESOLVED` (domain dead); Setproduct blog hero shows classic claymorphism puffy shapes |
| 05-neo-brutalism | https://www.neobrutalism.dev | success | Hard shadows, bold yellow, thick borders — iconic |
| 06-bento | https://bentogrids.com | success | Grid of bento examples — on-the-nose |
| 07-swiss | https://www.vitsoe.com | fallback used | Primary swiss-in-css.vercel.app returned 404; Vitsoe is the canonical Swiss/Dieter-Rams site |
| 08-editorial | https://www.newyorker.com | fallback used | Primary cereal-magazine.com DNS fail + readcereal.com client-side exception; NewYorker is textbook editorial |
| 09-minimalism | https://nothing.tech | success | Loaded fine — pure minimalism aesthetic |
| 10-y2k | https://webflow.com/blog/y2k-aesthetic | success | Blog post hero with Y2K visuals |
| 11-skeuomorphism | https://basement.studio | success | Basement's studio site has rich tactile textures |
| 12-dark-oled | https://linear.app | success | Linear's dark UI is the reference |
| 13-cyber | https://cursor.com | success | Dark terminal-like aesthetic |
| 14-hand-drawn | https://excalidraw.com | success | Splash shows hand-drawn arrows, sketch-font — perfect |
| 15-organic | https://www.blobmaker.app | fallback used | Primary haikei.app showed a plain dark hero with no blobs; swapped to Blobmaker which shows a live organic blob |
| 16-3d-spatial | https://igloo.inc | success | Full 3D rendered hero |
| 17-dashboard | https://posthog.com | fallback used | Primary linear.app/homepage is same page as 12; used PostHog for a distinct dashboard-style hero |
| 18-ai-native | https://www.anthropic.com | success | Serif + warm gradients — AI-native editorial feel |
| 19-awwwards-motion | https://lusion.co | success | Interactive 3D studio site |
| 20-apple-liquid-glass | https://developer.apple.com/design/human-interface-guidelines/materials | fallback used | Primary apple.com/ios/ios-26-preview/ returned 404 (page doesn't exist); HIG Materials page shows Apple's Liquid Glass design doc with the yellow materials icon render |
| 21-material-3 | https://m3.material.io | success | Material 3 homepage with expressive color |
| 22-fluent-2 | https://fluent2.microsoft.design | success | Fluent 2 design system homepage |
| 23-generative-ui | https://v0.dev | success | v0 prompt-to-UI hero (redirects to v0.app) |

## Summary

- **Success (primary URL worked)**: 16 / 23
- **Fallback used**: 7 / 23 (slugs 03, 04, 07, 08, 15, 17, 20)
- **Failed (no screenshot at all)**: 0 / 23

## Fallback notes you may want to swap manually

- **04-claymorphism**: Setproduct blog is fine but a dedicated claymorphism demo would be richer. The clay.supply domain is dead.
- **20-apple-liquid-glass**: Apple's iOS 26 preview URL (`apple.com/ios/ios-26-preview/`) 404s — the page was retired. Current shot is the HIG Materials page which labels and shows Liquid Glass but isn't the big marketing hero. Consider substituting a screenshot from Apple's current /ios page or a WWDC25 Liquid Glass still image if you want more visual drama.
- **17-dashboard**: linear.app/homepage is the same as the main linear.app URL used in #12. Used PostHog as a distinct dashboard-styled marketing page.
- **15-organic**: Haikei's landing has no organic shapes visible without clicking into a generator; Blobmaker shows a live pink organic blob, which better represents the style.

## File listing

All files at `/home/hank/UI-Max/references/styles/`:
- 01-flat.png ... 23-generative-ui.png (23 files total, 01- through 23- prefix convention)
