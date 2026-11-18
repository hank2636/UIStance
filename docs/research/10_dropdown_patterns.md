# 10 · 下拉選單設計模式

> 2026-11-18 · 由品牌主提出。AI 生成 UI 時最常忽略的元件之一。這份文件補上。

---

## 為什麼下拉是 AI 的盲區

- 瀏覽器原生 `<select>` 太醜，AI 常跳過改做 custom 版，但 custom 版狀態多到容易漏
- 設計稿通常只給「關閉」「打開」兩張，其餘靠 code review 時補
- 無障礙規範（ARIA listbox、WAI-ARIA 1.2 combobox pattern）細節多，LLM 容易照抄過時寫法（例如 `role="combobox"` 配 `aria-haspopup="listbox"` 在 1.2 已不正確）
- 深色模式、手機 fallback、搜尋篩選、多選標籤 — 每個都是獨立題目

結果：產出的 UI 乍看能用，細看 7 項狀態中只做了 2 項。

---

## 必要狀態（10 項）

| 狀態 | 視覺變化 | 常見漏點 |
|------|---------|----------|
| idle | 一般邊框、chevron ▾ | — |
| hover | 邊框變色或底色加深 ~6% | 跟 focus 混用 |
| focus-visible | 2px outline + 2px offset（鍵盤專用） | 只做了 `:focus` |
| open | chevron 翻 180°、trigger 底色加深、menu fade-in | chevron 不翻就像沒反應 |
| item-hover / item-focused | 整列高亮，游標與鍵盤共用同一套 | 游標一套、鍵盤另一套 |
| item-selected | 前綴 ✓ 勾號、粗體、或 色點 | 打開選單後認不出自己原本選的是哪個 |
| item-disabled | opacity 40% + cursor: not-allowed + tooltip 解釋原因 | 只變灰、不說為什麼 |
| loading（async 選項） | Skeleton 3 條 或 spinner | 空白等待，使用者以為 UI 當了 |
| empty（搜尋無結果） | 「找不到〈keyword〉」+ 建議動作 | 顯示 "No results" 就完 |
| error | trigger 紅色邊框、下方錯誤文字 | 完全沒做 |

---

## 鍵盤互動（a11y 硬規則）

| 按鍵 | 行為 |
|------|------|
| Space / Enter | 關閉時打開；開啟時選中當下聚焦項 |
| ↓ / ↑ | 選單內移動 focus（不是游標） |
| Home / End | 跳到第一 / 最後一項 |
| Esc | 關閉選單，focus 回 trigger |
| Tab | 關閉選單，focus 離開 |
| Type-to-select | 打字跳到開頭匹配的項目（原生 `<select>` 行為，custom 常漏） |

ARIA roles：
- **單選選單**：trigger 用 `<button aria-haspopup="listbox" aria-expanded>`；展開的清單用 `role="listbox"`；每項 `role="option" aria-selected`
- **動作選單（三點、使用者選單）**：trigger 用 `<button aria-haspopup="menu" aria-expanded>`；清單 `role="menu"`；每項 `role="menuitem"`
- **可搜尋 combobox**：trigger 是 `<input role="combobox">`，依 WAI-ARIA 1.2 不需要再套 `aria-haspopup`

---

## 變體與何時使用

| 變體 | 情境 | 代表函式庫 |
|------|------|-----------|
| Native `<select>` | 手機、無障礙要求極高、或選項極少（&lt;5） | MDN |
| Custom Select（單選） | 設計系統統一外觀 | [shadcn/ui](https://ui.shadcn.com/docs/components/select)、[Radix Select](https://www.radix-ui.com/primitives/docs/components/select) |
| Combobox（可搜尋） | 選項 &gt;10 需要過濾 | [Ariakit Combobox](https://ariakit.org/examples/combobox)、[cmdk](https://cmdk.paco.me) |
| Multi-select / Tags | 標籤、多類別 | [shadcn combobox-multi](https://ui.shadcn.com/docs/components/combobox)、[react-select](https://react-select.com) |
| Dropdown Menu（動作） | ⋯、kebab、使用者頭像選單 | [shadcn DropdownMenu](https://ui.shadcn.com/docs/components/dropdown-menu)、[Radix DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) |
| Context Menu（右鍵） | 表格列、檔案瀏覽器 | [Radix ContextMenu](https://www.radix-ui.com/primitives/docs/components/context-menu) |
| 手機 Bottom Sheet | 手機取代 dropdown 避免點不到 | [Vaul](https://vaul.emilkowal.ski)、[shadcn Drawer](https://ui.shadcn.com/docs/components/drawer) |

---

## 定位（Positioning）

下拉開到一半被 viewport 切掉，是 custom 版最常見的災難。

- **別自己算 top/left**：用 [floating-ui](https://floating-ui.com)（shadcn / Radix / Ariakit 全都底層用它）
- **啟用 collision detection**：空間不夠就自動上下翻
- **跟 trigger 對齊**：align="start" 預設，寬度至少等於 trigger

手機：直接改成 Bottom Sheet（Vaul、shadcn Drawer），不要硬塞 popover。

---

## 常見 AI 翻車點

| 錯誤 | 正解 |
|------|------|
| 深色模式忘了做，menu 變透明白底白字 | menu 是獨立 surface 不繼承 page bg，用 token 定義 light / dark 各一套 |
| 只有 :hover 沒有 :focus-visible | 兩個都要，而且用同一套高亮樣式 |
| 選單展開蓋住 trigger / 被 viewport 切掉 | 用 floating-ui 的 collision detection |
| 選完沒收回、不知道選了啥 | trigger 顯示選中 label；開啟時選中項要有 ✓ |
| 可搜尋但沒有「清除」按鈕 | 有輸入時 trigger 右側顯示 × |
| 多選 chip 滿到破版 | 限制 3 個 chip + 「+N」 overflow，hover 展開全部 |
| 手機點不準（高度 32px） | 手機最小 44×44，或整個切 bottom sheet |
| 動畫 500ms | UI chrome 動畫 100–180ms 就好 |
| Menu 高度超過螢幕 | 設 max-height 加內部滾動，並保留 scrollbar 視覺 |
| 遠端搜尋沒 debounce，打一個字發一次 request | 200ms debounce 起跳 |

---

## 一分鐘自檢清單

打開你剛寫的 dropdown，依序回答：

1. [ ] 鍵盤 Tab 進來看得到 focus ring 嗎？
2. [ ] 按 Space 打開嗎？
3. [ ] 打開後 ↓ 鍵可以移動 focus 嗎？
4. [ ] 選中項有 ✓ 或視覺差異嗎？
5. [ ] 按 Esc 可以關閉，focus 回 trigger 嗎？
6. [ ] 深色模式開起來正常嗎？
7. [ ] 手機（375px）寬度點得到嗎？
8. [ ] 選單打開會不會被 viewport 切掉？

7 項以上 = 可以 ship。6 項以下 = 回去補。

---

## 延伸參考

- [WAI-ARIA Authoring Practices · Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) — 官方指引，必讀
- [Ariakit Combobox 範例](https://ariakit.org/examples/combobox) — 鍵盤互動的黃金樣本
- [Radix Select 原始碼](https://github.com/radix-ui/primitives/tree/main/packages/react/select) — 10 個狀態的實作範例
- [React Spectrum Picker](https://react-spectrum.adobe.com/react-aria/Select.html) — Adobe 的做法
- [Josh Comeau · "The Case for a React Select"](https://www.joshwcomeau.com) — 從 zero 寫一個 a11y Select 的教學

---

*對應 skill：`ui-max:design-review` 的 rubric A11*
*showcase 位置：[`03 — Components` → `#dropdowns`](../showcase/index.html#dropdowns)*
*最後更新：2026-11-18*
