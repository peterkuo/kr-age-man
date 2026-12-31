# kr-age-man 多觀點產品評審報告 2.1（R274 R0＋`calculator-kit` 同位取代複評）

- **總分：95 / 100**（🟢 95+ 精品標竿｜`0 P0 / 0 P1`｜較原 2.0 版 88 分提升 +7）
- **評審日期**：2027-01-01｜**版本**：`v003 · Beta`｜**地區定位**：`(A)` 硬地區限定（韓國 KR｜`data-region="KR"`）

## 五維評分
| 維度 | 分數 | 關鍵依據 |
|---|---:|---|
| 價值與痛點 | 96 | 1 秒並排對照 만 나이 / 연 나이 / 세는 나이 與 4 大韓國法定門檻；預設 `2008-01-05` @ `2027-01-01` 三數全異，閏日 `2004-02-29` 精準切換 |
| 視覺與質感 | 96 | 無印暖紙色 `#f5f3ec`＋深青瓷綠 `#2f5748`＋單線 SVG 漢字印章＋`tabular-nums`，橫屏 `844×390` `Ref Date` 裁切已根治 |
| 雙端體驗 | 96 | 桌機 `1280×800` `shRatio=1.00`、手機 `390×844` `shRatio=1.08`、`overflowX=false`、`smallBtns=0`、`hashchange` 即時切換（符合 R203 最短路徑） |
| 規範合規 | 96 | 補齊 `R105 [hidden] !important`、`R110 #moreApps`、`R274 R0-VERIFIED LAW-SPEC.md`、267 節點純 L1 `calculator-kit`、`stability-lint --strict` 0 err / 0 warn、`stability-smoke` 8/8 |
| 留存與傳播 | 92 | 主頁單一主強調色分享鈕（補全 `execCommand` 回退、`#birth=...&ref=...` 深連結）、Reset＋4s Undo（CAS 修訂同步）、v1→v2 無損遷移鏡像 |

## 關鍵底線核查
- **R274 Truth-First**：✅ `docs/LAW-SPEC.md` 通過獨立第二方雙核（`R0-VERIFIED`，含 `2001-08-25` 法律第 6479 號修正），`check-law-spec.mjs --require-r0-verified` 全綠。
- **三方對拍與 Oracle**：✅ 2,200/2,200 對拍＋12/12 獨立 Oracle＋1,500/1,500 遷移後 `legacy vs migrated` 零差異。
- **R105 / R110 / R053 / 離線**：✅ `[hidden] !important`、`#moreApps`、`#shareBtn`、`file:///.../offline.html` 零錯誤。

## 實機截圖觀察（桌機 1280×800 / 手機 390×844 / 韓文閏日 / 橫屏 844×390 / 出生前）
- **桌機**：全功能單屏完美呈現（`shRatio=1.00`），出生前情境三張年齡卡同步遮罩 `—` 並隱藏單位與資格。
- **手機直屏（EN/KO）**：`shRatio=1.08` 近零捲動，韓文 `2004-02-29` @ `2023-03-01` 顯示 `만 나이 19세 / 오늘이 생일 / 갑신년 · 원숭이띠 / 민법상 성년 가능 · 해당`。
- **手機橫屏（844×390）**：雙欄佈局且 `Ref Date` 欄位完整顯示不裁切，操作鈕緊鄰輸入卡下方。
