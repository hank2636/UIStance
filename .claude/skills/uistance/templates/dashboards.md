# 模板參考卡：Dashboard

每張卡＝一個 Justinmind 模板縮圖（存於 `img/`）＋值得偷學的結構＋對應我們的 rules/articles。
看圖請開對應 `img/*.png`。

## dash-wireframe（CRM 總覽，淺色乾淨）★推薦基準
`img/dash-wireframe.png`
- 版面：左側 **icon-only 窄側欄**（深色）＋頂部水平 nav（含搜尋/通知/頭像）＋主內容區。符合 app-shell（rules #3）。
- KPI 列：3 張 stat 卡並排（Total customers 2,120／Members 1,220／Active now 316），**無邊框**、白卡淺底、右上 ⋮ 選單。
- delta 用小綠 pill「↑20%」，顏色綁真實漲跌，**無狀態點**（rules #1/#4、article 01）。
- 數字巨大粗體當主角，label 小、次級灰（dashboard 原則：大數字領頭）。
- 圖表卡：Deal funnel、Opportunity donut、Revenue bar，各自一卡、附圖例。
- 偷學：這就是我們 admin stat 卡要的樣子——borderless＋大數字＋小 delta pill＋⋯選單，沒有裝飾點。

## dash-sales-horizontal（單色黃調，餐飲財務）★配色克制範例
`img/dash-sales-horizontal.png`
- **頂部水平 nav**：Dashboard 用黃色 pill/底線標選中，其餘灰字（tabs 選中態，article 04）。
- 全頁只有一個強調色（黃）＋黑/灰，其餘中性 → 乾淨不吵（rules：顏色只在有含義時出現）。
- 右欄把 3 個小 KPI 併成一排（icon＋值＋label：$1.74M Inventory、4,591 Deliveries、182 Received），而非各給一個大盒（article 01「單一數字併排成組」）。
- 卡內放 mini line/bar 讓數字有脈絡；圖上用黃色 tag 標峰值。
- 偷學：單一 accent 色＋中性打底，是壓 AI 感最有效的配色策略。

## dash-task-mgmt（任務列表＋監控）
`img/dash-task-mgmt.png`
- 左側欄（含搜尋）＋主列表＋右側監控欄。
- 任務卡用**左側彩色 accent border** 分類，卡內：標題＋摘要＋「View task」＋狀態 **pill 純文字**（Pending/Completed，subtle，無點）。
- 「New Task」主按鈕＋「All tasks」下拉在列表頂部。
- 偷學：狀態用文字 pill 不用點；主要動作放列表頂部右。

## dash-finance（個人財務，藍調）
`img/dash-finance.png`
- 左側欄（Overview/Wallet/Invoices…）＋主圖表區＋右側 profile/卡片/活動列。
- Recent activities 用**文字列**（Today/Yesterday 分組，← 交易＋金額，紅/綠），不是色點。
- income/expenses 小 sparkline 疊在圖上給脈絡。
- 偷學：活動用時間分組的文字列；藍色單一 accent。

## dash-sales-vertical（深色側欄，業績）
`img/dash-sales-vertical.png`
- KPI：3450 Number of Sales ↑25%（綠）、$35.256 Average Price ↓15%（紅）、15.893 Operations；delta 綠↑紅↓。
- 右欄 Incoming Transfer 活動列用 ↑↓ 箭頭＋文字。
- 注意：KPI 上的彩色 icon 方塊（黃/teal/綠）偏裝飾，**我們可省略**，保持更乾淨。

## dash-project-mgmt（DashboardKit，含 Gantt）
`img/dash-project-mgmt.png`
- 亮點：「Task distribution」用 **Gantt 時間軸**，每列一條彩色 pill（Prototype/Developing/Marketing…）橫跨週一到週六。
- 右欄「4 tasks today」用 tag pill。
- 偷學：排程/時間型資料用橫條時間軸比表格直覺。

## admin-mui-crm（Material，圖表看板）
`img/admin-mui-crm.png`
- 「My Dashboard」頂部有 **Share / Export 按鈕 ＋ ⋯**（dashboard 常見動作列）。
- 主體是**圖表卡 grid**（pie/area/stacked bar/horizontal bar/donut），每卡 caption＋「Edit report」。
- 偷學：報表型 dashboard 用等大圖表卡 grid；頂部放 Export/Share/⋯。

## dash-analytics（行動健身，圖表變化多）參考用
`img/dash-analytics.png`
- 多種圖表樣式（donut、radial gauge 85%/71%、bars、waves area）。消費性 mobile，漸層較多。
- 偷學價值：圖表類型選擇參考；**配色別學**（過多漸層會有 AI 感）。
