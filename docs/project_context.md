# UI-Max — 專案背景

> 最後更新：2026-11-18

## 定位

UI-Max 是一個持續演進的工具箱 / 知識庫 / skill 集合，用來改善 AI 產出 UI/UX 的品質與效率。

## 核心問題

目前 AI（含 Claude Code）在做 UI 時常見問題：
1. **AI 感明顯**：用詞樣板化、排版對稱過度、過多 emoji、過多 placeholder 文字
2. **設計決策不穩**：同樣的需求每次做出來的色彩/間距/字型都不同
3. **低效率來回**：要人類反覆修「不要這麼死板」、「字距調一下」、「這個按鈕太像 Material」
4. **缺少驗證**：做完沒有自我檢查機制，無法判斷自己做出來的東西好不好
5. **對 RWD / 無障礙 / 動效 的考慮常常漏**

## 想達成的狀態

AI 收到 UI 任務後能：
- 先從知識庫擷取「這類介面通常長怎樣」的範例
- 在設計決策時遵循穩定的 token（色、字、間距、動效）
- 產出前對照 rubric 自我檢查（去 AI 感、無障礙、RWD）
- 產出後能交付 before/after 截圖與可追蹤的設計說明

## 當前 Phase

**Phase 0：研究**（2026-11-18 啟動）
- 爬取相關 GitHub repos（AI UI 生成、設計系統、component library、Claude plugin）
- 整理 shortlist 給主人圈選
- 決定最終產出形態（文件 / skill / 套件）

## 關鍵決策（2026-11-18 定案）

1. **產出形態**：Claude Code 的自製 skill 集合，放在 `.claude/skills/*`
2. **目標 AI**：Claude Code 為主，但內容需能通用給其他 AI（GPT / Gemini / Cursor 等）
   - 做法：SKILL.md 寫成「可被當作 system prompt / instructions 的獨立文件」，Claude Code 吃 frontmatter，其他 AI 直接用 markdown 內文
3. **目標框架**：React + Vue + Svelte + Solid（四個都要涵蓋）
4. **範例資產**：所有搜集到的範例都要保留，不限中性色或 Lady Glow 品牌色
5. **持續改善**：**on-demand** — 只在明確要求時跑 eval，不每次生成都跑
6. **設計 token source of truth**：**code-first** — Tailwind v4 `@theme` / CSS vars 為準，Figma 是 downstream
7. **展示介面**：專案需有 HTML 展示頁，列出所有風格 / 配色 / 元件 + 範例網站連結 + IG 截圖（code.xr / felvrabr）
8. **授權**：待定（MIT / Apache 2.0 / 專案內部用）

## 開放問題

| # | 問題 | 預設假設 |
|---|------|----------|
| Q1 | 授權採用哪個？ | 待定 |
| Q2 | 要不要公開到 GitHub？ | 待定 |
| Q3 | Figma Dev seat 要付費開嗎？ | ✅ **不開，直接用免費 Framelink MCP** |
