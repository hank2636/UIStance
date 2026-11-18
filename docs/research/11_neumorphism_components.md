# 11 · 浮雕 / 新擬態 Neumorphism — 元件手冊 + 訪視員管理系統實戰

> 2026-11-18 · 源自品牌主詢問：「訪視員管理系統可以用浮雕嗎？」
>
> 結論先講：**純浮雕整套做不出可用的管理系統**。但選對「浮雕該出現的地方」，加 2026 年的工程手法把弱點補起來，是可以做出讓使用者一眼記住、每天用也不累的系統。這份文件把推論、元件做法、訪視員管理系統的畫面藍圖一次寫完。

---

## 0. 為什麼做這份研究

訪視員管理系統的使用者畫像：
- 社工 / 個案管理員 / 技師 / 稽核員 / 居家照護人員
- 外勤為主，一天開 20+ 次表單、拍照上傳、簽核、看地圖
- 手機（通常是中階 Android）是主要裝置，桌機看報表
- 使用情境多半在車上、客戶家、光線差、戴口罩

浮雕的吸引力：
- 螢幕看起來像「實物面板」，有安撫感，不像 B2B 冷冰冰
- 單色低對比反而不刺眼（光線差的場景意外加分）
- 跟政府 / 社福 / 醫療的「溫柔感」tone 契合

浮雕的現實：
- **對比度先天不足**：WCAG AA 4.5:1 很難達成
- **對高頻操作不友善**：按鈕、表單、清單用浮雕會慢
- **工程成本高**：每個 surface 都是多層 shadow + 可能的 inset，手機 GPU 壓力大
- **深色模式沒有標準解法**：翻黑後「浮雕感」會消失
- **動態狀態難做**：hover / focus / disabled / loading / error 都要重做陰影

所以這份文件的方向：**選擇性浮雕 Selective Neumorphism**——只在 2 到 3 個關鍵 surface 用純浮雕，其餘走 Flat 2.0 + 浮雕 accent，保住識別度也保住可用性。

---

## 1. 浮雕的物理與必要條件

浮雕是「同色系表面 + 光從左上打」的視覺幻覺。要騙過眼睛需要：

```
背景 base:    #E0E5EC
元件表面:     #E0E5EC（必須跟背景同色）
左上高光:     -8px -8px 16px #FFFFFF
右下陰影:     +8px +8px 16px #A3B1C6
邊線:         0（有邊線就破梗）
```

三條鐵律：
1. **背景和元件同色**——一旦有色差，浮雕感消失，變成「卡片 + 投影」
2. **光源只能在左上**（UI 慣例）；上下顛倒就變成「凹陷」而不是「凸起」
3. **彩度（saturation）極低**，接近無色——越高越假

兩種基本形狀：
- **凸起（convex / raised）**：按鈕、card、tile — 預設長相
- **凹陷（concave / pressed）**：input、按鈕按下 — `inset` 陰影方向反轉

---

## 2. 誠實比較：浮雕 vs 現代 Flat vs Glass

| 維度 | 浮雕 | Flat 2.0 | Glass |
|------|------|----------|-------|
| 對比 / a11y | 先天不足 | 容易達標 | 可做好但需細調 |
| 可讀密度 | 低 | 高 | 中 |
| 深色模式 | 難做好 | 易 | 易 |
| 手機性能 | 中偏差（多層 shadow） | 最好 | 中（backdrop-filter 重） |
| 情感記憶點 | 高 | 低 | 中高 |
| 開發成本 | 高 | 低 | 中 |
| 2025 業界採用 | 小眾（復古 revival） | 主流 | hero / nav 補位 |

結論：**浮雕當主調只適合展示型 / 低資料密度 / 情感導向的 app**（信用卡管理、冥想、健康追蹤）。管理系統這類「每天用 4 小時」的工具，純浮雕會讓使用者疲勞。

---

## 3. 對訪視員管理系統的推薦：Selective Neumorphism

### 用浮雕的地方（3 個）

1. **登入 / 歡迎頁**——建立情感第一印象
2. **今日概況卡 / KPI 磚**——dashboard 頂部的 3-4 塊大 tile，使用者一天看一次
3. **個人設定 / 偏好頁**——設定類頁面停留短、資料密度低

### 用 Flat 2.0 的地方（其餘）

- 訪視清單 / 搜尋結果
- 新增 / 編輯訪視紀錄表單
- 地圖主畫面（地圖本身就是視覺重心）
- 審核流程
- 月報表格

### 混搭的「接口」

把浮雕和 Flat 2.0 放在同一頁時：
- 浮雕 surface 用 `background: #E8EBF2`，Flat surface 用 `background: #FFFFFF`
- 兩者不相鄰，之間至少 16px 留白
- 浮雕元件不嵌 Flat 元件（反之亦可）

---

## 4. 設計 Token（以浮雕為主，但可向 Flat 回落）

### 基礎色

```css
:root {
  /* 浮雕專用 base — 色相 230，彩度 15%，明度 92% */
  --neu-bg:        oklch(92% 0.015 240);   /* ≈ #E0E5EC */
  --neu-surface:   oklch(92% 0.015 240);   /* 跟 bg 同色，鐵律 */

  /* 陰影兩端 */
  --neu-light:     oklch(100% 0 0);        /* #FFFFFF */
  --neu-dark:      oklch(77% 0.030 240);   /* ≈ #A3B1C6 */

  /* 文字 / 圖示 — 浮雕底色上必須夠深 */
  --neu-ink:       oklch(28% 0.040 240);   /* ≈ #2D3747  對比 10.8:1 ✓ */
  --neu-ink-2:     oklch(44% 0.030 240);   /* ≈ #5A6478  對比 5.8:1  ✓ */
  --neu-muted:     oklch(60% 0.020 240);   /* ≈ #8793A8  對比 3.6:1  only for ≥18px */

  /* Accent — 搭配浮雕只用一個，別貪多 */
  --neu-accent:    oklch(66% 0.185 35);    /* 暖橘，#F27A4E，對比 3.9:1 */
  --neu-accent-ink: oklch(32% 0.14 35);    /* 加深用於文字 #7A2D15 */

  /* 陰影組（高度分 3 階） */
  --neu-sh-sm:
    -2px -2px 4px var(--neu-light),
     2px  2px 4px var(--neu-dark);
  --neu-sh-md:
    -6px -6px 12px var(--neu-light),
     6px  6px 12px var(--neu-dark);
  --neu-sh-lg:
    -10px -10px 20px var(--neu-light),
     10px  10px 20px var(--neu-dark);

  /* Inset（凹陷 / pressed） */
  --neu-sh-inset-sm:
    inset -2px -2px 4px var(--neu-light),
    inset  2px  2px 4px var(--neu-dark);
  --neu-sh-inset-md:
    inset -4px -4px 8px var(--neu-light),
    inset  4px  4px 8px var(--neu-dark);

  /* Radius */
  --neu-r-sm: 12px;
  --neu-r-md: 16px;
  --neu-r-lg: 22px;
  --neu-r-xl: 28px;
}
```

### 暗色模式（妥協方案）

純浮雕到暗色會失真。有兩條路：

**A. Dim-Neumorphism**：base 從深灰（不是純黑）起跳，彩度加一點藍

```css
@media (prefers-color-scheme: dark) {
  :root {
    --neu-bg:      oklch(24% 0.020 240);  /* ≈ #2E3540 */
    --neu-surface: oklch(24% 0.020 240);
    --neu-light:   oklch(32% 0.020 240);  /* 陰影「亮」端 */
    --neu-dark:    oklch(16% 0.020 240);  /* 陰影「暗」端 */
    --neu-ink:     oklch(94% 0 0);
    --neu-ink-2:   oklch(78% 0 0);
    --neu-muted:   oklch(60% 0 0);
  }
}
```

**B. 深色直接退化成 Flat**（更安全）：深色模式放棄浮雕，用 Flat 2.0 + 保留 accent 色。推薦這條。

---

## 5. 元件做法（每個都附 copy-paste 程式碼）

### 5.1 Surface / Card

```css
.neu-card {
  background: var(--neu-surface);
  border-radius: var(--neu-r-lg);
  box-shadow: var(--neu-sh-md);
  padding: 24px;
  color: var(--neu-ink);
}
```

**規則**：卡片之間至少 20px 間距（陰影需要呼吸空間），`background` 不可跟父層不同。

### 5.2 Button

```css
.neu-btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 8px;
  min-height: 48px; padding: 0 24px;
  background: var(--neu-surface);
  border: 0;
  border-radius: 999px;
  color: var(--neu-ink);
  font: 500 15px/1 var(--font);
  box-shadow: var(--neu-sh-md);
  cursor: pointer;
  transition: box-shadow 160ms var(--ease-std), translate 100ms var(--ease-std);
}

.neu-btn:hover { box-shadow: var(--neu-sh-sm); }
.neu-btn:active { box-shadow: var(--neu-sh-inset-sm); translate: 0 1px; }

.neu-btn:focus-visible {
  outline: 2px solid var(--neu-accent);
  outline-offset: 3px;
}

.neu-btn[aria-disabled="true"],
.neu-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: var(--neu-sh-sm);
}

/* Primary — 用 accent 填滿 */
.neu-btn--primary {
  background: var(--neu-accent);
  color: #fff;
  box-shadow:
    -3px -3px 6px oklch(from var(--neu-accent) calc(l + 0.08) c h),
     3px  3px 6px oklch(from var(--neu-accent) calc(l - 0.12) c h);
}

/* Icon only */
.neu-btn--icon {
  width: 48px; padding: 0;
  border-radius: var(--neu-r-md);
}
```

**關鍵**：按下時 shadow 翻成 inset，給「真的按下去」的物理回饋。

### 5.3 Toggle / Switch（使用者附圖那顆）

```html
<button
  type="button"
  class="neu-switch"
  role="switch"
  aria-checked="false"
  aria-label="新服務通知">
  <span class="neu-switch-knob" aria-hidden="true"></span>
</button>
```

```css
.neu-switch {
  position: relative;
  width: 64px; height: 36px;
  border: 0;
  border-radius: 999px;
  background: var(--neu-surface);
  box-shadow: var(--neu-sh-inset-sm);
  cursor: pointer;
  padding: 0;
  transition: background-color 200ms var(--ease-std);
}

.neu-switch-knob {
  position: absolute;
  top: 4px; left: 4px;
  width: 28px; height: 28px;
  border-radius: 50%;
  background: var(--neu-surface);
  box-shadow: var(--neu-sh-sm);
  transition: translate 220ms var(--ease-std), background-color 200ms var(--ease-std);
}

.neu-switch[aria-checked="true"] {
  background: var(--neu-accent);
  box-shadow:
    inset -2px -2px 4px oklch(from var(--neu-accent) calc(l + 0.1) c h),
    inset  2px  2px 4px oklch(from var(--neu-accent) calc(l - 0.15) c h);
}

.neu-switch[aria-checked="true"] .neu-switch-knob {
  translate: 28px 0;
}

.neu-switch:focus-visible {
  outline: 2px solid var(--neu-accent);
  outline-offset: 3px;
}
```

**關鍵**：off 狀態軌道是 inset（凹陷），on 狀態軌道換 accent 色 + 高光／陰影保留。這就是品牌主附圖那顆橘色開關的作法。

### 5.4 Input / TextField

```css
.neu-input {
  display: block;
  width: 100%;
  min-height: 48px;
  padding: 0 20px;
  background: var(--neu-surface);
  border: 0;
  border-radius: var(--neu-r-md);
  box-shadow: var(--neu-sh-inset-sm);
  color: var(--neu-ink);
  font: inherit; font-size: 15px;
  transition: box-shadow 160ms var(--ease-std);
}

.neu-input::placeholder { color: var(--neu-muted); }

.neu-input:focus {
  outline: 0;
  box-shadow:
    var(--neu-sh-inset-sm),
    0 0 0 2px var(--neu-accent);
}

.neu-input[aria-invalid="true"] {
  box-shadow:
    var(--neu-sh-inset-sm),
    0 0 0 2px oklch(60% 0.22 25);
}
```

**關鍵**：input 一律用凹陷（inset），跟按鈕的凸起形成對比，使用者立刻知道「這格要填字」。

### 5.5 Slider

```css
.neu-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%; height: 12px;
  background: var(--neu-surface);
  border-radius: 999px;
  box-shadow: var(--neu-sh-inset-sm);
  cursor: pointer;
}
.neu-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 24px; height: 24px;
  border-radius: 50%;
  background: var(--neu-accent);
  box-shadow: var(--neu-sh-sm);
  cursor: grab;
}
.neu-slider::-webkit-slider-thumb:active { cursor: grabbing; }
```

### 5.6 Ring / Pie Chart（參考附圖 Statistic）

SVG 畫，但 track 走 inset，進度段走凸起 accent：

```html
<svg viewBox="0 0 120 120" class="neu-ring">
  <defs>
    <filter id="neu-outer">
      <feDropShadow dx="-3" dy="-3" stdDeviation="3" flood-color="#FFF"/>
      <feDropShadow dx="3" dy="3" stdDeviation="3" flood-color="#A3B1C6"/>
    </filter>
  </defs>
  <circle cx="60" cy="60" r="48" fill="none"
          stroke="var(--neu-surface)" stroke-width="18"
          filter="url(#neu-outer)" />
  <circle cx="60" cy="60" r="48" fill="none"
          stroke="var(--neu-accent)" stroke-width="18"
          stroke-dasharray="75 226" stroke-linecap="round"
          transform="rotate(-90 60 60)" />
</svg>
```

### 5.7 Bottom Nav

4 顆 icon button 一排，active 的那顆用 inset（看起來像按下不彈回）：

```css
.neu-tab {
  flex: 1; height: 56px;
  background: transparent;
  border: 0; border-radius: var(--neu-r-md);
  color: var(--neu-ink-2);
  display: inline-flex; align-items: center; justify-content: center;
  transition: box-shadow 200ms var(--ease-std), color 150ms var(--ease-std);
}
.neu-tab[aria-current="page"] {
  background: var(--neu-surface);
  box-shadow: var(--neu-sh-inset-sm);
  color: var(--neu-accent-ink);
}
```

### 5.8 Dropdown — **慎用**

浮雕底 dropdown 是最難做的。建議 trigger 走浮雕，但 **menu（展開那層）跳出浮雕系統**，用 Flat 深色或白色 elevated。原因：浮雕要同色才成立，但 menu 一定要跟背景有對比，兩者天生打架。

```css
/* trigger 走浮雕 */
.neu-sel-trigger {
  /* 同 .neu-input，加右側 chevron */
}

/* menu 跳出來，不再浮雕 */
.neu-sel-menu {
  background: #FFFFFF;             /* 跳出 base 色 */
  border-radius: var(--neu-r-md);
  box-shadow:
    0 2px 6px rgb(0 0 0 / 0.04),
    0 20px 40px -8px rgb(0 0 0 / 0.12);
  padding: 6px;
}
```

### 5.9 Progress Bar

```css
.neu-progress {
  height: 10px;
  background: var(--neu-surface);
  border-radius: 999px;
  box-shadow: var(--neu-sh-inset-sm);
  overflow: hidden;
}
.neu-progress > div {
  height: 100%;
  background: var(--neu-accent);
  border-radius: 999px;
  box-shadow: var(--neu-sh-sm);
  transition: width 400ms var(--ease-std);
}
```

### 5.10 FAB（浮動按鈕，訪視員 app 常用「新增訪視」）

```css
.neu-fab {
  position: fixed; right: 20px; bottom: 80px;
  width: 64px; height: 64px;
  border: 0; border-radius: 50%;
  background: var(--neu-accent);
  color: #fff;
  box-shadow:
    -4px -4px 10px oklch(from var(--neu-accent) calc(l + 0.08) c h),
     6px  6px 14px oklch(from var(--neu-accent) calc(l - 0.15) c h);
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer;
}
.neu-fab:active {
  box-shadow:
    inset -2px -2px 5px oklch(from var(--neu-accent) calc(l + 0.08) c h),
    inset  2px  2px 5px oklch(from var(--neu-accent) calc(l - 0.15) c h);
}
```

### 5.11 KPI Tile（今日概況）

```html
<div class="neu-tile">
  <div class="neu-tile-icon"><!-- svg icon --></div>
  <div class="neu-tile-value">8<span>/12</span></div>
  <div class="neu-tile-label">今日訪視</div>
</div>
```

```css
.neu-tile {
  background: var(--neu-surface);
  border-radius: var(--neu-r-lg);
  box-shadow: var(--neu-sh-md);
  padding: 20px;
  display: flex; flex-direction: column; gap: 10px;
  min-height: 120px;
}
.neu-tile-value {
  font: 700 36px/1 var(--font);
  color: var(--neu-ink);
  letter-spacing: -0.02em;
}
.neu-tile-value span { font-size: 16px; color: var(--neu-muted); font-weight: 500; }
.neu-tile-label { font-size: 13px; color: var(--neu-ink-2); }
```

---

## 6. 無障礙補丁 — 浮雕過 WCAG 的三招

純浮雕過不了 AA。三招補上：

1. **內文字加深**：用 `--neu-ink` (`oklch(28% ...)`) 而不是「看起來好看」的灰
2. **互動元件加 outline on `:focus-visible`**：不靠浮雕差異導引鍵盤使用者
3. **錯誤 / 成功狀態改用純色 ring**：不靠陰影調差告知狀態

```css
.neu-field--error {
  box-shadow:
    var(--neu-sh-inset-sm),
    0 0 0 2px oklch(60% 0.22 25);    /* 紅色 ring，對比明確 */
}
.neu-field--success {
  box-shadow:
    var(--neu-sh-inset-sm),
    0 0 0 2px oklch(60% 0.18 160);   /* 綠色 ring */
}
```

---

## 7. 訪視員管理系統畫面藍圖（6 張）

### 7.1 登入頁 — 純浮雕

- 大浮雕卡片（logo + 標題 + 2 個 input + 1 個 primary button）
- 背景放極淡的漸層色或純 bg
- 目標：第一眼留印象

### 7.2 今日概況 Dashboard — 混搭

- 頂部 4 個 KPI tile（浮雕）：今日訪視 8/12、本週里程 185km、待審核 3 件、新訊息 2
- 下方「今日行程」列表卡（Flat 2.0 白卡，不浮雕）
- FAB：新增訪視（浮雕 accent）

### 7.3 訪視清單 — 純 Flat 2.0

- 搜尋 + 篩選（Flat input）
- 清單每列：客戶名、時間、地址、狀態 chip
- 排序 dropdown（trigger 浮雕、menu Flat）
- 不要用浮雕列表——太多 shadow 掃過去眼花

### 7.4 訪視詳情 — 混搭

- 頂部：客戶 avatar + 姓名（浮雕圓形頭貼）
- 基本資料表格：Flat
- 歷次訪視時間軸：Flat
- 「開始訪視」大 CTA：浮雕 accent 按鈕

### 7.5 新增訪視紀錄 — 純 Flat 2.0

- 表單欄位多，用浮雕只會慢
- 相機上傳按鈕可以浮雕 icon button 作 accent
- 儲存 / 取消用浮雕 primary / secondary 收尾

### 7.6 個人設定 — 純浮雕回歸

- 設定項目列表，每項右側是浮雕 switch
- 大頭貼浮雕圓
- 「登出」用浮雕 destructive（紅色 accent）

---

## 8. 效能守則

浮雕在中階 Android 上容易卡，守這幾條：

- **別全頁 scroll 時都重算 shadow**：浮雕卡片放進 `contain: paint`
- **動畫只動 `translate` / `opacity`**，別動 `box-shadow`（會觸發 repaint）
- **固定高度 placeholder** 避免 shadow 跟隨 scroll 抖動
- **深色模式不開 backdrop-filter**：浮雕本來就不需要
- **超過 5 層同屏浮雕卡**：改 Flat。眼睛跟 GPU 都不吃

---

## 9. 具體不要做的 7 件事

1. ❌ 數據表格全部套浮雕（白噪訊）
2. ❌ Toast / Snackbar 做成浮雕（通知要凸顯，浮雕反而變弱）
3. ❌ 浮雕 + 彩虹漸層（審美衝突）
4. ❌ 按鈕文字用淺灰（對比不足）
5. ❌ 浮雕 Modal（彈窗需要邊界感，浮雕糊成一片）
6. ❌ 浮雕 tooltip / popover（小元件做浮雕看不出來）
7. ❌ 浮雕 + 動態漸層背景（動了就露餡）

---

## 10. 可以偷用的參考

- [neumorphism.io](https://neumorphism.io) — 產生陰影組合的最快方法
- [uiverse.io neumorphism](https://uiverse.io/elements?tag=neumorphism) — 社群提交 400+ 個元件 CSS
- [Figma: Neumorphism UI Kit](https://www.figma.com/community/file/852983069528797050) — Alexander Plyuto 的套件（品牌主附圖作者）
- [shadcn/ui + 自訂 shadow token](https://ui.shadcn.com/docs/theming) — 以 shadcn 骨架套浮雕 shadow 最快
- [Material 3 · Elevation](https://m3.material.io/styles/elevation/overview) — 高度分級的參考（反面教材，M3 用 flat elevation，可對照理解）

---

## 11. 一行決策建議

> 如果這是給你老闆看 demo、要「哇」一聲的案子 — 做純浮雕。如果是給 300 個訪視員每天用 4 小時的工具 — **選擇性浮雕**，其餘走 Flat 2.0。

---

*對應 skill：`ui-max:design-review` 的 rubric A6（icon family）、A8（單一 accent）會在混搭時特別發揮作用*
*showcase 位置：`01 — Design Styles` 的 [`01.02 Neumorphism`](../../showcase/index.html#styles) 卡（風格總覽）；待補一個 `visit-agent-system` 的 case study 區塊*
*最後更新：2026-11-18*
