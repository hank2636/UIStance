# UI-Max — Roadmap

> 最後更新：2026-11-18

---

## Phase 0 — 研究與定位（進行中）

**負責角色：** PM + Research Agent
**產出物：** `docs/research/*.md` + 更新後的 `docs/spec.md`

| # | 任務 | 說明 | 狀態 |
|---|------|------|------|
| 0.1 | 爬取 AI 做 UI 相關 GitHub repos | v0、Lovable、bolt、shadcn 生態、awesome-lists | 🔄 進行中 |
| 0.2 | 爬取 Claude Code 的 UI plugins/skills | marketplace、claude-skill topic、awesome-claude-code | 🔄 進行中 |
| 0.3 | 整理 shortlist 給主人圈選 | ✅ `docs/research/02_install_shortlist.md` | ✅ |
| 0.4 | 決定最終產出形態 | ✅ `.claude/skills/*`，內容通用給其他 AI | ✅ |
| 0.5 | 擴充研究：UI 風格 / 元件風格 / 配色 | 蒐集各種設計風格的語彙、代表網站、代表元件 | 🔄 |
| 0.6 | 截取 IG `code.xr` 範例 | 截圖存到 `references/code.xr/` | 🔄 |
| 0.7 | 安裝 ABCD 所有工具 | 能自動裝的直接裝，要 /plugin 的寫 INSTALL.md | 🔄 |
| 0.8 | HTML 展示頁 | 展示所有風格、配色、元件 + 範例網站連結 + code.xr 截圖 | ⬜ |
| 0.9 | 寫入 spec.md 定案 | 範圍、目標使用者、驗收標準 | ⬜ |

### 驗收標準

- Shortlist 至少涵蓋 15 個 repo + 所有可見的相關 Claude plugins
- 每項都有「對 UI-Max 的相關性」與「AI 要怎麼使用它」的評註
- 主人圈選後 spec.md 的開放問題全部收斂

---

## Phase 1 — 核心 rubric 與 prompt 庫（待 Phase 0 定案後啟動）

**負責角色：** UX/UI Lead + PM
**產出物：** `docs/ux/rubric.md` + `prompts/`

| # | 任務 | 說明 |
|---|------|------|
| 1.1 | 去 AI 感 rubric | 可機讀的 checklist：字距、色彩、文案、排版、動效 |
| 1.2 | RWD rubric | 行動版（375px）、平板（768px）、桌機（1280px）必檢項 |
| 1.3 | 無障礙 rubric | WCAG AA 核心項 + 常被 AI 忽略的（focus ring、對比） |
| 1.4 | 設計 token 預設集 | 色彩、字型、間距、動效 duration/easing 的預設值 |
| 1.5 | prompt templates | 新元件 / 新頁面 / 重做 / 修 bug 四種場景的起手式 |

---

## Phase 2 — Claude Code skill 實作（若 Phase 0 決定做 skill）

**負責角色：** Frontend Engineer
**產出物：** `skills/*/SKILL.md`

| # | 任務 | 說明 |
|---|------|------|
| 2.1 | `ui-max:design-review` | 吃一張截圖或一段 HTML，產出去 AI 感 rubric 評分 |
| 2.2 | `ui-max:component-scaffold` | 給一個元件名稱，產出符合 token 的 shadcn/ui 骨架 |
| 2.3 | `ui-max:tokens-apply` | 把現成的 Tailwind 專案替換成 UI-Max token |
| 2.4 | `ui-max:rwd-audit` | 在三個斷點跑 Playwright，自動截圖比對 |

---

## Phase 3 — QA 驗證

**負責角色：** 測試 / QA
**產出物：** `docs/qa_report.md`

| # | 任務 | 說明 |
|---|------|------|
| 3.1 | before/after 任務集 | 準備 10 個 UI 任務，分別用「裸 Claude」和「UI-Max 加持 Claude」做 |
| 3.2 | 盲測評分 | 主人盲測哪個是哪個，評分 |
| 3.3 | 效率指標 | 比較 token 消耗、往返次數、最終驗收通過率 |

---

## 現在的下一步

**Research Agent 跑完 Phase 0.1 + 0.2** → PM 整理 shortlist → 和主人確認要裝哪些 → 決定產出形態 → 進入 Phase 1。
