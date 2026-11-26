# 下拉選單 / 選擇器 / 搜尋與篩選

## 下拉選單 Dropdown Menu（導航用）
重點：用來藏功能、省空間，但選項要固定、要短、不可濫用在主導航。

- 選項固定，別隨情境亂變（傷可發現性與可學習性）。
- 暫時不可用的選項用灰階停用（grey out）而非移除；行動版加 tooltip 說明原因。
- 讓使用者一眼看完所有選項、不必捲動；需要捲動通常代表選單過大，目標「short and sweet」。
- 複雜搜尋別塞進單一下拉：先用主導航選大類，再用一組 filter（brand 用 checkbox、單選用 dropdown、price 用 slider、RAM 用選項），最後用「Sort By」排序。
- 別在主導航濫用下拉藏重要頁；高流量頁/分類應直接可見，大型站改用 mega menu（更醒目）。
- 分隔與分組：用簡單灰線分隔並依性質分組；hover 連結可 fade to grey 讓焦點明確。
- 行動版：iOS 用 Pull-Down Button（選完自動收合、標題更新）；Android 依 Material，選單靠近觸發的 icon、重視狀態。
- 箭頭方向當狀態訊號：向上＝已展開。
- 行動版全螢幕下拉要留白或用不佔滿的 modal 保留脈絡；選項不宜多。

## 下拉清單 Drop Down List（選值/輸入用）
重點：有別於導航用 dropdown；能省空間但要節制；長清單一定要能搜尋，日期與開關改用別的控件。

- 三種類型：Standard（短、可掃描）、Searchable（長清單內嵌搜尋，如選州）、Customizable（可加 Other 自填或動態變動）。
- 觸發器要有明確文字標籤（「Choose a Country」「Sort By」），不要只給箭頭；箭頭 hover/聚焦時微變化提示。
- 定位貼近觸發元素、一致對齊（如永遠靠觸發器左緣）。
- 內容區：選項間清楚間距、長清單用 scrollbar、鍵盤與螢幕報讀器可用、風格與全站一致。
- 多選適用：表單複選、電商多條件 filter、問卷複選、權限/角色指派（admin）。行動版多選用 checkbox 或 tag + 明確已選回饋。
- 已選指示：checkmark 或背景變色，兩者併用最清楚。
- 效能：上百上千筆用 dynamic loading（先載一螢幕、捲到底再載）。
- 何時「不要」用下拉、改用替代控件：
  - Toggle：只有兩互斥設定（light/dark）。
  - Radio：少數單選、空間夠時一眼看全。
  - Date/time picker：別用三個下拉選日期，用 calendar picker；熟記資料直接打字。
  - Checkbox：多選且需一次掃完。
  - Search bar：目標明確易打字時；但需資料驗證/一致時仍用下拉（如鞋碼）。
  - Stepper：縮放％、亮度、數量用 +/- 更直覺。

> 本專案硬規：禁用裸原生 `<select>` 當設計元件（展開層是 OS 畫的、CSS 改不動），一律用自訂下拉（Radix/shadcn Select），展開態走同套設計 token。見 rules 第 5 條。

## 搜尋、篩選與結果頁 Search UI
重點：搜尋框好找、夠寬、有 placeholder＋清除鍵；結果頁頂端先給查詢摘要；filter 依脈絡決定即時更新或 Apply；no-results 要給出路。

- 搜尋框放使用者預期處（header、顯眼位置、內容密集頁頂端）；放大鏡 icon＋細微對比讓它突出不干擾。
- 輸入欄別太小/別融入背景；placeholder 給範例但不取代 label；加 clear (X) 一鍵重設。
- 無障礙：visible label 或 ARIA-label、足夠對比、清楚 focus。
- 按鈕 vs 即時搜尋：按鈕給掌控感適合結構化查詢；instant search 較快但 lag/跳動會混亂。
- Autocomplete：邊打邊建議（近期搜尋、分類式、精準配對）；數量適中；可在下拉直接顯示實際結果（縮圖/預覽/直連）。
- 容錯：拼錯別回零結果——給「Did you mean…?」、辨識同義詞、支援俗稱/品牌詞。
- 效能回饋：skeleton loader、progressive loading、pre-fetching，讓搜尋 feel instant。
- 結果頁：頂端先放查詢與摘要（「Showing 100 results for 'blue sneakers'」）。
- 版式配內容：文字密集用 list、視覺密集用 grid；可高亮匹配關鍵字。
- 單筆結果：清楚 title、簡短描述、必要縮圖、metadata（價格/評分/日期）。
- 分頁三選一：numbered pagination（結構化、可跳頁）、Load more（自控節奏）、infinite scroll（探索式，但要回跳時惱人）。
- No-results 別只給冷冰冰訊息：建議替代關鍵字/熱門查詢、提供分類導航、給排錯提示。
- Filter 位置：左側欄（桌機經典好掃描）、頂部水平（省直向空間）、可收合面板（行動版 drawer/pop-over）。
- Faceted navigation 動態依庫存更新（選 black 後尺寸顯示「60 products in size M」）。
- 多選用 checkbox（可疊加）、互斥單選用 radio；務必容易清除 filter，別陷入 filter maze。
- 讓目前排序狀態明顯；排序用 dropdown 或清楚標籤按鈕。
- Filter 套用：即時更新體驗好但大資料集易卡；Apply 按鈕批次對重負載更有效率——依資料量取捨。
- 進階搜尋：progressive disclosure、清楚 labeling＋分組、給預設值與範例；Boolean 配 tooltip/範例；fuzzy search 容錯拼字。
- admin 模式：表格上方放 inline 搜尋框即時過濾大資料集（打名字/email/狀態）+ 欄位專屬 filter；資料密集後台可用「sticky 清單＋detail pane」雙欄；filters stay out of the way until needed。
