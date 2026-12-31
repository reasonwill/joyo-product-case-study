# Quick Start · 用 AI 評測 AI：直接開始

**English · 繁體中文** | [Case study／作品案例](../README.zh-TW.md) | [Run the sample／執行小型示例](../examples/mini-split/README.md)

## English

Use this workflow in any project where a human owner wants an implementation AI to test its own work first and an independently operating AI evaluator to verify the result. You can use separate chats, agent sessions or isolated workspaces, depending on your environment. Keep the target release and evidence shared, and keep the evaluator's initial assessment independent of the developer's claimed score.

### Start in five steps

1. **Product owner.** Copy the [owner prompt](owner-prompt.md) into a new conversation. Fill in the user outcome, supported environments, important edge cases, measurable acceptance standards, privacy constraints and the agreed release gate. Use the [rubric JSON](rubric.json) as the default 100-point model (35/20/20/15/10, minimum 91, no unresolved P0/P1). Modify the rubric only before the measured review starts and record the change.
2. **Development AI.** Copy the [developer prompt](developer-prompt.md) into the implementation conversation. Provide the brief, actual project access and rubric. Implement the normal entry points, exercise the actual functionality and screens, record issues, fix them, and rerun the affected tests. Deliver the exact candidate version and self-test evidence using the [acceptance record Markdown](acceptance-record.md) or [JSON](acceptance-record.json).
3. **Independent evaluator.** Copy the [reviewer prompt](reviewer-prompt.md) into a separate AI session. Provide the brief, candidate/version, public or authorized test entry point, permitted synthetic fixtures and rubric. Have the evaluator create its own test actions, record expected vs actual behavior, evidence, severity and scores. Give it the same acceptance criteria; avoid supplying the developer's own numerical rating before its first review.
4. **Closed loop.** The owner sends the independent findings back to the development AI. The developer reproduces, fixes and self-tests, then returns the candidate. The separate evaluator reruns the original failures, relevant regression paths and independent scoring. Continue until the gate is met or a genuine blocker is reported. Untested or blocked critical behavior has to remain visible and cannot be counted as passed.
5. **Reduce unnecessary AI-style explanations.** Define matched UI states and which visible explanatory copy is counted, then follow the [copy-audit guide](copy-audit.md). Aim for at least 50% less unnecessary explanation where appropriate; retain necessary safety, privacy, consent, error and rules information. Compare the same states, show the measured counts and separately record new functionality.

### Run a small example now

In a terminal from the case repository root, with Node.js 18 or newer:

```sh
node examples/mini-split/check.mjs
```

The fictional whole-unit split example checks both the buggy baseline and the fixed implementation using a separate, deterministic evaluator. The [recorded output](../examples/mini-split/example-results.json) includes expected/actual values and assertion-derived scores: baseline **60/100**, blocked by the remainder and conservation defects; revised sample **100/100** in its narrow function/output contract, with no failing blocking assertions. A full product still requires its own UI, mobile, security and end-to-end tests.

To practice the three roles, give the owner brief “Divide 1,000 TWD among A, B and C without fractional amounts; preserve the total and identify the extra-unit payer” to the development conversation. The independent evaluator can inspect the separate `check.mjs` expectations and run them without trusting any model-reported grade. It can also invent an additional input case. When ownership is authorized, change the baseline in an isolated copy, self-test, and send it back to the evaluator. Keep the original evidence for comparison.

### Add this to your own agent project

- Copy [AGENTS.md](AGENTS.md) into the project's appropriate instructions location and adapt scope/rules to the owner’s brief.
- Copy the standalone [ai-cross-evaluation skill folder](skills/ai-cross-evaluation/SKILL.md) to the skill location supported by your AI agent. Read its instructions before use; ordinary project rules and permissions still take precedence.
- Copy the [three prompts](#start-in-five-steps), [rubric](rubric.json), [acceptance record](acceptance-record.md), [JSON template](acceptance-record.json), [copy audit](copy-audit.md) and [QA checklist](../docs/qa-checklist.md) into your own project.

## 繁體中文

此方法適合需要人類主理人訂標準、開發 AI 先自驗、另一個獨立 AI 評測者再複驗的專案。可依環境使用不同對話、代理工作階段或隔離工作區。共享指定目標版本和驗收證據，保留獨立方第一次評測的獨立判斷。

### 五個步驟直接開始

1. **產品主理人。** 把[主理人提示詞](owner-prompt.md)複製到新的對話，填入使用者成果、支援環境、重要邊界、量化驗收規範、隱私限制及發行門檻。可以採用 [100 分 JSON 評分規準](rubric.json)的預設權重（35/20/20/15/10，至少 91 分，無未解決 P0/P1）。若有不同產品標準，在正式評測前先定義並記錄。
2. **開發 AI。** 將[開發者提示詞](developer-prompt.md)複製到開發對話，提供需求、合法專案存取及評分規準。完成正常入口，實際操作功能及畫面，記錄失敗、修正並重跑相關測試。交付指定候選版本，搭配 [Markdown 驗收紀錄](acceptance-record.md)或 [JSON 模板](acceptance-record.json)的自驗證據。
3. **獨立 AI 評測者。** 將[評測者提示詞](reviewer-prompt.md)複製到獨立對話，提供相同需求、指定版本、公開或已授權測試入口、合成測試資料規範及評分規準。評測者自行操作並記錄預期與實際、證據、缺陷分級及分項評分。首次評測前先不提供開發方自評分數。
4. **反覆驗收。** 主理人轉交獨立評測發現的問題，由開發 AI 重現、修正、自驗，再提交修正版。獨立方重跑原始問題、相關回歸及重新評分，直到達成門檻或有真實阻礙。未測或受阻的關鍵功能應明確記錄，不能計為已通過。
5. **降低 AI 式冗長解釋。** 先定義相同介面狀態與納入字數的可見說明文字，依[減字稽核指南](copy-audit.md)執行。對適用操作以減少至少 50% 冗長說明為目標，保留必要的安全、隱私、同意、錯誤、規則資訊。以相同狀態比較可核對的字數，新增功能另外記錄。

### 現在就跑一次小型示例

在案例儲存庫根目錄開啟終端機，使用 Node.js 18 以上：

```sh
node examples/mini-split/check.mjs
```

此虛構整元分帳示例用分開的可重現評測程式，驗證缺陷基準版與修正版。 [實際執行紀錄](../examples/mini-split/example-results.json)含預期與實際結果、斷言及計算得分。基準版 **60/100**，尾差及金額守恆錯誤阻止通過；修正版在指定的函式與輸出格式範圍 **100/100**，沒有失敗的阻斷測試。正式產品仍需執行自己的 UI、手機、資安及端到端驗收。

要練習三角色工作方式，可將「1,000 元由 A、B、C 三人整元分攤、總額一致、明確顯示誰多付一元」作為主理人需求給開發代理。獨立評測者另外檢視 `check.mjs` 事先定義的預期結果，實際執行並提出額外案例。若獲准在隔離副本修正基準版，開發方應先自行驗收再交給評測者。保留修正前後證據。

### 放進你自己的 AI 專案

- 將範例 [AGENTS.md](AGENTS.md)複製至專案適當的指令檔位置，依主理人需求調整測試及權限範圍。
- 將獨立的 [ai-cross-evaluation 技能目錄](skills/ai-cross-evaluation/SKILL.md)複製至 AI agent 支援的技能位置，依其規範讀取。專案既有指令與權限仍適用。
- 複製[三角色提示詞](#五個步驟直接開始)、[評分規準](rubric.json)、[Markdown 驗收紀錄](acceptance-record.md)、[JSON 模板](acceptance-record.json)、[減字指南](copy-audit.md)及[QA 清單](../docs/qa-checklist.md)到自己的專案。
