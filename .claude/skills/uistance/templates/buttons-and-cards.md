# 模板參考卡：按鈕 ＆ 資料卡

## buttons-material / buttons-dashboard（按鈕組）★
`img/buttons-material.png`、`img/buttons-dashboard.png`
- 完整變體：**主要（實心高對比）／次要（淺）／outline(ghost)／disabled（淡化）**，對應 article 04 的層級與狀態。
- icon＋label（Sign up、Get started↗、Home⌂）、icon-only 圓形（edit/heart/⋯/mail/bell/cart/settings）→ icon-only 務必配 tooltip（rules #9）。
- 帶方向/計數：「Likes ②」「Forward↗」「Previous←／Next→」、prev/next split、segmented（Item 1/2/3）。
- dashboard 版用**全圓角 pill**，material 版用小圓角方形——兩套都內部一致。
- 偷學：定一套按鈕系統（主/次/ghost/disabled＋hover/active/focus-visible），全站共用 token；破壞性動作別預設紅、hover 才顯（rules #9）。

## cards-data-viz（醫療 KPI＋圖表卡牆）
`img/cards-data-viz.png`
- 頂列小 KPI 卡（6.040 Patients、63% radial、83…），其中一張**深色卡做強調對比**。
- 下方圖表卡 grid：Emergency Saturation 半圓 gauge 18%、月度 bars、Cases donut（含分段比例與圖例）。
- 全部**無邊框**、白卡放淺灰底、靠陰影/底色分隔（rules #2、article 01）。
- 偷學：KPI 列＋圖表卡 grid 的組合；想強調某張卡用「深色反轉」而非加框加點。
