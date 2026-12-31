# kr-age-man 接手紀錄

> **發布狀態：待 GH 發布員統一建倉發布**（本機已完成 `v001 · Beta` 實作、完整自動化驗收、本機清單登記與本機 Git 提交；依方案 B 產線解耦規範，未執行 `gh repo create`、`git push`、Pages 啟用或 `publish-app.mjs --publish`）。

## 交付給 GH 發布員的關鍵規格

- **目標儲存庫與正式網址**：`peterkuo/kr-age-man`（`main` 分支根目錄發布 GitHub Pages → `https://peterkuo.github.io/kr-age-man/`）。
- **目前版本與階段標記**：`v001 · Beta`（`version.js` 為 `RELEASE = 'v001'`，頁首署名 `v001 · Beta by TaiOne`；公開清單收錄時請加上低調 `Beta` 標籤）。
- **公開清單地區標記**：**`data-region="KR"`**（(A) 類硬法規地區限定 App，綁定韓國《行政基本法》、《民法》、《青少年保護法》與《兵役法》）。
- **介面語系設定（(A) 類豁免）**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，目前 Beta 版內文 UI 僅提供韓文（`ko`）與英文（`en`），其餘瀏覽器語系安全回退至 `en`；公開清單 `tools/directory-names.json` 已填齊全部 18 語系簡短名稱並標示韓國適用範圍。
- **英文 About 建議**：`Instant offline slider comparing South Korea's Man-Nai (legal age), Yeon-Nai (alcohol/military year age), traditional Korean age, and 60-year zodiac.`

## 目標與使用情境

- 讓在韓國生活、就學、工作、旅遊或關心韓國制度的使用者，無需註冊、零上傳、可完全離線，打開畫面即用滑桿即時對照 **만 나이（法規實歲）**、**연 나이（購酒／兵役年歲）**、**세는 나이（傳統虛歲）** 與 **띠（60 甲子生肖）**，並同步查看四大韓國法規門檻狀態。
- **核心設計取捨（80/20 與 `TASTE.md`）**：
  - 採無印良品式低彩度暖紙色（`#f5f3ec`）搭配深青瓷綠強調色（`#2f5748`），禁用 emoji 主圖示，改採單線 SVG 漢字印章與 `tabular-nums` 等寬數字防抖動。
  - 依 R100 將 `#language` 收折於「？」設定彈窗頂端，保護 `390×844` 手機首屏完整呈現三制比較卡、生肖、4 項法規門檻、滑桿與操作列。
  - 依 R053／R102 於主頁提供帶參數摘要分享鈕（`#birth=YYYY-MM-DD&ref=YYYY-MM-DD`），依 R098／R099 於 Top Layer `#toast`（`popover="manual"`）提供重置 4 秒 Undo 按鈕。
  - 結果區底部與「？」說明頁清楚標示本機參考試算免責聲明與韓國法規來源。

## 檔案分工、資料保存與離線／快取機制

- `index.html`、`style.css`、`app.js`、`locales.js`：純靜態無外部 CDN 依賴；`app.js` 內含純計算函式（`computeKoreanAges`、`getZodiac`、`daysInMonth`、`birthdayDateInYear`），支援 Node 單元測試與瀏覽器／`offline.html` 雙棲。
- `localStorage`：以 `try/catch` 安全讀寫語言偏好（`kr-age-man.language`）與日期狀態（`kr-age-man.state`，含 `schemaVersion: 1`），損毀 JSON 自動降級至預設樣本。
- `sw.js`、`site.js`、`download.js`、`versions.js`、`tools/offline.mjs`：沿用 `webapp-kit` 雙快取隔離（`browser` 自動查版／`manual` 問號手動更新）、GoatCounter 僅限正式站 `/kr-age-man/` 匿名瀏覽計數、以及單檔 `offline.html` 打包與 `Ctrl+S`/`⌘S` 下載。

## 已執行自動化驗收與結果（2026-12-26）

1. **圖示與單檔重建**：`node tools/icons.mjs` + `node tools/prepare-preview.mjs` → 成功產生 180/192/512 PNG 圖示與 `offline.html`（`Preview v001`）。
2. **專案單元與規範測試**：`node --test tools/verify.mjs` → **20/20 PASS**（涵蓋韓／英字典與他語回退、2007/2026 生日門檻、2/29 閏日平年 3/1 加歲、嬰兒月齡、60 甲子生肖、18 語 `directory-names.json` 驗證、SW 雙快取、GoatCounter 隱私隔離、單檔無外部請求、無孤兒控件）。
3. **跨案靜態穩定性檢查**：`node ..\webapp-kit\tools\stability-lint.mjs kr-age-man` → **PASS（0 error, 0 warn）**。
4. **跨案 5 關混沌煙霧測試**：`node ..\webapp-kit\tools\stability-smoke.mjs kr-age-man`（使用 `concurrency-gate.mjs`）→ **PASS（5/5 gates：clean-load, corrupt-storage, viewports-overflow, offline-mode, rapid-clicks）**。
5. **深度 CDP 手機／互動／離線驗證**：於 `390×844` 無頭 Edge 實測，0 runtime errors、0 horizontal overflow、所有可見按鈕 `≥ 44×44px` 且中心點 Hit-Test 零遮擋；滑桿拖曳、2 月農曆提示、Reset＋4 秒 Undo、雙語切換與 `file:///.../offline.html` 離線啟動全數正常。

## 實機待測項目與已知限制

- 尚未於真實 iOS Safari（加入主畫面獨立視窗與 `navigator.share`）及 Android Chrome 實機點擊驗收。
- **Beta 轉正式版前待辦**：依 `webapp-kit/languages.md` 與 `PERSONA-QA.md`，日後若要移除 `Beta` 標記轉為正式版，需評估補齊全 18 語系 UI 並通過 5 角色黑盒假人驗貨。

## 本機測試清單與 Git 狀態

- **Local 測試清單**：已透過 `node C:\projects\webApp\webapp-kit\tools\catalog.mjs --add kr-age-man` 登記本機測試清單。
- **Git 狀態**：本機 `main` 分支已完成 `v001 · Beta` 乾淨提交；尚無 GitHub 遠端（**待 GH 發布員統一建倉發布**）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T09:32:00.696Z
- **GitHub 儲存庫**：https://github.com/peterkuo/kr-age-man（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/kr-age-man/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs kr-age-man --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 Wave 3 KR-AGE-MAN-P2-002、KR-AGE-MAN-P2-001、KR-AGE-MAN-P3-001

橫屏並列三欄和年份調整，出生前各欄及分享一致提示，說明補目錄。 Chrome 本機模擬，未驗實機或獨立複驗。 證據見 _codex-review/lifecycle-20261229/phase6/wave3/T2/kr-age-man.json。未提交或發布。

## v003 R274 R0 雙核＋`calculator-kit` 純 L1 同位取代完成（2027-01-01）

- **R274 R0 獨立雙核**：已建立並通過獨立第二方覆核之 [LAW-SPEC.md](LAW-SPEC.md)（`R0-VERIFIED`，涵蓋行政基本法 §7-2 第 19148 號、民法 §4/§158/§159/§160 第 10429/19098/471 號、青少年保護法 §2(1) 第 6479 號 `2001-08-25` 施行及第 21537 號維持、兵役法 §11、公職選舉法 §15 第 16864 號 `2020-01-14` 施行、法制處 24-0944 與 5 筆獨立手算算例）。通過 `node tools/check-law-spec.mjs kr-age-man --require-r0-verified`。
- **純 L1 同位取代（Zero Custom Modules）**：保留並整合既有未提交 Wave 3 / Phase 9 變更（`data-region="KR"`、`#moreApps`、`isFuture` `'—'` 遮罩、橫屏雙欄排版與 `copyWithFallback` 補全）；產出 `tools/calculator-kit/descriptor.json`（267 個 L1 DAG 節點、`templates: ["C","D","E"]`）、`tools/oracles/index.json`（12 筆獨立案例＋R230 探針）、單庫自足 `calc-kit.js` / `calc-descriptor.js` / `calculator-kit.lock.json` / `tools/batch-profile.json` / `tools/batch-probes.mjs`（`sw.js` 已納入預快取，`offline.html` 已由 `prepare-preview.mjs` 重建）。
- **儲存遷移與深連結**：沿用 `kr-age-man.state` v1 鍵並以 `createRevisionSafeStorage` 無損遷移至 `kr-age-man.state.v2` 搭配雙向鏡像回退；`Reset` 改經 `stateStorage.save` 維持 CAS 版本同步供 `Undo`；URL 支援 `#birth=...&ref=...` 與 `#v=1&birthDate=...&refDate=...`（經 `parseStrictScenarioHash` 嚴格驗格式）並補齊 `hashchange` 監聽。
- **橫屏排版修復**：修復 `844×390` 橫屏 `.date-row` 中 `Ref Date` 欄位裁切，將操作列與免責聲明移至右欄。
- **全套驗收紀錄（2027-01-01）**：
  - 三方對拍（舊引擎 × `calculator-kit` × 獨立 Oracle + `computeCompletedTenure`）：**2,200 / 2,200 PASS**（12/12 Oracle、13,200 不變量、7/7 非法輸入撤回、5/5 領域突變攔截）；遷移後 `legacy-app.js` vs `app.js`：**1,500 / 1,500 PASS**。
  - `node --test tools/verify.mjs`：**23/23 PASS**。
  - `node tools/verify-calc-app.mjs kr-age-man --require-law-spec --smoke`：**ok: true**（12 Oracles、9 R230 checks、`stability-lint --strict` **0 error / 0 warn**、`stability-smoke` **8/8 gates**）。
  - Chrome CDP 雙端截圖自評（評審團 2.1）：**95 / 100（0 P0/P1）**；桌機 `1280×800` `shRatio=1.00`、手機 `390×844` `shRatio=1.08`、`overflowX=false`、`smallBtns=0`、`errors=[]`、真機 `localStorage` v1→v2 遷移＋Reset＋Undo、`file:///.../offline.html` 全數通過。
- **已回報待共用庫評估事項（未改動 `webapp-kit`）**：① `engine.mjs` `$in.<date>` 尚未支援 `.year/.month/.day` 子屬性解構；② `calendar.mjs` `addMonthsClampedDate` 對 `2026-01-31` + 1 個月於非閏年 `2026-02-28` 傳回 `fullMonths=1`（與韓國民法 §160(3) 24:00 屆滿 `0` 月差異）；③ `batch-regression.mjs` `comparison` 預設 `Math.min` 僅涵蓋 `minCost`；④ `stability-lint.mjs` 靜態解析 `LAW_META` 物件字面量（目前已在 `app.js` 鏡像宣告並於 `verify.mjs` 斷言與 `CalculatorDescriptor.LAW_META` 全等）。
