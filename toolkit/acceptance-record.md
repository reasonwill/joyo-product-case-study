# 空白驗收紀錄 / Blank Acceptance Record

每個候選版本使用一份新紀錄，開發自測與獨立複驗各自填寫並互相引用。未填欄位代表未知，不能被計為通過。發布門檻見 [評分規則](rubric.json)。

Use a new record for each candidate. Complete separate developer self-test and independent-review records and cross-reference them. Blank fields are unknown and cannot count as passed. See the [rubric](rubric.json) for the release gate.

## 1. 驗收資訊 / Run details

| 欄位 / Field | 紀錄 / Record |
|---|---|
| 產品 / Product | |
| 候選版本、資產識別 / Candidate and asset identifiers | |
| 正常入口 / Normal entry point | |
| 日期與時區 / Date and time zone | |
| 角色：開發自測或獨立評測 / Role: developer self-test or independent review | |
| 評測者及獨立性說明 / Reviewer and independence statement | |
| 環境：驗證層級、OS、瀏覽器、裝置、視窗 / Environment: verification level, OS, browser, device, viewport | |
| 測試範圍與限制 / Scope and limitations | |
| 合成測試資料與初始狀態 / Synthetic fixtures and starting state | |
| 前一輪紀錄或指定缺陷 / Previous record or designated defects | |

## 2. 驗收項目 / Acceptance cases

每個案例各填一列，複製列以增加案例。狀態只使用 `pass`、`fail`、`blocked`、`untested`，含義分別為通過、失敗、阻塞、未測。證據應指出版本、環境和可重現結果。

Complete one row per case and duplicate rows as needed. Use `pass`, `fail`, `blocked`, or `untested`. Evidence must identify the candidate, environment, and reproducible outcome.

| 案例 ID / Case ID | 必要核心 / Mandatory core | 初始狀態 / Initial state | 操作步驟 / Steps | 預期結果 / Expected | 實際結果 / Actual | 狀態 / Status | 證據 / Evidence |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## 3. 缺陷與修正 / Findings and fixes

每個缺陷各填一列。關閉前應取得指定修正版的獨立複驗證據。

Complete one row per finding. Closing a finding requires independent retest evidence for the designated fix candidate.

| 缺陷 ID / Finding ID | 嚴重度 / Severity | 影響 / Impact | 重現 / Reproduction | 預期／實際 / Expected / actual | 證據 / Evidence | 修正版與自測 / Fix candidate and self-test | 獨立複驗狀態與證據 / Independent retest status and evidence |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## 4. 獨立評分 / Independent score

由獨立評測者填寫；開發 AI 可附自測結果供參考。不得由開發自評填充此表。分數須有對應版本的證據並說明扣分。

For the independent reviewer to complete. The developer may attach self-test results for reference and does not fill this independent score table. Scores require evidence for the candidate and explanations of deductions.

| 類別 / Category | 滿分 / Maximum | 分數 / Score | 扣分與證據 / Deductions and evidence |
|---|---:|---:|---|
| 核心功能 / Core | 35 | | |
| 資料準確 / Data | 20 | | |
| UI / UX | 20 | | |
| 手機與穩定性 / Mobile and stability | 15 | | |
| 隱私與安全 / Privacy and safety | 10 | | |
| **總分 / Total** | **100** | | |

- 仍未解 P0/P1 數量 / Unresolved P0/P1 counts:
- 必要核心案例是否均有通過證據 / All mandatory core cases have pass evidence:
- 未測、阻塞與外部限制 / Untested, blocked, and external limitations:
- 發布門檻結果 / Release gate result:
- 人類負責人最終驗收或待確認 / Human owner final acceptance or pending:
- 下一步與待複驗版本 / Next steps and candidate for retesting:

評測分數須至少 91/100、無未解 P0/P1，且必要核心案例具通過證據，才可交人類負責人進行最終驗收。 / A score of at least 91/100, zero unresolved P0/P1 issues, and pass evidence for all mandatory core cases are required before recommending human final acceptance.

[JSON 空白紀錄 / Blank JSON record](acceptance-record.json) · [評分規則 / Rubric](rubric.json)
