# 風格系統 / 動態 / 字體

## 扁平化網頁設計
重點：2D、極簡、對比強烈、載入快；避免過度簡化到失去可用性。

- 反擬物化：圖示用乾淨 2D 輪廓，禁止陰影、漸層、材質。
- 色彩：主色少而大膽＋高對比；明亮強調色導引 CTA、中性色打底，兩者平衡。跨頁一致、符合 WCAG、測色盲。
- 字體：現代 sans-serif 或簡潔 serif；限制字體家族、壓低字檔大小。
- 版面：12 欄響應式網格；用留白製造呼吸與視線引導。
- 用 SVG 向量圖示/插畫（可縮放輕量）；照片高品質、避免重濾鏡。
- 互動克制：按鈕純色＋清楚標籤、hover 回饋、保留 focus indicator。
- 動畫只在必要處用（subtle hover 變色/下拉滑動）。
- 反模式：過度簡化看不出可點、缺層級一片平、品牌不一致、忽略無障礙。
- Flat 2.0：可加 2.5D 與輕微陰影/漸層製造深度。

## 扁平化 vs Material Design
重點：差異在 z 軸深度——扁平全 2D，Material 用紙張隱喻＋陰影製造層級。

- 扁平：不用陰影/z 軸、全 2D；快、載入快，但按鈕可能看不出可點。
- Material：紙與墨隱喻，用 z 軸陰影表達層級/可點/互動（但不模仿現實物件）。
- 扁平優點：無雜訊、排版清晰、易做響應式；缺點：缺深度、難凸顯個性、無官方規範。
- Material 優點：介面統一、官方原則保一致、z 軸深度、用 motion 告知狀態；缺點：FAB 有時多餘、偏 Android、品牌空間小、無動態時直覺性降。
- Material 核心：不可省略 motion，否則失直覺。
- 選用：想快/輕量/品牌自由→扁平；想嚴謹規範/一致/跨裝置系統→Material。

## 瑞士風格（國際主義排版）
重點：網格為骨、排版為王、左對齊不齊尾、大量留白、照片勝插畫、設計隱形讓內容說話。

- 數學網格佈局所有元素；每個元素都要有存在理由。
- 刻意非對稱（asymmetric）版面，而非置中對稱。
- 字體一律 sans-serif，禁用 serif。
- 文字 flush left / ragged right（左對齊、右緣不齊、不 justify）。
- 可用字體：Montserrat、Open Sans、Lato、Helvetica。
- 排版即主視覺：標題大而粗、佔大量空間、訊息單一。
- 建 typographic hierarchy 用六槓桿：Size、Color、Weight、Position、Contrast、Kerning。
- 層級參照報紙：標題→副標→內文。
- 順應閱讀動線：長文 F 型、短文 Z 型。
- 減少 UI 元素製造清晰度；大量留白讓頁面呼吸、聚焦單一訊息；配色極簡（如僅白藍黑三色）。
- 偏好攝影勝插畫；心態：設計應「隱形」讓內容發聲，別對自己的介面/文案過度依戀。

## 網頁動畫
重點：一律有目的、subtle、一致；時長 200–500ms 搭 easing；提供降低動態選項。

- 每個動畫要有功能（引導、回饋、凸顯重要動作），拒絕純裝飾。
- 時長：介面動畫 200–500ms（太快突兀、太慢不耐）。
- Easing：用 ease-in/out/in-out 模擬物理，別等速；可加 delay 與 sequencing。
- 一致性：全站同一套動畫風格。
- 克制：動畫融入設計不搶主角，避免 animation overload（拖慢網站）。
- 無障礙：提供減少/關閉動畫選項（prefers-reduced-motion 精神）。
- 回饋型：按鈕按下快速確認、錯誤欄位 shake。
- 常用類型：micro-interactions、載入動畫、頁面轉場（fade/slide）、捲動動畫（parallax/reveal）、hover/focus（發光、卡片微上浮）。
- 技術：CSS/SVG 適合小而簡單快速；JS 適合複雜、互動、事件驅動。
- 跨裝置測試效能一致；parallax 別干擾重要資訊。

## Google 字體選用
重點：區分 text 字體 vs display 字體；用 x-height、字重數、對比、裝置可讀性篩選。

- 選字清單：字重夠多？x-height 可讀性好？多裝置縮放良好？無障礙？對比如何？
- Text 字體（內文，需小字可讀、間距寬）vs Display（標題，重風格個性）——別拿 display 排內文。
- Serif＝經典/編輯/權威；sans-serif＝極簡現代；品牌調性要對。
- 內文/多用途 sans-serif：Open Sans、Lato、Roboto、Source Sans 3、Work Sans、Assistant、Karla、Fira Sans、Cabin、Ubuntu。
- 標題/display sans-serif：Montserrat、Poppins、Nunito、Oswald、Raleway、Josefin Sans、Teko、Roboto Condensed。
- 長文可讀 serif：Merriweather、Lora、Bitter、Alegreya、Domine、PT Serif、Libre Baskerville。
- 高格調/標題 serif：Playfair Display、Spectral、Zilla Slab。
- 等寬（程式碼）：Source Code Pro、Inconsolata。
- 建議配對：serif 標題 ＋ sans-serif 內文（如 Spectral＋Open Sans）。
- 注意：未給具體字級/行高，pairing 為概念建議，實作前自行測試。

## Landing Page 結構
重點：單一目標、單一主 CTA、清楚視覺層級、above-the-fold 放核心、用社會證明建立信任、避免雜亂。

- 單一目標：一頁一行動；多個互相競爭的 CTA 會困惑，需要就拆頁或分段。
- 視覺層級：標題、主 CTA、關鍵利益放最上且最大最粗，重要性隨視線下移遞減。
- Hero/above the fold：標題＋清楚 CTA 成對，核心利益一句話說完。
- CTA：高對比色＋粗體＋明確文案（動作動詞＋具體結果，「Start Your Free Trial」勝「Submit」）、周圍留白、A/B 測試。
- 文案：先講利益再講功能、標題具體、拒絕空洞文字。
- 必有轉換路徑（註冊表單或明確下一步）。
- 表單短（如僅 4 題）、標籤精簡、CTA 明顯，可搭社群按鈕降阻力。
- 社會證明：具體帶數字的見證、信任徽章、合作品牌 logo、影片見證。
- 說服：具體事實、製造急迫/稀缺、互動計算機具象化利益。
- 版面：避免雜亂（過多方框/多重導航/大量文字增認知負荷）、CTA 周圍留白。
- 長文 landing page 可行，但靠視覺層級與留白分段。
- 行動版大按鈕、清楚觸控、優先核心內容；效能壓縮圖片/minify/CDN。
