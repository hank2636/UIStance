window.UISTANCE = {
sites: [
  {
    id: 'site.aimran', name: 'AIMRAN Library', zh: '可調參數的動畫元件', url: 'https://library.aimran.es/', group: '元件庫',
    desc: '1,026 個動畫元件：按鈕、載入、開關、液態玻璃、404 頁。站上可以直接調顏色、大小、速度，再複製 HTML、CSS 或 React。',
    best: '按鈕、載入動畫、表單控制項', tags: ['HTML/CSS', 'React', '免費'],
    note: '免費使用，但站上沒寫可不可以轉散布，所以程式碼只存在本機，不進公開的 repo。'
  },
  {
    id: 'site.lucian', name: 'Lucian UX/UI', zh: '可試玩的介面元件', url: 'https://lucianlabs.dev/uxui-prompt/', group: '元件庫',
    desc: '480 個不靠任何套件的互動元件，從按鈕、登入、結帳到工作流程畫面都有，支援深淺色和鍵盤操作。',
    best: '表單、商店流程、後台畫面', tags: ['HTML/CSS/JS', '零依賴', 'MIT'],
    note: 'MIT 授權，可商用；複製出去的程式碼開頭要保留來源那一行。'
  },
  {
    id: 'site.designprompts', name: 'DesignPrompts', zh: '區塊組整頁', url: 'https://www.designprompts.dev/builder', group: '頁面產生器',
    desc: '挑導覽、主視覺、價格等區塊組成一整頁，先預覽再決定。',
    best: '一頁式網站的版面順序', tags: ['整頁預覽', '區塊組合'],
    note: '條款禁止大量抓取和重新發布，這裡只放連結，沒有收錄內容。'
  },
  {
    id: 'site.stylekit', name: 'StyleKit', zh: '154 種設計風格', url: 'https://www.stylekit.top/', group: '風格庫',
    desc: '每種風格都有色票、按鈕、卡片、輸入框、主視覺的 React + Tailwind 範例，也能用 MCP 讓 AI 直接讀。',
    best: '決定整體視覺方向', tags: ['React', 'Tailwind', 'MCP', 'MIT'],
    note: 'MIT 授權。版型區就是從這裡轉成 HTML 和 CSS 的。'
  },
  {
    id: 'site.sunui', name: 'SunUI', zh: '繁中互動區塊', url: 'https://sunui.synvize.com/', group: '元件庫',
    desc: 'Threads 上的開發者自己做的 React 區塊，商店、導覽、行銷頁居多，有繁體中文介面。',
    best: '電商互動：加入購物車、門檻進度、票券', tags: ['React', 'Tailwind', '繁中', 'shadcn CLI'],
    note: '免費的 130 個是 MIT，已收錄；Pro 區塊要付費而且禁止轉發，沒有收錄。'
  },
  {
    id: 'site.motionlibrary', name: 'Motion Library', zh: '動態收藏', url: 'https://motion.kittenjam.com/', group: '動態庫',
    desc: 'Hannah 整理的 348 種網頁動效，全中文，可以用「元件 × 時機」交叉篩選。',
    best: '文字動態、轉場、捲動效果', tags: ['CSS', 'GSAP', 'Canvas', '中文', 'MCP'],
    note: '站上說可以引用，要標註出處。程式碼只存在本機；參考自 Framer 市集的 8 個、用到原作插畫的 1 個沒有收錄。'
  },
  {
    id: 'site.memorables',
    name: 'Memorables',
    zh: '動態設計典藏',
    url: 'https://memorabl.es/',
    group: '精選策展',
    desc: '手工精選、以動態為主的設計靈感庫，涵蓋 Web／介面／Motion／3D／品牌／字體，多數用影片呈現真實互動與 timing，看得到靜圖藏起來的設計決定。',
    best: '互動網頁、kinetic typography、品牌識別、WebGL／3D',
    tags: ['動態為主', '品牌/互動網頁', '可依工具標籤', '有 MCP'],
    note: '偏消費端高裝飾風；內部工具借版面與互動取捨就好，別整包照搬裝飾。',
  },
  {
    id: 'site.pinterest',
    name: 'Pinterest',
    zh: '視覺探索・Mood Board',
    url: 'https://www.pinterest.com/',
    group: '通用探索',
    desc: '搜關鍵字抓海量圖片、釘成 mood board。定氛圍、配色、版面方向最快的地方，搜具體詞最有效（dashboard UI、login page、color palette dark…）。',
    best: '定大方向：氛圍、配色、版面、字型感覺',
    tags: ['量大廣泛', '氛圍/配色', '需登入深用', '靜態截圖'],
    note: '多為 concept 轉載，好看≠做得出；這裡「AI 感平均值」最多，別被帶偏，細節取捨回查參考卡與 Memorables。',
  },
],
components: [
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
    html: `<nav class="x-crumb" aria-label="目前位置"><a href="#">團隊</a><span>/</span><a href="#">專案 A</a><span>/</span><b aria-current="page">設定</b></nav>`,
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
    html: `<div data-ux="dialog"><button class="x-dlg-open">刪除專案</button><dialog class="x-dlg"><h4>刪除專案 A？</h4><p>底下 3 個項目和 12 筆紀錄會一起刪除，30 天內可以從垃圾桶復原。</p><div><button value="cancel">取消</button><button value="ok" class="x-dlg__danger">刪除</button></div></dialog></div>`,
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
    html: `<ol class="x-steps"><li class="done">基本資料</li><li class="now">成員</li><li>文件</li></ol>`,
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
    html: `<div class="x-empty"><div class="x-empty__ico">＋</div><h4>還沒有項目</h4><p>新增第一個項目後，這裡會列出它的成員和期限。</p><button>新增項目</button></div>`,
    css: `.x-empty{width:260px;padding:24px;text-align:center;border:1.5px dashed #D4D4D8;border-radius:14px;font-family:system-ui,sans-serif}
.x-empty__ico{width:40px;height:40px;margin:0 auto 10px;display:grid;place-items:center;border-radius:10px;background:#F4F4F5;color:#52525B;font-size:20px}
.x-empty h4{margin:0 0 4px;font-size:15px;color:#18181B}
.x-empty p{margin:0 0 14px;font-size:13px;line-height:1.55;color:#71717A}
.x-empty button{font:600 13px system-ui,sans-serif;padding:8px 14px;border:0;border-radius:8px;background:#18181B;color:#fff;cursor:pointer}`
  },
  {
    id: 'cmp.feedback.tooltip', group: '回饋', name: 'Tooltip', zh: '提示泡泡',
    desc: '滑過或鍵盤聚焦時出現的補充說明。只放補充，不放必要資訊。',
    html: `<button class="x-tip" aria-describedby="x-tip-1">停用<span role="tooltip" id="x-tip-1">停用後不會出現在提醒，資料保留。</span></button>`,
    css: `.x-tip{position:relative;font:600 13px system-ui,sans-serif;padding:9px 14px;border:1px solid #D4D4D8;border-radius:8px;background:#fff;cursor:pointer}
.x-tip span{position:absolute;bottom:calc(100% + 8px);left:50%;width:200px;padding:8px 10px;border-radius:8px;background:#18181B;color:#fff;font-weight:400;font-size:12px;line-height:1.5;text-align:left;transform:translate(-50%,4px);opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.x-tip span::after{content:"";position:absolute;top:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top-color:#18181B}
.x-tip:hover span,.x-tip:focus-visible span{opacity:1;transform:translate(-50%,0)}`
  },

  {
    id: 'cmp.data.table', group: '資料顯示', name: 'Dense Table', zh: '高密度表格',
    desc: '數字靠右、用等寬數字、列 hover 高亮、表頭可排序。後台列表的基本款。',
    behavior: '點表頭切換 aria-sort（ascending / descending）。',
    html: `<table class="x-table" data-ux="sort"><thead><tr><th aria-sort="none">名稱</th><th aria-sort="descending" class="num">成員</th><th aria-sort="none">下次更新</th></tr></thead><tbody><tr><td>專案 A</td><td class="num">3</td><td>2026-12-02</td></tr><tr><td>專案 B</td><td class="num">2</td><td>2026-12-05</td></tr><tr><td>專案 C</td><td class="num">1</td><td>2026-12-11</td></tr></tbody></table>`,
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
    html: `<div class="x-acc"><details open><summary>週報什麼時候要交？</summary><p>完成後的隔週二下班前。</p></details><details><summary>沒有更新也要寫說明嗎？</summary><p>不用，但連續兩次沒更新要在 21 天內補上。</p></details></div>`,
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
    html: `<article class="x-kpi"><p>本週完成</p><div><b>24</b><span>+6</span></div><svg viewBox="0 0 100 28" preserveAspectRatio="none"><polyline points="0,22 14,18 28,20 42,12 56,14 70,8 84,10 100,3" fill="none" stroke="#6366F1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></article>`,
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
    html: `<ul class="m-stagger"><li style="--i:0">專案 A</li><li style="--i:1">專案 B</li><li style="--i:2">專案 C</li><li style="--i:3">專案 D</li></ul>`,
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
    html: `<div class="m-count"><span></span><small>個項目</small></div>`,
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
    html: `<p class="m-type">npm i uistance</p>`,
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
