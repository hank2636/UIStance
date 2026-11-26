# 版面 / 結構 / 響應式 / Wireframe / Atomic Design

## 版面設計（Web 與 App）
重點：視覺層級＋網格＋留白＋一致性四根柱子，附 F/Z/卡片等具名版型。

- 視覺層級四工具：尺寸（大=重要）、顏色（高對比突出）、對比、對齊。
- 用網格當骨架；對齊一致（靠左/置中/齊行擇一貫徹），margin/padding/gutter 規律，寫進 layout guide 跨頁重用。
- 留白是主動設計元素：用來分組、聚焦、防雜亂，營造專業感。
- F-pattern：頂部橫列放 header/導覽、第二橫列放次要重點/CTA、左側縱向放連結側欄。適合文字多的頁。
- Z-pattern：左上 logo、右上導覽、中央標題、右下主 CTA。適合 landing/hero。
- 卡片版型：每張卡一個自足內容，易排序/篩選；dashboard 用來放關鍵指標與資料視覺化。
- 行動版：互動元件放拇指區、底部導覽列（別塞太多）、FAB；progressive disclosure 收次要內容。
- 網格用彈性單位（如 12 欄），別用固定像素；斷點依內容與受眾螢幕（範例 768px 三欄變兩欄）。
- 字體家族限 2–3 種；用向量 icon；同一動作同一 icon 且位置一致。
- 反模式：固定像素不回流、超過三種字體、放大糊掉的點陣 icon、icon 用法不一致、專注閱讀頁放干擾側欄。

## 網站 Wireframe
重點：先低保真定結構，sitemap 與 user flow 先行；wireframe = IA＋導覽/結構＋版面。

- 三組成：資訊架構、導覽/結構（全域＋次級）、版面（少量視覺元素）。
- 「start low and slow」：先低保真定結構與 IA，高保真留後期打磨與要回饋時。
- 先做 sitemap：列所有頁→排層級→標題/描述/優先級。
- 標出 MVP（Most Valuable Pages，如首頁、產品頁）給顯眼位置；依各頁使用者目標決定內容。
- User flow：定 persona→列目標→拆步驟→流程圖/草圖→迭代。
- 先用 template 放每頁都有的 header/footer，再逐頁設計 body。
- 網站特有考量：響應式、viewport 與捲動、大螢幕間距、測不同導覽樣式、CTA 顯眼、可及性。
- 對非設計背景利害關係人：避免 jargon、用使用者情境說故事。

## 響應式 Responsive
重點：流體網格＋媒體查詢＋彈性圖片，導覽用漢堡/off-canvas，手機做內容優先取捨。

- 流體網格：寬度用百分比等相對單位，不要固定像素（範例側欄桌機 70/30、手機 80/20）。
- 工具：簡單版面用 CSS Grid/Flexbox；複雜可用 Bootstrap/Foundation（注意重量與學習曲線）。
- 常見斷點：手機 480px、平板 768px、筆電 1024px、桌機 1280px。
- 彈性圖片：`srcset` 多解析度、`<picture>` 換圖；背景圖 `background-size: cover/contain`。
- 影片保持長寬比、放流體容器。
- 觸控目標 ≥44×44px，按鈕夠大、間距足。
- 導覽：漢堡＋off-canvas；sticky/floating menu。
- 手機內容優先取捨：砍次要導覽改放搜尋、表單桌機兩欄手機單欄、頁尾重複關鍵連結。
- 反模式：用「+」當選單 icon、可點文字當選單觸發、手機按鈕無觸控回饋、主 CTA 降到選單底部、平板/手機完全隱藏社群按鈕、拿輪播當主要內容。

## Mobile-first 要點（通用網頁設計入門補充）
- 保持簡單：小螢幕只放核心內容與功能。
- 優先觸控友善元件：按鈕夠大、周圍留間距避免誤觸。
- 優化圖片縮短載入。
- 十大通用原則：簡潔、一致、視覺層級、行動友善、易導覽、載入速度、可及性、回饋與互動、以使用者為中心、測試與迭代。

## 單頁 vs 多頁
重點：以內容與導覽流決定；單頁聚焦轉換、適合 mobile/landing，多頁可擴充與做 SEO，dashboard 屬多頁。

- 內容少、線性敘事、單一行動→單頁；內容分類多、要擴充→多頁。
- 單頁優點：乾淨易懂、線性 journey、轉換更高、響應式契合、維護較易；缺點：SEO 弱、難擴充、只有一個 URL。
- 多頁優點：無限擴充、導覽流熟悉、SEO 強；缺點：維護成本、內容多易變慢。
- 選擇依：網站目標、內容型態、受眾、團隊技術（SPA 需進階 JS）。
- Dashboard/後台屬多頁（需組織大量內容與多頁導覽）。

## Atomic Design
重點：Brad Frost 五階層 atoms→molecules→organisms→templates→pages，建元件庫求一致、可擴充、可重用。

- Atoms：最小元素（按鈕、輸入框、文字樣式、icon）。
- Molecules：幾個 atom 組成有功能的單元（label＋input 欄位、搜尋列）。
- Organisms：多個 molecule/atom 組成完整區塊（含 logo＋導覽＋搜尋列的 header）。
- Templates：把 organism 排成版面骨架（定位置與流向、不含真內容）。
- Pages：套入真實文字/圖片/資料的可測試成品。
- 採用理由：可擴充、一致、效率（共用元件庫、減少重工）。
- 實作：定 atoms→組 molecules→build organisms→做 templates→pages 填真內容測試→全部文件化→測試迭代。
- 業界參考：Shopify Polaris、IBM Carbon、TechCrunch 導覽列（organism）。
