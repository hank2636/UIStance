<p align="center">
  <img src="assets/logo-card.png" alt="UIStance" width="150">
</p>

<h1 align="center">UIStance</h1>

<p align="center"><b>讓你的 AI 懂你要的設計</b></p>

<p align="center">
  一套讓 AI 做出不帶「AI 感」前端的設計 skill：去 AI 化鐵則、可挑選的設計型錄、技術踩坑清單。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-111111">
  <img src="https://img.shields.io/badge/Claude%20Code-skill-1B32E0">
  <img src="https://img.shields.io/badge/works%20with-any%20LLM-111111">
  <img src="https://img.shields.io/badge/macOS%20%7C%20Windows%20%7C%20Linux-111111">
  <img src="https://img.shields.io/badge/型錄-版型%20·%20風格%20·%20元件%20·%20字型%20·%20動畫-1B32E0">
</p>

<p align="center">
  <a href="#設計型錄">設計型錄</a> ·
  <a href="#去-ai-化鐵則">去 AI 化鐵則</a> ·
  <a href="#使用方法">使用方法</a> ·
  <a href="#技術踩坑">技術踩坑</a>
</p>

<p align="center">
  <img src="assets/showcase.png" alt="型錄的版型區，每張卡都能預覽和複製程式碼" width="820">
</p>

---

## 為什麼需要它

你有沒有發現，叫 AI「自己研究、設計一個漂亮的介面」，做出來的東西總是那個樣子——圓角卡片、淡淡陰影、藥丸按鈕、靛紫漸層、置中大標、玻璃擬態？

因為 **AI 自由發揮時，吐的是它看過幾百萬個網站的「平均值」**，不是「最好的」。平均值是「最常見」的集合，而最常見的東西平均起來就是上面那一串。平均值沒有觀點，所以一眼就看得出是 AI 做的。

要它做得好，方向剛好相反：**別叫它自己研究，給它禁區和範例。**

- **禁區**：把平均值會自動冒出來的那些預設全部禁掉。
- **範例**：給它一個有立場的具體參考，它照抄那些明確決定，就繼承了別人替它做好的取捨和品味，被硬拉離平均值。

UIStance 就是這兩樣東西：一份把禁區寫死的鐵則，加一個讓你挑範例的型錄。

## 安裝

當成 Claude Code 的 skill：

```bash
git clone https://github.com/hank2636/UIStance.git
# 專案內用：把 skill 放進你的專案
cp -r UIStance/.claude/skills/uistance <你的專案>/.claude/skills/
# 或全域用：
cp -r UIStance/.claude/skills/uistance ~/.claude/skills/
```

裝好後 Claude 在接到 UI 任務時會自動帶上這個 skill。其他 AI（GPT / Gemini / Cursor）直接把 `.claude/skills/uistance/SKILL.md` 的內文當 system prompt 貼過去即可。

## 使用方法

**重點：不要只叫 AI「用這個 skill」就放手，那等於把它放回平均值。** 正確用法是給它參考座標，兩種都可以：

**A. 開型錄讓你挑（推薦）**

叫 AI 幫你把型錄開起來：

```bash
npm run showcase          # 等同 python3 -m http.server --bind 0.0.0.0 --directory . 8787
```

瀏覽器開 `http://localhost:8787/showcase/`（同網域的手機、平板用主機 IP 一樣能開）。每張卡都能試玩，按「複製」拿到可以直接貼上的程式碼，按「程式碼」分開看 HTML、CSS、JS、React。選好幾個之後，底部工具列可以一次複製全部，貼回對話請 AI 照這些程式碼整合進你的專案。

**B. 直接指名範例**

```
用 uistance skill。版型照 templates/dashboards.md 裡的 dash-wireframe，
表格照 admin-apps.md 的 bootstrap-helpdesk，不要自己加風格。
```

或丟一張你喜歡的網站截圖：「照這張的取捨做，別自己加東西。」

兩種的共通點都是：**先定好要參考什麼，再讓它動手。**

## 去 AI 化鐵則

`.claude/skills/uistance/rules/00-anti-ai-house-rules.md` —— 逐條點出「AI 感」從哪來，以及怎麼改。摘要：

- 沒有真實狀態就不要放彩色圓點；有狀態用文字，不要號誌燈三色點
- 卡片用陰影/底色分隔，不要硬框＋大圓角＋裝飾點；文字砍到兩層
- 側欄固定不隨頁捲動；徽章用全圓弧純文字，不要方框＋前置點
- 禁用裸原生 `<select>`；表格排序用單向箭頭，不用上下合體箭頭
- 非輸入元素不給 focus 外框；輸入框 focus 只換 border 顏色不疊新框
- textarea 關掉 resize 把手；刪除鍵平時中性、hover 才變紅；所有按鈕都要看得見的 hover
- 必填用「(必填)」不用紅星；UI 不露 token / endpoint / 原始錯誤，一律講人話
- 沒資料的欄位 / KPI 直接隱藏，不要用「—」或「待實作」佔位

搭配 `articles/`（9 個主題的教學萃取）與 `WORKFLOW.md`（既有頁去 AI 化的「設計審查迴圈」）。

## 技術踩坑

這些是「看程式碼看不出來、跑起來才露餡」的坑，skill 會讓 AI 自己避開：

| 坑 | 症狀 | 正解 |
|---|---|---|
| 置中 modal 跳位 | 開啟瞬間先閃到角落再彈回中央 | 定位 transform 與動畫 transform 會打架；keyframe 把 `translate(-50%,-50%)` 一起帶上 |
| 全域 focus 外框 | 每個按鈕/連結/列被 focus 都掛一圈框 | 全域只 `outline:none`，只有輸入框自己換 border 色 |
| hover 看不出來 | 半透明 hover 疊淺底幾乎無變化 | hover 底色用實色 token，肉眼要明顯 |
| 假虛線 sparkline | 資料全 0 的趨勢圖壓成一排虛線、卡還變高 | 沒真實起伏就整個不畫 |
| 「—」佔位 | 整排/整格「—」或「待實作」 | 沒資料就隱藏整欄/整張卡 |
| 名詞外洩 | 畫面出現 endpoint、`*.service`、token、原始錯誤 | 一律講人話，技術細節收進診斷區 |

完整脈絡與截圖在鐵則檔的「實作陷阱清單」。

## 設計型錄

`showcase/` 是一個純前端的可互動型錄（開 `npm run showcase`）：

- **版型** 120 種網站格局的黑白線框，附比例、桌機與手機預覽和程式碼
- **風格** 154 種視覺風格，可以複製整頁，也可以只拿導覽、主視覺、卡片、按鈕或輸入框
- **元件** 550 多個，直接操作；程式碼有 HTML／CSS／JS，或 React + Tailwind
- **字型** 可試排、調字重，複製出來是載入字型的 CSS；另有配對建議
- **動畫** 110 多個進場、文字、捲動、背景效果
- **網站** 其他值得逛的元件庫和靈感網站

## 授權

UIStance 自己的內容是 MIT。`showcase/library/open/` 轉自 StyleKit、Lucian UX/UI Prompt 和 SunUI 的免費區塊，都是 MIT，原作者和授權全文在 [LICENSES.md](showcase/library/open/LICENSES.md)。複製出去的程式碼第一行是來源註記，請保留。
