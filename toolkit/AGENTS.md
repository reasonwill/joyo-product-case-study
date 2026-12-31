# AI-on-AI cross-evaluation workflow

These are example project instructions. Adapt the acceptance criteria and scope to the actual product owner's brief.

- Human owner: define user outcomes, allowable environments and actions, measurable acceptance criteria, a 100-point rubric, the release gate and required privacy rules. Default gate: at least 91/100 and no unresolved P0/P1.
- Development AI: implement the normal entry points, exercise actual functionality and UI, diagnose failures, make scoped repairs, run regressions and record the exact candidate version and self-test evidence before requesting independent review.
- Independent evaluator: act in a separate session or workstream, verify the intended version, use fresh synthetic fixtures and authorized surfaces, reproduce expected versus actual behavior, preserve evidence, assign severities and score only substantiated criteria. Send findings to the owner; the developer remains responsible for fixes.
- When a gate fails, return to developer repair and self-verification, then submit a new candidate to the independent evaluator. Retest original failures and related regressions. Untested or blocked critical paths prevent a claim of complete acceptance.
- For UI copy reduction, compare matched visible states, count non-whitespace Unicode explanatory characters, and retain necessary consent, safety, privacy, error, rules and amount information. Set a measurable target, such as at least 50% fewer unnecessary explanations; publish the measured scope and before/after counts.
- Keep real credentials, production records and private evidence out of public artifacts. Use only authorized test environments, preserve existing data, and obtain approval for external publishing, new costs or irreversible mutations as required by the project.

## 中文摘要

人類主理人訂方向及驗收標準 → 開發 AI 實作及先自行驗收 → 獨立 AI 實測、提出證據及分項評分 → 未達標回開發修正、自驗及獨立複驗。預設門檻 91 分以上且無未解決 P0/P1；未驗範圍如實保留。減字以相同介面狀態的可見說明文字量測，保留安全、隱私、權限及錯誤等必要資訊。測試使用合成資料與已授權環境。
