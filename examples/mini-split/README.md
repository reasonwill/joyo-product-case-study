# Runnable mini-example · 可執行的小型驗收示例

[Quick Start／快速開始](../../toolkit/QUICK_START.md)

This fictional example splits a nonnegative whole-unit amount between synthetic members A, B and C. It uses the standard Node.js library only. Node.js 18 or newer is sufficient. No installation, external service, deployed app or real data is needed.

本虛構示例使用合成成員 A、B、C 進行整元分帳。只使用 Node.js 標準函式庫，Node.js 18 以上即可執行，無套件安裝、外部服務、正式網站或真實資料依賴。

## Run · 執行

From the case repository root／從案例儲存庫根目錄執行：

```sh
node examples/mini-split/check.mjs
```

The output includes expected and observed values, test status, the weight assigned before execution, unresolved priority defects, and a computed score for both implementations. To save a fresh report／輸出包含預期值、實際值、測試結果、事先固定的權重、未解優先缺陷及前後分數。若要保存當次報告：

```sh
node examples/mini-split/check.mjs > mini-split-results.json
```

## Follow the three roles · 依三個角色執行

1. **Owner／主理人** — define the rule: a 1,000 TWD three-person split must conserve 1,000 whole TWD, with the extra unit attributed explicitly. Use the 91-point/no-P0/P1 gate for this example's scoped logic contract.／先訂規則：1,000 元三人分攤，合計須為 1,000 整元，並清楚標記多付 1 元的成員。此示例的邏輯範圍採 91 分且無 P0/P1 門檻。
2. **Development AI／開發 AI** — inspect `sample.mjs`, implement the split logic and self-check before requesting review. The `baseline` export models a mistake in remainder allocation. The `fixed` export allocates the remainder explicitly.／檢視 `sample.mjs`，實作及自行測試後再送審。`baseline` 模擬尾差缺陷，`fixed` 明確分配餘數。
3. **Independent evaluator／獨立評測者** — run `check.mjs` and review the actual values. The expectations and scores are defined in the separate checking script, and derived from assertions. Rerun the same contract after the repair.／執行 `check.mjs`，檢閱實際結果；預期值及分數由分開的測試程式事先定義，依斷言結果計算。修正後用相同條件重驗。

Example failure／示例錯誤：1000 ÷ 3 was rounded down to 333 each, with 999 total. Expected 334 + 333 + 333 = 1000.／每人取 333 元，合計 999 元；預期 334 + 333 + 333 = 1000。

[Recorded example result／已執行示例結果](example-results.json)

[Independent use test and retest／獨立使用測試及複驗](forward-review.md) — the separate evaluator found an additional sparse-array input bug, and the developer fixed and independently rechecked it.／獨立評測者另發現陣列成員缺項錯誤，經開發方修正、自驗及對方複驗。

The sample's categories apply only to its narrow function/output contract. “Output clarity” verifies machine-readable labels and explicit remainder recipients; “data minimization” checks returned fields. Its score is **not** a real product release score. Actual mobile UI quality, physical devices, production authorization, privacy security, networking and multi-user behavior require their own tests.

此示例評分類別只適用於有限的函式與回傳格式。「輸出清楚度」驗證欄位與尾差接收者，「資料最小化」驗證回傳欄位。示例分數只展示依實測計分的方法。實際產品的手機 UI、實體裝置、正式授權、資安隱私、網路及多人操作須另外驗收。
