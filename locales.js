'use strict';

// (A) Class region-locked app (KR): UI provides Korean (ko) and English (en),
// with any other browser language safely falling back to English.
const messages = {
  "ko": {
    "name": "한국어",
    "appTitle": "만 나이·연 나이·띠",
    "appSubtitle": "KR · 대한민국 법적·전통 나이 즉시 비교",
    "language": "언어",
    "auto": "자동 (기기에 맞춤)",
    "help": "도움말 및 설정",
    "close": "닫기",
    "manNaiLabel": "만 나이",
    "manNaiSub": "법적·행정 기준",
    "yeonNaiLabel": "연 나이",
    "yeonNaiSub": "주류·담배·병역",
    "koreanAgeLabel": "세는 나이",
    "koreanAgeSub": "전통 한국식",
    "unitAge": "세",
    "unitMonths": "개월",
    "bdayPassed": "올해 생일 지남",
    "bdayToday": "오늘이 생일",
    "bdayBefore": "올해 생일 전 (D-{days})",
    "bdayFuture": "기준일 이후 출생",
    "bdayNextZero": "내년 생일 D-{days}",
    "zodiacLabel": "출생 띠 · 60갑자",
    "zodiacTitle": "{gapja}년 · {animal}띠",
    "zodiacLunarNote": "1~2월 출생은 설날·입춘 기준 전년도({prevAnimal}띠)로 보기도 합니다.",
    "milestonesHeading": "주요 법적 기준 (기준일 시점)",
    "mAlcohol": "주류·담배 구매",
    "mAlcoholRule": "연 19세 (청소년 보호법)",
    "mMilitary": "병역판정검사",
    "mMilitaryRule": "연 19세 (병역법)",
    "mVoteDrive": "선거권·운전면허",
    "mVoteDriveRule": "만 18세 이상",
    "mAdult": "민법상 성년",
    "mAdultRule": "만 19세 (민법 제4조)",
    "mEligibleNow": "가능 · 해당",
    "mEligibleFromYear": "{year}년 1월 1일부터",
    "mEligibleFromDate": "{date}부터",
    "mYearsLeft": "{years}년 남음",
    "yearControlLabel": "출생연도 슬라이더",
    "yearMinus": "출생연도 1년 줄이기",
    "yearPlus": "출생연도 1년 늘리기",
    "yearSliderAria": "출생연도 선택 슬라이더",
    "birthMonthLabel": "출생 월",
    "birthDayLabel": "출생 일",
    "monthUnit": "{m}월",
    "dayUnit": "{d}일",
    "refDateLabel": "기준일",
    "refToday": "오늘",
    "refTodayAria": "기준일을 오늘로 되돌리기",
    "shareBtn": "결과 공유 · 복사",
    "resetBtn": "초기화",
    "undoBtn": "되돌리기",
    "copiedToast": "나이 비교 결과를 복사했습니다.",
    "copyFailedToast": "복사할 수 없습니다. 아래 내용을 직접 선택해 주세요.",
    "resetToast": "기본 예시 날짜로 초기화했습니다.",
    "undoneToast": "이전 입력 날짜로 되돌렸습니다.",
    "errorRecovery": "화면 처리 중 일시적 오류가 발생했습니다. 초기화 후 다시 시도하세요.",
    "disclaimerMain": "※ 기기 내에서만 계산되는 참고용 정보이며 공식 법률·행정 판단을 대신하지 않습니다. (근거: 행정기본법·민법 2023.6.28 시행, 청소년 보호법, 병역법)",
    "shareSummary": "[대한민국 나이 비교 | 기준일 {ref}]\n생년월일: {birth}\n• 만 나이 (법적): {manNai}\n• 연 나이 (주류·병역): {yeonNai}\n• 세는 나이 (전통): {koreanAge}\n• 띠: {zodiac}\n{url}",
    "guideIntro": "이 도구는 대한민국의 **만 나이**, **연 나이**, **세는 나이**와 **띠(60갑자)**를 한 화면에서 즉시 비교합니다. 모든 계산은 기기 내에서만 실행되며 외부 서버로 전송되지 않습니다.",
    "guideAgesTitle": "세 가지 나이 계산 기준",
    "guideAgesBody": "**만 나이**는 출생일 기준 0세로 시작해 매년 생일에 1세씩 더합니다(2023년 6월 28일 시행 행정기본법·민법 기준, 윤년 2월 29일생은 평년 3월 1일 자정에 가산). **연 나이**는 현재 연도에서 출생연도를 뺀 값으로, **주류·담배 구매(청소년 보호법)**와 **병역판정검사(병역법)** 등 연도 단위 기준에 계속 사용됩니다. **세는 나이**는 태어날 때 1세, 매년 1월 1일에 1세씩 더하는 전통 방식입니다.",
    "guideDisclaimerTitle": "안내 및 면책",
    "guideDisclaimerBody": "본 결과는 기기 내 참고용 계산이며 **공식 법률·행정·세무·의료 자문을 대신하지 않습니다**. 실제 적용 시에는 대한민국 법령(행정기본법 제7조의2, 민법 제158조, 청소년 보호법 제2조, 병역법 제11조, 공직선거법 제15조) 및 관할 기관 안내를 확인하시기 바랍니다.",
    "pastTitle": "버전 기록",
    "pastCurrent": "현재 버전",
    "pastHint": "이전 버전은 새 탭에서 열리며 자동으로 업데이트되지 않습니다. 설정은 별도로 저장되며 현재 버전에는 영향을 주지 않습니다. HTML 파일도 받을 수 있습니다.",
    "openPast": "열기",
    "savePast": "다운로드",
    "pastAll": "모든 버전 표시",
    "pastLoading": "불러오는 중…",
    "pastEmpty": "사용 가능한 이전 버전이 없습니다.",
    "pastUnavailable": "인터넷 연결을 확인하고 버전 기록을 다시 여세요.",
    "installApple": "Safari에서 공유 → 홈 화면에 추가 → 추가를 탭하세요.",
    "installAndroid": "Chrome에서 ⋮ 메뉴를 열고 설치 또는 홈 화면에 추가를 선택한 다음 화면 안내를 따르세요.",
    "download": "오프라인 HTML 다운로드",
    "browserUpdates": "브라우저에서는 열 때마다 업데이트를 확인합니다.",
    "updates": "설치된 앱은 ‘업데이트 확인 및 설치’를 누를 때만 업데이트됩니다. 다음 실행부터 적용됩니다.",
    "downloadHelp": "현재 버전을 오프라인 HTML로 저장합니다. 설치된 앱은 업데이트되지 않습니다. 업데이트 후 다시 다운로드하세요.",
    "fixedVersion": "HTML 파일은 인터넷에 연결해도 자동으로 업데이트되지 않습니다. 새 버전은 다시 다운로드하세요.",
    "author": "TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.",
    "feedback": "문제 신고 / 제안 / 새 앱 요청",
    "clear": "초기화",
    "checkUpdate": "업데이트 확인 및 설치",
    "checking": "확인 중…",
    "latest": "최신 버전입니다.",
    "updated": "새 버전은 다음에 열 때 적용됩니다.",
    "updateFailed": "업데이트에 실패했습니다. 연결을 확인하고 다시 시도하세요.",
    "shareApp": "이 앱 공유하기"
  },
  "en": {
    "name": "English",
    "appTitle": "Korea Man-Nai & Age Slider",
    "appSubtitle": "KR · South Korea Legal & Traditional Age",
    "language": "Language",
    "auto": "Automatic (Device)",
    "help": "Help & Settings",
    "close": "Close",
    "manNaiLabel": "Man-Nai",
    "manNaiSub": "Legal Full Age",
    "yeonNaiLabel": "Yeon-Nai",
    "yeonNaiSub": "Alcohol · Military",
    "koreanAgeLabel": "Korean Age",
    "koreanAgeSub": "Traditional",
    "unitAge": "yrs",
    "unitMonths": "mo",
    "bdayPassed": "Birthday passed",
    "bdayToday": "Birthday today",
    "bdayBefore": "Before bday (D-{days})",
    "bdayFuture": "Born after ref date",
    "bdayNextZero": "Next bday D-{days}",
    "zodiacLabel": "Korean Zodiac · 60-Year Cycle",
    "zodiacTitle": "{animal} ({gapja})",
    "zodiacLunarNote": "Jan–Feb births before Lunar New Year may follow the prior zodiac ({prevAnimal}).",
    "milestonesHeading": "Korean Legal Thresholds (as of ref date)",
    "mAlcohol": "Alcohol & Tobacco",
    "mAlcoholRule": "Yeon-Nai 19 (Youth Protection Act)",
    "mMilitary": "Military Physical Exam",
    "mMilitaryRule": "Yeon-Nai 19 (Military Service Act)",
    "mVoteDrive": "Voting & Driver's License",
    "mVoteDriveRule": "Man-Nai 18+",
    "mAdult": "Civil Act Majority",
    "mAdultRule": "Man-Nai 19 (Civil Act Art. 4)",
    "mEligibleNow": "Eligible",
    "mEligibleFromYear": "From Jan 1, {year}",
    "mEligibleFromDate": "From {date}",
    "mYearsLeft": "{years} yrs left",
    "yearControlLabel": "Birth Year Slider",
    "yearMinus": "Decrease birth year by 1",
    "yearPlus": "Increase birth year by 1",
    "yearSliderAria": "Birth year slider",
    "birthMonthLabel": "Birth Month",
    "birthDayLabel": "Birth Day",
    "monthUnit": "Mo {m}",
    "dayUnit": "Day {d}",
    "refDateLabel": "Ref Date",
    "refToday": "Today",
    "refTodayAria": "Reset reference date to today",
    "shareBtn": "Share · Copy Summary",
    "resetBtn": "Reset",
    "undoBtn": "Undo",
    "copiedToast": "Age comparison copied to clipboard.",
    "copyFailedToast": "Could not copy automatically. Please select text manually.",
    "resetToast": "Reset to sample birth date.",
    "undoneToast": "Restored previous date.",
    "errorRecovery": "An unexpected display error occurred. Please reset and try again.",
    "disclaimerMain": "※ Local reference calculation only; not formal legal or administrative advice. (Sources: Framework Act on Administration & Civil Act [Jun 28, 2023], Youth Protection Act, Military Service Act)",
    "shareSummary": "[Korea Age Comparison | Ref {ref}]\nBirth date: {birth}\n• Man-Nai (Legal): {manNai}\n• Yeon-Nai (Alcohol/Military): {yeonNai}\n• Korean Age (Traditional): {koreanAge}\n• Zodiac: {zodiac}\n{url}",
    "guideIntro": "Compare South Korea's **Man-Nai** (legal full age), **Yeon-Nai** (calendar-year age), **traditional Korean age**, and **12-animal zodiac** in real time. All calculations run 100% locally in your browser with zero uploads.",
    "guideAgesTitle": "How the Three Ages Work",
    "guideAgesBody": "**Man-Nai** starts at 0 at birth and adds 1 on each birthday (Korea's standard legal age since June 28, 2023; Feb 29 births advance on Mar 1 in non-leap years). **Yeon-Nai** equals Reference Year minus Birth Year, still used by law for **alcohol/tobacco (Jan 1 of turning 19)** and **military conscription exams**. **Traditional Korean Age** starts at 1 at birth and adds 1 every Jan 1 (retired legally in 2023).",
    "guideDisclaimerTitle": "Legal Scope & Disclaimer",
    "guideDisclaimerBody": "Results are provided for **local reference only and do not constitute formal legal or tax advice**. Always verify official eligibility against South Korean statutes (Framework Act on Administration Art. 7-2, Civil Act Art. 158, Youth Protection Act Art. 2, Military Service Act Art. 11) and relevant agencies.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "clear": "Clear",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "shareApp": "Share this app"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = tag.toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
