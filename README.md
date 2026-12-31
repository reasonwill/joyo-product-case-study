# AI-on-AI Cross-Evaluation — JOYO 揪遊 product case study

[繁體中文](README.zh-TW.md) · **[Quick Start — reuse the method](toolkit/QUICK_START.md)** · [Live web demo](https://joyo-travel.flaredwaffle1.chatgpt.site/) · [Evidence](docs/development-and-evidence.md) · [License scope](LICENSE.md)

![JOYO brand icon](assets/joyo-icon.png)

**One trip, one private travel group.** JOYO helps friends and families find each other, coordinate meeting times, share memories, and settle travel expenses. The group can be archived after returning home, with a controlled period for downloading its records.

**Case study and toolkit edition: v1.0.0.** The separately hosted JOYO web trial was independently verified at V42.

## Use this method in your own project

The toolkit is designed to be copied into your own AI development workflow. Start with the [bilingual Quick Start](toolkit/QUICK_START.md), then copy the corresponding role instructions and acceptance files.

| Directly reusable artifact | Purpose |
| --- | --- |
| [Owner prompt](toolkit/owner-prompt.md) | Set product direction, measurable requirements and acceptance gate. |
| [Developer prompt](toolkit/developer-prompt.md) | Implement, self-test, repair and provide evidence. |
| [Independent reviewer prompt](toolkit/reviewer-prompt.md) | Reproduce defects and calculate independent evidence-based scores. |
| [Rubric JSON](toolkit/rubric.json) · [QA checklist](docs/qa-checklist.md) | 35/20/20/15/10 weighted criteria, defect severity, release gate. |
| [Acceptance record (Markdown)](toolkit/acceptance-record.md) · [JSON](toolkit/acceptance-record.json) | Reproduce, document, fix and independently retest. |
| [Copy audit](toolkit/copy-audit.md) | Measure the reduction of redundant AI-style explanations. |
| [Agent instructions](toolkit/AGENTS.md) · [Portable skill](toolkit/skills/ai-cross-evaluation/SKILL.md) | Load or adapt the workflow inside an AI-assisted project. |

Run the fictional, dependency-free mini-example from the repository root using Node.js 18+:

```sh
node examples/mini-split/check.mjs
```

[Inspect the example and generated result](examples/mini-split/README.md). The independent checker detects the baseline's lost remainder and computes **60/100**; after the correction, **100/100** of the small, explicitly scoped function/output contract passes. A separate fresh-reader test also found a new sparse-array validation issue, which was repaired and independently rechecked. [Independent use test and retest](examples/mini-split/forward-review.md).

## What prompted this workflow?

Will, the human product owner, designed a management and acceptance workflow with **AI evaluating AI**. He defined product direction and measurable acceptance standards. The development AI implemented the product, self-tested actual functionality and screens, and repaired problems before submitting a version for review. Will then assigned an AI evaluator operating on a separate project to exercise the target version, reproduce defects and return critiques. The owning development AI fixed JOYO and self-tested it again before the independent retest. JOYO's general gate was at least 91/100 and no unresolved P0/P1 defects. The final V42 review used a stricter 92-point threshold and reached 93.

A second deliberate goal was to reduce the generic, over-explanatory AI feel of the product. The owner set a target of cutting redundant operational copy by 50%, with clear actions, visual states, and concise labels, while preserving essential safety, consent, privacy and error information.

| Reviewing project | Reviewed release | Independent result |
| --- | --- | --- |
| Independent AI evaluator | JOYO V42 | **93 / 100**, no open P0/P1 in evaluated scope |

The final JOYO result was recorded on December 30, 2026, for the tested web release. This case presents JOYO's evidence and development sequence, with the reviewing project anonymized.

## Release evidence

| Metric | Verified result |
| --- | ---: |
| V42 independent cross-review | **93 / 100** |
| Evaluated scope | No unresolved P0/P1 defects in that review |
| V42 scoped core automated checks | **59 / 59 passed** |
| Independent isolated backend checks | **7 / 7 passed** |
| V42 live archive/restore cycles | **2 completed** |
| V36 explanatory copy, 20 matched states | **125 → 58 characters (53.6% less)** |

The V42 public release was verified on December 30, 2026, against its deployed web shell and frontend assets. Browser-based mobile-viewport tests and isolated backend tests have defined scopes. Physical iPhone/Android devices, lock-screen/background notification delivery, on-road navigation and long-term human usage still require verification.

## Product experience

![JOYO welcome screen, V42](assets/ui-v42-welcome.png)

| Travel stage | What JOYO supports |
| --- | --- |
| Before departure | Create a group, set a nickname and personal PIN, invite friends by room link/code or QR, recover the same member identity on another device. |
| During the trip | Opt-in location sharing, itinerary and meeting reminders, Google Maps handoff, group messaging, foreground push-to-talk and a shared album. |
| Managing money | Record who paid, participants, expenses and repayments, choose an exchange rate, allocate whole-unit remainders and see who transfers how much. |
| Returning home | Check outstanding balances, export trip records and authorized media, confirm archive, stop location sharing and apply the configured retention period. |

### Reduce the AI-like interface: measured copy reduction

| Earlier creation screen | Revised creation screen |
| :---: | :---: |
| ![Earlier creation form](assets/ui-v36-create-before.png) | ![Revised creation form](assets/ui-v36-create-after.png) |

The owner's target was a 50% reduction in unnecessary explanations. The matched V36 audit recorded **125 → 58 visible non-whitespace Unicode characters (53.6%)** in selected explanatory text and placeholders across 20 comparable operation states. The new login state was measured separately. The redesign kept actionable labels and essential consent, security and error information, with clearer primary actions, consistent navigation and a recognizable original fox mascot.

![JOYO settlement screen with synthetic example data](assets/ui-v42-settlement.png)

## The method: AI-on-AI cross-evaluation

| Role | Responsibility |
| --- | --- |
| Will, human product owner | Set the direction, measurable acceptance standards and release gate; assign independent review. |
| Development AI | Implement, exercise the real product and UI, diagnose failures, fix and rerun its own tests. |
| Independently operating AI evaluator | Test the designated version using fresh synthetic identities; challenge assumptions, deliver reproducible evidence and an independent score, and retest repairs. |

1. **Define the real user outcome.** Families and friends must be able to coordinate an actual trip across devices, with privacy and reliable money calculations.
2. **Implement and self-verify.** The development AI builds an accessible product, tests its own actual flows and screens across identities, fixes failures, reruns regressions and verifies persistence before requesting independent review.
3. **Assign a cross-project evaluator.** Will dispatches a separately operating AI project to evaluate JOYO's exact target release using real product entry points and fresh synthetic identities.
4. **Critique, reproduce and repair.** Convert each independent finding into an observable failure, a scoped change and a regression test. The owning development AI fixes and self-verifies it again.
5. **Have the other project retest.** Check the deployed version, rerun affected flows and regressions, and independently score the result against the release gate. The evaluation is performed by a separate AI project; the case records its evidence and verification scope.

```mermaid
flowchart LR
    A[Will: direction and measurable standards] --> B[Development AI: implement and self-test]
    B --> C{Self-check passes?}
    C -->|No| B
    C -->|Yes| D[Will assigns independent AI evaluator]
    D --> E[Evaluator: real tests, evidence, score]
    E --> F{At least 91 and no open P0/P1?}
    F -->|No| G[Development AI: fix and rerun self-tests]
    G --> D
    F -->|Yes| H[Document verified scope]
```

## Engineering decisions

| Design need | Implementation approach |
| --- | --- |
| Cross-device identity | Room membership and personal PIN recovery, stable member IDs and server-authorized sessions. |
| Shared trip data | Mobile-first HTML/CSS/JavaScript PWA, hosted API, authorized group snapshots, persistent database and private media storage. |
| Weak-network operation | Cached app shell, durable per-member outbox, attachment retention, idempotent writes and visible retry state. |
| Meaningful money calculations | Integer minor/whole-unit arithmetic, explicit remainder allocation, currency and exchange-rate provenance, independent repayment records. |
| Concurrent edits and closure | Field-level updates, revision checks, explicit conflict feedback and atomic lifecycle transitions. |
| Privacy | Location sharing requires action and consent, access is scoped to membership, archive stops location sharing and retention is controlled by the server. |

For the version milestones, example defects, weighted scorecard and verification boundaries, read [development and verification](docs/development-and-evidence.md).

## What this case demonstrates

- Turning evolving product requirements into working software and measurable acceptance criteria.
- Coordinating implementation and independent review through reproducible defects, regression tests and release checks.
- Designing mobile interactions, data integrity, concurrent changes, privacy controls and recovery as one coherent product.
- Preparing a clear demonstration and documenting the evidence and its limits for clients and collaborators.

**Project status:** publicly accessible browser/PWA trial, V42 verified release. Native store distribution and commercial market validation are outside the completed scope. This repository contains case documentation, a reusable toolkit, a fictional code example and selected anonymized JOYO interface stills for reference. Production source, credentials, private trip data, original internal test logs and unreleased media are excluded from the v1.0.0 package.

## License

The generic reusable templates, skill, scoring/acceptance artifacts and mini-example programs are licensed under MIT. The specified original written case documentation and guides are licensed under CC BY 4.0 with attribution. JOYO branding and included interface stills remain reserved for case-study display. See the full [license scope and attribution](LICENSE.md) and [media credits](docs/media-credits.md).
