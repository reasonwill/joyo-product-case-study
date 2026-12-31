---
name: ai-cross-evaluation
description: Coordinate evidence-based product acceptance with development AI self-testing and an independent AI evaluator; use for cross-project review, release gates, reproducible defect reports, regression and independent rescoring.
---

# AI-on-AI cross-evaluation

Use the human owner's product brief, authorized environments and measurable release criteria. Preserve existing project instructions and authorization. Keep development and independent evaluation distinct.

## Roles and cycle

1. The human owner retains release decisions and defines intended user outcomes, criterion weights, critical workflows, severity definitions and a gate. Default weights: core 35, data 20, UI/UX 20, mobile/stability 15, privacy 10. Default gate: ≥91/100 and zero unresolved P0/P1. Adjust before testing when the owner specifies a different rubric.
2. Development AI implements the normal flows, exercises the actual UI and functionality, fixes failures, reruns relevant regressions and records the exact candidate version, environment and self-test evidence. Submit for review only after this self-check.
3. Owner assigns an independently operating evaluator. Verify the specific candidate, use isolated synthetic identities, test normal, negative, concurrent and recovery paths appropriate to the product. Independently record expected versus actual behavior, reproducible steps, severity, evidence, and per-category scores. Do not treat developer assertions as verified results. The evaluator reports issues; the owning developer fixes them.
4. A failed gate returns to scoped developer fixes and self-testing, then independent retest of the original defects and related regressions. Recheck the deployed or authorized candidate version. Mark pass, fail, blocked and untested separately; a score cannot override unresolved critical defects or unverified essential paths.

P0: critical integrity, privacy, security, data loss or unusable core operation. P1: major functional or reliability defect affecting a key workflow. P2: secondary defect with a reasonable workaround. P3: low-impact polish. Adapt severities to the agreed product contract and record impact. Score categories from test evidence; explain deductions and unverified scope. Never present self-review as independent review. If an independent reviewer is unavailable, report self-test results and the remaining gate.

## Concise UI copy audit

When requested, compare identical before/after visible UI states. Count selected explanatory text by Unicode characters after excluding whitespace. Retain functional labels and necessary safety, consent, privacy, error, financial and rules information. Count newly added states separately. Compute reduction `(before - after) / before × 100%` when the baseline is nonzero and retain screenshots or captured strings. Use the owner's target (e.g. 50% fewer redundant explanations) and mark actual measured scope.

## Deliver evidence

Record candidate version, test environment, steps, expected and observed outcomes, severity, artifact reference, fix version, regression and independent retest. Include weighted scores and the gate decision. Do not claim physical-device or live-user validation from simulations or browser viewports. Use authorized test data and remove credentials, private records and sensitive raw logs from public material. Obtain approval before additional costs, external publication or irreversible actions when required.
