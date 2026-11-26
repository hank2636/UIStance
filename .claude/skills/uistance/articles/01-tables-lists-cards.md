# 表格 / 清單 / 卡片（資料呈現）

## 資料表格 Data Table
重點：對齊、視覺層級、分頁 vs 無限捲動 vs 虛擬化、sticky header / 凍結欄、列層級互動。

- 對齊：文字靠左、數字靠右，方便同欄比較數值。
- 視覺層級：header 加粗、斑馬紋（交替列底色）、僅對關鍵資訊「一點點顏色」，別搞成彩虹。
- 欄位克制：別塞爆欄位，前台只放必要欄；額外資訊用可展開列（expandable rows）或 tooltip。
- 排序：欄位標題可點擊，支援 A–Z、高到低、最新優先等重排。（排序指示只在當前排序欄顯示單一箭頭，禁用 ↕ 雙箭頭——見 rules）
- 篩選：dropdown / checkbox / multi-select；另設頂部全域搜尋列，支援全文搜尋與預測建議。
- 大資料導覽策略：要跳區段用分頁；像 log/訊息的連續流用無限捲動；上千上萬列用虛擬捲動（windowing，只渲染可見列）。
- 保持定位：sticky header + frozen columns，讓名稱/日期/分類在捲動時留在原位（寬表、長表尤其重要）。
- 列互動：inline editing（列內直接改、不跳表單）、expandable rows（按需展開 notes/metadata/timeline）、bulk actions（checkbox + 批次工具列）。
- 防誤改：inline editing 易誤觸，給 save 確認或 undo。
- RWD：小螢幕改 collapsible rows 或轉成 stacked card；觸控目標要大、別靠 hover；讓使用者自選重要欄、隱藏次要欄。
- 無障礙：鍵盤導覽（清楚 focus、合理 tab order）、語意化 HTML + ARIA；狀態不可只靠顏色，要搭 icon/文字/形狀。
- 反模式：資訊過載、分頁/捲動策略選錯、行動版硬塞表格。

## 清單 List
重點：單/雙/三行列型、左對齊優先、留白與分隔線、篩選放置、展開收合、避免 pogo-sticking。

- 列型：single-line 掃讀性最佳；two-line 給主文字＋次文字；three-line 可容兩行次文字。Material 建議列不超過三行。
- 內容三層：supporting visuals（縮圖/icon）→ primary text（最重要）→ metadata（價格、星等等次級資訊）。
- 左對齊優先（NN/g：左側最受注目），最重要資訊靠左。
- 字體階層：不同字級/字重建立層級，引導視線到重點。
- 留白隔離重點、保持整份清單樣式一致才好掃讀。
- 分隔線：full-bleed（滿版分段）vs indented（縮排分組仍關聯）；Material 建議少用，過用 jarring。
- 色彩：選兩個主色、靠明暗/色調變化；顏色太多會失去對比。
- 篩選放置（web）：原位顯示 filter（配 sidebar 最佳）或另設「applied filters」區；用返回箭頭清除 filter。行動版：slide-over、fullscreen、search filtering；小螢幕排序常比篩選更實用。
- 展開收合：用 ▲/▼ 標示可展開，務必讓項目與子類關係清楚。
- 互動 icon：checkbox（完成）、draggable（重排）、toggle、radio（單選）、swipe（如 Gmail 封存）。
- 反模式：pogo-sticking（來回跳頁找資訊）、每列塞太多細節、可點/不可點樣式太像、密集雙行列省略分隔線。
- 狀態：把當前/最急項目排最前；active/inactive、進度條放列內；動作留列內別跳出清單。

## 卡片 Cards
重點：一卡一主題、資訊排序、grid 系統、間距對齊、整卡可點、hover 回饋、輕陰影、RWD 欄數遞減。

- 一卡一事：每張卡只聚焦一個主題/產品，別硬塞。
- 資訊排序：先放最重要（title/主訊息）再放支援資訊。
- Grid 系統統一間距、邊距、對齊；給卡片「呼吸空間」、對齊整齊才專業。
- 互動感：可點的卡要 look/feel interactive——hover 改陰影或加輕微動畫暗示可點。
- 整卡可點：整張卡當連結比卡內單一連結更直覺。
- 輕陰影製造浮出感，但別太 flashy；字體簡單易讀。
- RWD 欄數隨裝置遞減（桌機 3 → 手機 1 或 3 → 2）。
- 何時用卡片：異質內容、互動/媒體、CTA、視覺層級與導覽；內容很相似時「簡單清單」反而比卡片好。
- Kanban 模式：卡片可拖放跨欄（To Do/Doing/Done）。
- 卡片解剖：圖像當最大元素；關鍵數字（價格/折扣）緊貼視覺；驅動任務時附主要 action 按鈕；次要動作收進卡片 overflow 選單；進度條放卡內；peek 下一張卡一角暗示可 swipe。

> 註：這三篇偏概念，少精確像素值（列高、cell padding、陰影 elevation 未給）。需要硬性數值時另查 Material Design / Carbon / Ant Design。
