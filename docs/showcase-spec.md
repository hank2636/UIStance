# Showcase 型錄規格

`showcase/` 是給開發者和客戶一起挑 UI 用的型錄，不是 UI-Max 的介紹頁。使用者在上面勾選版型、元件、字型、動畫，右下角的面板會把選到的項目組成一段提示詞，貼給 AI 之後，AI 可以回到 UI-Max 依 id 取出對應的資料拼成介面。

2026-11-26 整頁重寫，舊版的 hero、配色、IG 創作者、Felvra、工具清單、待決事項都移除了（舊內容在 git 歷史 `348e320` 之前）。

## 檔案

| 檔案 | 內容 |
|------|------|
| `showcase/catalog.js` | 唯一資料來源。`window.UIMAX = { templates, components, fonts, pairings, motions }` |
| `showcase/app.js` | 渲染、篩選、搜尋、選取、提示詞組裝、元件互動 |
| `showcase/index.html` | 頁面骨架和型錄本身的樣式 |
| `showcase/demos/*/preview.png` | 完整頁面示範的縮圖，用 Playwright 截 1440×900 |

## 四個區塊

- **版型**：`references/styles/` 23 種介面風格、`references/dashboards/` 25 個儀表板、`showcase/demos/` 的完整頁面。點縮圖開燈箱看大圖、原站連結、id。
- **元件**：每個元件的 `html` + `css` 直接渲染在舞台上，可以實際操作（下拉、分頁、開關、對話框、toast、OTP、排序表格⋯）。「程式碼」展開的就是同一份 html / css。互動由 `app.js` 依 `data-ux` 屬性處理，`behavior` 欄位用文字描述，讓 AI 知道要補什麼。
- **字型**：全部真的從 Google Fonts / Fontshare 載入，每張卡有字重滑桿，上方可以輸入自己的試排文字、調大小。另有字型配對。
- **動畫**：`html` + `css` 即時播放，分 `replay`（有重播鈕）、`hover`（滑過觸發）、`loop`（循環）三種。

## 視覺與操作

2026-11-26 第三版改成照 UI-Max 自己的 `tpl.style.material-3`（Material 3 Expressive）規格做，不再自創風格。

- 色彩全部用 M3 baseline 色彩角色（primary #6750A4、surface #FEF7FF、surface-container 階層⋯），深色模式用官方深色組；層次靠 surface-container 而不是陰影。
- 形狀尺度 8 / 12 / 16 / 20 / 28 / 32 / 48；章節標頭用 Expressive 造型形狀（cookie、clover、flower、burst，由 `app.js` 的 `shapePath()` 產生 SVG）。
- Navigation rail（96px、56×32 藥丸指示器、頂部 FAB 搜尋），900px 以下變底部 navigation bar；搜尋列 56px 全圓；分類用 filter chip（32px、圓角 8、選中帶勾）。
- **點卡片下半部就是選取**。未選是外框圓 + 加號；選了卡片變 secondary-container、圓角變大，徽章彈成 cookie 形狀並顯示加入順序。
- 已選項目在底部浮動工具列（數量、input chip、展開鈕、extended FAB「複製提示詞」），展開是 bottom sheet，裡面有需求欄（提示文字「xx 管理系統的網頁，桌機、手機、平板都要」）和提示詞預覽。
- 動效用 Expressive 彈簧 cubic-bezier(.34,1.4,.64,1) 和強調減速 cubic-bezier(.05,.7,.1,1)；狀態層 hover 8%、pressed 10%；有 prefers-reduced-motion 降級。
- 右下角可以切深淺色，存在 localStorage `uimax-theme`。

## 版型設計規格

23 種介面風格都有 `spec`（色彩、形狀、字型、版面、動效、招牌元件、避免），燈箱會列出來，提示詞會整段帶上。之前提示詞只截描述第一句，像 Material 3 只剩「Google I/O 2025 發表。」，AI 拿不到任何設計資訊，做出來比參考差；新增版型時一定要寫 `spec`。儀表板和完整頁面目前只有描述和參考圖，之後要補。

## 命名規則

- id 格式：`tpl.style.*`、`tpl.dash.*`、`tpl.demo.*`、`cmp.<分類>.*`、`font.*`、`pair.*`、`mo.*`。id 會出現在提示詞裡，**改名等於讓舊提示詞失效**，新增可以、改名不要。
- 元件 CSS class 一律 `x-` 開頭，動畫一律 `m-` 開頭，全部注入同一個 `<style>`，彼此不能撞名。
- 只放能真的顯示的字型。付費字型（Söhne、Berkeley Mono、PP Editorial New）不收，配對改用免費替代：Instrument Serif 代 PP Editorial、JetBrains Mono 代 Berkeley Mono、Source Serif 4 代 Charter。

## 提示詞格式

```
我要做：<面板裡填的需求，沒填就留提示>

請用 UI-Max 設計庫裡我挑好的項目來做。UI-Max 在 /home/hank/UI-Max，每個項目的完整資料⋯⋯都在 showcase/catalog.js，用下面的 id 查。

【版型】<使用規則>
- <id>｜<名稱>（<中文>）：<描述第一句>參考圖 <repo 相對路徑>
【元件】⋯
【字型】⋯
【動畫】⋯
```

每一行都帶足夠的摘要（描述、參考圖路徑、字型來源、動畫時長），AI 讀不到 catalog.js 也能做出大方向。選取狀態、需求文字、面板收合存在 localStorage（`uimax-catalog-v1`），讀寫失敗不影響使用。

## 新增項目

在 `catalog.js` 對應陣列加一筆就會自動出現在頁面、篩選、搜尋和提示詞裡，不用改 `app.js`。新元件如果需要互動，優先用原生元素（`details`、`dialog`、`input`），真的需要 JS 再在 `app.js` 加一個 `data-ux` 處理。

---

*最後更新：2026-11-26 | 改用 Material 3 Expressive、版型補設計規格*
