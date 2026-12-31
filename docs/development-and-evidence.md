# AI-on-AI cross-evaluation evidence · 用 AI 評測 AI 的開發與驗收證據

[English overview](../README.md) · [繁體中文總覽](../README.zh-TW.md) · [Reusable QA checklist／通用驗收清單](qa-checklist.md)

## 1. Product intent · 產品目標

JOYO was developed around a single travel lifecycle. Before departure, a small group creates and shares a private trip. During travel, members coordinate locations, schedules, photos, communication and shared expenses. After returning, the group reconciles payments, exports its records and archives the trip within a controlled retention policy.

揪遊圍繞一趟旅行的完整生命週期。出發前建立私人旅程與邀請親友，旅途中共享定位、行程、相片、通訊與費用，返程後結清款項、備份資料並安全封存。

Will, the human product owner, designed the AI-on-AI cross-evaluation management process, set the product direction, branding, interactions and measurable acceptance gates. The development AI implemented and self-tested its own real functionality and screens, diagnosed issues and repaired them. After the self-check, Will assigned a separately operating AI evaluator from another development project. The evaluator reviewed JOYO's specified version through actual entry points and isolated environments, captured reproducible failures, returned critiques to the owning developer, and independently re-tested the repaired version after its development-side self-check. The recorded scores are AI cross-review results with a defined verification scope.

人類產品主理人 Will 設計「用 AI 評測 AI」管理流程，制定產品、品牌、互動及量化驗收門檻。開發 AI 先實作及自行驗收實際功能、畫面，查明失敗並修正。自驗通過後，Will 再指派另一個開發專案的獨立 AI 評測者，針對指定版本從實際產品入口與隔離環境重現問題、回傳檢討，由負責方修正及重新自驗後，再交獨立評測者重新實測、回歸及評分。所記錄的分數均為有範圍的 AI 交叉實測結果。

The product owner's general JOYO gate was at least 91/100 with no unresolved P0/P1. The final documented V42 evaluation used the stricter 92-point goal. Each independent evaluator owns its assessment, while the product owner controls release criteria.

JOYO 的一般驗收門檻為 91 分以上且無未解決 P0/P1，最終有紀錄的 V42 評測採較嚴格的 92 分目標。獨立評測者負責給出實測結果，發行標準由產品負責人決定。

### Independent evaluation evidence · 獨立評測實證

| Direction／互評方向 | Reproduced issue／實測問題 | Retest result／重驗結果 |
| --- | --- | --- |
| Independent AI evaluator → JOYO／獨立 AI 評測者 → JOYO | Stale itinerary edits and archive lifecycle races in earlier releases.／較早版本的舊行程編輯及封存生命週期競爭。 | JOYO V42, 93/100 following independent isolated backend and public browser checks.／JOYO V42，隔離後端及公開瀏覽器獨立驗收後 93 分。 |

The JOYO V42 evaluation was completed on December 30, 2026. The owning development AI repaired JOYO; the independent evaluator re-tested the repaired version. The case evidence is limited to JOYO's verified scenarios.

JOYO V42 於 2026 年 12 月 30 日完成獨立驗收。開發 AI 負責修正自己的產品，由獨立評測者重驗修正後版本。本案例實證範圍限於 JOYO 已驗證情境。

## 2. Development milestones · 開發演進

The following selected milestones come from the project's dated verification records. Counts are scoped to their specific historical test runs.

下列為開發驗證紀錄中的重要里程碑，各項測試數字對應各版本的實際測試範圍。

| Version | Product and engineering milestone (EN) | 產品及工程里程碑（繁中） |
| --- | --- | --- |
| Initial public prototype–V8 | December 27, 2026: public HTTPS entry, invite and two-browser collaboration; iterative name, brand fox, UI and expense editing. | 2026 年 12 月 27 日公開 HTTPS 試用入口、邀請及雙瀏覽器協作，逐步改善名稱、狐狸品牌、介面及支出編輯。 |
| V9–V10 | Google Maps handoff, per-member payment totals, transfer recommendations, immediate invites, personal name tags and repayment recording. | Google Maps 跳轉、每人已付款與轉帳建議、建立後立即邀請、個人名牌及實際還款紀錄。 |
| V16–V20 | Ticket-inspired redesign, durable cross-trip outbox, optional modules, place search, mobile forms, currency handling and explicit privacy controls. | 旅票風格改版、跨旅程待同步佇列、選用模組、景點搜尋、手機表單、幣別及明確隱私控制。 |
| V21–V26 | Recovery from interrupted joining/creation, duplicate prevention, album and communication improvements, front-end notification checks, member exit and pending-data export. | 弱網路建立與加入復原、防重複、相簿及通訊改善、前景提醒驗收、退出及待同步資料匯出。 |
| V33–V35 | Whole-unit remainder allocation, changing participant lists, pending-payment archive warnings, city search and mobile controls. Independent review found a live member rename label mismatch and the subsequent fix preserved active form state. | 整元尾差、人員變動、未清款封存提醒、城市搜尋及手機操作改善。獨立評測發現填單中成員改名的標籤不同步，後續修正需保留操作中的表單狀態。 |
| V36–V37 | Room number plus personal PIN for cross-device recovery; explanation copy reduction; pending outbox recovery after legitimate reauthentication; authorization lifecycle and Maps route handoff revisions. | 房號加個人 PIN 恢復跨裝置身分、說明文字精簡，合法重新驗證後取回待同步資料，修整授權生命週期與 Google Maps 路線交接。 |
| V38–V42 | Independent concurrency and expiry-race testing revealed further failures. Fixes introduced safe field updates with conflict handling, corrected archive/restore race semantics and separated legitimate authorized administrative verification from unrelated authentication pressure. The deployed V42 was verified again. | 獨立併發及期限競爭測試找到新問題。修正欄位安全合併與衝突處理、封存復原競爭，以及合法管理操作與其他認證負載的隔離，最後重新驗證 V42 公開版。 |

### Deliberately reduce the AI-like UX · 刻意降低 AI 味

The owner set a 50% reduction target for redundant, template-like explanations. Interface decisions used short labels, recognizable icons, clear actions and visible state feedback; required safety, privacy, permission and error copy remained in scope. The V36 copy audit measured the same 20 operation states, with **125 to 58 visible non-whitespace Unicode characters** in selected explanatory text and placeholders, a **53.6% reduction**. The additional login state was measured separately. All 21 audited states passed the recorded horizontal-overflow and JavaScript-error checks. This measurement covers the specified explanatory-copy scope.

產品負責人設定減少 50% 多餘、制式說明的目標，介面改以短操作標籤、辨識圖示、直覺動作和狀態回饋，保留必要的安全、隱私、權限及錯誤文字。V36 文案稽核以相同 20 個操作狀態比較，選定說明及欄位提示的可見非空白 Unicode 字元由 **125 降至 58**，減少 **53.6%**。新增登入狀態另計，21 個稽核狀態均通過所記錄的水平溢出及 JavaScript 錯誤檢查。此數字適用於指定說明文字範圍。

| Before／改善前 | After／改善後 |
| :---: | :---: |
| ![Creation form before revision](../assets/ui-v36-create-before.png) | ![Creation form after revision](../assets/ui-v36-create-after.png) |

Actual V36 audit screenshots of the same 360 × 740 browser flow. The pair illustrates the revised creation interaction and introduction of personal PIN. The reported copy percentage comes from the full matched 20-state audit, not this image pair alone.

實際 V36 稽核的 360 × 740 瀏覽器流程截圖，展示建立畫面與個人 PIN 的調整。減字比例依完整 20 狀態稽核計算。

## 3. Architecture · 高階架構

```mermaid
flowchart TB
    A[Mobile web / PWA] -->|Authorized HTTPS requests| B[Application API]
    A <-->|Local pending writes and files| C[Durable device outbox]
    B --> D[Trip and membership state]
    B --> E[Private media objects]
    B --> F[Lifecycle and export processing]
    A -->|User-initiated handoff| G[Navigation and place services]
    A -->|Currency codes| H[Reference exchange-rate service]
```

The development environment used Node.js and SQLite. The public web deployment used Cloudflare Workers, D1 and private R2 storage. The service worker supports the web shell, and IndexedDB persists eligible pending writes and attachments. Server-side authorization, idempotency and revision validation govern data across independent member sessions. Map views use OpenStreetMap data, place search and user-initiated Google Maps links; reference exchange rates can be overridden.

本機開發環境採 Node.js 與 SQLite，公開網頁部署使用 Cloudflare Workers、D1 與私人 R2 儲存。Service worker 提供網頁離線外殼，IndexedDB 保存支援離線的待同步請求及附件。伺服器授權、防重複寫入及版本驗證處理多成員工作階段的資料同步。地圖使用 OpenStreetMap 資料與景點搜尋，導航由使用者主動點擊 Google Maps 跳轉；參考匯率可手動更正。

This is a conceptual architecture diagram. It intentionally omits infrastructure identifiers, source code, authentication details, configuration and private data.

架構圖僅呈現概念與資料責任範圍，公開案例不含基礎設施識別碼、原始碼、認證細節、設定與私人資料。

## 4. Defect → fix → verification · 問題、修正、回歸驗證

| Reproduced issue／可重現問題 | Engineering response／修正方式 | Verification evidence／驗收證據 |
| --- | --- | --- |
| Same-name destination returned an incorrect city/currency.／同名地點解析導致錯誤城市與幣別。 | Offer location candidates, preserve structured locality and country data, confirm destination and currency.／提供地點候選及國別、城市等結構化資訊，確認目的地和幣別。 | Independent synthetic-trip checks of Taiwanese and overseas destinations, live place search and matching map handoff.／合成旅程的台灣、海外目的地、公開地點搜尋和地圖連結驗證。 |
| One person edits a charge or another member joins while a form is open.／單人更正支出或填單期間新成員加入。 | Keep payer/share totals valid; explicitly choose treatment of new members or zero allocation; preserve historical membership by stable identity.／維持付款與分攤一致，新增成員及零元分攤需明確選擇，保留歷史帳款關聯。 | Whole-unit splits, one-person corrections and updated membership were exercised with multiple synthetic identities.／合成多成員整元尾差、單人修帳及名單變動實測。 |
| Another member changes nickname while the expense form is open.／填單中旅伴改名，舊名仍留在選單。 | Refresh display names through stable member IDs and retain amounts, selection, focus and attachment.／依穩定 ID 更新名牌，保留金額、選取、焦點及附件。 | V35 two-browser regression; later cross-review included simultaneous use.／V35 雙瀏覽器回歸及後續跨案實測。 |
| Offline pending expense or photo remains blocked after valid reauthentication.／離線待同步支出或照片在合法重新驗證後仍卡住。 | Recover eligible queued work for the same member identity while keeping request identity and attachment.／在同成員身分的合法驗證後復原可重送資料，保留請求識別與附件。 | V37 independent real hosted test: pending expense with receipt and photo uploaded once, retained after reload.／V37 公開版獨立測試含收據支出、照片各同步一次，重整不重複。 |
| Older authorization artifacts remain usable after device/session revocation.／裝置授權失效後舊取用憑證仍可使用。 | Bind access to the current authorized session lifecycle and invalidate revoked artifacts.／取用權限連動目前合法工作階段，撤銷舊有授權資料。 | Independent isolated verification and hosted checks rejected revoked access in evaluated flows.／隔離與公開版獨立驗收，確認已驗流程的撤銷取用拒絕。 |
| A stale itinerary edit overwrites another member's newly added map pin.／舊行程表單覆蓋另一端剛補上的地圖圖釘。 | Apply changed fields only and reject conflicting edits to the same field with feedback.／只提交已變動欄位，同欄衝突以清楚提示拒絕。 | Same V40 frontend as V42: both online orders and an offline resubmission passed; V42 exact backend independently tested.／V40 與 V42 相同前端的雙向併發、離線重送通過，V42 精確後端另經獨立隔離重驗。 |
| Archive restore and retention expiry race; valid admin actions affected by unrelated authentication attempts.／封存復原與期限競爭，以及合法管理操作遭其他認證負載影響。 | Re-read authoritative state on contention, enforce transaction-time expiry, preserve authorization-bound protections while isolating unrelated attempts.／競爭時重新讀最新狀態，在交易時間判斷期限，保留授權保護並隔離無關認證嘗試。 | V42 independent isolated backend 7/7; two live backup, archive, restore and rearchive cycles completed.／V42 獨立隔離後端 7/7，公開版兩次完整備份、封存、復原、再封存通過。 |

These examples summarize defects as product behavior and principles. Original request logs, identifiers and exploit-specific details are retained privately.

以上整理可觀察的產品問題及修正原則，原始請求紀錄、識別資訊與可利用的操作細節保留在私有驗收資料中。

## 5. Independent review scorecard · 獨立評測分數

The final weighted rubric evaluated correct core functionality, data accuracy, mobile UX, stability and privacy. The earlier prototype also received a 70/100 commercial-product review under a different weighting system. That earlier score is context for development, not a directly comparable measurement.

最後採用的權重評估核心功能、資料準確、手機 UX、穩定度和隱私。早期原型曾使用另一套商業產品權重獲得 70 分，兩者採不同計分方式，不直接計算分數提升比例。

| Verified V42 score category／V42 評分項目 | Score／分數 |
| --- | ---: |
| Core functionality and completeness／核心功能及完整性 | 34 / 35 |
| Data and rules／資料與計算規則 | 19 / 20 |
| UI and UX／介面及操作體驗 | 18 / 20 |
| Mobile stability and error handling／手機穩定及異常處理 | 13 / 15 |
| Privacy and security／隱私與安全 | 9 / 10 |
| **Total／總分** | **93 / 100** |

| Review milestone／評測里程碑 | Independent score／獨立分數 | Outcome／結果 |
| --- | ---: | --- |
| V33 | 89 | Place search and mobile workflow problems identified.／景點搜尋與手機操作問題。 |
| V34 | 94 and 89 | Separate reviewers covered different flows; the later review still found a live rename issue.／不同評測方的實測範圍不同，後續仍發現改名同步問題。 |
| V36 | 89 | Reauthentication recovery and stale authorization issues.／重新驗證復原及舊授權問題。 |
| V37 | 93 | Two previously identified priority defects independently rechecked.／兩項優先缺陷修正獲複驗。 |
| V38 | 88 | Newly reproduced concurrency and retention race defects.／新發現併發與保存期限競爭缺陷。 |
| V42 | **93** | Final documented review met the 92-point gate with no unresolved P0/P1 in the evaluated scope.／最終紀錄達 92 分門檻，已驗範圍無未解決 P0/P1。 |

The reviews deliberately found new failures after earlier scoring milestones. Each independent result is tied to the version and tested scenarios, so an improved score alone did not authorize release.

評測過程仍會在較高分版本中發現新缺陷。分數需與指定版本及實測情境一起解讀，發行還須符合重大缺陷門檻。

## 6. Final verified release · 最終可查驗版本

**V42, deployed December 30, 2026 at 11:18 Taipei time (UTC+8).** The public web shell was read-only rechecked as `triptogether-shell-v42` on December 30 and public frontend assets were matched to the reviewed release. The independent review finished at 93/100.

**V42 於 2026 年 12 月 30 日台北時間 11:18 部署。** 12 月 30 日再以唯讀檢查確認公開 web shell 為 `triptogether-shell-v42`，公開前端資產與獨立驗收版本一致，評測結果為 93/100。

| Test scope／測試範圍 | Verified result／已驗結果 |
| --- | --- |
| Release-scoped core automated suite／此發行版核心自動化測試 | 59/59 passed, including 9 scoped concurrency/authentication regression cases.／59/59 通過，其中含 9 項新版競爭及認證回歸。 |
| Independent exact-release isolated backend／獨立精確版本隔離後端 | 7/7 passed.／7/7 通過。 |
| Live V42 browser owner flows／V42 公開版團主瀏覽器操作 | Two synthetic backup/archive/restore/rearchive cycles completed; no JavaScript errors observed in those two runs.／兩組合成旅程完成備份、封存、復原與再次封存，兩次未觀察到 JavaScript 錯誤。 |
| Shared V40–V42 frontend／相同 V40–V42 前端 | Cross-browser two-member, 360/390-pixel mobile-sized workflows, concurrent edit ordering and offline resubmission, visible conflict feedback.／跨瀏覽器雙成員、360/390px 手機尺寸、雙向併發、離線重送及可見衝突提示。 |
| Public trial／公開試用 | [JOYO](https://joyo-travel.flaredwaffle1.chatgpt.site/) |

Earlier V33 and V34 release notes recorded larger historical automated suites (139 and 140 checks respectively). Test scopes were revised over time; those counts are not added to the V42 total or represented as a rerun of all older tests.

較早 V33 與 V34 發行紀錄各有 139、140 項歷史測試。測試範圍隨版本調整，這些數字不與 V42 加總，也不視為 V42 已重新執行全部歷史測試。

### Evidence limits · 證據邊界

- **Verified:** local and isolated API/Worker checks, desktop browsers at mobile viewports, selected actual hosted-browser interactions, and version-scoped independent regressions.／**已驗**：本機與隔離 API/Worker、桌面瀏覽器手機尺寸、選定公開站實際操作及指定版本的獨立回歸。
- **Partially exercised:** foreground browser communication, notification and browser/native bridge behavior through the documented browser and simulation environments.／**部分驗證**：前景網頁通訊、通知及原生橋接，範圍為已記錄的瀏覽器及模擬環境。
- **Pending:** physical iOS/Android, lock-screen/background notification and audio behavior, on-road navigation, complete low-network field testing, actual backup restoration of all record types, full independent security audit and long-term human or paid-market validation.／**待驗**：實體 iOS/Android、鎖屏／背景推播與音訊、實地導航、完整弱網真實場景、各類資料完整備份還原、全面獨立資安稽核，以及真人長期或付費市場驗證。

The repository publishes selected screenshots and a sanitized evidence summary. Internal release records and raw automated or independent test logs are kept private. External readers can use the public trial and the general QA checklist to perform their own tests, without access to the private implementation or its original test harness.

公開案例使用精選畫面及去識別化驗收摘要。內部發行紀錄、原始自動化與獨立實測資料仍保留於私有環境。讀者可透過公開試玩和通用驗收清單自行測試，正式原始碼與原測試程式不包含在此案例內。
