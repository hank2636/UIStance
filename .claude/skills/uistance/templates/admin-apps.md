# 模板參考卡：Admin / 後台應用

## admin-bootstrap-helpdesk（客服後台）★★表格頁最佳基準
`img/admin-bootstrap-helpdesk.png`
- 前景「Customers」頁幾乎就是我們要的 admin 樣板：
  - 標題＋一句說明＋右上「Actions 下拉」＋「Add customer」主按鈕。
  - KPI 列：3 張無邊框 stat 卡（Total customers 2,120 ↑20% 綠 pill／Members／Active now＋頭像堆疊）。
  - **搜尋框**在表格上方。
  - 資料表：**左側 checkbox 欄** → Name（頭像＋名）→ Email → Status（**文字 pill**：Open/Closed/In Review，顏色有語義）→ Time zone → Last update；欄頭用**單向 ↓↑ 排序箭頭**（非 ↕ 合體）。
- 完全對上 rules #6（表格）＋ article 01/03：勾選欄、頂部搜尋、pill 狀態、單一排序箭頭、主按鈕右上。
- 偷學：我們的聊天室/對象表直接照這個改。

## admin-angular-hr（HR 後台，表格＋卡片雙檢視）★
`img/admin-angular-hr.png`
- 「Files」頁：表格（checkbox、Filename＋檔案 icon、Shared to、Folder、Modified，欄頭排序箭頭）＋右上 **list/grid 檢視切換**＋Add。
- 「List view」頁：員工**卡片 grid**（頭像、名、部門、Full time pill）＋上方**兩個 filter 下拉**（Status / Department）＋檢視切換＋Add。
- 偷學：同資料提供「表格 vs 卡片」兩種檢視＋檢視切換鈕；filter 下拉放內容區上方。下拉記得走自訂元件（rules #5）。

## admin-mui-crm（CRM 報表看板）
`img/admin-mui-crm.png`（亦見 dashboards.md）
- 左側 icon 側欄＋頂部搜尋欄＋「My Dashboard」含 Share/Export/⋯。
- 報表卡 grid，每卡可「Edit report」。
- 偷學：後台的「看板」頁用等大圖表卡＋每卡獨立動作。

---
共同可偷的 admin 骨架：
1. 左側（icon 或 icon+label）固定側欄 → app-shell（rules #3）
2. 頂部：搜尋 ＋ 通知/頭像；頁面層級的主按鈕（Add X）放右上
3. KPI 列（無邊框卡＋大數字＋小 delta pill，無狀態點）
4. 資料表：左 checkbox＋頂部搜尋/filter＋單向排序箭頭＋狀態文字 pill＋每列 ⋯
5. 需要時提供表格/卡片雙檢視切換
