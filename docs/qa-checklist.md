# 旅行協作產品驗收清單 / Travel Collaboration QA Checklist

這份清單把 JOYO 開發中的實際驗收情境整理為可重用的方法，適用於具共享行程、成員權限、定位、相簿和記帳功能的網頁產品。每個發布版本應重新執行受影響的案例，並保留未驗證項目。以下是驗收模板，勾選框預設未檢查。

This checklist generalizes acceptance scenarios used during JOYO development for web products with shared itineraries, member permissions, location sharing, albums, and expenses. Rerun the affected cases for each release and record any unverified items. The checkboxes below are intentionally unchecked.

## 一、開始驗收前 / Before testing

- [ ] 記錄版本、發布入口、驗收日期、資產版本、環境、瀏覽器與視窗尺寸。 / Record the version, release entry point, test date, asset version, environment, browser, and viewport.
- [ ] 以隔離的測試旅行群組、虛構成員及合成照片建立可重現資料。 / Use isolated test trips, fictional members, and synthetic photos to create reproducible fixtures.
- [ ] 準備至少兩個獨立瀏覽器身分，包含團主與一般成員，依功能增加成員。 / Prepare at least two isolated browser identities, including an owner and a regular member, and add participants as required.
- [ ] 預先列出預期結果、資料不變條件和測試完成後的清理方式。 / Define expected results, data invariants, and test-data cleanup before execution.
- [ ] 分別標記本機、隔離後端、正式公開網頁、實體手機和真人使用情境。 / Label local, isolated-backend, public-web, physical-device, and real-user scenarios separately.

## 二、核心驗收 / Core acceptance

| 項目 / Area | 驗收操作 / Test scenario | 通過條件 / Pass criteria |
|---|---|---|
| [ ] 開房與邀請 / Trip creation and invite | 建立旅程、邀請另一身分，另開新瀏覽器輸入房號加入。<br>Create a trip, invite another identity, and join by room code from a fresh browser. | 是同一旅程，成員身分與權限一致，邀請連結、QR、房號均進入同一測試旅程。<br>The same trip is opened, identities and permissions are correct, and the invitation link, QR code, and room code resolve to the same test trip. |
| [ ] 跨裝置 PIN / Cross-device PIN | 以原成員在獨立瀏覽器登入同房號及個人 PIN，再切換其他旅程。確認錯誤或到期憑證的回饋。<br>Resume the same member from another browser using the room code and personal PIN, then switch trips. Check feedback for invalid or expired credentials. | 身分、原權限及原資料正確恢復，不重複建立成員。不合法請求被拒，重試限制清楚。<br>The original identity, permissions, and data are restored without duplicating members. Invalid requests are rejected with clear retry guidance. |
| [ ] 權限隔離 / Permission boundaries | 試用普通成員與團主功能、不同群組切換、邀請重設、退出及 PIN 變更後的舊裝置。<br>Exercise owner and member actions, switching trips, invite reset, leave, and stale-device access after a PIN change. | 只有適當角色可管理旅程。撤銷的存取與舊邀請不能取得受限資料，保留有效本人資料。<br>Only authorized roles can manage trips. Revoked access and old invites cannot retrieve protected data, and valid member data is preserved. |
| [ ] 地點搜尋 / Place search | 搜尋本地地名與海外同名地點，確認國家、城市、地址及座標。測試無結果與服務失敗。<br>Search local and overseas ambiguous place names and verify country, city, address, and coordinates. Test no results and lookup failures. | 可以確認或修正候選，導航連結與行程圖釘一致。服務失敗時清楚顯示實際狀態。<br>Users can confirm or correct results. Navigation links and itinerary pins agree. Lookup failures show an accurate state. |
| [ ] 定位共享 / Location sharing | 新成員進入，確認預設設定後授權、拒絕、暫停、撤回或等待到期。<br>Join as a new member, check the default state, then grant, deny, pause, revoke, or let sharing expire. | 預設關閉，只有同意且在有效期限內的成員位置可見。拒絕、失敗及暫停提示真實，撤回或到期後停止共享。<br>Sharing is off by default. Positions are visible only with consent and within the validity period. Denials, failures, and pause states are accurate; sharing stops on revocation or expiry. |
| [ ] 行程與地圖 / Itinerary and map | 建立景點與集合時間、排序、切換日期、點圖釘、開啟導航連結，另一成員重整。<br>Create places and meeting times, reorder, switch dates, tap pins, and open navigation links. Refresh from another identity. | 時區、日期、順序、地址與座標一致。跨端新增與變更同步，缺座標時有明確回饋及補正流程。<br>Time zone, dates, order, address, and coordinates agree. Changes sync across clients, while missing coordinates have clear feedback and a correction flow. |
| [ ] 照片與隱私 / Photos and privacy | 上傳合成照片，測試位置共享選項、拍攝時間、作者、失敗重試與下載，另以未授權身分查驗存取邊界。<br>Upload a synthetic photo; test location options, capture time, attribution, failure retries, and downloads. Verify access boundaries with an unauthorized test identity. | 分類及作者正確，預設隱私設定符合說明。去除內嵌位置資料的副本可驗證。重試不重複或丟失照片，未授權身分無法讀取。<br>Albums and attribution are correct, and privacy defaults match the UI. Metadata-stripped copies can be verified. Retries do not duplicate or lose photos; unauthorized identities cannot retrieve them. |
| [ ] 整數分帳 / Integer splitting | 以三人分攤 1,000 TWD，指定尾差成員，再測四人分攤只有 2 TWD 的費用。測試一人代墊、多人付款和零元成員。<br>Split 1,000 TWD among three members, assign the remainder, then split a 2 TWD expense among four. Test one person paying in advance, multiple payers, and zero shares. | 334/333/333 或指定分配的等價組合，合計精確，尾差與零元提示明確。付款、分攤與應收應付均可核對，TWD 分攤無小數點。<br>334/333/333 or the equivalent designated allocation totals exactly. Remainders and zero shares are explicit. Paid, allocated, receivable, and payable amounts reconcile; TWD shares contain no decimals. |
| [ ] 多幣別與結算 / Multi-currency and settlement | 建立不同幣別支出，驗證換算日期、來源、手動匯率、退款、部分還款、其他轉帳與收據。<br>Create expenses in multiple currencies and verify rate date, source, manual rates, refunds, partial repayment, other transfers, and receipts. | 保留原幣金額和匯率，自訂分法與基準幣計算各自符合規則；應收總和與應付總和相等，結算對象與金額可解釋。<br>Original amounts and rates are preserved. Custom allocations and base-currency calculations follow their rules; total receivables equal total payables and suggested transfers are explainable. |
| [ ] 多人變更 / Concurrent member changes | 打開費用表單，同時讓另一裝置加入成員或更新名牌，再檢查表單。<br>Open an expense form while another device joins or changes a display name, then inspect the form. | 最新姓名與對象標籤正確，使用者輸入、選取及焦點可保留。人數或零元分攤的變更需清楚確認，歷史帳款不被意外重算。<br>Updated names and labels are correct; user inputs, selections, and focus are retained. Roster or zero-share changes require clear confirmation without unintentionally recalculating historical expenses. |
| [ ] 離線與重送 / Offline and retries | 中斷網路後建立支出、行程備註或上傳照片，重整、恢復連線並重送。也測試授權失效後重新登入原身分。<br>Create an expense, itinerary note, or photo while offline. Refresh, reconnect, and retry. Also reauthenticate the same member after authorization expires. | 待同步狀態真實，資料保留且重新授權後在合法範圍可恢復；每筆操作只提交一次，圖片、分法與備註完整。<br>Pending state is accurate, data survives and can resume within authorized scope after reauthentication. Each operation commits once, preserving attachments, allocations, and notes. |
| [ ] 同欄與不同欄併發 / Concurrent edits | 兩個身分先後修改同一行程的不同欄位（例如備註與圖釘），測試兩種提交順序與同欄競爭，也包含離線舊表單。<br>Have two identities edit different fields on the same itinerary item, such as a note and a pin. Test both submission orders and conflicts on the same field, including a stale offline form. | 不同欄位更新均保留。同欄衝突有明確處理，過時表單不會靜默覆蓋新版資料。使用同一資料版本及原子條件更新維持一致性。<br>Both independent field updates survive. Same-field conflicts are handled explicitly, and stale forms cannot silently overwrite new data. Consistent version checks and atomic conditional updates protect state. |
| [ ] 通訊與提醒 / Communication and reminders | 發送訊息、照片或語音，建立、修改與取消集合提醒，分別驗證前景、授權拒絕及跨旅程去重。<br>Send a message, photo, or voice clip; create, edit, and cancel meeting reminders. Test foreground delivery, denied permission, and trip-scoped deduplication. | 成員實際收到相符內容。提醒時間與旅程時區相符，更新及取消不產生錯誤舊提醒，拒絕權限時狀態清楚。<br>Members receive the expected content. Reminder times match the trip’s time zone; edits and cancellations avoid stale notifications, and permission denial is clear. |
| [ ] 備份與封存 / Backup and archive | 在待轉帳與已結清情境中下載備份，分別操作取消封存、確認封存、合法恢復。以合成資料測試封存期限前後的並行請求。<br>Download a backup with outstanding and settled transfers. Exercise cancelling, confirming, and validly restoring an archive. Test concurrent requests around the archive deadline using synthetic data. | 備份內容可讀、完整，封存前有未清款與定位提醒，角色和憑證需正確。期限及最新狀態以原子條件更新或重新讀取驗證，確認已恢復時不誤判永久到期。<br>The backup is readable and complete. Outstanding balances and location status are disclosed before archiving, with proper role and credential checks. Atomic conditional updates or fresh reads resolve deadlines and current state without incorrectly treating a restored trip as permanently expired. |
| [ ] 手機介面 / Mobile UI | 於 360、390、540 px 及桌面視窗操作開房、邀請、行程、記帳與封存表單。切換分頁、語言、長姓名，模擬錯誤與載入。<br>Use 360, 390, and 540 px mobile viewports and desktop to exercise creation, invite, itinerary, expense, and archive forms. Switch tabs and languages, use long names, and simulate errors and loading. | 無水平溢出、欄位裁切或按鈕遮擋，重要操作可觸及，錯誤就地顯示，焦點、閱讀順序、返回路徑及導覽位置一致。<br>There is no horizontal overflow, clipped form control, or blocked button. Key actions remain reachable, errors appear in context, and focus, reading order, back navigation, and tab placement are consistent. |
| [ ] 更新與持久性 / Update and persistence | 重整、清快取、開新瀏覽器，核對發布版本、資產、資料、個人偏好與待同步隊列。<br>Refresh, clear cache, and open a fresh browser, checking release version, assets, data, personal preferences, and pending operations. | 最新可用版本可確認，合法資料與待同步操作保持一致，載入與網路錯誤有真實可恢復的狀態。<br>The latest available release is identifiable. Authorized data and pending operations remain consistent, and loading or network failures have accurate, recoverable states. |

整體分帳不變條件 / Accounting invariants:

- 原幣付款分配總額與原幣分攤總額等於該筆有效支出。退款及轉帳依測試規則納入核算。 / Original-currency payment and allocation totals equal the valid expense amount. Refunds and transfers are accounted for according to the test rules.
- 轉換各幣別後，依基準幣的小數精度與明確尾差規則計算。 / After conversion, calculate using the base currency’s precision and explicit remainder rules.
- 所有成員的應收總額等於應付總額，且記錄完成的還款可核對。 / Total member receivables equal total member payables, and recorded repayments are reconcilable.

## 三、驗證層級 / Verification levels

| 層級 / Level | 能提供的證據 / Evidence it can support |
|---|---|
| 自動化單元與隔離整合 / Automated unit and isolated integration | 金額規則、錯誤輸入、權限、版本衝突、競爭條件及重送冪等性。 / Arithmetic rules, invalid input, permissions, version conflicts, race conditions, and idempotent retries. |
| 本機或公開瀏覽器 / Local or public browser | 真實介面、跨身分同步、行動視窗、網頁定位權限、可下載檔案、瀏覽器前景提醒。標記是否操作公開發布版本。 / Real UI, cross-identity sync, mobile viewports, browser geolocation permissions, downloads, and foreground web notifications. Record whether the deployed public release was exercised. |
| 實體 iOS / Android / Physical iOS and Android | 各平台實機的相機、相簿、定位、鎖屏或背景通知、麥克風、弱網、裝置重啟與外部導航。逐項記錄裝置、OS 及瀏覽器版本。 / Camera, album, location, locked-screen or background notification, microphone, weak connectivity, restart, and external navigation on physical devices. Record device, OS, and browser versions for each case. |
| 真人使用與安全評估 / Real-user and security evaluation | 真實同行與回訪、首次操作完成率、可用性、使用者資料處理與專項安全評估。使用同意範圍內的資料。 / Real group travel and repeat use, first-task completion, usability, user-data handling, and targeted security evaluation with consented data. |

瀏覽器視窗模擬及通知橋接測試應明確標記其環境。硬體授權、鎖屏或背景行為及實地導航須另行真機驗證。 / Label viewport simulations and notification-bridge tests with their actual environments. Physical-device permissions, locked-screen or background behavior, and real-world navigation require dedicated device verification.

## 四、證據與獨立複驗 / Evidence and independent review

每一項紀錄可使用下方格式。評測方應從正常入口開始，使用隔離測試資料，附上畫面、結果或可執行測試摘要。修正後要核對候選版本再複驗原缺陷及相關流程。公開案例只分享經檢查與去識別的資料。

Use the template below for each test. The reviewer should start at the normal entry point, use isolated fixtures, and attach screenshots, results, or an executable-test summary. After a fix, verify the candidate version and rerun the original defect plus related flows. Public case studies share reviewed and de-identified evidence only.

| 欄位 / Field | 填寫內容 / What to record |
|---|---|
| 案例編號、版本與範圍 / Case ID, version, and scope | 發布識別、資產版本、日期、環境與限制。 / Release identifier, asset version, date, environment, and limitations. |
| 重現步驟 / Reproduction | 使用合成資料，記錄起始狀態、操作順序及必要的並行動作。 / Use synthetic data and record the initial state, ordered actions, and any required concurrent operations. |
| 預期與實際 / Expected and actual | 可核對的金額、狀態、權限、資料筆數或畫面，以及異常訊息。 / Verifiable amounts, statuses, permissions, record counts, screens, and error feedback. |
| 結果 / Result | 通過、失敗、阻塞、未測。 / Pass, fail, blocked, untested. |
| 證據與影響 / Evidence and impact | 去識別截圖、測試輸出、受影響流程及缺陷嚴重程度。 / De-identified screenshots, test output, affected flows, and defect severity. |
| 修正與回歸 / Fix and regression | 原始案例、修正版、回歸結果及獨立複驗的範圍。 / Original case, fix version, regression result, and independent verification scope. |

## 五、發布評分 / Release scoring

以下為 JOYO 案例採用的 100 分權重，可依產品核心價值調整。各項分數須以對應版本的可重現證據評定。未測項目必須列出，若有扣分則註明原因。 / JOYO used the following 100-point rubric, which may be adapted to a product’s core value. Score each category from reproducible evidence for that release. List untested items and explain any deductions.

| 指標 / Criterion | 滿分 / Maximum |
|---|---:|
| 核心功能正確性與完整性 / Core correctness and completeness | 35 |
| 資料準確性及計算可靠性 / Data and calculation reliability | 20 |
| UI 美感與 UX 直覺性 / UI quality and UX intuitiveness | 20 |
| 手機適配、穩定性與異常處理 / Mobile fit, stability, and error handling | 15 |
| 資料安全與隱私 / Data safety and privacy | 10 |
| **合計 / Total** | **100** |

1. 先依可驗證結果評分，確認此次測試的版本與環境。 / Score verified results first and confirm the tested version and environments.
2. 優先處理重大錯誤，包括錯誤金額、定位失真、資料遺失、隱私外洩與核心流程阻斷；只要仍有重大缺陷即阻止發布驗收通過。 / Prioritize critical defects such as incorrect amounts or location, data loss, privacy exposure, and core-flow blockers. Any unresolved critical defect blocks release acceptance.
3. 人類產品主理人訂量化標準，開發 AI 先實作、自我驗收功能與畫面並修正，人類主理人再指派獨立 AI 評測者實際測試、批判及提供證據；未達標由開發 AI 修正及重新自驗，交回獨立方複驗及重新評分。 / The human owner sets measurable standards; the developer AI implements, self-tests functionality and screens, and fixes problems. The owner then assigns a separate AI evaluator to test, critique, and provide evidence. When the gate fails, the developer fixes and self-tests again before independent retesting and rescoring.
4. JOYO 的一般發行門檻為至少 91/100，且無未解決 P0/P1；V42 最終獨立輪採較嚴格的 92 分目標。依專案需求訂門檻並附上未驗範圍與後續驗收計畫。 / JOYO's general release gate is at least 91/100 with no unresolved P0/P1; its final V42 independent review used a stricter 92-point goal. Set the applicable gate and document unverified scope and follow-up acceptance plans.

