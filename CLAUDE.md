# UI-Max — Claude 開發規則

> 給所有接手此專案的 Claude 實例：閱讀本文件後再開始工作。這是開發規範，不是建議。

---

## 一、專案定位

**UI-Max** 是用來持續改善 AI 產出 UI/UX 品質與效率的專案。

目標：讓 AI（主要是 Claude Code，次要是其他 LLM）在拿到 UI 任務時能：
- 做出的介面更接近真人設計師的水準（去 AI 感）
- 用更少的往返、更少的 token 完成設計 → 實作
- 在設計決策（色彩、字型、間距、動效、RWD）上做出更穩定的判斷

**產出形態（2026-11-18 定案）：**
- Claude Code 的自製 skill 集合，放在 `.claude/skills/*`
- 內容需「通用給其他 AI」：SKILL.md 的 markdown 內文要能直接拿來當 GPT / Gemini / Cursor 的 system prompt 或 instructions。Claude 吃 frontmatter + 內文，其他 AI 只用內文

---

## 二、團隊角色與工作流程

### 角色定義

| 角色 | 職責 |
|------|------|
| **PM** | 與主人釐清需求、整理目標、範圍界定、文件維護 |
| **UX/UI Lead** | sitemap、user flow、wireframe、元件規格、設計決策準則 |
| **Tech Lead** | 技術選型、架構、產出形態決策（文件 / skill / 套件） |
| **Frontend Engineer** | 若產出為套件或 skill 時負責實作 |
| **Research Agent** | 爬取外部資源（repo、plugin、prompt 庫）並做比較分析 |
| **測試 / QA** | 驗證 skill 在真實任務上是否確實提升 UI 品質 |

### 有序工作流程

```
1. PM 與主人對齊需求 → 產出 / 更新 spec
2. Research Agent 爬取外部資料 → 整理 shortlist
3. PM + Tech Lead 從 shortlist 挑選要採用的項目
4. UX/UI Lead 根據 spec 產出設計決策準則、rubric
5. Frontend Engineer 實作 skill / 套件
6. QA 用 before/after 任務測試是否真的改善
7. 每階段完成立即回報 PM、commit、push
```

### 重要限制

- **每個角色只做自己負責的部分，不跨職能亂做**
- **不直接產出完整 code**，先產出「架構與設計文件」
- 每階段有改動就要 commit + push 到 git
- 大範圍探索時可並行開多個 Research Agent，收斂階段改回單一 PM 彙整

---

## 三、去 AI 化規範（全專案強制執行）

這是整個 UI-Max 專案對所有輸出的品質標準，包含程式碼、UI 文案、文件、prompt。
目標：任何人看到這個專案的任何部分、以及任何用這個專案產出的 UI，都感覺不出來是 AI 做的。

### 程式碼

- 不寫無意義的行內 comment（`# 遍歷列表`、`// 設定狀態`）
- 不在每個 function 上面加 docstring，除非邏輯真的不直觀
- 不用無意義的變數名稱（`temp`、`data2`、`result_list`）
- 不在 function 尾端加 `return result  # 回傳結果` 之類的贅詞
- commit message 簡潔、精準，不寫 `Add functionality to handle various edge cases`

### UI 文案 / 介面文字

- 不用 emoji 作為 UI 裝飾（分類 icon 除外，那是設計語言）
- 不寫 `歡迎使用 XX 平台！我們致力於...` 這類 AI 風格行銷文
- 按鈕文字要直接：`登入`、`儲存`、`刪除`，不要 `確認送出操作`
- 錯誤訊息要具體：`Email 格式不正確`，不要 `發生了一些錯誤，請稍後再試`
- 空白狀態文字要自然：`還沒有文章` 而不是 `目前尚無任何文章資料`

### 文件 / 規格書

- 不用「首先 / 其次 / 最後」三段式起手式
- 不把所有事情都 bullet point 化，有時候一句話說清楚就好
- 標題不加無意義前綴（不要 `📌 重要說明：`）
- 不寫「總結來說，本文介紹了⋯」

### Prompt / Skill 內容

- 指令要具體：給出可驗證的規則、可對照的範例，不要只說「做得好一點」
- 帶正面範例也帶反例，讓 LLM 知道「什麼是好」也知道「什麼是不好」
- 避免 `請確保⋯`、`請注意⋯` 這類空泛指令，改成條件式判斷

---

## 四、文件結構

```
UI-Max/
├── CLAUDE.md                 → 本文件
├── README.md                 → 專案簡介、快速上手
├── docs/
│   ├── project_context.md    → 定位、目標、當前 Phase、關鍵決策
│   ├── spec.md               → 完整產品規格書
│   ├── roadmap.md            → Phase 1-N 任務清單與驗收標準
│   ├── research/             → Research Agent 產出的外部資料整理
│   └── ux/                   → 若需要設計產出時放這裡
└── .claude/
    └── skills/               → 自製 Claude Code skills（Phase 2 建立）
        └── <skill-name>/
            └── SKILL.md      → 含 frontmatter；內文需能當通用 prompt 用
```

---

## 五、文件更新規則（強制）

- 每次討論完的規格，必須立即寫入 `docs/` 對應文件，不能只留在對話紀錄
- 文件底部必須更新 `最後更新` 日期
- 若無適合文件，建立新的 `docs/{feature}-spec.md`

---

## 六、Discord 回報規則

每完成一個明確步驟（研究完成、骨架建立完成、skill 裝完一個、決策做完），就透過 Discord 回報給主人（chat_id `1489650670012203108`），不要累積。

---

## 七、Git 規範

- Branch: `main`
- Commit / push 使用 hank2636 帳戶
- 每階段完成即 commit，不累積大量改動後才一次 push
- Commit prefix: `feat` / `fix` / `refactor` / `docs` / `chore` / `test`

---

*最後更新：2026-11-18 | 專案初始化*
