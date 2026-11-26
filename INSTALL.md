# UIStance — 安裝指南

> 自動部分我已經幫你做完（git clone 參考庫、npm 安裝基礎套件）。
> 以下是**需要你在 Claude Code TUI 手動執行**的部分，因為 `/plugin` 和 MCP 註冊是 session 內的指令，我沒法從外部呼叫。

---

## 一、已自動完成

### 1. 參考用的 skill / prompt 原始碼（`tools/`）
全部用 `git clone --depth 1` 抓進來，之後寫自己的 skill 時當素材用：

```
tools/
├── knowledge-work-plugins/        Anthropic 第一方 plugin 集（含 design-critique）
├── superdesign/                   superdesign 原始碼
├── refactoring-ui-plugin/         Refactoring UI 10 條啟發式
├── ui-craft/                      anti-slop 設計品質系統
├── squizai-skillz/                UI 元件 / a11y / testing 多個 plugin
├── tweakcn/                       shadcn 主題視覺編輯器
├── screenshot-to-code/            截圖→code 的 prompt 庫（MIT）
├── bolt-new/                      bolt.new 的 prompt 原始碼（MIT）
└── dimensional-drawing/           Apple 風格技術圖 skill（已自動 cp 進 ~/.claude/skills/）
```

### 2. npm 套件（`node_modules/`）
```
style-dictionary              設計 token 轉換（CSS vars / Tailwind / iOS / Android）
@axe-core/playwright          無障礙自檢
class-variance-authority      (cva) 元件變體
tailwind-merge                Tailwind className 衝突合併
clsx                          className 條件組合
```

---

## 二、你要在 Claude Code TUI 手動跑的（Plugin / MCP）

### A. 必裝 — Anthropic 第一方
```
/plugin marketplace add anthropics/skills
/plugin marketplace add anthropics/knowledge-work-plugins
/plugin install design-critique@knowledge-work-plugins
```

### B. 強推 — superdesign 當 baseline
```
/plugin marketplace add anthropic-marketplace
/plugin install superdesign@claude-plugins-official
```
（如果用 `claude-plugins-official` 找不到，試 `superdesigndev/superdesign`）

### C. 強推 — Refactoring UI 啟發式
```
/plugin marketplace add gnurio/refactoring-ui-plugin
/plugin install refactoring-ui@refactoring-ui-plugin
```

### D. 專項 — 無障礙 MCP（Deque）
Deque Axe MCP 需要申請：https://www.deque.com/axe/mcp
如果申請太麻煩，先用 `@axe-core/playwright`（已 npm 裝好）在 skill 裡直接呼叫。

### E. 專項 — Framelink Figma MCP（免費版，不需 Figma Dev seat）
編輯 `~/.claude/mcp.json`（或 Claude Code 設定）加入：
```json
{
  "mcpServers": {
    "framelink-figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR_KEY", "--stdio"]
    }
  }
}
```
Figma API key 從 Figma Settings → Personal access tokens 取得（免費版也有）。

### F. 專項 — shadcn 官方 MCP
```bash
pnpm dlx shadcn@latest mcp init --client claude-code
```
（在你的 Claude Code 設定目錄跑一次就好，後續所有專案通用）

### G.0. ✅ 已幫你裝好 — dimensional-drawing (Enes Ozturk)
已經 `cp` 到 `~/.claude/skills/dimensional-drawing/` 和 `~/.claude/skills/dimensional-drawing-motion/`。
重啟 Claude Code 後就能用，觸發方式：跟 Claude 說「幫我畫這個元件的 anatomy / spec sheet / dimensional drawing」。
產出：Apple 風格的黑白技術圖，變數化尺寸（S1、R2、H1 之類），一張 HTML sheet。Motion 版本另外跑可以做 10 秒動畫。

### G. 第二意見 — ui-craft + squizai 兩個都裝
```
/plugin marketplace add educlopez/ui-craft
/plugin install ui-craft@ui-craft

/plugin marketplace add squizai/CC_skillz_marketplace
/plugin install ui-design@CC_skillz_marketplace
/plugin install ui-components@CC_skillz_marketplace
/plugin install ui-accessibility@CC_skillz_marketplace
/plugin install ui-testing@CC_skillz_marketplace
```

---

## 三、裝完驗證

每個 plugin 裝完在 Claude Code 跑：
```
/plugin list
```
確認都有出現。然後試一個基本呼叫：
```
/design-critique
```
看看 Anthropic 的 critique skill 有沒有被觸發。

---

## 四、裝完回報我

跑完以上哪些有成功、哪些失敗，回報給我，我會：
1. 更新 `docs/research/02_install_shortlist.md` 標註實際裝到的
2. 讀每個裝好的 skill 的 SKILL.md 做二次分析
3. 開始 Phase 1：寫 UIStance 自己的 skills
