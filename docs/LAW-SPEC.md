# LAW-SPEC — `kr-age-man` (South Korea Age Systems & Statutory Thresholds)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（撰寫描述檔、引擎或 Oracle 前，須先完成本文件並通過 R0 獨立雙核與 `check-law-spec.mjs kr-age-man --require-r0-verified`。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（異動須先經變更核實閘門確認是否為已生效修法。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從舊版程式或執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `kr-age-man`
- **Primary Model / Region**: `C+D+E` (Date / Threshold / Multi-Regime Comparison) · `KR` (`timeZone`: `Asia/Seoul`)
- **Active Law Window**: `2023-06-28` to `2027-12-31` (`reviewDue`: `2027-12-31`)
- **R0 Status**: `R0-VERIFIED`（Checked At: `2027-01-01`）
- **Rule pin**:
  - `KR.Age.ManNai.2023-06-28` — 滿歲統一原則（行政基本法 §7-2、民法 §158）
  - `KR.Age.LeapDay.1960-01-01` — 曆法期間計算與 2/29 平年 2/28 24:00 (= 3/1 00:00) 到達原則（民法 §159、§160(2)-(3)）
  - `KR.Threshold.CivilMajority.2013-07-01` — 民法成年 만 19세（民法 §4）
  - `KR.Threshold.YouthProtection.2001-08-25` — 青少年除外／購酒菸 연 19세（青少年保護法 §2(1)，法律第 6479 號導入；2026 年法律第 21537 號未變更本項）
  - `KR.Threshold.MilitaryExam.current` — 兵役判定檢查對象年 연 19세（兵役法 §11(1) 初次檢驗年度；資源調度得延至 20 歲年度）
  - `KR.Threshold.ElectionVote.2020-01-14` — 公職選舉權 만 18세（公職選舉法 §15，2020-04-15 總選起適用）
  - `KR.Convention.TraditionalAge` — 傳統虛歲 `세는 나이`（**非官方習慣**，非現行法規標準）
  - `KR.Convention.Zodiac60` — 60 甲子與 12 生肖 `띠`（**非官方傳統曆法**；1–2 月出生者可能依農曆正月初一或立春歸屬前一年生肖，離線工具無外部農民曆 API，標示公曆年度對應與提示）
- **Review**: 編製者與獨立第二方覆核者（均未讀取舊版程式與測例）已各自核對 `law.go.kr`、`moleg.go.kr`、`easylaw.go.kr` 一次來源，涵蓋行政基本法 §7-2（第 19148 號）、民法 §4/§158/§159/§160（第 10429、19098、471 號）、青少年保護法 §2(1)（第 6479 號 2001-08-25 施行、第 21537 號未改）、兵役法 §11、公職選舉法 §15（第 16864 號 2020-01-14 施行）、法制處 24-0944（教育公務員 2 月末日退休與平年 2/29 白日滿歲區辨）及 5 筆獨立手算算例（含 2000/2007 甲子生肖）；覆核提出之 S3 生效日修正（`2001-01-01` → `2001-08-25`）與 S2/S4/S5/S6 引註精化均已完成，無未決爭議，准予進入 Phase 2 描述檔與同位取代。

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | 행정기본법 제7조의2（행정에 관한 나이의 계산 및 표시；법률 제19148호, 2022-12-27 공포） | `2023-06-28` – open | `in-force` | https://www.law.go.kr/법령/행정기본법 |
| S2 | 민법 제4조（성년；법률 제10429호, 2011-03-07 공포, 2013-07-01 시행）、제158조（나이의 계산과 표시；법률 제19098호, 2022-12-27 공포, 2023-06-28 시행）、제159조・제160조（기간의 만료점・역에 의한 계산；법률 제471호, 1958-02-22 제정, 1960-01-01 시행） | `1960-01-01` / `2013-07-01` / `2023-06-28` – open | `in-force` | https://www.law.go.kr/법령/민법 |
| S3 | 청소년 보호법 제2조 제1호（원래 법률 제5297호 1997-07-01 시행；「19세가 되는 해의 1월 1일」연 나이 예외는 법률 제6479호 2001-05-24 공포, 2001-08-25 시행；최근 개정 법률 제21537호 2026-04-07 공포, 2026-10-08 시행에서도 제2조 제1호 유지） | `2001-08-25` – open（2026-10-08 개정 후 유지） | `in-force` | https://www.law.go.kr/법령/청소년보호법 |
| S4 | 병역법 제11조（병역판정검사：19세가 되는 해 초회 검사 대상；단서상 인원·수급에 따라 20세가 되는 해로 연기 가능，제2항 미검사자 이월） | `in-force` – open | `in-force` | https://www.law.go.kr/법령/병역법 |
| S5 | 공직선거법 제15조（선거권：18세 이상；법률 제16864호, 2020-01-14 공포・시행；부칙 제2조 2020-04-15 총선부터 적용） | `2020-01-14` – open | `in-force` | https://www.law.go.kr/법령/공직선거법 |
| S6 | 찾기쉬운 생활법령정보 만 나이 통일 안내（민법 제158조·제159조·제160조 제3항 일반 원칙：평년 2월 말일 24:00 = 3월 1일 00:00 연령 증가） 및 법제처 법령해석 24-0944（2025-02-07 회신，윤년 2/29 출생 교육공무원 정년퇴직일 2월 28일 — 정년퇴직 말일 산정과 일상 만 나이 증가 시점 구분） | `2023-06-28` / `2025-02-07` – open | `in-force` | https://www.easylaw.go.kr |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds
| Metric / Threshold | Basis | Rule / Formula | Effective Date | Statutory vs Convention |
|---|---|---|---|---|
| `manAge` (`만 나이`) | S1 (행정기본법 §7-2), S2 (민법 §158) | Birth day included (`초일 산입`), starts at `0`, increments by `1` each birthday; if under age 1, months (`월수`) may be displayed | `2023-06-28` | Statutory default |
| `yeonAge` (`연 나이`) | S3 (청소년보호법 §2(1)), S4 (병역법 §11) | `refYear - birthYear` (independent of whether birthday passed) | Statute-specific | Statutory exception |
| `koreanAge` (`세는 나이`) | Traditional custom | `(refYear - birthYear) + 1` | N/A | **Non-statutory custom** |
| Civil Majority (`성년`) | S2 (민법 §4) | `manAge >= 19` | `2013-07-01` | Statutory |
| Youth Exclusion / Alcohol & Tobacco (`주류·담배`) | S3 (청소년보호법 §2(1)) | `yeonAge >= 19` (from Jan 1 of the year turning 19) | `2001-08-25` (kept in 2026) | Statutory |
| Military Conscription Exam (`병역판정검사`) | S4 (병역법 §11) | Initial cohort entry year is `yeonAge === 19` (`yeonAge >= 19` marks reached/passed cohort entry; exam may be deferred to `yeonAge === 20` under §11(1) proviso or carried over under §11(2)) | Current | Statutory |
| Voting Right (`선거권`) | S5 (공직선거법 §15) | `manAge >= 18` as of election date | `2020-01-14` | Statutory |
| 60-Year Sexagenary & Zodiac (`60갑자·띠`) | Traditional calendar | `stem = (birthYear - 4) mod 10`, `branch = (birthYear - 4) mod 12` (using Gregorian birth year with explicit Jan–Feb lunar/Ipchun caveat) | N/A | **Non-statutory convention** |

### 3.2 Formula, Calculation Order & Statutory Rounding
- All calendar arithmetic uses strict Gregorian UTC dates (`YYYY-MM-DD`), rejecting impossible calendar dates (e.g., Feb 29 in a non-leap year such as 2023).
- **Birthday date in reference year `y`** (`birthdayDateInYear(birth, y)`):
  - If `birth.month === 2 && birth.day === 29` and `y` is NOT a leap year:
    - By **Civil Act §158** (birth day included), **§159** (expires at end of final day), and **§160(3)** (if final month lacks corresponding day, expires at end of that month): the period expires at **`y-02-28 24:00:00` (= `y-03-01 00:00:00`)**.
    - Therefore on **`y-02-28`** daytime, birthday increment has NOT occurred yet (`manAge = (y - birth.year) - 1`); on **`y-03-01`** 00:00+, `manAge = y - birth.year`. (Note: MOLEG interpretation `24-0944` concerns `교육공무원법 §47(2)` automatic retirement cutoff on `2월 말일 = 2월 28일`, which is distinct from daytime Man-Age display.)
  - Otherwise, birthday anniversary is `y-MM-DD` (exact match).
- **Man Age**: `yearDiff = ref.year - birth.year`; `manAge = (ref >= birthdayDateInYear(birth, ref.year)) ? yearDiff : yearDiff - 1`.
- **Infant Months (when `manAge === 0`)**: Completed calendar months between `birth` and `ref` per Civil Act §160(2)–(3) (`floor` completed months, no rounding up; end-of-month clamping applies identically, e.g., `2026-01-31` completes 1 month at `2026-02-28 24:00` = `2026-03-01 00:00`).
- **Yeon Age**: `yeonAge = ref.year - birth.year`.
- **Korean Traditional Age (`세는 나이`)**: `koreanAge = (ref.year - birth.year) + 1`.
- **Days Until Next Man-Age Birthday / Threshold**: Exact UTC day difference (`nextBirthdayDayIndex - refDayIndex`); `0` when today is birthday.
- **No floating-point rounding**: All ages, months, and day counts are exact integers (`floor` completed units).

### 3.3 Eligibility, Exceptions & Exclusions
- **Pre-birth (`ref < birth`)**: Invalid / not yet born — age metrics and legal threshold evaluations are retracted/blocked (`pre-birth` guidance displayed, no negative ages presented as legal ages).
- **Military Service (`병역법 제11조`)**: Applies legally to Korean citizens subject to military duty (exam entry cohort `yeonAge === 19`, with deferral/carryover provisions and exemptions outside tool scope).
- **Local Elections (`공직선거법 제15조 제2항`)**: Local-election eligibility adds residency / 3-year permanent-resident conditions beyond the `만 18세` age test.
- **Education Entry (`초·중등교육법`) & Criminal Liability (`형법`)**: Explicitly outside the 4 core statutory threshold cards; disclaimers state calculations are reference-only and not legal/administrative advice.
- **Zodiac Boundary**: Traditional zodiac may shift at Lunar New Year (`설날`, 음력 1월 1일) or `입춘` (approx. Feb 4); offline app displays Gregorian birth-year zodiac plus an explicit Jan–Feb caveat (no external lunar API).
- **Legal Window**: The Man-Nai unification regime (`행정기본법 §7-2` and revised `민법 §158`) took effect on **`2023-06-28`**; historical dates prior to `2023-06-28` are evaluated using the same statutory age definitions for comparison reference (note Civil Act §158 prescribed Man-Nai prior to 2023 as well, while Youth Protection Act `연 나이` took effect `2001-08-25` and Voting Age 18 took effect `2020-01-14`).

---

## 4. Independent Ground-Truth Spot Checks（5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text and independently recomputed during R0 dual review (BEFORE reading legacy engine or writing descriptor/oracle):

1. **Case 1 (Default / Representative — 19-year threshold divergence)**: `birth=2007-07-10`, `ref=2026-07-06` → `yearDiff=19`, `ref < 2026-07-10` (`4` days prior) → **`manAge=18, yeonAge=19, koreanAge=20, civilAdult=false, youthExcluded=true, militaryExamYear=true, votingAge=true, zodiac=정해(丁亥)/돼지`**.
2. **Case 2 (Leap-day birthday in non-leap year — Civil Act §160(3))**: `birth=2004-02-29`, `ref=2023-02-28` vs `ref=2023-03-01` → `2023` is non-leap, 19-year period expires `2023-02-28 24:00` (= `2023-03-01 00:00`) → **`2023-02-28: manAge=18, yeonAge=19, koreanAge=20, civilAdult=false`｜`2023-03-01: manAge=19, yeonAge=19, koreanAge=20, civilAdult=true`**.
3. **Case 3 (Leap-day birthday in leap year)**: `birth=2000-02-29`, `ref=2020-02-28` vs `ref=2020-02-29` → `2020` is leap so `2020-02-29` exists → **`2020-02-28: manAge=19, yeonAge=20, koreanAge=21`｜`2020-02-29: manAge=20, yeonAge=20, koreanAge=21, zodiac=경진(庚辰)/용`**.
4. **Case 4 (Infant under 1 year — monthly display proviso)**: `birth=2026-01-15`, `ref=2026-07-14` vs `ref=2026-07-15` → Civil Act §158 / 행정기본법 §7-2 proviso (`월수` 표시) → **`2026-07-14: manAge=0, months=5, yeonAge=0, koreanAge=1`｜`2026-07-15: manAge=0, months=6, yeonAge=0, koreanAge=1`**.
5. **Case 5 (Year-end / New Year divergence & pre-birth guard)**: `birth=2007-12-31, ref=2026-01-01` → `manAge=18, yeonAge=19, koreanAge=20, civilAdult=false, youthExcluded=true, militaryExamYear=true, votingAge=true`; `birth=2008-01-01, ref=2026-01-01` → **`manAge=18, yeonAge=18, koreanAge=19, civilAdult=false, youthExcluded=false, militaryExamYear=false, votingAge=true`**; `birth=2027-05-01, ref=2026-07-06` → **`pre-birth` (invalid/blocked)**.

---

## 5. Uncertainties & Open Questions
- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2027-01-01` | Initial independent R0 baseline draft (no legacy engine read) | `verified-enacted-in-force` | S1, S2, S3, S4, S5, S6 | Drafted `docs/LAW-SPEC.md` (`DRAFT`) and submitted to independent second-party R0 review |
| `2027-01-01` | Independent R0 review fix: Youth Protection Act `연 나이` effective date (`2001-01-01` → `2001-08-25`, Act No. 6479), S2 `1960-01-01` (Act No. 471), S4/S5/S6 citation precision, and non-leap example wording | `implementation-bug` | S2, S3, S4, S5, S6 | Applied all corrections, verified Cases 1–5 match, upgraded R0 Status to `R0-VERIFIED` |
