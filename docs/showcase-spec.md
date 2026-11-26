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

- 方向是「設計樣本冊」，不走 SaaS 卡片：左側固定索引欄（章節編號、分類、數量）取代藥丸篩選鈕；樣本格用細線分格、不加圓角和陰影；章節標題用襯線大字（Noto Serif TC + Instrument Serif 斜體英文），編號和規格用 JetBrains Mono 全大寫。
- 只有一個強調色（淺色 `#E0452A`、深色 `#FF5B3A`），用在章節編號、已選序號、複製按鈕。
- **點樣本格下半部（名稱區）就是選取**，沒有獨立的選取按鈕。選中後下半部反白並顯示「已選 #n」，n 是加入順序。上半部是預覽或可操作的元件，不會觸發選取；版型縮圖點了開大圖。
- 提示詞面板是底部 dock：已選數量、依序的項目（點一下移除）、「需求與預覽」展開需求輸入和提示詞全文、「複製提示詞」。需求欄提示文字是「xx 管理系統的網頁，桌機、手機、平板都要」，沒填時提示詞第一行也用這句。
- 1080px 以下索引欄變成頂部列，分類改成每個章節上方的文字分頁。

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

*最後更新：2026-11-26 | 改成樣本冊視覺、點下半部選取、底部 dock*
