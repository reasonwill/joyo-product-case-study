# 介面文字減量驗收 / Interface Copy Reduction Audit

## 繁體中文

### 目標與計算範圍

目標為同一組可重現的操作狀態中，可見的操作或教學說明非空白 Unicode 字元總數至少減少 50%。在修改前固定狀態、視窗、語言、測試資料及文字分類，並保留基準截圖與文字摘錄。此指標衡量說明文字減量。

- 納入操作教學、解說、重複提示及資訊性說明。
- 排除兩個版本都使用同一定義的標題、操作按鈕、狀態、使用者內容及核心產品結果。
- 金額及計算規則、隱私同意、權限、必要安全與錯誤回饋等必須保留；以獨立驗收項確認可見、適時、足夠及正確。若原本屬於必要資訊，基準與新版都排除，不可在新版臨時改類別提高比例。

### 操作方法

1. 選定正常核心流程、首次教學狀態、設定、必要錯誤或拒絕權限狀態，列出配對狀態 ID 及重現步驟。使用相同視窗及合成資料。
2. 擷取各狀態實際顯示給使用者的完整說明文字，保留截圖。只統計可見文字；若內容已移至收合區塊、浮層、其他步驟或首次教學，加入相應配對狀態或確認可重現依據，不能僅將同一段說明藏起來當作減量。
3. 修改後重跑配對狀態，確認功能、核心結果、操作標籤、權限、錯誤回饋與金額規則均正確。
4. 以相同方法統計每個狀態，並加總。長文字應優先縮短、刪除不必要重複，或使用清楚的圖示與視覺層級呈現同等資訊。若新版敘述已增加必要功能，記錄範圍變更並重新建立配對基準。
5. 由獨立評測者依同流程複驗，並核對文字減量及重要資訊未失真。

## English

### Target and measurement scope

Aim for at least a 50% reduction in visible explanatory or instructional non-whitespace Unicode character totals across the same reproducible UI states. Freeze states, viewport, language, fixtures, and copy classifications before making changes. Save baseline screenshots and text excerpts. This metric measures explanatory copy reduction.

- Include instructions, explanations, redundant guidance, and informational descriptions.
- Exclude titles, controls, status labels, user content, and core product outputs using the same definitions in both versions.
- Financial amounts and rules, privacy consent, permissions, and required safety or error feedback must be preserved. Verify visibility, timing, sufficiency, and correctness separately. Exclude required information from the metric in both builds when classified that way at baseline; do not recategorize copy after editing to inflate the reduction.

### Procedure

1. Select normal core journeys, first-use guidance, settings, and necessary error or permission-denied states. List matched state IDs and reproducible steps, using the same viewport and synthetic fixtures.
2. Capture the complete explanatory text actually displayed to the user in each state and retain screenshots. Count visible text. If guidance moves into a disclosure, overlay, another step, or first-use tour, include the corresponding matched state or record how it can be reproduced. Simply hiding the same guidance does not qualify as reducing it.
3. Rerun the matched states after editing and check that functionality, core results, controls, permissions, error feedback, and financial rules remain correct.
4. Count every state with the same method and sum the totals. Shorten long instructions, eliminate unnecessary repetition, or use clear icons and visual hierarchy to convey equivalent information. If essential new features change the scope, record the change and establish a new matched baseline.
5. Have an independent reviewer repeat the procedure and verify both the measured reduction and preservation of important information.

## 統計方法 / Calculation

以 Unicode 碼位為單位，排除 Unicode 空白，中文、英文字母、數字、標點及符號均依相同規則計數。 / Count Unicode code points excluding Unicode whitespace. Chinese characters, letters, digits, punctuation, and symbols follow the same rule.

```js
const countVisibleCopy = (text) =>
  Array.from(text).filter((char) => !/\p{White_Space}/u.test(char)).length;
```

```text
B = sum of matched baseline state character counts
A = sum of matched revised state character counts
Reduction (%) = ((B - A) / B) * 100, where B > 0
```

如果基準總數 B 為 0，標記不適用且不宣稱減量。各配對狀態的量測需在相同語言內比較，再加總。 / If the baseline total B is zero, mark the metric not applicable and claim no reduction. Compare each matched state in the same locale before aggregating.

算式範例 / Example arithmetic:

| 基準字元 / Baseline | 修正後字元 / Revised | 減量 / Reduction | 門檻 / Gate |
|---:|---:|---:|---|
| 260 | 112 | (260 − 112) ÷ 260 × 100 = 56.92% | 達標 / Meets ≥50% |
| 200 | 120 | (200 − 120) ÷ 200 × 100 = 40.00% | 未達 / Below 50% |

## 空白量測紀錄 / Blank measurement record

- 基準版本與新版 / Baseline and revised candidates:
- 固定視窗、語言及合成資料 / Matched viewport, locale, and synthetic fixtures:
- 文字納入及排除規則 / Inclusion and exclusion rules:

| 狀態 ID / State ID | 重現步驟 / Reproduction | 原說明與證據 / Before copy and evidence | 原字元 B / Before count | 新說明與證據 / After copy and evidence | 新字元 A / After count | 重要資訊保留 / Required information preserved |
|---|---|---|---:|---|---:|---|
| | | | | | | |
| **總數 / Total** | | | | | | |

- 減少百分比 / Reduction percentage:
- 隱私、金額、錯誤、規則、功能與操作標籤驗收 / Privacy, amount, error, rule, feature, and control verification:
- 首次提示與收合內容位置、可發現性 / First-use guidance, collapsed content, and discoverability:
- 360、390、540 px 或適用視窗的截斷與觸控檢查 / Truncation and touch checks at 360, 390, and 540 px or applicable viewports:
- 獨立複驗結果與剩餘限制 / Independent retest result and remaining limitations:

相關記錄請整合至 [驗收紀錄](acceptance-record.md)。 / Attach these results to the [acceptance record](acceptance-record.md).
