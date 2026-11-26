/*
 * UI-Max 型錄資料
 *
 * showcase/index.html 讀這份檔案畫出整個型錄；AI 拿到型錄頁產生的提示詞時，也是用 id 回來這裡查。
 *
 *   templates   版型：介面風格、儀表板參考、完整頁面示範。image 是參考圖（相對於 showcase/），href 是原站或示範頁。
 *               spec 是設計規格（palette 色彩 / shape 形狀 / type 字型 / layout 版面 / motion 動效 / signature 招牌元件 / avoid 禁忌）。
 *   components  元件：html + css 就是型錄上即時渲染的程式碼，可以直接改寫進專案。behavior 描述需要補上的互動。
 *   fonts       字型：spec 是 Google Fonts css2 的 family 參數，url 是非 Google 來源的 CSS。
 *   pairings    字型配對：head / body 指向 fonts 的 id。
 *   motions     動畫：html + css 即時可播，duration / easing 是建議值。
 *
 * 元件 class 一律 x- 開頭、動畫 class 一律 m- 開頭，彼此不衝突，可以混用。
 */
window.UIMAX = {
templates: [
  {
    "id": "tpl.style.flat",
    "spec": {"palette": "白底 #FFFFFF、淺灰面 #F6F8FA、文字 #0F172A / 次要 #64748B、邊框 #E2E8F0；品牌色一個（例如 #635BFF），只用在主按鈕和連結", "shape": "圓角 6–8px，卡片 1px 邊框、不加陰影；只有懸浮層（選單、對話框）用一層小陰影 0 4px 12px rgb(0 0 0/.08)", "type": "Inter / 系統 sans；正文 15–16px、標題 32–48px 字重 600–700、行高 1.5", "layout": "12 欄、內容最寬 1200px、區塊間距 96–128px、8px 間距系統", "motion": "150–200ms ease-out，只做顏色與位移 2px 的 hover", "signature": "實色按鈕、細邊框卡片、扁平插圖、清楚的 CTA 區", "avoid": "漸層背景、玻璃模糊、超過兩種陰影"},
    "kind": "style",
    "group": "介面風格",
    "name": "Flat 2.0",
    "zh": "扁平設計 2.0",
    "desc": "實色填充、1–2px 邊框、只在表達「可點擊」時用微陰影。目前 SaaS 的預設長相。",
    "image": "../references/styles/01-flat.png",
    "href": "https://stripe.com",
    "links": [
      {
        "label": "stripe",
        "url": "https://stripe.com"
      },
      {
        "label": "notion",
        "url": "https://notion.so"
      },
      {
        "label": "slack",
        "url": "https://slack.com"
      }
    ]
  },
  {
    "id": "tpl.style.neumorphism",
    "spec": {"palette": "整頁同一個背景色 #E6E9EF（或 #E0E5EC），元件和背景同色；亮影 #FFFFFF、暗影 #A3B1C6；文字 #4A5568，強調色一個低飽和藍 #6C8EEF", "shape": "大圓角 16–32px；凸起 = 9px 9px 18px 暗影 + -9px -9px 18px 亮影；按下 = 同樣兩道改 inset", "type": "Nunito / Poppins 等圓潤 sans，字重 500–700", "layout": "元件之間留大間距 24–40px，少量元件、儀表或控制面板式排列", "motion": "按下時陰影由外轉內 150ms", "signature": "凸起卡片、凹陷輸入框、圓形儀表、旋鈕", "avoid": "文字對比不足（正文至少 4.5:1，必要時加深文字或加細邊框）、多種背景色"},
    "kind": "style",
    "group": "介面風格",
    "name": "Neumorphism",
    "zh": "新擬態 / 柔性 UI",
    "desc": "單色表面，用內外陰影搭配做出浮雕感。2020 年達到高峰；對比度問題讓它一直是小眾選項。",
    "image": "../references/styles/02-neumorphism.png",
    "href": "https://neumorphism.io",
    "links": [
      {
        "label": "generator",
        "url": "https://neumorphism.io"
      },
      {
        "label": "uiverse",
        "url": "https://uiverse.io/elements?tag=neumorphism"
      }
    ]
  },
  {
    "id": "tpl.style.glassmorphism",
    "spec": {"palette": "底層要有鮮豔漸層或照片（紫 #7C3AED → 粉 #DB2777 → 橙 #F59E0B）；玻璃面 rgb(255 255 255/.15–.25)、邊框 rgb(255 255 255/.35)；文字白", "shape": "圓角 16–24px，backdrop-filter: blur(16–24px) saturate(160%)，1px 半透明白邊", "type": "Inter / SF Pro，字重 500–600，白字加極淡文字陰影提可讀性", "layout": "玻璃只用在浮在內容上的層：導覽列、卡片、對話框；背景保持大面積色塊", "motion": "200–300ms，hover 時玻璃透明度 +5%", "signature": "毛玻璃卡片、浮動導覽列、彩色光斑背景", "avoid": "玻璃疊玻璃、在純白背景上用玻璃（看不出效果）、正文放在模糊層上沒加深"},
    "kind": "style",
    "group": "介面風格",
    "name": "Glassmorphism",
    "zh": "玻璃擬態",
    "desc": "半透明毛玻璃面板，backdrop-blur。2025 年的復興版比較收斂 — 只用在導覽列和 CTA。",
    "image": "../references/styles/03-glassmorphism.png",
    "href": "https://ui.glass/generator/",
    "links": [
      {
        "label": "generator",
        "url": "https://ui.glass/generator/"
      },
      {
        "label": "css.glass",
        "url": "https://css.glass"
      }
    ]
  },
  {
    "id": "tpl.style.claymorphism",
    "spec": {"palette": "粉嫩畫布 #F4EEFF / #FFF1E6；元件用飽和粉彩 #A78BFA、#FCA5A5、#6EE7B7；文字深紫 #2E1065", "shape": "超大圓角 24–40px；兩層內陰影（左上亮 inset 6px 6px 12px rgb(255 255 255/.6)、右下暗 inset -6px -6px 12px rgb(0 0 0/.12)）+ 一層大外陰影 0 20px 40px rgb(80 40 160/.25)", "type": "圓潤粗字 Nunito / Baloo / Fredoka，標題 700–800", "layout": "大元件、大留白、卡通 3D 圖示當主視覺", "motion": "彈跳 cubic-bezier(.34,1.56,.64,1) 300ms，按下縮 0.96", "signature": "膨膨的 3D 按鈕與卡片、黏土質感圖示", "avoid": "細線條、銳角、灰階配色"},
    "kind": "style",
    "group": "介面風格",
    "name": "Claymorphism",
    "zh": "黏土擬態",
    "desc": "軟 3D「黏土」造型，兩層內陰影 + 大外陰影，粉嫩畫布。友善的金融科技、兒童 app、onboarding 愛用。",
    "image": "../references/styles/04-claymorphism.png",
    "href": "https://clay.supply",
    "links": [
      {
        "label": "clay.supply",
        "url": "https://clay.supply"
      },
      {
        "label": "guide",
        "url": "https://www.setproduct.com/blog/claymorphism-design-guide"
      }
    ]
  },
  {
    "id": "tpl.style.neo-brutalism",
    "spec": {"palette": "米白 #FFFDF5 或純白底；未調過的原色 黃 #FFD43B、粉 #FF6B9D、綠 #A7F3D0、藍 #74C0FC；全部配黑 #111", "shape": "2–4px 實心黑邊、硬偏移陰影 4px 4px 0 #111（無模糊）、圓角 0–8px", "type": "粗 grotesk：Space Grotesk / Archivo Black / Lexend Mega，標題 800、大寫", "layout": "破格、刻意不對齊、色塊拼貼、標籤貼紙", "motion": "按下時元件位移到陰影位置 translate(4px,4px) 並移除陰影，80ms", "signature": "黑框色塊卡片、貼紙標籤、粗按鈕", "avoid": "柔和陰影、漸層、細字"},
    "kind": "style",
    "group": "介面風格",
    "name": "Neo-Brutalism",
    "zh": "新粗野主義",
    "desc": "2–4px 黑邊、無模糊的硬偏移陰影、未調過的原色、破格版型。獨立 SaaS 和作品集的愛用風格。",
    "image": "../references/styles/05-neo-brutalism.png",
    "href": "https://neobrutalism.dev",
    "links": [
      {
        "label": "kit",
        "url": "https://neobrutalism.dev"
      },
      {
        "label": "retroui",
        "url": "https://retroui.shadcn.io"
      },
      {
        "label": "gallery",
        "url": "https://brutalistwebsites.com"
      }
    ]
  },
  {
    "id": "tpl.style.bento",
    "spec": {"palette": "淺底 #F5F5F7 或深底 #0A0A0A；每磚各自一個底色（中性 + 1–2 個重點磚用品牌色）", "shape": "磚塊圓角 16–24px、磚間距 12–16px", "type": "SF Pro / Inter，磚內大數字或一句話，標題 24–40px 600", "layout": "CSS grid 不對稱：大磚 2×2、長磚 2×1、小磚 1×1，一磚只講一件事，混合圖片、數字、圖表、互動", "motion": "進場逐磚 stagger 60ms、hover 微放大 1.02", "signature": "Apple 發表會式功能格、儀表板總覽格", "avoid": "每磚塞多段文字、所有磚同大小"},
    "kind": "style",
    "group": "介面風格",
    "name": "Bento Grid",
    "zh": "便當盒網格",
    "desc": "不對稱磚塊佈局、16–24px 圓角、一磚一特色、混合媒材。2024–2026 年最主流的版型趨勢。",
    "image": "../references/styles/06-bento.png",
    "href": "https://bentogrids.com",
    "links": [
      {
        "label": "bentogrids",
        "url": "https://bentogrids.com"
      },
      {
        "label": "lapa",
        "url": "https://www.lapa.ninja/category/bento-grid/"
      },
      {
        "label": "apple",
        "url": "https://apple.com"
      }
    ]
  },
  {
    "id": "tpl.style.swiss",
    "spec": {"palette": "白 #FFFFFF、黑 #000000，加一個強調色（紅 #E30613 或藍 #0057B8）", "shape": "直角、無陰影、粗細兩種線", "type": "Helvetica Neue / Inter / Neue Haas Grotesk，靠左對齊、標題超大 80–160px 字重 700、緊字距 -0.02em", "layout": "嚴格 12 欄網格、大章節編號、不對稱留白、文字對齊網格線", "motion": "幾乎不用，最多 200ms 線性", "signature": "超大數字編號、網格可見的版面、旗幟式標題", "avoid": "置中排版、裝飾插圖、圓角"},
    "kind": "style",
    "group": "介面風格",
    "name": "Swiss",
    "zh": "瑞士 / 國際主義排版",
    "desc": "嚴格的 12 欄網格、靠左 Helvetica/Univers、超大章節編號、一個強調色。現代產品設計的祖師爺。",
    "image": "../references/styles/07-swiss.png",
    "href": "https://swiss-in-css.vercel.app",
    "links": [
      {
        "label": "swiss-in-css",
        "url": "https://swiss-in-css.vercel.app"
      },
      {
        "label": "vitsoe",
        "url": "https://www.vitsoe.com"
      }
    ]
  },
  {
    "id": "tpl.style.editorial",
    "spec": {"palette": "暖米白 #FAF7F2、墨黑 #1A1A1A、暖灰 #6B6459，一個強調色（磚紅 #B4532A）", "shape": "直角或 2–4px、細髮絲線分隔", "type": "Serif 顯示字（Instrument Serif / PP Editorial / Noto Serif TC）標題 48–96px + sans 正文 17–19px、行高 1.6–1.7、首字放大", "layout": "多欄排版、引言放大、圖說、寬鬆行距與段落間距", "motion": "淡入上浮 400–600ms，滾動時慢慢揭露", "signature": "雜誌式標題、引言、大圖配圖說", "avoid": "圓角卡片、按鈕過多、霓虹色"},
    "kind": "style",
    "group": "介面風格",
    "name": "Editorial",
    "zh": "編輯 / 雜誌風",
    "desc": "Serif 顯示字標題、首字放大、引言、多欄排版、寬鬆行距。AI 品牌和創意公司當前最愛。",
    "image": "../references/styles/08-editorial.png",
    "href": "https://www.cereal-magazine.com",
    "links": [
      {
        "label": "cereal",
        "url": "https://www.cereal-magazine.com"
      },
      {
        "label": "newyorker",
        "url": "https://www.newyorker.com"
      },
      {
        "label": "atlantic",
        "url": "https://www.theatlantic.com"
      }
    ]
  },
  {
    "id": "tpl.style.minimalism",
    "spec": {"palette": "黑 #000、白 #FFF、灰 #8E8E8E，一個極小強調色（Nothing 紅 #D71921）", "shape": "直角或全圓，點陣圖示", "type": "點陣 / 等寬字（Doto、Space Mono、NDot）配 sans；字小、字距寬", "layout": "極端留白、元件極少、隱藏式導覽", "motion": "點陣逐格顯示、極慢淡入", "signature": "點陣數字、黑白介面、單一紅點強調", "avoid": "多色、陰影、裝飾"},
    "kind": "style",
    "group": "介面風格",
    "name": "Minimalism / Nothing",
    "zh": "極簡 / Nothing 風",
    "desc": "單色調、點陣字型、極端留白、隱藏式導覽。黑白加一個極小的強調色。",
    "image": "../references/styles/09-minimalism.png",
    "href": "https://nothing.tech",
    "links": [
      {
        "label": "nothing",
        "url": "https://nothing.tech"
      },
      {
        "label": "teenage.eng",
        "url": "https://www.teenage.engineering"
      },
      {
        "label": "a24",
        "url": "https://a24films.com"
      }
    ]
  },
  {
    "id": "tpl.style.y2k",
    "spec": {"palette": "鍍鉻銀 #C0C0C0、粉紫 #FF71CE、青 #01CDFE、洋紅 #B967FF、深紫底 #1A0B2E", "shape": "鍍鉻漸層字、光斑、星星貼圖、圓角膠囊", "type": "寬體 / 像素字（Monument Extended、Press Start 2P、VT323）", "layout": "拼貼、斜放元素、掃描線疊層", "motion": "閃爍、跑馬燈、彩虹漸層流動 3–6s 循環", "signature": "鍍鉻 3D 字、光斑、Windows 98 視窗框", "avoid": "用在需要長時間閱讀的頁面"},
    "kind": "style",
    "group": "介面風格",
    "name": "Y2K / Vaporwave",
    "zh": "Y2K / 蒸氣波",
    "desc": "鍍鉻字型、光斑、粉紫 + 青 + 洋紅漸層、掃描線。時尚和音樂微型網站的最愛。",
    "image": "../references/styles/10-y2k.png",
    "href": "https://webflow.com/blog/y2k-aesthetic",
    "links": [
      {
        "label": "webflow",
        "url": "https://webflow.com/blog/y2k-aesthetic"
      }
    ]
  },
  {
    "id": "tpl.style.skeuomorphism",
    "spec": {"palette": "依材質而定：金屬 #D9D9D9→#8C8C8C 漸層、皮革 #6B4226、紙 #F5F0E1", "shape": "真實材質：多層漸層 + 內外陰影 + 高光，按鈕有厚度", "type": "SF Pro / 系統字，標籤刻印效果（inset 文字陰影）", "layout": "模擬實體物件（旋鈕、開關、儀表），一個畫面一個物件為主角", "motion": "物理感：彈簧、慣性、按下沉入", "signature": "實體開關、旋鈕、儀表板、Liquid Glass 式材質", "avoid": "整頁都擬物（只用在主互動元件）"},
    "kind": "style",
    "group": "介面風格",
    "name": "Skeuomorphism Revival",
    "zh": "擬物化現代版",
    "desc": "不是 2008 年的皮革 — 2024+ 的復興版用物理材質做微互動。Apple 的 Liquid Glass 是其中一味。",
    "image": "../references/styles/11-skeuomorphism.png",
    "href": "https://basement.studio",
    "links": [
      {
        "label": "basement",
        "url": "https://basement.studio"
      },
      {
        "label": "ios 26",
        "url": "https://www.apple.com/ios/ios-26-preview/"
      }
    ]
  },
  {
    "id": "tpl.style.dark-oled",
    "spec": {"palette": "近黑底 #0A0A0A、面 #111111 / #171717、邊框 rgb(255 255 255/.08)、文字 #EDEDED / 次要 #A1A1A1、降飽和強調色（#3B82F6 調暗）", "shape": "圓角 6–10px、1px 低不透明度邊框代替陰影", "type": "Geist / Inter，正文 14px、字重 400–500、等寬數字", "layout": "高密度、側欄 + 內容、細分隔線", "motion": "150ms，hover 時邊框變亮", "signature": "Linear / Vercel 式深色介面、鍵盤快捷鍵提示", "avoid": "純黑 #000 大面積、高飽和色、白色大陰影"},
    "kind": "style",
    "group": "介面風格",
    "name": "Dark Mode / OLED-first",
    "zh": "深色 / OLED 優先",
    "desc": "接近黑的畫布（#0a0a0a）、1px 低不透明度邊框、降飽和。Linear、Vercel、Supabase 都預設深色。",
    "image": "../references/styles/12-dark-oled.png",
    "href": "https://linear.app",
    "links": [
      {
        "label": "linear",
        "url": "https://linear.app"
      },
      {
        "label": "vercel",
        "url": "https://vercel.com"
      },
      {
        "label": "supabase",
        "url": "https://supabase.com"
      },
      {
        "label": "arc",
        "url": "https://arc.net"
      }
    ]
  },
  {
    "id": "tpl.style.cyber",
    "spec": {"palette": "近黑 #05070A、螢光綠 #00FF9C、青 #00E5FF、琥珀 #FFB000；線條半透明", "shape": "直角、角落括號裝飾 ⌜⌟、切角 clip-path", "type": "等寬 JetBrains Mono / IBM Plex Mono，全大寫標籤、寬字距", "layout": "HUD 面板、格線背景、ASCII 圖", "motion": "掃描線、打字機、數字亂碼解碼 400ms", "signature": "HUD 框、終端機輸出、螢光數據", "avoid": "圓角、柔和色、serif"},
    "kind": "style",
    "group": "介面風格",
    "name": "Cyber / HUD",
    "zh": "賽博 / 未來 / HUD 風",
    "desc": "Monospace 標籤、角落括號、掃描線、ASCII 圖、綠/青/琥珀色在接近黑的底上。Web3 和 AI 基建品牌。",
    "image": "../references/styles/13-cyber.png",
    "href": "https://cursor.com",
    "links": [
      {
        "label": "cursor",
        "url": "https://cursor.com"
      },
      {
        "label": "e2b",
        "url": "https://e2b.dev"
      }
    ]
  },
  {
    "id": "tpl.style.hand-drawn",
    "spec": {"palette": "紙色 #FDFBF7、鉛筆黑 #2B2B2B、螢光筆黃 #FFE066、粉 #FFADAD", "shape": "SVG 手繪筆觸邊框（rough.js）、不完美圓角、紙紋", "type": "手寫字 Caveat / Patrick Hand / 霞鶩文楷 搭清楚的 sans 正文", "layout": "塗鴉箭頭、手繪圈選、便條紙", "motion": "筆畫描繪 stroke-dashoffset 600–1000ms", "signature": "手繪框、塗鴉插圖、螢光筆標記", "avoid": "正文也用手寫字（降低可讀性）"},
    "kind": "style",
    "group": "介面風格",
    "name": "Hand-Drawn",
    "zh": "手繪 / 塗鴉風",
    "desc": "SVG 筆觸、手寫字型、紙紋底。教育、創意工具、友善的 onboarding。",
    "image": "../references/styles/14-hand-drawn.png",
    "href": "https://excalidraw.com",
    "links": [
      {
        "label": "excalidraw",
        "url": "https://excalidraw.com"
      },
      {
        "label": "tldraw",
        "url": "https://www.tldraw.com"
      },
      {
        "label": "roughnotation",
        "url": "https://roughnotation.com"
      }
    ]
  },
  {
    "id": "tpl.style.organic",
    "spec": {"palette": "粉嫩網狀漸層：桃 #FFB4A2、薰衣草 #CDB4DB、薄荷 #B5EAD7、奶油 #FFF1E6", "shape": "SVG 不規則形狀（blob）、大圓角 24px+、無直線", "type": "柔性 serif（Fraunces、Recoleta）標題 + 圓潤 sans 正文", "layout": "流動曲線分隔區塊、形狀疊在內容後", "motion": "blob 緩慢變形 8–12s 循環", "signature": "有機色塊、漸層網格、柔性插圖", "avoid": "格線感、銳角、高對比黑白"},
    "kind": "style",
    "group": "介面風格",
    "name": "Organic / Blobby",
    "zh": "有機 / 泡泡風",
    "desc": "SVG 不規則形狀、粉嫩網狀漸層、柔性 serif。健康、美容、食品品牌。",
    "image": "../references/styles/15-organic.png",
    "href": "https://haikei.app",
    "links": [
      {
        "label": "haikei",
        "url": "https://haikei.app"
      },
      {
        "label": "blobmaker",
        "url": "https://www.blobmaker.app"
      }
    ]
  },
  {
    "id": "tpl.style.3d-spatial",
    "spec": {"palette": "淡色或深色漸層空間背景，玻璃層 rgb(255 255 255/.12)", "shape": "景深分層、z 軸分離的浮動卡片、玻璃材質", "type": "SF Pro，正文半粗 500–600（空間介面需要更粗的字）", "layout": "前景工具列浮在卡片前、WebGL hero", "motion": "視差、滑鼠跟隨傾斜、60fps 3D", "signature": "visionOS 式浮動視窗、3D 物件", "avoid": "沒有效能預算就上 WebGL"},
    "kind": "style",
    "group": "介面風格",
    "name": "3D / Spatial UI",
    "zh": "3D / 空間 UI / visionOS 風",
    "desc": "景深、分層玻璃、z 軸分離、WebGL hero 區塊。visionOS 先發；滲透到網站變成浮動卡片風。",
    "image": "../references/styles/16-3d-spatial.png",
    "href": "https://igloo.inc",
    "links": [
      {
        "label": "spline",
        "url": "https://spline.design"
      },
      {
        "label": "igloo",
        "url": "https://igloo.inc"
      },
      {
        "label": "basement",
        "url": "https://basement.studio"
      }
    ]
  },
  {
    "id": "tpl.style.dashboard",
    "spec": {"palette": "深色優先：#0F1115 底、#16181D 面、格線 rgb(255 255 255/.06)；資料色 4–6 個降飽和色", "shape": "圓角 6–8px、1px 邊框", "type": "Inter / Geist，基礎字 13–14px、tabular-nums、等寬 ID", "layout": "側欄 + 頂列 + 高密度表格與圖表、鍵盤快捷鍵可見", "motion": "100–150ms，幾乎無裝飾動畫", "signature": "密集表格、KPI 列、命令面板 ⌘K", "avoid": "大圓角、大留白、裝飾插圖"},
    "kind": "style",
    "group": "介面風格",
    "name": "Dashboard / Linear-style",
    "zh": "儀表板 / 密集資料風",
    "desc": "13–14px 基礎字級、tabular-nums、淡色格線、深色優先、鍵盤快捷鍵可見。開發者工具的「安靜底盤」風。",
    "image": "../references/styles/17-dashboard.png",
    "href": "https://linear.app",
    "links": [
      {
        "label": "linear",
        "url": "https://linear.app"
      },
      {
        "label": "posthog",
        "url": "https://posthog.com"
      },
      {
        "label": "plausible",
        "url": "https://plausible.io"
      }
    ]
  },
  {
    "id": "tpl.style.ai-native",
    "spec": {"palette": "暖米白 #F5F0E8、墨 #191919、暖灰 #73726C、低調強調色（陶土橘 #D97757）", "shape": "圓角 8–12px、細邊框、柔和陰影", "type": "編輯 serif 顯示字（Tiempos / Instrument Serif）+ 人文 sans 正文（Söhne / Inter）", "layout": "內容至上、寬鬆、長文可讀、對話框式輸入", "motion": "淡入 300ms、串流文字逐字出現", "signature": "對話輸入框、串流回覆、編輯感標題", "avoid": "霓虹漸層、機器人圖示、科技藍"},
    "kind": "style",
    "group": "介面風格",
    "name": "AI-Native",
    "zh": "AI 原生風 (Anthropic 系)",
    "desc": "暖米白畫布、編輯 serif 顯示字 + 人文 sans 內文、低調強調色、內容至上。Anthropic / Claude / Perplexity 的共同風格收斂。",
    "image": "../references/styles/18-ai-native.png",
    "href": "https://www.anthropic.com",
    "links": [
      {
        "label": "anthropic",
        "url": "https://www.anthropic.com"
      },
      {
        "label": "claude",
        "url": "https://claude.ai"
      },
      {
        "label": "perplexity",
        "url": "https://www.perplexity.ai"
      }
    ]
  },
  {
    "id": "tpl.style.awwwards-motion",
    "spec": {"palette": "依品牌，常見深底 + 一個螢光色", "shape": "全螢幕區塊、自訂游標", "type": "超大顯示字 120–240px、可變字體動畫", "layout": "整頁 WebGL、橫向捲軸、延遲揭露", "motion": "GSAP ScrollTrigger + Lenis 平滑滾動，編排 1–4s", "signature": "滾動驅動敘事、文字遮罩揭露、游標互動", "avoid": "用在工具型產品；一定要 prefers-reduced-motion 降級"},
    "kind": "style",
    "group": "介面風格",
    "name": "Awwwards Motion-Heavy",
    "zh": "獎項級互動動態",
    "desc": "整頁 WebGL、GSAP ScrollTrigger + Lenis、自訂游標、延遲揭露、橫向捲軸。工作室/作品集的領域。",
    "image": "../references/styles/19-awwwards-motion.png",
    "href": "https://lusion.co",
    "links": [
      {
        "label": "sotd",
        "url": "https://www.awwwards.com/sites_of_the_day/"
      },
      {
        "label": "lusion",
        "url": "https://lusion.co"
      },
      {
        "label": "exoape",
        "url": "https://exoape.com"
      }
    ]
  },
  {
    "id": "tpl.style.apple-liquid-glass",
    "spec": {"palette": "跟隨背景取色的透明材質；文字自動黑白切換", "shape": "膠囊與大圓角（與裝置圓角同心）、折射邊緣高光", "type": "SF Pro，標題 600–700", "layout": "浮動 tab bar 隨滾動縮小、控制項浮在內容上", "motion": "材質隨滾動變形、彈簧動畫", "signature": "Liquid Glass tab bar、浮動控制項", "avoid": "大面積玻璃蓋住正文；要有 prefers-reduced-transparency 降級"},
    "kind": "style",
    "group": "介面風格",
    "name": "Apple Liquid Glass",
    "zh": "蘋果液態玻璃",
    "desc": "WWDC 2025 發表。一種「數位材質」會折射背景、捕捉光線、隨滾動變形。Tab bar 會縮；玻璃自動適應明/暗。",
    "image": "../references/styles/20-apple-liquid-glass.png",
    "href": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
    "links": [
      {
        "label": "newsroom",
        "url": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/"
      },
      {
        "label": "hig",
        "url": "https://developer.apple.com/design/human-interface-guidelines"
      }
    ]
  },
  {
    "id": "tpl.style.material-3",
    "spec": {"palette": "M3 色彩角色（baseline 紫，淺色）：primary #6750A4、on-primary #FFFFFF、primary-container #EADDFF、on-primary-container #4F378B、secondary-container #E8DEF8、on-secondary-container #4A4458、tertiary #7D5260、tertiary-container #FFD8E4、surface #FEF7FF、surface-container-low #F7F2FA、surface-container #F3EDF7、surface-container-high #ECE6F0、surface-container-highest #E6E0E9、on-surface #1D1B20、on-surface-variant #49454F、outline #79747E、outline-variant #CAC4D0；深色 primary #D0BCFF、primary-container #4F378B、surface #141218、surface-container #211F26、on-surface #E6E0E9。可用 Material Theme Builder 從品牌色產生整組", "shape": "形狀尺度 4 / 8 / 12 / 16 / 28 / 全圓；Expressive 加入 20、32、48 與 35 種造型形狀（cookie、clover、burst、flower 等），按下時形狀變形（圓→方角）", "type": "Roboto Flex / Google Sans 配 Noto Sans TC；Display L 57/64、Headline L 32/40、Title L 22/28、Body L 16/24、Label L 14/20 字重 500；Expressive 標題用更粗的強調字重", "layout": "Navigation rail（寬 80px、選中項 56×32 藥丸指示器）或 navigation bar；容器用 surface-container 分層、少用陰影；觸控目標至少 48px", "motion": "Expressive 彈簧動效（略帶回彈），可近似 cubic-bezier(.34,1.4,.64,1)；強調減速 cubic-bezier(.05,.7,.1,1) 用在進場；狀態層 hover 8%、focus 10%、pressed 10%", "signature": "FAB（56px 圓角 16 / Large 96px 圓角 28）、extended FAB、按鈕群組、分段按鈕、filter chip（高 32、圓角 8、選中帶勾）、search bar（高 56 全圓）、形狀變形載入指示器、浮動工具列", "avoid": "自己亂配色（一律用色彩角色）、用陰影做層次（改用 surface-container 階層）、按鈕方角"},
    "kind": "style",
    "group": "介面風格",
    "name": "Material 3 Expressive",
    "zh": "材料設計 3 表現力版",
    "desc": "Google I/O 2025 發表。更濃郁的色調、更大膽的造型、更多樣的動效。Android 16 + Wear OS 6 的預設。",
    "image": "../references/styles/21-material-3.png",
    "href": "https://m3.material.io",
    "links": [
      {
        "label": "m3",
        "url": "https://m3.material.io"
      },
      {
        "label": "launch",
        "url": "https://blog.google/products/android/material-3-expressive-android-wearos-launch/"
      }
    ]
  },
  {
    "id": "tpl.style.fluent-2",
    "spec": {"palette": "Windows 中性灰 #F3F3F3 / #FFFFFF、品牌藍 #0F6CBD、文字 #242424；深色 #202020 / #292929", "shape": "圓角 4px（控制項）/ 8px（卡片、視窗）、Mica 背景取樣、Acrylic 毛玻璃", "type": "Segoe UI Variable，正文 14px、標題 20–28px 600", "layout": "左側導覽、命令列、卡片清單，密度可切換", "motion": "Fluent 曲線 cubic-bezier(.33,0,.67,1) 200–300ms、reveal 高光跟游標", "signature": "Mica 視窗、Acrylic 側欄、reveal 邊框光", "avoid": "大圓角、鮮豔多色"},
    "kind": "style",
    "group": "介面風格",
    "name": "Fluent 2 (Microsoft)",
    "zh": "Fluent 2 微軟設計系統",
    "desc": "Windows 11 / M365 / Teams / Xbox 的統一語言。Mica（背景取樣）、Acrylic（毛玻璃）、reveal highlight。",
    "image": "../references/styles/22-fluent-2.png",
    "href": "https://fluent2.microsoft.design",
    "links": [
      {
        "label": "fluent2",
        "url": "https://fluent2.microsoft.design"
      },
      {
        "label": "react.fluentui",
        "url": "https://react.fluentui.dev"
      }
    ]
  },
  {
    "id": "tpl.style.generative-ui",
    "spec": {"palette": "中性底 #FAFAFA / #0A0A0A，品牌色一個；生成中用流動漸層", "shape": "圓角 12–16px、卡片式生成區塊", "type": "Geist / Inter，等寬字顯示程式碼與參數", "layout": "對話輸入 + 依意圖生成的元件區（卡片、表格、圖表即時出現）、可編輯的 artifact 面板", "motion": "骨架屏 → 內容逐塊出現、串流文字", "signature": "prompt 輸入框、生成中的骨架、可互動的生成元件", "avoid": "假裝已經生成好（要有生成中狀態）"},
    "kind": "style",
    "group": "介面風格",
    "name": "Generative UI",
    "zh": "生成式 UI (新興)",
    "desc": "Claude Artifacts、v0.dev、Vercel AI SDK 代表的「頁面根據意圖重塑」。零底盤、內容即介面。",
    "image": "../references/styles/23-generative-ui.png",
    "href": "https://v0.dev",
    "links": [
      {
        "label": "v0",
        "url": "https://v0.dev"
      },
      {
        "label": "vercel ai",
        "url": "https://vercel.com/ai"
      }
    ]
  },
  {
    "id": "tpl.dash.posthog",
    "kind": "dashboard",
    "group": "儀表板・產品分析",
    "name": "PostHog",
    "zh": "開源產品分析",
    "desc": "開源的 Mixpanel 替代品。Funnel、留存、session replay、feature flag 一次給。資訊密度高，side nav + 大圖表為主軸。",
    "image": "../references/dashboards/posthog.png",
    "href": "https://posthog.com/product-analytics",
    "links": [
      {
        "label": "product",
        "url": "https://posthog.com"
      },
      {
        "label": "docs",
        "url": "https://posthog.com/docs"
      }
    ]
  },
  {
    "id": "tpl.dash.mixpanel",
    "kind": "dashboard",
    "group": "儀表板・產品分析",
    "name": "Mixpanel",
    "zh": "事件型行為分析",
    "desc": "分析類儀表板的教科書。Query builder 在右、圖表在左、Board 把常用報表釘上。配色極度克制。",
    "image": "../references/dashboards/mixpanel.png",
    "href": "https://mixpanel.com/",
    "links": [
      {
        "label": "product",
        "url": "https://mixpanel.com"
      },
      {
        "label": "blog",
        "url": "https://mixpanel.com/blog/"
      }
    ]
  },
  {
    "id": "tpl.dash.amplitude",
    "kind": "dashboard",
    "group": "儀表板・產品分析",
    "name": "Amplitude",
    "zh": "產品成長分析",
    "desc": "北極星指標 + Cohort + Journey。多視圖拖拉組合、KPI tile 密集排列，典型的「資料人每天看」的 layout。",
    "image": "../references/dashboards/amplitude.png",
    "href": "https://amplitude.com/amplitude-analytics",
    "links": [
      {
        "label": "product",
        "url": "https://amplitude.com"
      },
      {
        "label": "blog",
        "url": "https://amplitude.com/blog"
      }
    ]
  },
  {
    "id": "tpl.dash.plausible",
    "kind": "dashboard",
    "group": "儀表板・產品分析",
    "name": "Plausible",
    "zh": "極簡網站分析",
    "desc": "GA 的反面。單頁、無分頁、全部在一屏。「少即是多」的 dashboard 寫法示範，資訊密度刻意壓低。",
    "image": "../references/dashboards/plausible.png",
    "href": "https://plausible.io/",
    "links": [
      {
        "label": "product",
        "url": "https://plausible.io"
      },
      {
        "label": "github",
        "url": "https://plausible.io/open-source-website-analytics"
      }
    ]
  },
  {
    "id": "tpl.dash.datadog",
    "kind": "dashboard",
    "group": "儀表板・可觀測性",
    "name": "Datadog",
    "zh": "APM 監控",
    "desc": "Observability 的工業標準。深色背景 + 高密度小圖 + 時間軸刷選。dashboards、traces、logs、profiler 四大塔。",
    "image": "../references/dashboards/datadog.png",
    "href": "https://www.datadoghq.com/dg/apm/",
    "links": [
      {
        "label": "product",
        "url": "https://www.datadoghq.com"
      },
      {
        "label": "docs",
        "url": "https://docs.datadoghq.com"
      }
    ]
  },
  {
    "id": "tpl.dash.grafana",
    "kind": "dashboard",
    "group": "儀表板・可觀測性",
    "name": "Grafana",
    "zh": "開源監控儀表板",
    "desc": "模組化面板的祖師爺。Dashboard as code、JSON 可攜、panel plugin 生態。工程師的 lingua franca。",
    "image": "../references/dashboards/grafana.png",
    "href": "https://grafana.com/grafana/",
    "links": [
      {
        "label": "product",
        "url": "https://grafana.com"
      },
      {
        "label": "live demo",
        "url": "https://play.grafana.org"
      }
    ]
  },
  {
    "id": "tpl.dash.sentry",
    "kind": "dashboard",
    "group": "儀表板・可觀測性",
    "name": "Sentry",
    "zh": "錯誤追蹤與效能",
    "desc": "Issue-first 的設計哲學。列表 = 錯誤分組、進去就是 stack trace + 環境 + 影響使用者。紫色品牌深入骨髓。",
    "image": "../references/dashboards/sentry.png",
    "href": "https://sentry.io/welcome/",
    "links": [
      {
        "label": "product",
        "url": "https://sentry.io"
      },
      {
        "label": "docs",
        "url": "https://docs.sentry.io"
      }
    ]
  },
  {
    "id": "tpl.dash.honeycomb",
    "kind": "dashboard",
    "group": "儀表板・可觀測性",
    "name": "Honeycomb",
    "zh": "高基數可觀測性",
    "desc": "專打複雜分散式系統。BubbleUp 是標誌性互動——在圖上刷一塊，立刻跟你說什麼屬性在異常。",
    "image": "../references/dashboards/honeycomb.png",
    "href": "https://www.honeycomb.io/",
    "links": [
      {
        "label": "product",
        "url": "https://www.honeycomb.io"
      },
      {
        "label": "blog",
        "url": "https://www.honeycomb.io/blog"
      }
    ]
  },
  {
    "id": "tpl.dash.vercel",
    "kind": "dashboard",
    "group": "儀表板・開發者平台",
    "name": "Vercel",
    "zh": "前端部署平台",
    "desc": "Geist 設計系統的樣板。黑白主色、mono 字型、極簡 card，工程師在 Dribbble 看到就想抄。",
    "image": "../references/dashboards/vercel.png",
    "href": "https://vercel.com/",
    "links": [
      {
        "label": "product",
        "url": "https://vercel.com"
      },
      {
        "label": "geist",
        "url": "https://vercel.com/geist"
      }
    ]
  },
  {
    "id": "tpl.dash.linear",
    "kind": "dashboard",
    "group": "儀表板・開發者平台",
    "name": "Linear",
    "zh": "專案管理",
    "desc": "鍵盤優先、cmd+k 文化的集大成者。列表視覺重量壓到最低，讓內容說話。配色是 2020 年後 SaaS 的範本。",
    "image": "../references/dashboards/linear.png",
    "href": "https://linear.app/",
    "links": [
      {
        "label": "product",
        "url": "https://linear.app"
      },
      {
        "label": "method",
        "url": "https://linear.app/method"
      }
    ]
  },
  {
    "id": "tpl.dash.railway",
    "kind": "dashboard",
    "group": "儀表板・開發者平台",
    "name": "Railway",
    "zh": "基礎建設 canvas",
    "desc": "整個專案是一張畫布——service、資料庫、網路連線都在 canvas 上拖拉連接。打破清單式後台的新寫法。",
    "image": "../references/dashboards/railway.png",
    "href": "https://railway.com/",
    "links": [
      {
        "label": "product",
        "url": "https://railway.com"
      },
      {
        "label": "docs",
        "url": "https://docs.railway.com"
      }
    ]
  },
  {
    "id": "tpl.dash.fly",
    "kind": "dashboard",
    "group": "儀表板・開發者平台",
    "name": "Fly.io",
    "zh": "邊緣部署",
    "desc": "CLI first、Dashboard 是補位。但 Dashboard 做得仍然很有風格——地圖式 region 視覺化，清楚呈現「你的服務在哪」。",
    "image": "../references/dashboards/fly.png",
    "href": "https://fly.io/",
    "links": [
      {
        "label": "product",
        "url": "https://fly.io"
      },
      {
        "label": "docs",
        "url": "https://fly.io/docs"
      }
    ]
  },
  {
    "id": "tpl.dash.stripe-dash",
    "kind": "dashboard",
    "group": "儀表板・SaaS 控制台",
    "name": "Stripe Dashboard",
    "zh": "支付後台的標竿",
    "desc": "金流後台怎麼做的公認答案。Timeline、Payment detail、Logs 的三段式資訊架構被模仿無數次。",
    "image": "../references/dashboards/stripe-dash.png",
    "href": "https://stripe.com/payments",
    "links": [
      {
        "label": "stripe",
        "url": "https://stripe.com"
      },
      {
        "label": "dashboard",
        "url": "https://dashboard.stripe.com"
      }
    ]
  },
  {
    "id": "tpl.dash.resend",
    "kind": "dashboard",
    "group": "儀表板・SaaS 控制台",
    "name": "Resend",
    "zh": "郵件 API 後台",
    "desc": "Vercel 系設計的另一個代表。深灰背景、淡色高亮、mono 時間戳。Email log + deliverability 一頁搞定。",
    "image": "../references/dashboards/resend.png",
    "href": "https://resend.com/",
    "links": [
      {
        "label": "product",
        "url": "https://resend.com"
      },
      {
        "label": "docs",
        "url": "https://resend.com/docs"
      }
    ]
  },
  {
    "id": "tpl.dash.supabase",
    "kind": "dashboard",
    "group": "儀表板・SaaS 控制台",
    "name": "Supabase Studio",
    "zh": "Postgres 瀏覽器後台",
    "desc": "Firebase 的開源對手。Table editor、SQL editor、auth、storage、realtime 塞在一個左欄下。綠色品牌識別極強。",
    "image": "../references/dashboards/supabase.png",
    "href": "https://supabase.com/",
    "links": [
      {
        "label": "product",
        "url": "https://supabase.com"
      },
      {
        "label": "dashboard",
        "url": "https://supabase.com/dashboard"
      }
    ]
  },
  {
    "id": "tpl.dash.clerk",
    "kind": "dashboard",
    "group": "儀表板・SaaS 控制台",
    "name": "Clerk",
    "zh": "認證服務後台",
    "desc": "認證類後台的設計基準。User list、Organization、Session、JWT template 的分類乾淨到可以當 UX 教材。",
    "image": "../references/dashboards/clerk.png",
    "href": "https://clerk.com/",
    "links": [
      {
        "label": "product",
        "url": "https://clerk.com"
      },
      {
        "label": "docs",
        "url": "https://clerk.com/docs"
      }
    ]
  },
  {
    "id": "tpl.dash.mercury",
    "kind": "dashboard",
    "group": "儀表板・金融財務",
    "name": "Mercury",
    "zh": "新創銀行後台",
    "desc": "銀行後台少見的「優雅」。大數字、留白、淡藍主色，交易列表的 typography 處理優於幾乎所有同類。",
    "image": "../references/dashboards/mercury.png",
    "href": "https://mercury.com/",
    "links": [
      {
        "label": "product",
        "url": "https://mercury.com"
      },
      {
        "label": "blog",
        "url": "https://mercury.com/blog"
      }
    ]
  },
  {
    "id": "tpl.dash.ramp",
    "kind": "dashboard",
    "group": "儀表板・金融財務",
    "name": "Ramp",
    "zh": "企業卡 + 費用管理",
    "desc": "費用類後台的新派代表。Table 密度大、filter 強、每筆交易可展開細節。深色模式做得特別穩。",
    "image": "../references/dashboards/ramp.png",
    "href": "https://ramp.com/",
    "links": [
      {
        "label": "product",
        "url": "https://ramp.com"
      },
      {
        "label": "blog",
        "url": "https://ramp.com/blog"
      }
    ]
  },
  {
    "id": "tpl.dash.brex",
    "kind": "dashboard",
    "group": "儀表板・金融財務",
    "name": "Brex",
    "zh": "企業卡 + 現金管理",
    "desc": "Ramp 的對手，走更「金融機構」感。卡片管理、月結、預算控制是強項，列表視覺層次處理很細。",
    "image": "../references/dashboards/brex.png",
    "href": "https://www.brex.com/",
    "links": [
      {
        "label": "product",
        "url": "https://www.brex.com"
      },
      {
        "label": "journal",
        "url": "https://www.brex.com/journal"
      }
    ]
  },
  {
    "id": "tpl.dash.attio",
    "kind": "dashboard",
    "group": "儀表板・客戶關係",
    "name": "Attio",
    "zh": "新派 CRM",
    "desc": "Notion × Airtable × Salesforce 三者合一。欄位可隨意拉、list 可切成 kanban / timeline / calendar。現代 CRM 的標竿。",
    "image": "../references/dashboards/attio.png",
    "href": "https://attio.com/",
    "links": [
      {
        "label": "product",
        "url": "https://attio.com"
      },
      {
        "label": "blog",
        "url": "https://attio.com/blog"
      }
    ]
  },
  {
    "id": "tpl.dash.hubspot",
    "kind": "dashboard",
    "group": "儀表板・客戶關係",
    "name": "HubSpot",
    "zh": "傳統大型 CRM",
    "desc": "功能極多、介面要照顧非技術使用者。Contact / Company / Deal / Ticket 的四段式資訊架構是 B2B SaaS 的經典解法。",
    "image": "../references/dashboards/hubspot.png",
    "href": "https://www.hubspot.com/products/crm",
    "links": [
      {
        "label": "product",
        "url": "https://www.hubspot.com"
      },
      {
        "label": "crm",
        "url": "https://www.hubspot.com/products/crm"
      }
    ]
  },
  {
    "id": "tpl.dash.anthropic-console",
    "kind": "dashboard",
    "group": "儀表板・AI 平台",
    "name": "Anthropic Console",
    "zh": "Claude 開發者後台",
    "desc": "Workbench、prompt library、usage。配色極克制、以 Claude Orange 為單一強調色，是 2025 年新 LLM 後台的範本。",
    "image": "../references/dashboards/anthropic-console.png",
    "href": "https://www.anthropic.com/claude",
    "links": [
      {
        "label": "console",
        "url": "https://console.anthropic.com"
      },
      {
        "label": "docs",
        "url": "https://docs.claude.com"
      }
    ]
  },
  {
    "id": "tpl.dash.replicate",
    "kind": "dashboard",
    "group": "儀表板・AI 平台",
    "name": "Replicate",
    "zh": "模型 host + playground",
    "desc": "每個模型都是一個 playground 頁。輸入右表單、輸出左側、API usage 拆 tab。模型 marketplace 的典型 layout。",
    "image": "../references/dashboards/replicate.png",
    "href": "https://replicate.com/",
    "links": [
      {
        "label": "product",
        "url": "https://replicate.com"
      },
      {
        "label": "explore",
        "url": "https://replicate.com/explore"
      }
    ]
  },
  {
    "id": "tpl.dash.shadcn-dash",
    "kind": "dashboard",
    "group": "儀表板・內部後台",
    "name": "shadcn/ui Dashboard",
    "zh": "複製貼上後台樣板",
    "desc": "2025 年最常被 AI 生成的 dashboard 樣貌。Sidebar + Card KPI + Table + Chart，是 Claude / v0 / Cursor 的預設長相。",
    "image": "../references/dashboards/shadcn-dash.png",
    "href": "https://ui.shadcn.com/examples/dashboard",
    "links": [
      {
        "label": "example",
        "url": "https://ui.shadcn.com/examples/dashboard"
      },
      {
        "label": "blocks",
        "url": "https://ui.shadcn.com/blocks"
      }
    ]
  },
  {
    "id": "tpl.dash.tremor",
    "kind": "dashboard",
    "group": "儀表板・內部後台",
    "name": "Tremor",
    "zh": "Dashboard 專用 React 元件",
    "desc": "React dashboard 元件庫的首選。Card、KPI、Chart、Table 都調教到 pixel-perfect，是 shadcn/ui 的分析頁補位。",
    "image": "../references/dashboards/tremor.png",
    "href": "https://tremor.so/",
    "links": [
      {
        "label": "product",
        "url": "https://tremor.so"
      },
      {
        "label": "blocks",
        "url": "https://blocks.tremor.so"
      }
    ]
  },
  {
    "id": "tpl.demo.liquid-glass-visit-manager",
    "kind": "demo",
    "group": "完整頁面",
    "name": "Liquid Glass Fintech",
    "zh": "液態玻璃理財後台",
    "desc": "淺紫底、白色圓角主殼、玻璃卡片、Bento KPI、環形量表、紫色藥丸 CTA。四個畫面：總覽、案件列表、案件詳情、訪視表單。",
    "image": "demos/liquid-glass-visit-manager/preview.png",
    "href": "demos/liquid-glass-visit-manager/index.html",
    "links": [
      {
        "label": "README",
        "url": "demos/liquid-glass-visit-manager/README.md"
      }
    ]
  },
  {
    "id": "tpl.demo.wayline",
    "kind": "demo",
    "group": "完整頁面",
    "name": "Wayline Style",
    "zh": "圓弧浮動側欄後台",
    "desc": "左側圓弧浮動 icon 側欄（sticky）、Wayline 配色與字型，無圖表的資料列表型後台。",
    "image": "demos/visit-agent/preview.png",
    "href": "demos/visit-agent/04_wayline_style.html",
    "links": []
  }
],
components: [
  // ---------- 按鈕 ----------
  {
    id: 'cmp.button.filled', group: '按鈕', name: 'Filled', zh: '實心主要按鈕',
    desc: '頁面上最重要的動作。一個區塊只放一顆。',
    html: `<button class="x-btn-filled">儲存變更</button>`,
    css: `.x-btn-filled{font:600 14px/1 system-ui,sans-serif;padding:11px 18px;border:0;border-radius:8px;background:#4F46E5;color:#fff;cursor:pointer;transition:background .15s,transform .1s}
.x-btn-filled:hover{background:#4338CA}
.x-btn-filled:active{transform:translateY(1px)}
.x-btn-filled:focus-visible{outline:2px solid #4F46E5;outline-offset:2px}`
  },
  {
    id: 'cmp.button.outline', group: '按鈕', name: 'Outline', zh: '外框次要按鈕',
    desc: '和主要按鈕並排的次要動作，例如「取消」。',
    html: `<button class="x-btn-outline">取消</button>`,
    css: `.x-btn-outline{font:600 14px/1 system-ui,sans-serif;padding:10px 17px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;color:#18181B;cursor:pointer;transition:border-color .15s,background .15s}
.x-btn-outline:hover{border-color:#A1A1AA;background:#FAFAFA}
.x-btn-outline:focus-visible{outline:2px solid #4F46E5;outline-offset:2px}`
  },
  {
    id: 'cmp.button.ghost', group: '按鈕', name: 'Ghost', zh: '幽靈按鈕',
    desc: '工具列、表格列內的低權重動作。平常沒有底色。',
    html: `<button class="x-btn-ghost">編輯</button>`,
    css: `.x-btn-ghost{font:500 14px/1 system-ui,sans-serif;padding:10px 14px;border:0;border-radius:8px;background:transparent;color:#3F3F46;cursor:pointer;transition:background .15s}
.x-btn-ghost:hover{background:#F4F4F5}
.x-btn-ghost:focus-visible{outline:2px solid #4F46E5;outline-offset:2px}`
  },
  {
    id: 'cmp.button.soft', group: '按鈕', name: 'Soft', zh: '淡色底按鈕',
    desc: '比外框按鈕有存在感、又不搶主要按鈕。標籤式動作常用。',
    html: `<button class="x-btn-soft">加入收藏</button>`,
    css: `.x-btn-soft{font:600 14px/1 system-ui,sans-serif;padding:11px 18px;border:0;border-radius:8px;background:#EEF2FF;color:#3730A3;cursor:pointer;transition:background .15s}
.x-btn-soft:hover{background:#E0E7FF}
.x-btn-soft:focus-visible{outline:2px solid #4F46E5;outline-offset:2px}`
  },
  {
    id: 'cmp.button.pill', group: '按鈕', name: 'Pill', zh: '藥丸深色按鈕',
    desc: '全圓角深色按鈕，行銷頁 CTA 與 iOS 風介面常見。',
    html: `<button class="x-btn-pill">開始使用 <span aria-hidden="true">→</span></button>`,
    css: `.x-btn-pill{font:600 14px/1 system-ui,sans-serif;padding:12px 22px;border:0;border-radius:999px;background:#111;color:#fff;cursor:pointer;display:inline-flex;gap:8px;align-items:center;transition:gap .2s,background .15s}
.x-btn-pill:hover{gap:12px;background:#000}
.x-btn-pill:focus-visible{outline:2px solid #111;outline-offset:3px}`
  },
  {
    id: 'cmp.button.brutal', group: '按鈕', name: 'Brutal', zh: '粗野硬陰影按鈕',
    desc: '黑粗邊 + 無模糊硬偏移陰影，按下去陰影消失像真的被壓下。Neo-Brutalism 風格用。',
    html: `<button class="x-btn-brutal">送出</button>`,
    css: `.x-btn-brutal{font:700 15px/1 system-ui,sans-serif;padding:12px 20px;border:2px solid #111;border-radius:6px;background:#FFD43B;color:#111;box-shadow:4px 4px 0 #111;cursor:pointer;transition:transform .08s,box-shadow .08s}
.x-btn-brutal:hover{transform:translate(-1px,-1px);box-shadow:5px 5px 0 #111}
.x-btn-brutal:active{transform:translate(4px,4px);box-shadow:0 0 0 #111}
.x-btn-brutal:focus-visible{outline:2px dashed #111;outline-offset:4px}`
  },
  {
    id: 'cmp.button.shiny', group: '按鈕', name: 'Shiny', zh: '流光邊框按鈕',
    desc: '深色按鈕 + 會繞圈流動的漸層邊框。適合 AI 產品或新功能入口，一頁最多一顆。',
    html: `<button class="x-btn-shiny"><span>試用 AI 助理</span></button>`,
    css: `@property --x-shiny-a{syntax:'<angle>';initial-value:0deg;inherits:false}
.x-btn-shiny{position:relative;font:600 14px/1 system-ui,sans-serif;padding:1px;border:0;border-radius:10px;background:conic-gradient(from var(--x-shiny-a),#6366F1,#EC4899,#F59E0B,#6366F1);cursor:pointer;animation:x-shiny-spin 3s linear infinite}
.x-btn-shiny span{display:block;padding:11px 18px;border-radius:9px;background:#0B0B12;color:#fff}
.x-btn-shiny:focus-visible{outline:2px solid #6366F1;outline-offset:3px}
@keyframes x-shiny-spin{to{--x-shiny-a:360deg}}`
  },
  {
    id: 'cmp.button.loading', group: '按鈕', name: 'Loading', zh: '載入中按鈕',
    desc: '送出後按鈕進入載入狀態、鎖住防連點。點擊試試看。',
    behavior: '點擊後設 aria-busy="true" 約 1.5 秒，期間 disabled。',
    html: `<button class="x-btn-loading" data-ux="busy"><span class="x-btn-loading__spin" aria-hidden="true"></span><span>付款</span></button>`,
    css: `.x-btn-loading{font:600 14px/1 system-ui,sans-serif;padding:11px 18px;border:0;border-radius:8px;background:#0F766E;color:#fff;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-width:96px;justify-content:center}
.x-btn-loading__spin{width:14px;height:14px;border:2px solid rgb(255 255 255/.35);border-top-color:#fff;border-radius:50%;display:none;animation:x-spin .7s linear infinite}
.x-btn-loading[aria-busy=true]{opacity:.85;cursor:progress}
.x-btn-loading[aria-busy=true] .x-btn-loading__spin{display:block}
@keyframes x-spin{to{transform:rotate(360deg)}}`
  },
  {
    id: 'cmp.button.icon', group: '按鈕', name: 'Icon Button', zh: '圖示按鈕',
    desc: '只有圖示的按鈕，一定要有 aria-label。觸控尺寸至少 40px。',
    html: `<button class="x-btn-icon" aria-label="更多選項"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>`,
    css: `.x-btn-icon{width:40px;height:40px;display:grid;place-items:center;border:1px solid #E4E4E7;border-radius:10px;background:#fff;color:#3F3F46;cursor:pointer;transition:background .15s}
.x-btn-icon:hover{background:#F4F4F5}
.x-btn-icon:focus-visible{outline:2px solid #4F46E5;outline-offset:2px}`
  },

  // ---------- 卡片 ----------
  {
    id: 'cmp.card.bordered', group: '卡片', name: 'Bordered', zh: '細邊框卡片',
    desc: '1px 邊框、不加陰影。shadcn 預設樣子，資料密集的後台最耐看。',
    html: `<article class="x-card-border"><p class="x-card-border__k">本月營收</p><p class="x-card-border__v">NT$ 482,300</p><p class="x-card-border__d">比上月 +12.4%</p></article>`,
    css: `.x-card-border{width:220px;padding:18px;border:1px solid #E4E4E7;border-radius:12px;background:#fff;font-family:system-ui,sans-serif}
.x-card-border__k{margin:0;font-size:13px;color:#71717A}
.x-card-border__v{margin:6px 0 4px;font-size:24px;font-weight:650;color:#18181B;font-variant-numeric:tabular-nums}
.x-card-border__d{margin:0;font-size:13px;color:#15803D}`
  },
  {
    id: 'cmp.card.elevated', group: '卡片', name: 'Elevated', zh: '多層陰影卡片',
    desc: '三層疊加的柔和陰影，滑過會再浮起一點。行銷頁、產品卡常用。',
    html: `<article class="x-card-elev"><h4>專業方案</h4><p>無限專案、優先客服、進階報表。</p></article>`,
    css: `.x-card-elev{width:220px;padding:20px;border-radius:14px;background:#fff;font-family:system-ui,sans-serif;box-shadow:0 1px 2px rgb(0 0 0/.04),0 6px 16px -4px rgb(0 0 0/.08),0 18px 40px -16px rgb(0 0 0/.12);transition:transform .2s,box-shadow .2s}
.x-card-elev:hover{transform:translateY(-3px);box-shadow:0 2px 4px rgb(0 0 0/.04),0 12px 24px -6px rgb(0 0 0/.12),0 28px 56px -20px rgb(0 0 0/.18)}
.x-card-elev h4{margin:0 0 6px;font-size:16px;color:#18181B}
.x-card-elev p{margin:0;font-size:13px;line-height:1.6;color:#52525B}`
  },
  {
    id: 'cmp.card.glass', group: '卡片', name: 'Glass', zh: '毛玻璃卡片',
    desc: '半透明 + backdrop-blur，底下要有彩色背景才看得出效果。只用在浮在內容上的面板。',
    stage: 'gradient',
    html: `<article class="x-card-glass"><h4>今日步數</h4><p>8,432 步</p></article>`,
    css: `.x-card-glass{width:200px;padding:20px;border-radius:18px;background:rgb(255 255 255/.22);border:1px solid rgb(255 255 255/.45);backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);color:#fff;font-family:system-ui,sans-serif;box-shadow:0 8px 32px rgb(31 38 135/.2)}
.x-card-glass h4{margin:0 0 6px;font-size:13px;font-weight:500;opacity:.9}
.x-card-glass p{margin:0;font-size:24px;font-weight:650}`
  },
  {
    id: 'cmp.card.neumorphic', group: '卡片', name: 'Neumorphic', zh: '新擬態浮雕卡片',
    desc: '和背景同色，靠一亮一暗兩道陰影做出浮雕。背景色必須跟卡片一樣。',
    stage: 'neu',
    html: `<article class="x-card-neu"><span class="x-card-neu__ring">72%</span><p>電量</p></article>`,
    css: `.x-card-neu{width:180px;padding:22px;border-radius:24px;background:#E6E9EF;box-shadow:9px 9px 18px #C4C8D0,-9px -9px 18px #FFFFFF;font-family:system-ui,sans-serif;text-align:center;color:#4B5563}
.x-card-neu__ring{display:grid;place-items:center;width:84px;height:84px;margin:0 auto 10px;border-radius:50%;box-shadow:inset 6px 6px 12px #C4C8D0,inset -6px -6px 12px #FFFFFF;font-size:20px;font-weight:700;color:#374151}
.x-card-neu p{margin:0;font-size:13px}`
  },
  {
    id: 'cmp.card.brutal', group: '卡片', name: 'Brutalist', zh: '粗野主義卡片',
    desc: '粗黑框、硬陰影、高彩度色塊。',
    html: `<article class="x-card-brutal"><span class="x-card-brutal__tag">NEW</span><h4>週報自動寄送</h4><p>每週一早上 9 點寄到信箱。</p></article>`,
    css: `.x-card-brutal{width:220px;padding:18px;border:2px solid #111;border-radius:8px;background:#A7F3D0;box-shadow:6px 6px 0 #111;font-family:system-ui,sans-serif;color:#111}
.x-card-brutal__tag{display:inline-block;padding:2px 8px;border:2px solid #111;background:#FDE047;font-size:11px;font-weight:800;letter-spacing:.05em}
.x-card-brutal h4{margin:10px 0 4px;font-size:17px}
.x-card-brutal p{margin:0;font-size:13px;line-height:1.5}`
  },
  {
    id: 'cmp.card.tilt', group: '卡片', name: '3D Tilt', zh: '3D 傾斜卡片',
    desc: '滑鼠移上去卡片往後傾、光澤滑過。作品集、商品卡用。',
    stage: 'dark',
    html: `<div class="x-card-tilt"><div class="x-card-tilt__inner"><h4>Aurora</h4><p>限量 200 組</p></div></div>`,
    css: `.x-card-tilt{perspective:700px}
.x-card-tilt__inner{position:relative;width:200px;height:130px;padding:18px;border-radius:16px;background:linear-gradient(135deg,#1E1B4B,#4C1D95);color:#fff;font-family:system-ui,sans-serif;transition:transform .35s cubic-bezier(.2,.8,.2,1);overflow:hidden}
.x-card-tilt__inner::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgb(255 255 255/.25) 50%,transparent 65%);transform:translateX(-100%);transition:transform .6s}
.x-card-tilt:hover .x-card-tilt__inner{transform:rotateX(12deg) rotateY(-14deg) scale(1.03)}
.x-card-tilt:hover .x-card-tilt__inner::after{transform:translateX(100%)}
.x-card-tilt h4{margin:0;font-size:20px}
.x-card-tilt p{margin:4px 0 0;font-size:13px;opacity:.75}`
  },
  {
    id: 'cmp.card.bento', group: '卡片', name: 'Bento Grid', zh: '便當格版面',
    desc: '大小不一的磚塊拼成一個區塊，一磚講一件事。功能介紹區最常用。',
    html: `<div class="x-bento"><div class="x-bento__a">同步</div><div class="x-bento__b">離線可用</div><div class="x-bento__c">99.9%</div><div class="x-bento__d">端對端加密</div></div>`,
    css: `.x-bento{display:grid;grid-template-columns:repeat(3,72px);grid-template-rows:repeat(2,58px);gap:8px;font:600 12px/1.3 system-ui,sans-serif}
.x-bento>div{border-radius:14px;padding:10px;display:flex;align-items:flex-end}
.x-bento__a{grid-column:span 2;background:#18181B;color:#fff}
.x-bento__b{grid-row:span 2;background:#FDE68A;color:#713F12}
.x-bento__c{background:#DBEAFE;color:#1E3A8A;font-size:16px}
.x-bento__d{background:#F4F4F5;color:#3F3F46}`
  },

  // ---------- 輸入 ----------
  {
    id: 'cmp.input.outlined', group: '輸入欄位', name: 'Outlined + 錯誤狀態', zh: '外框輸入欄＋驗證',
    desc: '標籤在上、說明在下。輸入不合格式時邊框變紅並顯示具體錯誤。試著輸入不含 @ 的文字。',
    behavior: '輸入時檢查 Email 格式，不合格設 aria-invalid="true"。',
    html: `<label class="x-in-out"><span>Email</span><input type="email" placeholder="name@example.com" data-ux="validate-email"><small>Email 格式不正確</small></label>`,
    css: `.x-in-out{display:grid;gap:6px;width:240px;font-family:system-ui,sans-serif}
.x-in-out span{font-size:13px;font-weight:600;color:#27272A}
.x-in-out input{font:14px system-ui,sans-serif;padding:10px 12px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;color:#18181B;transition:border-color .15s,box-shadow .15s}
.x-in-out input:focus{outline:0;border-color:#6366F1;box-shadow:0 0 0 3px rgb(99 102 241/.18)}
.x-in-out input[aria-invalid=true]{border-color:#DC2626;box-shadow:0 0 0 3px rgb(220 38 38/.12)}
.x-in-out small{font-size:12px;color:#DC2626;visibility:hidden}
.x-in-out input[aria-invalid=true]+small{visibility:visible}`
  },
  {
    id: 'cmp.input.floating', group: '輸入欄位', name: 'Floating Label', zh: '浮動標籤輸入欄',
    desc: '標籤一開始在欄位裡，聚焦或有值時縮小浮到上緣。Material 風格。',
    html: `<label class="x-in-float"><input placeholder=" "><span>姓名</span></label>`,
    css: `.x-in-float{position:relative;display:block;width:240px;font-family:system-ui,sans-serif}
.x-in-float input{width:100%;box-sizing:border-box;font:15px system-ui,sans-serif;padding:20px 12px 8px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;color:#18181B}
.x-in-float span{position:absolute;left:12px;top:15px;font-size:15px;color:#71717A;pointer-events:none;transition:all .15s ease}
.x-in-float input:focus{outline:0;border-color:#6366F1}
.x-in-float input:focus+span,.x-in-float input:not(:placeholder-shown)+span{top:6px;font-size:11px;color:#4F46E5}`
  },
  {
    id: 'cmp.input.underline', group: '輸入欄位', name: 'Underline', zh: '底線輸入欄',
    desc: '只有一條底線，聚焦時從中間長出強調色。編輯風、極簡風表單。',
    html: `<label class="x-in-line"><input placeholder="訂閱電子報"><i></i></label>`,
    css: `.x-in-line{position:relative;display:block;width:240px}
.x-in-line input{width:100%;box-sizing:border-box;font:15px Georgia,serif;padding:10px 0;border:0;border-bottom:1px solid #A1A1AA;background:transparent;color:#18181B}
.x-in-line input:focus{outline:0}
.x-in-line i{position:absolute;left:50%;right:50%;bottom:0;height:2px;background:#18181B;transition:left .25s,right .25s}
.x-in-line input:focus+i{left:0;right:0}`
  },
  {
    id: 'cmp.input.search', group: '輸入欄位', name: 'Pill Search', zh: '藥丸搜尋欄＋快捷鍵',
    desc: '圓角搜尋欄，右邊顯示鍵盤快捷鍵。開發者工具、文件站常見。',
    html: `<label class="x-in-search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input placeholder="搜尋文件"><kbd>⌘K</kbd></label>`,
    css: `.x-in-search{display:flex;align-items:center;gap:8px;width:260px;padding:9px 10px 9px 14px;border:1px solid #E4E4E7;border-radius:999px;background:#FAFAFA;color:#71717A;font-family:system-ui,sans-serif}
.x-in-search:focus-within{border-color:#A1A1AA;background:#fff}
.x-in-search input{flex:1;min-width:0;border:0;background:transparent;font:14px system-ui,sans-serif;color:#18181B;outline:0}
.x-in-search kbd{font:500 11px ui-monospace,monospace;padding:3px 6px;border:1px solid #E4E4E7;border-radius:6px;background:#fff;color:#52525B}`
  },
  {
    id: 'cmp.input.otp', group: '輸入欄位', name: 'OTP', zh: '分格驗證碼',
    desc: '六格數字，輸入一格自動跳下一格，倒退鍵回上一格。',
    behavior: '輸入數字自動跳下一格；Backspace 在空格時回上一格。',
    html: `<div class="x-otp" data-ux="otp"><input inputmode="numeric" maxlength="1" aria-label="第 1 碼"><input inputmode="numeric" maxlength="1" aria-label="第 2 碼"><input inputmode="numeric" maxlength="1" aria-label="第 3 碼"><input inputmode="numeric" maxlength="1" aria-label="第 4 碼"><input inputmode="numeric" maxlength="1" aria-label="第 5 碼"><input inputmode="numeric" maxlength="1" aria-label="第 6 碼"></div>`,
    css: `.x-otp{display:flex;gap:8px}
.x-otp input{width:38px;height:46px;text-align:center;font:600 20px ui-monospace,monospace;border:1px solid #D4D4D8;border-radius:10px;background:#fff;color:#18181B}
.x-otp input:focus{outline:0;border-color:#6366F1;box-shadow:0 0 0 3px rgb(99 102 241/.18)}`
  },

  // ---------- 選擇 ----------
  {
    id: 'cmp.select.dropdown', group: '選擇控制', name: 'Dropdown Select', zh: '自訂下拉選單',
    desc: '有 hover、focus、展開、已選取（勾號）四種狀態，Esc 關閉。點開試試。',
    behavior: 'trigger 切換 aria-expanded；點選項更新 trigger 文字並標 aria-selected；Esc 或點外面關閉。',
    html: `<div class="x-dd" data-ux="dropdown"><button class="x-dd__trigger" aria-haspopup="listbox" aria-expanded="false"><span>最新發文</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg></button><ul class="x-dd__menu" role="listbox"><li role="option" aria-selected="true">最新發文</li><li role="option">價格高到低</li><li role="option">價格低到高</li><li role="option" aria-disabled="true">依距離（需開啟定位）</li></ul></div>`,
    css: `.x-dd{position:relative;font-family:system-ui,sans-serif}
.x-dd__trigger{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:180px;font:500 14px system-ui,sans-serif;padding:9px 12px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;color:#18181B;cursor:pointer}
.x-dd__trigger:hover{border-color:#A1A1AA}
.x-dd__trigger:focus-visible{outline:2px solid #6366F1;outline-offset:2px}
.x-dd__trigger svg{transition:transform .18s}
.x-dd__trigger[aria-expanded=true]{background:#F4F4F5}
.x-dd__trigger[aria-expanded=true] svg{transform:rotate(180deg)}
.x-dd__menu{position:absolute;z-index:5;top:calc(100% + 6px);left:0;min-width:100%;margin:0;padding:4px;list-style:none;border:1px solid #E4E4E7;border-radius:10px;background:#fff;box-shadow:0 10px 30px -10px rgb(0 0 0/.25);opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .14s,transform .14s}
.x-dd__trigger[aria-expanded=true]+.x-dd__menu{opacity:1;transform:none;pointer-events:auto}
.x-dd__menu li{position:relative;padding:8px 10px 8px 28px;border-radius:6px;font-size:14px;color:#27272A;cursor:pointer;white-space:nowrap}
.x-dd__menu li:hover{background:#F4F4F5}
.x-dd__menu li[aria-selected=true]::before{content:"✓";position:absolute;left:10px;color:#4F46E5;font-weight:700}
.x-dd__menu li[aria-disabled=true]{opacity:.4;cursor:not-allowed}`
  },
  {
    id: 'cmp.select.segmented', group: '選擇控制', name: 'Segmented Control', zh: '分段切換',
    desc: '2–4 個互斥選項並排，選中的那格有白色滑塊。檢視模式切換常用。',
    behavior: '點選項設 aria-pressed="true"，其他設 false。',
    html: `<div class="x-seg" data-ux="single"><button aria-pressed="true">日</button><button aria-pressed="false">週</button><button aria-pressed="false">月</button><button aria-pressed="false">年</button></div>`,
    css: `.x-seg{display:inline-flex;padding:3px;border-radius:10px;background:#F4F4F5;font-family:system-ui,sans-serif}
.x-seg button{font:500 13px system-ui,sans-serif;padding:7px 16px;border:0;border-radius:8px;background:transparent;color:#52525B;cursor:pointer;transition:background .15s,color .15s,box-shadow .15s}
.x-seg button[aria-pressed=true]{background:#fff;color:#18181B;box-shadow:0 1px 3px rgb(0 0 0/.12)}`
  },
  {
    id: 'cmp.select.switch', group: '選擇控制', name: 'Switch', zh: '開關',
    desc: '立即生效的設定用開關；要按「儲存」才生效的用核取方塊。',
    behavior: '點擊切換 aria-checked。',
    html: `<button class="x-switch" role="switch" aria-checked="true" data-ux="toggle-checked"><span></span></button><span class="x-switch__label">LINE 通知</span>`,
    css: `.x-switch{position:relative;width:44px;height:26px;border:0;border-radius:999px;background:#D4D4D8;cursor:pointer;transition:background .2s;vertical-align:middle}
.x-switch span{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgb(0 0 0/.25);transition:transform .2s cubic-bezier(.3,.7,.4,1.4)}
.x-switch[aria-checked=true]{background:#16A34A}
.x-switch[aria-checked=true] span{transform:translateX(18px)}
.x-switch:focus-visible{outline:2px solid #16A34A;outline-offset:2px}
.x-switch__label{margin-left:10px;font:14px system-ui,sans-serif;color:#27272A;vertical-align:middle}`
  },
  {
    id: 'cmp.select.chips', group: '選擇控制', name: 'Filter Chips', zh: '篩選標籤（多選）',
    desc: '可多選的篩選條件，選中時帶勾號。',
    behavior: '點擊切換各自的 aria-pressed。',
    html: `<div class="x-chips"><button aria-pressed="true" data-ux="toggle-pressed">台北</button><button aria-pressed="false" data-ux="toggle-pressed">新北</button><button aria-pressed="true" data-ux="toggle-pressed">桃園</button><button aria-pressed="false" data-ux="toggle-pressed">台中</button></div>`,
    css: `.x-chips{display:flex;flex-wrap:wrap;gap:8px}
.x-chips button{font:500 13px system-ui,sans-serif;padding:7px 12px;border:1px solid #D4D4D8;border-radius:999px;background:#fff;color:#3F3F46;cursor:pointer;transition:all .15s}
.x-chips button[aria-pressed=true]{border-color:#0F766E;background:#F0FDFA;color:#115E59}
.x-chips button[aria-pressed=true]::before{content:"✓ ";font-weight:700}`
  },
  {
    id: 'cmp.select.checkbox', group: '選擇控制', name: 'Checkbox List', zh: '核取方塊清單',
    desc: '自訂外觀的核取方塊，保留原生 input 的鍵盤與無障礙行為。',
    html: `<div class="x-check"><label><input type="checkbox" checked><span>健康檢查表</span></label><label><input type="checkbox"><span>責任保險證明</span></label><label><input type="checkbox" disabled><span>登記證（尚未到期）</span></label></div>`,
    css: `.x-check{display:grid;gap:10px;font:14px system-ui,sans-serif;color:#27272A}
.x-check label{display:flex;align-items:center;gap:10px;cursor:pointer}
.x-check input{appearance:none;width:18px;height:18px;margin:0;border:1.5px solid #A1A1AA;border-radius:5px;display:grid;place-items:center;cursor:pointer;transition:all .12s}
.x-check input:checked{background:#4F46E5;border-color:#4F46E5}
.x-check input:checked::after{content:"";width:5px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-1px,-1px)}
.x-check input:focus-visible{outline:2px solid #4F46E5;outline-offset:2px}
.x-check input:disabled,.x-check input:disabled+span{opacity:.45;cursor:not-allowed}`
  },

  // ---------- 導覽 ----------
  {
    id: 'cmp.nav.tabs', group: '導覽', name: 'Underline Tabs', zh: '底線分頁',
    desc: '選中的分頁下方有指示線。同一頁內切換內容用。',
    behavior: '點分頁設 aria-selected="true"，其他設 false。',
    html: `<div class="x-tabs" role="tablist" data-ux="tabs"><button role="tab" aria-selected="true">總覽</button><button role="tab" aria-selected="false">案件</button><button role="tab" aria-selected="false">文件</button><button role="tab" aria-selected="false">設定</button></div>`,
    css: `.x-tabs{display:flex;gap:4px;border-bottom:1px solid #E4E4E7;font-family:system-ui,sans-serif}
.x-tabs button{position:relative;font:500 14px system-ui,sans-serif;padding:10px 12px;border:0;background:transparent;color:#71717A;cursor:pointer}
.x-tabs button:hover{color:#27272A}
.x-tabs button[aria-selected=true]{color:#18181B}
.x-tabs button[aria-selected=true]::after{content:"";position:absolute;left:8px;right:8px;bottom:-1px;height:2px;border-radius:2px;background:#18181B}`
  },
  {
    id: 'cmp.nav.pill', group: '導覽', name: 'Floating Pill Nav', zh: '浮動藥丸導覽列',
    desc: '懸浮在頁面上方的圓角導覽列，帶毛玻璃。Linear、Vercel 官網風格。',
    behavior: '點項目設 aria-current="page"。',
    stage: 'gradient',
    html: `<nav class="x-pillnav" data-ux="current"><a aria-current="page">產品</a><a>方案</a><a>案例</a><a>文件</a></nav>`,
    css: `.x-pillnav{display:inline-flex;gap:2px;padding:5px;border-radius:999px;background:rgb(255 255 255/.7);border:1px solid rgb(255 255 255/.8);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 4px 20px rgb(0 0 0/.08);font-family:system-ui,sans-serif}
.x-pillnav a{padding:7px 14px;border-radius:999px;font-size:13px;font-weight:500;color:#3F3F46;cursor:pointer;text-decoration:none;transition:background .15s}
.x-pillnav a:hover{background:rgb(0 0 0/.05)}
.x-pillnav a[aria-current=page]{background:#18181B;color:#fff}`
  },
  {
    id: 'cmp.nav.sidebar', group: '導覽', name: 'Sidebar', zh: '後台側邊欄',
    desc: '圖示＋文字的側邊選單，當前頁有底色，分組小標用小字灰色。',
    behavior: '點項目設 aria-current="page"。',
    html: `<nav class="x-side" data-ux="current"><p>工作</p><a aria-current="page"><i>▦</i>總覽</a><a><i>☰</i>案件列表</a><a><i>◷</i>提醒</a><p>系統</p><a><i>⚙</i>設定</a></nav>`,
    css: `.x-side{display:grid;gap:2px;width:190px;padding:10px;border-radius:12px;background:#FAFAFA;border:1px solid #F0F0F2;font-family:system-ui,sans-serif}
.x-side p{margin:10px 8px 4px;font-size:11px;font-weight:600;letter-spacing:.04em;color:#A1A1AA}
.x-side p:first-child{margin-top:2px}
.x-side a{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;font-size:14px;color:#3F3F46;cursor:pointer;text-decoration:none}
.x-side a i{font-style:normal;width:16px;text-align:center;color:#71717A}
.x-side a:hover{background:#F4F4F5}
.x-side a[aria-current=page]{background:#fff;color:#18181B;font-weight:600;box-shadow:0 1px 2px rgb(0 0 0/.06),0 0 0 1px #EDEDF0}`
  },
  {
    id: 'cmp.nav.breadcrumb', group: '導覽', name: 'Breadcrumb', zh: '麵包屑',
    desc: '層級深的頁面告訴使用者現在在哪，最後一層不是連結。',
    html: `<nav class="x-crumb" aria-label="目前位置"><a href="#">保母</a><span>/</span><a href="#">王小美</a><span>/</span><b aria-current="page">訪視紀錄</b></nav>`,
    css: `.x-crumb{display:flex;align-items:center;gap:8px;font:14px system-ui,sans-serif}
.x-crumb a{color:#71717A;text-decoration:none}
.x-crumb a:hover{color:#18181B;text-decoration:underline}
.x-crumb span{color:#D4D4D8}
.x-crumb b{font-weight:600;color:#18181B}`
  },
  {
    id: 'cmp.nav.pagination', group: '導覽', name: 'Pagination', zh: '分頁器',
    desc: '表格或列表底部換頁。頁數多時中間用省略號。',
    behavior: '點頁碼設 aria-current="page"。',
    html: `<nav class="x-pager" data-ux="current"><a>‹</a><a aria-current="page">1</a><a>2</a><a>3</a><span>…</span><a>12</a><a>›</a></nav>`,
    css: `.x-pager{display:flex;gap:4px;font:500 14px system-ui,sans-serif}
.x-pager a,.x-pager span{min-width:34px;height:34px;display:grid;place-items:center;border-radius:8px;color:#3F3F46;cursor:pointer}
.x-pager span{cursor:default;color:#A1A1AA}
.x-pager a:hover{background:#F4F4F5}
.x-pager a[aria-current=page]{background:#18181B;color:#fff}`
  },

  // ---------- 回饋 ----------
  {
    id: 'cmp.feedback.toast', group: '回饋', name: 'Toast', zh: '提示訊息',
    desc: '動作完成後在角落跳出、幾秒後自己消失，可以帶「復原」。點按鈕觸發。',
    behavior: '點按鈕在容器內插入一則 toast，3 秒後淡出移除。',
    html: `<div class="x-toast-demo" data-ux="toast"><button class="x-toast-demo__btn">刪除提醒</button><div class="x-toast-stack" aria-live="polite"></div></div>`,
    css: `.x-toast-demo{position:relative;width:280px;height:120px;display:flex;align-items:flex-start;font-family:system-ui,sans-serif}
.x-toast-demo__btn{font:600 13px system-ui,sans-serif;padding:9px 14px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;cursor:pointer}
.x-toast-stack{position:absolute;right:0;bottom:0;display:grid;gap:6px}
.x-toast{display:flex;align-items:center;gap:12px;padding:10px 12px 10px 14px;border-radius:10px;background:#18181B;color:#fff;font-size:13px;box-shadow:0 10px 30px -8px rgb(0 0 0/.4);animation:x-toast-in .25s cubic-bezier(.2,.8,.2,1)}
.x-toast button{font:600 12px system-ui,sans-serif;padding:4px 8px;border:0;border-radius:6px;background:rgb(255 255 255/.14);color:#fff;cursor:pointer}
.x-toast.is-out{animation:x-toast-out .2s ease forwards}
@keyframes x-toast-in{from{opacity:0;transform:translateY(10px) scale(.97)}}
@keyframes x-toast-out{to{opacity:0;transform:translateY(6px)}}`
  },
  {
    id: 'cmp.feedback.dialog', group: '回饋', name: 'Confirm Dialog', zh: '確認對話框',
    desc: '危險動作前的確認。按鈕文字寫清楚動作（「刪除」），不寫「確定」。點按鈕打開。',
    behavior: '按鈕呼叫 dialog.showModal()；對話框內按鈕關閉；Esc 原生可關。',
    html: `<div data-ux="dialog"><button class="x-dlg-open">刪除保母</button><dialog class="x-dlg"><h4>刪除王小美？</h4><p>她的 3 位收托兒童和 12 筆訪視紀錄會一起刪除，30 天內可以從垃圾桶復原。</p><div><button value="cancel">取消</button><button value="ok" class="x-dlg__danger">刪除</button></div></dialog></div>`,
    css: `.x-dlg-open{font:600 13px system-ui,sans-serif;padding:9px 14px;border:1px solid #FECACA;border-radius:8px;background:#FEF2F2;color:#B91C1C;cursor:pointer}
.x-dlg{width:min(360px,90vw);padding:22px;border:0;border-radius:14px;box-shadow:0 30px 80px -20px rgb(0 0 0/.45);font-family:system-ui,sans-serif}
.x-dlg::backdrop{background:rgb(15 15 20/.45);backdrop-filter:blur(2px)}
.x-dlg[open]{animation:x-dlg-in .2s cubic-bezier(.2,.8,.2,1)}
.x-dlg h4{margin:0 0 8px;font-size:17px;color:#18181B}
.x-dlg p{margin:0 0 18px;font-size:14px;line-height:1.6;color:#52525B}
.x-dlg div{display:flex;justify-content:flex-end;gap:8px}
.x-dlg button{font:600 13px system-ui,sans-serif;padding:9px 14px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;cursor:pointer}
.x-dlg .x-dlg__danger{border-color:#DC2626;background:#DC2626;color:#fff}
@keyframes x-dlg-in{from{opacity:0;transform:translateY(8px) scale(.98)}}`
  },
  {
    id: 'cmp.feedback.badges', group: '回饋', name: 'Status Badges', zh: '狀態標籤',
    desc: '淡底深字的狀態標籤，前面加色點。顏色要搭文字，不能只靠顏色辨識。',
    html: `<div class="x-badges"><span class="ok">已完成</span><span class="warn">7 天內到期</span><span class="bad">已逾期</span><span class="idle">草稿</span></div>`,
    css: `.x-badges{display:flex;flex-wrap:wrap;gap:8px;font:500 12px system-ui,sans-serif}
.x-badges span{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px}
.x-badges span::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.x-badges .ok{background:#DCFCE7;color:#166534}
.x-badges .warn{background:#FEF3C7;color:#92400E}
.x-badges .bad{background:#FEE2E2;color:#991B1B}
.x-badges .idle{background:#F4F4F5;color:#52525B}`
  },
  {
    id: 'cmp.feedback.progress', group: '回饋', name: 'Progress + Steps', zh: '進度條與步驟',
    desc: '多步驟表單的位置指示。完成的步驟打勾，進行中的有外圈。',
    html: `<ol class="x-steps"><li class="done">基本資料</li><li class="now">收托兒童</li><li>文件</li></ol>`,
    css: `.x-steps{display:flex;gap:0;margin:0;padding:0;list-style:none;counter-reset:s;font:500 13px system-ui,sans-serif;color:#71717A;width:300px}
.x-steps li{flex:1;position:relative;padding-top:34px;text-align:center;counter-increment:s}
.x-steps li::before{content:counter(s);position:absolute;top:0;left:50%;transform:translateX(-50%);width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#F4F4F5;color:#71717A;font-weight:700;z-index:1}
.x-steps li+li::after{content:"";position:absolute;top:13px;right:50%;width:100%;height:2px;background:#E4E4E7}
.x-steps li.done::before{content:"✓";background:#16A34A;color:#fff}
.x-steps li.done+li::after{background:#16A34A}
.x-steps li.now{color:#18181B}
.x-steps li.now::before{background:#fff;color:#16A34A;box-shadow:0 0 0 2px #16A34A}`
  },
  {
    id: 'cmp.feedback.skeleton', group: '回饋', name: 'Skeleton', zh: '骨架屏',
    desc: '資料載入中先畫出版面輪廓，有光澤掃過。比轉圈圈更不焦躁。',
    html: `<div class="x-skel"><i class="x-skel__av"></i><div><i></i><i></i><i class="short"></i></div></div>`,
    css: `.x-skel{display:flex;gap:12px;width:260px}
.x-skel i{display:block;height:12px;margin-bottom:8px;border-radius:6px;background:linear-gradient(90deg,#F1F1F3 25%,#E4E4E7 37%,#F1F1F3 63%);background-size:400% 100%;animation:x-skel 1.4s ease infinite}
.x-skel div{flex:1}
.x-skel .short{width:60%}
.x-skel .x-skel__av{width:44px;height:44px;border-radius:50%;flex:none;margin:0}
@keyframes x-skel{0%{background-position:100% 50%}100%{background-position:0 50%}}`
  },
  {
    id: 'cmp.feedback.empty', group: '回饋', name: 'Empty State', zh: '空白狀態',
    desc: '沒有資料時說明現況並給下一步，不要只寫「無資料」。',
    html: `<div class="x-empty"><div class="x-empty__ico">＋</div><h4>還沒有保母</h4><p>新增第一位保母後，這裡會列出她的收托兒童和期限。</p><button>新增保母</button></div>`,
    css: `.x-empty{width:260px;padding:24px;text-align:center;border:1.5px dashed #D4D4D8;border-radius:14px;font-family:system-ui,sans-serif}
.x-empty__ico{width:40px;height:40px;margin:0 auto 10px;display:grid;place-items:center;border-radius:10px;background:#F4F4F5;color:#52525B;font-size:20px}
.x-empty h4{margin:0 0 4px;font-size:15px;color:#18181B}
.x-empty p{margin:0 0 14px;font-size:13px;line-height:1.55;color:#71717A}
.x-empty button{font:600 13px system-ui,sans-serif;padding:8px 14px;border:0;border-radius:8px;background:#18181B;color:#fff;cursor:pointer}`
  },
  {
    id: 'cmp.feedback.tooltip', group: '回饋', name: 'Tooltip', zh: '提示泡泡',
    desc: '滑過或鍵盤聚焦時出現的補充說明。只放補充，不放必要資訊。',
    html: `<button class="x-tip" aria-describedby="x-tip-1">停用<span role="tooltip" id="x-tip-1">停用後保母不會出現在提醒，資料保留。</span></button>`,
    css: `.x-tip{position:relative;font:600 13px system-ui,sans-serif;padding:9px 14px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;cursor:pointer}
.x-tip span{position:absolute;bottom:calc(100% + 8px);left:50%;width:200px;padding:8px 10px;border-radius:8px;background:#18181B;color:#fff;font-weight:400;font-size:12px;line-height:1.5;text-align:left;transform:translate(-50%,4px);opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.x-tip span::after{content:"";position:absolute;top:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top-color:#18181B}
.x-tip:hover span,.x-tip:focus-visible span{opacity:1;transform:translate(-50%,0)}`
  },

  // ---------- 資料 ----------
  {
    id: 'cmp.data.table', group: '資料顯示', name: 'Dense Table', zh: '高密度表格',
    desc: '數字靠右、用等寬數字、列 hover 高亮、表頭可排序。後台列表的基本款。',
    behavior: '點表頭切換 aria-sort（ascending / descending）。',
    html: `<table class="x-table" data-ux="sort"><thead><tr><th aria-sort="none">保母</th><th aria-sort="descending" class="num">兒童</th><th aria-sort="none">下次訪視</th></tr></thead><tbody><tr><td>王小美</td><td class="num">3</td><td>2026-12-02</td></tr><tr><td>陳雅婷</td><td class="num">2</td><td>2026-12-05</td></tr><tr><td>林佩君</td><td class="num">1</td><td>2026-12-11</td></tr></tbody></table>`,
    css: `.x-table{border-collapse:collapse;width:300px;font:13px system-ui,sans-serif;color:#27272A}
.x-table th{padding:8px 10px;text-align:left;font-weight:600;font-size:12px;color:#71717A;border-bottom:1px solid #E4E4E7;cursor:pointer;user-select:none;white-space:nowrap}
.x-table th[aria-sort=ascending]::after{content:" ↑";color:#18181B}
.x-table th[aria-sort=descending]::after{content:" ↓";color:#18181B}
.x-table td{padding:8px 10px;border-bottom:1px solid #F4F4F5;font-variant-numeric:tabular-nums}
.x-table .num{text-align:right}
.x-table tbody tr:hover{background:#FAFAFA}`
  },
  {
    id: 'cmp.data.accordion', group: '資料顯示', name: 'Accordion', zh: '摺疊面板',
    desc: '用原生 details／summary，不用 JS 就有鍵盤與無障礙支援。',
    html: `<div class="x-acc"><details open><summary>訪視報告什麼時候要交？</summary><p>完成訪視後的隔週二下班前。</p></details><details><summary>未遇要寫報告嗎？</summary><p>不用，但連續兩次未遇要在 21 天內補訪。</p></details></div>`,
    css: `.x-acc{width:300px;border:1px solid #E4E4E7;border-radius:12px;overflow:hidden;font-family:system-ui,sans-serif}
.x-acc details+details{border-top:1px solid #E4E4E7}
.x-acc summary{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;font-size:14px;font-weight:600;color:#18181B;cursor:pointer;list-style:none}
.x-acc summary::-webkit-details-marker{display:none}
.x-acc summary::after{content:"+";font-size:18px;font-weight:400;color:#71717A;transition:transform .2s}
.x-acc details[open] summary::after{transform:rotate(45deg)}
.x-acc p{margin:0;padding:0 14px 14px;font-size:13px;line-height:1.6;color:#52525B}`
  },
  {
    id: 'cmp.data.kpi', group: '資料顯示', name: 'KPI + Sparkline', zh: '指標卡＋迷你走勢',
    desc: '一個大數字、一個變化量、一條迷你折線。儀表板最上排用。',
    html: `<article class="x-kpi"><p>本週訪視</p><div><b>24</b><span>+6</span></div><svg viewBox="0 0 100 28" preserveAspectRatio="none"><polyline points="0,22 14,18 28,20 42,12 56,14 70,8 84,10 100,3" fill="none" stroke="#6366F1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></article>`,
    css: `.x-kpi{width:200px;padding:16px;border:1px solid #E4E4E7;border-radius:12px;background:#fff;font-family:system-ui,sans-serif}
.x-kpi p{margin:0;font-size:12px;color:#71717A}
.x-kpi div{display:flex;align-items:baseline;gap:8px;margin:4px 0 8px}
.x-kpi b{font-size:28px;font-weight:700;color:#18181B;font-variant-numeric:tabular-nums}
.x-kpi span{font-size:12px;font-weight:600;color:#15803D}
.x-kpi svg{display:block;width:100%;height:28px}`
  },
  {
    id: 'cmp.data.avatar', group: '資料顯示', name: 'Avatar Stack', zh: '頭像堆疊',
    desc: '多人協作時顯示成員，超過的用 +N。',
    html: `<div class="x-avs"><span style="background:#FDE68A">王</span><span style="background:#BFDBFE">陳</span><span style="background:#FBCFE8">林</span><span class="more">+4</span></div>`,
    css: `.x-avs{display:flex}
.x-avs span{width:34px;height:34px;margin-left:-8px;display:grid;place-items:center;border-radius:50%;border:2px solid #fff;font:600 13px system-ui,sans-serif;color:#27272A}
.x-avs span:first-child{margin-left:0}
.x-avs .more{background:#F4F4F5;color:#52525B;font-size:12px}`
  }
],

fonts: [
  { id: 'font.inter', name: 'Inter', family: "'Inter'", category: '無襯線', source: 'Google Fonts', spec: 'Inter:wght@100..900', range: [100, 900], use: 'UI 介面預設字。數字可開 tnum 做表格。' },
  { id: 'font.geist', name: 'Geist', family: "'Geist'", category: '無襯線', source: 'Google Fonts', spec: 'Geist:wght@100..900', range: [100, 900], use: 'Vercel 的字。幾何感比 Inter 強，開發者產品常用。' },
  { id: 'font.satoshi', name: 'Satoshi', family: "'Satoshi'", category: '無襯線', source: 'Fontshare', url: 'https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap', range: [300, 900], use: '免費幾何無襯線，新創官網、作品集。' },
  { id: 'font.figtree', name: 'Figtree', family: "'Figtree'", category: '無襯線', source: 'Google Fonts', spec: 'Figtree:wght@300..900', range: [300, 900], use: '人文感無襯線，圓潤友善。DTC 品牌、健康類。' },
  { id: 'font.manrope', name: 'Manrope', family: "'Manrope'", category: '無襯線', source: 'Google Fonts', spec: 'Manrope:wght@200..800', range: [200, 800], use: '半圓角現代無襯線，金融科技、SaaS。' },
  { id: 'font.space-grotesk', name: 'Space Grotesk', family: "'Space Grotesk'", category: '無襯線', source: 'Google Fonts', spec: 'Space+Grotesk:wght@300..700', range: [300, 700], use: '帶怪趣的 grotesk，科技、Web3、粗野風。' },
  { id: 'font.bricolage', name: 'Bricolage Grotesque', family: "'Bricolage Grotesque'", category: '無襯線', source: 'Google Fonts', spec: 'Bricolage+Grotesque:opsz,wght@12..96,200..800', range: [200, 800], use: '有個性的顯示用 grotesk，大標題才好看。' },
  { id: 'font.ibm-plex-sans', name: 'IBM Plex Sans', family: "'IBM Plex Sans'", category: '無襯線', source: 'Google Fonts', spec: 'IBM+Plex+Sans:wght@300;400;500;600;700', range: [300, 700], step: 100, use: '企業感、工程感。整個家族有 Sans、Serif、Mono 可搭。' },
  { id: 'font.instrument-serif', name: 'Instrument Serif', family: "'Instrument Serif'", category: '襯線', source: 'Google Fonts', spec: 'Instrument+Serif:ital@0;1', range: [400, 400], use: '窄身顯示襯線，只有 400。大標題、編輯風 hero。' },
  { id: 'font.fraunces', name: 'Fraunces', family: "'Fraunces'", category: '襯線', source: 'Google Fonts', spec: 'Fraunces:opsz,wght@9..144,100..900', range: [100, 900], use: '表現力強的可變襯線，有光學尺寸軸。AI 品牌、編輯風。' },
  { id: 'font.playfair', name: 'Playfair Display', family: "'Playfair Display'", category: '襯線', source: 'Google Fonts', spec: 'Playfair+Display:wght@400..900', range: [400, 900], use: '高對比時尚襯線，精品、餐飲、婚禮。' },
  { id: 'font.dm-serif', name: 'DM Serif Display', family: "'DM Serif Display'", category: '襯線', source: 'Google Fonts', spec: 'DM+Serif+Display', range: [400, 400], use: '厚實的顯示襯線，只有 400。海報式大標。' },
  { id: 'font.cormorant', name: 'Cormorant Garamond', family: "'Cormorant Garamond'", category: '襯線', source: 'Google Fonts', spec: 'Cormorant+Garamond:wght@300;400;500;600;700', range: [300, 700], step: 100, use: '優雅古典 Garamond，精品、生活風格品牌。' },
  { id: 'font.source-serif', name: 'Source Serif 4', family: "'Source Serif 4'", category: '襯線', source: 'Google Fonts', spec: 'Source+Serif+4:opsz,wght@8..60,200..900', range: [200, 900], use: '可讀性高的內文襯線，部落格、長文。' },
  { id: 'font.jetbrains-mono', name: 'JetBrains Mono', family: "'JetBrains Mono'", category: '等寬', source: 'Google Fonts', spec: 'JetBrains+Mono:wght@100..800', range: [100, 800], use: '程式碼、ID、時間戳、全大寫小標籤。' },
  { id: 'font.geist-mono', name: 'Geist Mono', family: "'Geist Mono'", category: '等寬', source: 'Google Fonts', spec: 'Geist+Mono:wght@100..900', range: [100, 900], use: '跟 Geist 成對的等寬字，Vercel 風格的數據與標籤。' },
  { id: 'font.ibm-plex-mono', name: 'IBM Plex Mono', family: "'IBM Plex Mono'", category: '等寬', source: 'Google Fonts', spec: 'IBM+Plex+Mono:wght@300;400;500;600;700', range: [300, 700], step: 100, use: '帶點打字機味的等寬字，終端機、HUD 風。' },
  { id: 'font.noto-sans-tc', name: 'Noto Sans TC', zh: '思源黑體', family: "'Noto Sans TC'", category: '中文', source: 'Google Fonts', spec: 'Noto+Sans+TC:wght@100..900', range: [100, 900], cjk: true, use: '繁中介面預設黑體，字重最齊全。' },
  { id: 'font.noto-serif-tc', name: 'Noto Serif TC', zh: '思源宋體', family: "'Noto Serif TC'", category: '中文', source: 'Google Fonts', spec: 'Noto+Serif+TC:wght@200..900', range: [200, 900], cjk: true, use: '繁中宋體，編輯風標題、品牌感。' },
  { id: 'font.lxgw-wenkai-tc', name: 'LXGW WenKai TC', zh: '霞鶩文楷', family: "'LXGW WenKai TC'", category: '中文', source: 'Google Fonts', spec: 'LXGW+WenKai+TC:wght@300;400;700', range: [300, 700], step: 100, cjk: true, use: '手寫楷體感，溫暖、文青、教育類。' },
  { id: 'font.iansui', name: 'Iansui', zh: '芫荽', family: "'Iansui'", category: '中文', source: 'Google Fonts', spec: 'Iansui', range: [400, 400], cjk: true, use: '圓潤手寫風黑體，只有 400。親子、生活類。' },
  { id: 'font.chocolate-classical', name: 'Chocolate Classical Sans', zh: '朱古力黑體', family: "'Chocolate Classical Sans'", category: '中文', source: 'Google Fonts', spec: 'Chocolate+Classical+Sans', range: [400, 400], cjk: true, use: '帶古典筆意的黑體，只有 400。標題有個性。' }
],

pairings: [
  { id: 'pair.serif-sans', name: 'Serif 標題 + Sans 內文', head: 'font.instrument-serif', body: 'font.inter', ref: 'Anthropic 系 AI 品牌', use: '編輯感、可信賴。' },
  { id: 'pair.mono-label', name: 'Mono 標籤 + Sans 內文', head: 'font.jetbrains-mono', body: 'font.inter', headUpper: true, ref: 'Linear、Vercel', use: '小標籤全大寫等寬，開發者工具。' },
  { id: 'pair.geist-family', name: 'Geist + Geist Mono', head: 'font.geist', body: 'font.geist-mono', ref: 'Vercel', use: '同家族無襯線＋等寬，數據產品。' },
  { id: 'pair.fraunces-figtree', name: 'Fraunces + Figtree', head: 'font.fraunces', body: 'font.figtree', ref: 'DTC 健康品牌', use: '溫暖、有個性。' },
  { id: 'pair.sans-serif', name: 'Sans 標題 + Serif 內文', head: 'font.geist', body: 'font.source-serif', ref: '開發者部落格', use: '長文閱讀舒服。' },
  { id: 'pair.tc-editorial', name: '思源宋體 + 思源黑體', head: 'font.noto-serif-tc', body: 'font.noto-sans-tc', ref: '繁中編輯風', use: '中文品牌、雜誌感。', cjk: true },
  { id: 'pair.tc-warm', name: '霞鶩文楷 + 思源黑體', head: 'font.lxgw-wenkai-tc', body: 'font.noto-sans-tc', ref: '繁中文青', use: '溫暖手寫感標題、清楚的內文。', cjk: true },
  { id: 'pair.playfair-manrope', name: 'Playfair + Manrope', head: 'font.playfair', body: 'font.manrope', ref: '精品電商', use: '高對比標題配現代內文。' }
],

motions: [
  { id: 'mo.fade-up', group: '進場', name: 'Fade Up', zh: '淡入上浮', duration: '360ms', easing: 'cubic-bezier(.2,.8,.2,1)', trigger: 'replay',
    use: '區塊、卡片進場的預設動畫。',
    html: `<div class="m-fade-up">新訊息</div>`,
    css: `.m-fade-up{padding:14px 18px;border-radius:12px;background:#fff;box-shadow:0 6px 20px -8px rgb(0 0 0/.2);font:600 14px system-ui,sans-serif;animation:m-fade-up .36s cubic-bezier(.2,.8,.2,1) both}
@keyframes m-fade-up{from{opacity:0;transform:translateY(14px)}}` },
  { id: 'mo.scale-in', group: '進場', name: 'Scale In', zh: '縮放彈入', duration: '280ms', easing: 'cubic-bezier(.34,1.56,.64,1)', trigger: 'replay',
    use: '對話框、彈出選單、成功圖示。帶一點回彈。',
    html: `<div class="m-scale-in">✓</div>`,
    css: `.m-scale-in{width:56px;height:56px;display:grid;place-items:center;border-radius:50%;background:#16A34A;color:#fff;font:700 24px system-ui,sans-serif;animation:m-scale-in .28s cubic-bezier(.34,1.56,.64,1) both}
@keyframes m-scale-in{from{opacity:0;transform:scale(.6)}}` },
  { id: 'mo.stagger', group: '進場', name: 'Stagger List', zh: '列表逐項進場', duration: '320ms + 60ms 間隔', easing: 'cubic-bezier(.2,.8,.2,1)', trigger: 'replay',
    use: '列表、卡片群組依序出現，間隔 40–80ms。',
    html: `<ul class="m-stagger"><li style="--i:0">王小美</li><li style="--i:1">陳雅婷</li><li style="--i:2">林佩君</li><li style="--i:3">黃怡安</li></ul>`,
    css: `.m-stagger{margin:0;padding:0;list-style:none;display:grid;gap:6px;width:180px}
.m-stagger li{padding:8px 12px;border-radius:8px;background:#fff;box-shadow:0 1px 3px rgb(0 0 0/.08);font:500 13px system-ui,sans-serif;animation:m-fade-up .32s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*60ms)}
@keyframes m-fade-up{from{opacity:0;transform:translateY(14px)}}` },
  { id: 'mo.blur-in', group: '進場', name: 'Blur In Text', zh: '模糊浮現標題', duration: '700ms', easing: 'ease-out', trigger: 'replay',
    use: 'Hero 大標題逐字從模糊變清楚。',
    html: `<h3 class="m-blur"><span style="--i:0">慢</span><span style="--i:1">慢</span><span style="--i:2">來</span><span style="--i:3">，</span><span style="--i:4">比</span><span style="--i:5">較</span><span style="--i:6">快</span></h3>`,
    css: `.m-blur{margin:0;font:700 30px 'Noto Serif TC',serif;color:#18181B}
.m-blur span{display:inline-block;animation:m-blur .7s ease-out both;animation-delay:calc(var(--i)*70ms)}
@keyframes m-blur{from{opacity:0;filter:blur(10px);transform:translateY(6px)}}` },
  { id: 'mo.slide-drawer', group: '進場', name: 'Slide Drawer', zh: '側邊抽屜滑入', duration: '300ms', easing: 'cubic-bezier(.32,.72,0,1)', trigger: 'replay',
    use: '側邊面板、手機選單。iOS 風的減速曲線。',
    html: `<div class="m-drawer-frame"><aside class="m-drawer"><b>篩選</b><i></i><i></i><i></i></aside></div>`,
    css: `.m-drawer-frame{position:relative;width:240px;height:130px;border-radius:12px;background:#E4E4E7;overflow:hidden}
.m-drawer{position:absolute;top:0;right:0;bottom:0;width:140px;padding:14px;background:#fff;box-shadow:-8px 0 24px rgb(0 0 0/.12);font:600 13px system-ui,sans-serif;animation:m-drawer .3s cubic-bezier(.32,.72,0,1) both}
.m-drawer i{display:block;height:8px;margin-top:10px;border-radius:4px;background:#F4F4F5}
@keyframes m-drawer{from{transform:translateX(100%)}}` },
  { id: 'mo.count-up', group: '數據', name: 'Count Up', zh: '數字跳動', duration: '1200ms', easing: 'cubic-bezier(.2,.8,.2,1)', trigger: 'replay',
    use: 'KPI 大數字進場時從 0 跑到目標值。純 CSS（@property）。',
    html: `<div class="m-count"><span></span><small>位保母</small></div>`,
    css: `@property --m-n{syntax:'<integer>';initial-value:0;inherits:false}
.m-count{font:700 40px system-ui,sans-serif;color:#18181B;font-variant-numeric:tabular-nums}
.m-count span{--m-n:128;counter-reset:n var(--m-n);animation:m-count 1.2s cubic-bezier(.2,.8,.2,1) both}
.m-count span::after{content:counter(n)}
.m-count small{margin-left:6px;font-size:14px;font-weight:500;color:#71717A}
@keyframes m-count{from{--m-n:0}}` },
  { id: 'mo.bar-grow', group: '數據', name: 'Bar Grow', zh: '長條圖成長', duration: '600ms + 80ms 間隔', easing: 'cubic-bezier(.2,.8,.2,1)', trigger: 'replay',
    use: '圖表進場時長條由下往上長。',
    html: `<div class="m-bars"><i style="--h:40%;--i:0"></i><i style="--h:70%;--i:1"></i><i style="--h:55%;--i:2"></i><i style="--h:90%;--i:3"></i><i style="--h:65%;--i:4"></i></div>`,
    css: `.m-bars{display:flex;align-items:flex-end;gap:8px;height:100px}
.m-bars i{width:22px;height:var(--h);border-radius:6px 6px 2px 2px;background:#6366F1;transform-origin:bottom;animation:m-bar .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*80ms)}
@keyframes m-bar{from{transform:scaleY(0)}}` },
  { id: 'mo.hover-lift', group: '互動', name: 'Hover Lift', zh: '滑過浮起', duration: '200ms', easing: 'ease', trigger: 'hover',
    use: '可點擊卡片的 hover 回饋。滑鼠移上去看看。',
    html: `<div class="m-lift">滑過我</div>`,
    css: `.m-lift{padding:18px 22px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgb(0 0 0/.08);font:600 14px system-ui,sans-serif;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}
.m-lift:hover{transform:translateY(-4px);box-shadow:0 14px 30px -10px rgb(0 0 0/.25)}` },
  { id: 'mo.underline', group: '互動', name: 'Underline Grow', zh: '底線延伸', duration: '250ms', easing: 'ease', trigger: 'hover',
    use: '文字連結 hover 時底線從左長到右。',
    html: `<a class="m-underline">閱讀完整文章</a>`,
    css: `.m-underline{position:relative;font:600 16px system-ui,sans-serif;color:#18181B;cursor:pointer;text-decoration:none}
.m-underline::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:2px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .25s ease}
.m-underline:hover::after{transform:scaleX(1)}` },
  { id: 'mo.ripple', group: '互動', name: 'Press Ripple', zh: '按壓漣漪', duration: '500ms', easing: 'ease-out', trigger: 'replay',
    use: 'Material 風按鈕點擊的漣漪回饋。',
    html: `<button class="m-ripple">點我<span></span></button>`,
    css: `.m-ripple{position:relative;overflow:hidden;font:600 14px system-ui,sans-serif;padding:12px 22px;border:0;border-radius:10px;background:#4F46E5;color:#fff;cursor:pointer}
.m-ripple span{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:rgb(255 255 255/.5);animation:m-ripple .5s ease-out both}
@keyframes m-ripple{from{transform:scale(0);opacity:1}to{transform:scale(14);opacity:0}}` },
  { id: 'mo.flip', group: '互動', name: 'Card Flip', zh: '翻牌', duration: '600ms', easing: 'cubic-bezier(.4,.2,.2,1)', trigger: 'hover',
    use: '正面反面兩種資訊的卡片。滑過翻面。',
    html: `<div class="m-flip"><div class="m-flip__in"><div class="m-flip__f">正面</div><div class="m-flip__b">背面</div></div></div>`,
    css: `.m-flip{width:150px;height:96px;perspective:600px;cursor:pointer}
.m-flip__in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.4,.2,.2,1)}
.m-flip:hover .m-flip__in{transform:rotateY(180deg)}
.m-flip__f,.m-flip__b{position:absolute;inset:0;display:grid;place-items:center;border-radius:12px;backface-visibility:hidden;font:700 15px system-ui,sans-serif}
.m-flip__f{background:#18181B;color:#fff}
.m-flip__b{background:#FDE68A;color:#713F12;transform:rotateY(180deg)}` },
  { id: 'mo.spinner', group: '載入', name: 'Spinner', zh: '轉圈載入', duration: '700ms 循環', easing: 'linear', trigger: 'loop',
    use: '短暫等待（小於 1 秒）。久的用骨架屏。',
    html: `<div class="m-spin"></div>`,
    css: `.m-spin{width:32px;height:32px;border:3px solid #E4E4E7;border-top-color:#4F46E5;border-radius:50%;animation:m-spin .7s linear infinite}
@keyframes m-spin{to{transform:rotate(360deg)}}` },
  { id: 'mo.dots', group: '載入', name: 'Bouncing Dots', zh: '跳動三點', duration: '1000ms 循環', easing: 'ease-in-out', trigger: 'loop',
    use: 'AI 回覆中、對方正在輸入。',
    html: `<div class="m-dots"><i></i><i></i><i></i></div>`,
    css: `.m-dots{display:flex;gap:6px;padding:12px 16px;border-radius:18px;background:#F4F4F5}
.m-dots i{width:8px;height:8px;border-radius:50%;background:#71717A;animation:m-dots 1s ease-in-out infinite}
.m-dots i:nth-child(2){animation-delay:.15s}
.m-dots i:nth-child(3){animation-delay:.3s}
@keyframes m-dots{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-6px);opacity:1}}` },
  { id: 'mo.pulse', group: '載入', name: 'Live Pulse', zh: '即時脈衝點', duration: '1600ms 循環', easing: 'ease-out', trigger: 'loop',
    use: '「即時」「線上」狀態指示。',
    html: `<span class="m-pulse"><i></i>即時</span>`,
    css: `.m-pulse{display:inline-flex;align-items:center;gap:8px;font:600 13px system-ui,sans-serif;color:#166534}
.m-pulse i{position:relative;width:8px;height:8px;border-radius:50%;background:#22C55E}
.m-pulse i::after{content:"";position:absolute;inset:0;border-radius:50%;background:#22C55E;animation:m-pulse 1.6s ease-out infinite}
@keyframes m-pulse{to{transform:scale(3);opacity:0}}` },
  { id: 'mo.typewriter', group: '文字', name: 'Typewriter', zh: '打字機', duration: '1800ms', easing: 'steps(12)', trigger: 'replay',
    use: 'AI 產品 hero、終端機風格。純 CSS，適合等寬字。',
    html: `<p class="m-type">npm i ui-max</p>`,
    css: `.m-type{margin:0;width:12ch;font:500 18px 'JetBrains Mono',ui-monospace,monospace;color:#18181B;white-space:nowrap;overflow:hidden;border-right:2px solid #18181B;animation:m-type 1.8s steps(12) both,m-caret .8s step-end infinite}
@keyframes m-type{from{width:0}}
@keyframes m-caret{50%{border-color:transparent}}` },
  { id: 'mo.marquee', group: '文字', name: 'Marquee', zh: '無限跑馬燈', duration: '12s 循環', easing: 'linear', trigger: 'loop',
    use: '客戶 logo 牆、公告列。內容複製兩份接起來就不會斷。',
    html: `<div class="m-marquee"><div><span>Stripe</span><span>Linear</span><span>Vercel</span><span>Notion</span><span>Stripe</span><span>Linear</span><span>Vercel</span><span>Notion</span></div></div>`,
    css: `.m-marquee{width:260px;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
.m-marquee div{display:flex;gap:28px;width:max-content;animation:m-marquee 12s linear infinite}
.m-marquee span{font:700 16px system-ui,sans-serif;color:#52525B}
@keyframes m-marquee{to{transform:translateX(-50%)}}` },
  { id: 'mo.gradient-text', group: '文字', name: 'Gradient Shift', zh: '流動漸層字', duration: '4s 循環', easing: 'ease-in-out', trigger: 'loop',
    use: 'Hero 標題的重點字。一頁只用一次。',
    html: `<h3 class="m-grad">Ship faster</h3>`,
    css: `.m-grad{margin:0;font:800 34px system-ui,sans-serif;background:linear-gradient(90deg,#6366F1,#EC4899,#F59E0B,#6366F1);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:m-grad 4s ease-in-out infinite}
@keyframes m-grad{50%{background-position:100% 0}}` },
  { id: 'mo.blob', group: '背景', name: 'Morphing Blob', zh: '變形色塊', duration: '8s 循環', easing: 'ease-in-out', trigger: 'loop',
    use: 'Organic 風背景裝飾，放在內容後面、模糊處理。',
    html: `<div class="m-blob"></div>`,
    css: `.m-blob{width:120px;height:120px;background:linear-gradient(135deg,#F9A8D4,#A5B4FC);animation:m-blob 8s ease-in-out infinite}
@keyframes m-blob{0%,100%{border-radius:42% 58% 63% 37%/45% 40% 60% 55%}33%{border-radius:63% 37% 41% 59%/58% 62% 38% 42%}66%{border-radius:35% 65% 52% 48%/36% 52% 48% 64%}}` },
  { id: 'mo.aurora', group: '背景', name: 'Aurora Gradient', zh: '極光漸層背景', duration: '10s 循環', easing: 'ease-in-out', trigger: 'loop',
    use: 'AI 產品、深色 hero 的背景。',
    html: `<div class="m-aurora"></div>`,
    css: `.m-aurora{width:240px;height:130px;border-radius:14px;background:radial-gradient(at 20% 30%,#6366F1 0,transparent 50%),radial-gradient(at 80% 20%,#EC4899 0,transparent 45%),radial-gradient(at 50% 90%,#14B8A6 0,transparent 50%),#0B0B12;background-size:180% 180%;animation:m-aurora 10s ease-in-out infinite}
@keyframes m-aurora{50%{background-position:100% 100%}}` }
]
};
