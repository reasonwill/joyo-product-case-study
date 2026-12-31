# Independent toolkit use test · 通用方法獨立使用測試

**Date／日期:** 2026-12-30

**Scope／範圍:** A separate AI reviewer with no prior project context received the Quick Start and local case package, then copied the sample into an isolated directory and ran the instructions on Node.js v24.22.3. It used synthetic names and a local, dependency-free example.／另一個無先前專案脈絡的獨立 AI 評測者，從 Quick Start 開始，將示例複製至隔離目錄並用 Node.js v24.22.3 實際執行。全程使用合成資料、本機無外部依賴示例。

## First independent review · 首次獨立評測

The reviewer independently recomputed the ten test weights and gate from the observed assertion results. The baseline scored 60/100 and failed its gate, while the initial repaired function reached 100/100 under the original example tests. The reviewer then introduced a sparse member array and reproduced an additional defect that the initial self-test had missed.

獨立方依十項測試斷言重算權重及門檻。基準版 60/100、未通過，初版修正函式在原有示例測試範圍得到 100/100。獨立方額外測試成員陣列有缺項的情況，發現初次自驗未涵蓋的問題。

| Evidence／證據 | Expected／預期 | Observed before fix／修正前實際 |
| --- | --- | --- |
| Whole-unit split 1000 among A/B/C／三人分 1000 整元 | 334, 333, 333 | 333, 333, 333 in baseline／基準版合計 999 |
| Sparse member array with total 6／成員陣列有缺項，總額 6 | Reject invalid input／拒絕異常輸入 | A hole was skipped by array validation, leading to two represented shares of 2 and a missing member.／陣列驗證跳過缺項，回傳兩筆 2 元及缺失成員。 |

## Developer fix and retest · 修正與重新驗收

The developer used `Array.from(members)` before checking names, so sparse array holes are evaluated as invalid values. The independent input case was added to the test runner. The runner also emits its evidence JSON before the final demonstration assertions, preserving diagnostics when a candidate fails. The developer regenerated the recorded evidence and submitted the corrected example to the independent reviewer.

開發方於名稱檢查前使用 `Array.from(members)`，使陣列缺項也納入異常輸入判斷。新增獨立方發現的輸入情境至測試程式，並調整為先輸出證據 JSON，再確認示例門檻，方便失敗時保留診斷資訊。開發方重新產生實測紀錄、完成自驗，再交獨立方進行複驗。

## Final independently observed result · 最終獨立複驗

| Verified case／實測項目 | Evidence／結果 |
| --- | --- |
| Fresh isolated run, baseline／基準版隔離重跑 | **60/100**, gate failed／未通過門檻 |
| Fresh isolated run, corrected／修正版隔離重跑 | **100/100**, gate passed in the example scope／示例範圍通過門檻 |
| Weighted test cases／權重案例 | 10/10 on corrected candidate／修正版 10/10 |
| Negative input cases／異常輸入案例 | 5/5 invalid inputs rejected including sparse members／5/5 正確拒絕，含缺項情境 |
| Independent arithmetic variants／獨立額外算術案例 | 4/4 passed including 6 ÷ 4, 2 ÷ 5, 0 ÷ 2 and a safe-integer boundary／四組皆通過 |
| Deliberately regressed isolated implementation／隔離故意回歸版本 | Nonzero exit and observable failure JSON preserved／非零結束狀態，仍輸出可檢查失敗證據 |
| Recorded evidence replay／重跑比對 | Fresh JSON exactly matched the recorded report／重新執行 JSON 與既有實測紀錄一致 |

The complete evaluator output is [example-results.json](example-results.json). The independent forward test also confirmed role-prompt portability, valid relative links and the standalone skill's owner/evaluator distinction. The scores cover the fictional function/output contract, not a real product release. No production product, external service or real user data was touched.

獨立測試輸出對照見 [example-results.json](example-results.json)。另確認提示詞可移植、相對連結有效，以及通用技能的主理人／獨立評測分工。所有分數限於虛構函式與輸出格式範圍，全程未接觸正式產品、外部服務或真人資料。
