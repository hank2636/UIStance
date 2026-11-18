# UI-Max — 第一波安裝 shortlist

> 最後更新：2026-11-18
> 狀態：**待主人圈選**

---

## 推薦第一波安裝（由強到弱）

### A. 必裝（first-party，風險低、ROI 高）

#### A1. Anthropic `design-critique` skill
- 來源：`anthropics/knowledge-work-plugins`（Apache-2.0）
- 做什麼：對設計做結構化批評（可用性、層級、一致性、無障礙）
- 為什麼要裝：Anthropic 第一方、品質可信；也是最好的 SKILL.md 寫法範本給我們抄
- 安裝：`/plugin marketplace add anthropics/knowledge-work-plugins`

#### A2. shadcn 官方 MCP
- 來源：shadcn-ui/ui 官方 CLI
- 做什麼：讓 Claude Code 能直接查詢 component schema、按名字安裝 shadcn 元件
- 為什麼要裝：shadcn 是整個 AI UI 生態圈的預設目標（v0、bolt、Lovable 都是）
- 安裝：`pnpm dlx shadcn@latest mcp init --client claude-code`

---

### B. 強力推薦（baseline / 要「打敗」的對象）

#### B1. `superdesign` skill
- 來源：`superdesigndev/superdesign-skill`（claude-plugins-official marketplace）
- 做什麼：AI 產品設計師流程 — 無限畫布迭代 UI，輸出可實作的 HTML/React
- 為什麼要裝：**它是目前最接近 UI-Max 想做的東西**。先裝起來當 baseline，看哪些地方我們能贏
- 安裝：`/plugin install superdesign@claude-plugins-official`

#### B2. `gnurio/refactoring-ui-plugin`
- 來源：GitHub
- 做什麼：對照 Refactoring UI 的 10 條啟發式，給一組設計評分並回具體修改建議
- 為什麼要裝：Refactoring UI 是 Steve Schoger 那本書，AI 最缺的「設計師直覺」
- 安裝：`/plugin marketplace add gnurio/refactoring-ui-plugin`

---

### C. 專項工具（按需裝）

#### C1. Deque Axe MCP + `@axe-core/playwright`
- 做什麼：可自動化的無障礙檢查，覆蓋約 57% WCAG 項目
- 為什麼：UI-Max 的「輸出前自檢」要用到
- 條件：Deque Axe MCP 是 2026-02 才出的，要確認可用性

#### C2. Style Dictionary v5 + W3C DTCG 2025.10 spec
- 做什麼：設計 token 的 lingua franca，可以把 token JSON 轉成 CSS vars / Tailwind config / iOS / Android
- 為什麼：如果 UI-Max 要「持續改善 token」，這是基礎建設

#### C3. tweakcn（本地 clone）
- URL：github.com/jnsahaj/tweakcn（約 10.3k 星）
- 做什麼：shadcn 主題視覺化編輯器，可匯出 CSS 變數
- 為什麼：快速試不同主題，驗證 token 系統是否有效

#### C4. Figma Dev Mode MCP（官方）或 Framelink MCP for Figma（社群）
- 做什麼：把 Figma 檔變成 AI 可讀的輸入
- 條件：**Dev Mode MCP 需要主人有 Figma Dev seat**；沒有的話用免費的 Framelink

---

### D. 第二意見（挑一個裝就好）

#### D1. `educlopez/ui-craft`（推薦）
- 定位：「anti-slop」設計品質系統 — spec-driven 設計、審查 agent、MCP quality gates
- 為什麼挑這個：評價最好，和 Anthropic 的 design-critique 可以互相印證

#### D2. `squizai/CC_skillz_marketplace`（備選）
- 定位：設計系統指南（字型、色彩、間距、動效）+ 設計審查 agent + 元件 / 瀏覽器測試 / a11y 等多個獨立 plugin

---

## 不裝但值得研究的（prompt 庫）

**只讀不裝**，當作 UI-Max 自製 skill 的素材來源：

1. **v0 洩漏 system prompt**（`2-fly-4-ai/V0-system-prompt`）— 14k token 的完整 v0 指令集，含大量「不要做什麼」的硬規則
   - ⚠️ 無授權，**只能研究不能複製進 UI-Max**
2. **abi/screenshot-to-code** 的 `backend/prompts/`（MIT）— 截圖→code 的多框架 prompt
3. **bolt.new** 的 `app/lib/.server/llm/prompts.ts`（MIT）— 會跑程式的 agent 的 system prompt
4. **UICrit dataset paper**（arxiv 2407.08850）— multi-modal UI 批評的研究 rubric，可以當 UI-Max eval set 的基礎

---

## 給主人的開放問題（請協助收斂）

| # | 問題 | 建議預設 |
|---|------|----------|
| Q1 | 目標框架是只做 React + Tailwind + shadcn，還是也要 Vue/Svelte/Solid？ | 先只做 React 系，其他後期 |
| Q2 | 主人有 Figma Dev seat 嗎？ | 若沒有先用 Framelink |
| Q3 | UI-Max 的「持續改善」是每次生成都跑 eval，還是只在明確要求時跑？ | 建議：預設只在要求時跑；但關鍵交付前必跑 |
| Q4 | 設計 token 的 single source of truth 要放哪邊？Figma-first 還是 code-first（Tailwind v4 `@theme`）？ | 建議 code-first |
| Q5 | UI-Max 自己產出的範例要用 Lady Glow 的品牌色當預設嗎？還是用中性色？ | 建議中性色，避免 Lady Glow 色調污染其他專案 |
| Q6 | 社群 marketplace（claudemarketplaces.com / skills.sh 等）哪個可以當索引？ | 建議只信 `anthropics/skills`，其他靠人工挑 |

---

## 建議順序

1. **立刻裝**：A1 Anthropic design-critique、A2 shadcn MCP
2. **接著裝**：B1 superdesign、B2 refactoring-ui-plugin
3. **收斂開放問題後再裝**：C1–C4、D1 或 D2
4. **只讀不裝**：v0/screenshot-to-code/bolt.new prompts
