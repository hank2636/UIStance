# 液態玻璃 + 現代 fintech dashboard

來源：保母訪視員管理系統（`/home/hank/visit-manager`）第 4 個設計樣板，2026-11-19 做的。

主人指定的參考圖是 Coffer（一個紫色系理財 App dashboard），要求「液態玻璃為主、結合現代化風格」。做完後有用 Playwright 截圖跟參考圖並排比對（`compare-desktop.png`），主人確認滿意，請求收錄進 UI-Max 作為可重用的風格範例。

## 這個範例示範了什麼

- 淺紫背景 + 白色圓角主殼（shell）+ 卡片用玻璃模糊、無邊框、柔和陰影分層
- Bento grid 排版：KPI 三卡（icon + 數字 + mini chart）、漸層紫卡（frosted 內嵌面板）、環形刻度量表、地圖卡+浮動玻璃按鈕
- 深色圓形 icon 按鈕、紫色藥丸主要 CTA（帶光暈）、側邊欄雙選切換
- 無障礙調整：原圖的紫色/灰色文字對比度不到 WCAG 4.5:1，實作時加深過（`#8576e6`→`#6f5ce0`、`#8b8b8f`→`#6b6876`），裝飾性圖表保留原色
- 有 `prefers-reduced-transparency`、`prefers-reduced-motion`、`forced-colors` 的 fallback

## 已知落差

參考圖的「液態玻璃」感很大一部分來自疊在畫面上的大片半透明折射形狀（類似播放鍵的效果），這個範例沒有做那個折射層——玻璃模糊只用在真正需要的地方（sticky 列、手機版卡片、對話框、地圖按鈕），桌面版卡片為了效能只做半透明、沒有真的 blur。如果之後要做更強的折射玻璃效果，這是下一步可以補的方向。

## 檔案

- `index.html`：完整頁面（原始檔名 option-4.html，四個畫面：總覽/案件列表/案件詳情/訪視表單）
- `reference.png`：主人提供的參考圖（Coffer dashboard）
- `compare-desktop.png`：桌面版並排比對截圖
