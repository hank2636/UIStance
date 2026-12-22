# 版型資料規格

目標：每個版型是一張「網站格局」黑白框線圖，讓人挑佈局基底。只寫 JSON，不寫 HTML/CSS；`render.mjs` 會轉成真的程式碼。

- 範例：`layouts.json` 裡任一筆
- 驗證：`node render.mjs layouts.json`
- 畫圖檢查：用 1440 和 390 兩種寬度打開看，不能有元素超出或被壓扁

## 每個版型的欄位
`id`（lay.英文-名稱）、`name`（中文 2–10 字）、`en`、`cat`（必須是 render.mjs 裡 CATS 之一）、`desc`（一兩句話講區塊怎麼排）、`use`（適合什麼網站，一句）、`ratio`（關鍵比例，例如「側欄 240px，圖表 2:1」）、`refs`（實際打開看過的網址，1–3 個 {name,url}）、`root`

## 節點
共同：`t` 類型、`n` 英文 class 名（小寫連字號，有意義）、`x` 重複次數、`w`（數字=px，"2fr"=在 row 裡按比例，"50%"）、`h`（數字=px，"1fr"=在 col 裡按比例）、`minH`、`max`+`center`（置中限寬）、`ratio`（"4/3" 長寬比）、`r` 圓角（數字或 "50%" 或 "0 0 48px 0"）、`bg`（black/gray/white）、`colSpan`/`rowSpan`（在 grid 裡）、`pos`（絕對定位 {top,left,right,bottom}）、`sticky`
手機：row 和 grid 預設自動疊成一欄；`mob` 設 "keep" 不疊、"two" 兩欄（grid）、"hide" 隱藏
容器：`row`、`col`、`grid`（`cols` 數字或 "2fr 1fr"；`rows`）。可用 `gap` `pad`（數字或 "0 24px"）`border`（true 或 "right"/"bottom"/"top"/"left"）`align` `justify` `wrap` `label`（中文區塊名）`kids`
元件：`img`（打叉圖框，可加 label）、`title`（`size` 高度、`lines`）、`text`（`lines`）、`btn`（`label`、`solid`）、`input`（`label`）、`dot`（圓，`size`）、`rule`、`line` `bars` `donut` `map`（圖表）、`table`（`cols` `rows` `size` 列高）

## 品質要求
- 寬度以 1440 設計。畫完整頁面（首屏加後續主要區塊到頁尾），總高 900–3200。
- 主要區塊都要有中文 label，讓人一眼知道是什麼；重要比例寫進 label，例如「主圖 7/12」。
- 圓角、間距、欄寬照真實網站量到的數值，不要每個都用一樣的圓角。該直角就直角，有大圓弧就畫大圓弧。
- 版型彼此要有明顯不同的格局，不是換文字。避免每個都是置中大標加三欄卡片。
- 手機 390 寬也要能看，不能橫向超出。
- 文案用台灣用語，不用 emoji，不寫行銷腔。
