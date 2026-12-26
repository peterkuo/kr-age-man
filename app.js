'use strict';

// Pure calculation engine (exported for Node tests, safe in browser & offline.html)
const MIN_YEAR = 1920;

const ZODIAC_DATA = [
  { key: 'rat', ko: '쥐', en: 'Rat', hanja: '子' },
  { key: 'ox', ko: '소', en: 'Ox', hanja: '丑' },
  { key: 'tiger', ko: '호랑이', en: 'Tiger', hanja: '寅' },
  { key: 'rabbit', ko: '토끼', en: 'Rabbit', hanja: '卯' },
  { key: 'dragon', ko: '용', en: 'Dragon', hanja: '辰' },
  { key: 'snake', ko: '뱀', en: 'Snake', hanja: '巳' },
  { key: 'horse', ko: '말', en: 'Horse', hanja: '午' },
  { key: 'sheep', ko: '양', en: 'Sheep', hanja: '未' },
  { key: 'monkey', ko: '원숭이', en: 'Monkey', hanja: '申' },
  { key: 'rooster', ko: '닭', en: 'Rooster', hanja: '酉' },
  { key: 'dog', ko: '개', en: 'Dog', hanja: '戌' },
  { key: 'pig', ko: '돼지', en: 'Pig', hanja: '亥' }
];

const STEMS_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const STEMS_EN = ['Gap', 'Eul', 'Byeong', 'Jeong', 'Mu', 'Gi', 'Gyeong', 'Sin', 'Im', 'Gye'];
const BRANCHES_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
const BRANCHES_EN = ['ja', 'chuk', 'in', 'myo', 'jin', 'sa', 'o', 'mi', 'sin', 'yu', 'sul', 'hae'];

function daysInMonth(year, month) {
  if (month === 2) {
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return leap ? 29 : 28;
  }
  return [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month] || 31;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatYmd(y, m, d) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

function parseYmd(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || '').trim());
  if (!m) return null;
  const year = Number(m[1]), month = Number(m[2]), day = Number(m[3]);
  if (month < 1 || month > 12) return null;
  const maxD = daysInMonth(year, month);
  if (day < 1 || day > maxD) return null;
  return { year, month, day };
}

function toUtcDays(y, m, d) {
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function getZodiac(year) {
  const bIdx = ((year - 4) % 12 + 12) % 12;
  const sIdx = ((year - 4) % 10 + 10) % 10;
  const prevIdx = (bIdx + 11) % 12;
  const animal = ZODIAC_DATA[bIdx];
  const prevAnimal = ZODIAC_DATA[prevIdx];
  return {
    ...animal,
    prevKo: prevAnimal.ko,
    prevEn: prevAnimal.en,
    gapjaKo: STEMS_KO[sIdx] + BRANCHES_KO[bIdx],
    gapjaEn: STEMS_EN[sIdx] + BRANCHES_EN[bIdx]
  };
}

function birthdayDateInYear(birthMonth, birthDay, targetYear) {
  // Under Korean Civil Act Art. 158 & 160, Feb 29 births turn a year older at 00:00 on Mar 1 in non-leap years.
  if (birthMonth === 2 && birthDay === 29 && daysInMonth(targetYear, 2) < 29) {
    return { year: targetYear, month: 3, day: 1 };
  }
  return { year: targetYear, month: birthMonth, day: Math.min(birthDay, daysInMonth(targetYear, birthMonth)) };
}

function computeKoreanAges(birth, ref) {
  const by = birth.year, bm = birth.month, bd = birth.day;
  const ry = ref.year, rm = ref.month, rd = ref.day;

  const birthDays = toUtcDays(by, bm, bd);
  const refDays = toUtcDays(ry, rm, rd);
  const isFuture = birthDays > refDays;

  const yeonNai = ry - by;
  const koreanAge = yeonNai + 1;

  // Man-Nai
  const bdayThisYear = birthdayDateInYear(bm, bd, ry);
  const bdayThisYearDays = toUtcDays(bdayThisYear.year, bdayThisYear.month, bdayThisYear.day);
  const birthdayPassed = refDays >= bdayThisYearDays;
  const isBirthdayToday = !isFuture && rm === bdayThisYear.month && rd === bdayThisYear.day;

  let manNai = isFuture ? 0 : (birthdayPassed ? yeonNai : yeonNai - 1);
  if (manNai < 0) manNai = 0;

  // Infant months (< 1 year old)
  let months = 0;
  if (!isFuture && manNai === 0) {
    months = (ry - by) * 12 + (rm - bm);
    if (rd < bd) months -= 1;
    if (months < 0) months = 0;
  }

  // Days until next birthday
  let daysToNextBday = 0;
  if (!isFuture && !isBirthdayToday) {
    const nextBday = birthdayPassed ? birthdayDateInYear(bm, bd, ry + 1) : bdayThisYear;
    daysToNextBday = toUtcDays(nextBday.year, nextBday.month, nextBday.day) - refDays;
  }

  // Legal milestones
  const alcoholYear = by + 19;
  const alcoholEligible = yeonNai >= 19;

  const militaryYear = by + 19;
  const militaryEligible = yeonNai >= 19;

  const voteDate = birthdayDateInYear(bm, bd, by + 18);
  const voteEligible = !isFuture && manNai >= 18;

  const adultDate = birthdayDateInYear(bm, bd, by + 19);
  const adultEligible = !isFuture && manNai >= 19;

  return {
    isFuture,
    manNai,
    yeonNai,
    koreanAge,
    months,
    birthdayPassed,
    isBirthdayToday,
    daysToNextBday,
    zodiac: getZodiac(by),
    milestones: {
      alcohol: { eligible: alcoholEligible, year: alcoholYear },
      military: { eligible: militaryEligible, year: militaryYear },
      vote: { eligible: voteEligible, date: formatYmd(voteDate.year, voteDate.month, voteDate.day) },
      adult: { eligible: adultEligible, date: formatYmd(adultDate.year, adultDate.month, adultDate.day) }
    }
  };
}

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);
  const storageLangKey = 'kr-age-man.language';
  const storageStateKey = 'kr-age-man.state';
  const SCHEMA_VERSION = 1;

  const now = new Date();
  const today = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
  const MAX_YEAR = Math.max(2026, today.year);

  function getSampleBirth() {
    // Pick a date in (today.year - 19) whose birthday is still upcoming when possible
    // so Man-Nai (18), Yeon-Nai (19), and Korean Age (20) visibly differ at first glance.
    const y = today.year - 19;
    if (today.month === 12 && today.day === 31) return { year: y, month: 12, day: 31 };
    const next = new Date(today.year, today.month - 1, today.day + 4);
    if (next.getFullYear() === today.year) {
      return { year: y, month: next.getMonth() + 1, day: next.getDate() };
    }
    return { year: y, month: 12, day: 31 };
  }

  const DEFAULT_BIRTH = getSampleBirth();
  let state = { birth: { ...DEFAULT_BIRTH }, ref: { ...today } };
  let previousSnapshot = null;
  let dirty = false;

  // Safe browser storage helpers
  function safeGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch {}
  }
  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch {}
  }

  // Global error escape hatch
  window.addEventListener('error', () => {
    const lang = document.documentElement.lang || 'en';
    const t = messages[lang] || messages.en;
    showToast(t.errorRecovery, 5000);
  });
  window.addEventListener('unhandledrejection', () => {
    const lang = document.documentElement.lang || 'en';
    const t = messages[lang] || messages.en;
    showToast(t.errorRecovery, 5000);
  });

  const language = el('language');
  const dialog = document.querySelector('dialog');
  const toast = el('toast');
  const toastMsg = el('toastMsg');
  const undoBtn = el('undoBtn');
  let toastTimer = 0;

  function hideToast() {
    clearTimeout(toastTimer);
    if (!toast) return;
    toast.classList.remove('show');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }

  function showToast(message, durationMs = 1800, withUndo = false) {
    if (!toast || !toastMsg) return;
    clearTimeout(toastTimer);
    toastMsg.textContent = String(message ?? '');
    if (undoBtn) undoBtn.hidden = !withUndo;
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    toastTimer = setTimeout(hideToast, durationMs);
  }

  function renderRichText(target, rawText) {
    if (!target) return;
    target.replaceChildren();
    const parts = String(rawText || '').split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        const strong = document.createElement('strong');
        strong.textContent = part.slice(2, -2);
        target.append(strong);
      } else if (part) {
        target.append(document.createTextNode(part));
      }
    }
  }

  function renderZodiacSeal(zodiac) {
    const host = el('zodiacSeal');
    if (!host) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 42 42');
    const ring = document.createElementNS(svgNS, 'circle');
    ring.setAttribute('cx', '21');
    ring.setAttribute('cy', '21');
    ring.setAttribute('r', '19');
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', 'currentColor');
    ring.setAttribute('stroke-width', '1.6');
    const inner = document.createElementNS(svgNS, 'circle');
    inner.setAttribute('cx', '21');
    inner.setAttribute('cy', '21');
    inner.setAttribute('r', '15.5');
    inner.setAttribute('fill', 'none');
    inner.setAttribute('stroke', 'currentColor');
    inner.setAttribute('stroke-width', '0.75');
    inner.setAttribute('opacity', '0.45');
    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', '21');
    txt.setAttribute('y', '26.5');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('font-size', '16');
    txt.setAttribute('font-weight', '700');
    txt.setAttribute('fill', 'currentColor');
    txt.textContent = zodiac.hanja;
    svg.append(ring, inner, txt);
    host.replaceChildren(svg);
  }

  function formatTemplate(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  }

  function currentLang() {
    return document.documentElement.lang === 'ko' ? 'ko' : 'en';
  }

  function populateMonthOptions(lang) {
    const sel = el('birthMonth');
    const t = messages[lang];
    const current = state.birth.month;
    sel.replaceChildren();
    for (let m = 1; m <= 12; m++) {
      sel.add(new Option(formatTemplate(t.monthUnit, { m }), String(m)));
    }
    sel.value = String(current);
  }

  function populateDayOptions(lang) {
    const sel = el('birthDay');
    const t = messages[lang];
    const maxD = daysInMonth(state.birth.year, state.birth.month);
    if (state.birth.day > maxD) state.birth.day = maxD;
    sel.replaceChildren();
    for (let d = 1; d <= maxD; d++) {
      sel.add(new Option(formatTemplate(t.dayUnit, { d }), String(d)));
    }
    sel.value = String(state.birth.day);
  }

  function isSameDate(a, b) {
    return a.year === b.year && a.month === b.month && a.day === b.day;
  }

  function render() {
    const lang = currentLang();
    const t = messages[lang];
    const res = computeKoreanAges(state.birth, state.ref);

    // Three ages
    if (!res.isFuture && res.manNai === 0 && res.months > 0) {
      el('manNaiVal').textContent = String(res.months);
      el('manNaiUnit').textContent = t.unitMonths;
    } else {
      el('manNaiVal').textContent = String(res.manNai);
      el('manNaiUnit').textContent = t.unitAge;
    }
    el('yeonNaiVal').textContent = String(res.yeonNai);
    el('koreanAgeVal').textContent = String(res.koreanAge);

    // Birthday status pill
    let bdayText;
    if (res.isFuture) bdayText = t.bdayFuture;
    else if (res.isBirthdayToday) bdayText = t.bdayToday;
    else if (res.birthdayPassed) bdayText = t.bdayPassed;
    else bdayText = formatTemplate(t.bdayBefore, { days: res.daysToNextBday });
    el('bdayStatus').textContent = bdayText;

    // Zodiac
    renderZodiacSeal(res.zodiac);
    el('zodiacTitle').textContent = lang === 'ko'
      ? formatTemplate(t.zodiacTitle, { gapja: res.zodiac.gapjaKo, animal: res.zodiac.ko })
      : formatTemplate(t.zodiacTitle, { gapja: res.zodiac.gapjaEn, animal: res.zodiac.en });
    const noteEl = el('zodiacNote');
    if (state.birth.month <= 2) {
      noteEl.hidden = false;
      noteEl.textContent = formatTemplate(t.zodiacLunarNote, {
        prevAnimal: lang === 'ko' ? res.zodiac.prevKo : res.zodiac.prevEn
      });
    } else {
      noteEl.hidden = true;
    }

    // Legal milestones
    const ms = res.milestones;
    const setMs = (id, eligible, text) => {
      const node = el(id);
      node.textContent = text;
      node.classList.toggle('is-eligible', eligible);
    };
    setMs('msAlcoholStatus', ms.alcohol.eligible,
      ms.alcohol.eligible ? t.mEligibleNow : formatTemplate(t.mEligibleFromYear, { year: ms.alcohol.year }));
    setMs('msMilitaryStatus', ms.military.eligible,
      ms.military.eligible ? t.mEligibleNow : formatTemplate(t.mEligibleFromYear, { year: ms.military.year }));
    setMs('msVoteStatus', ms.vote.eligible,
      ms.vote.eligible ? t.mEligibleNow : formatTemplate(t.mEligibleFromDate, { date: ms.vote.date }));
    setMs('msAdultStatus', ms.adult.eligible,
      ms.adult.eligible ? t.mEligibleNow : formatTemplate(t.mEligibleFromDate, { date: ms.adult.date }));

    // Controls sync
    el('yearSlider').max = String(MAX_YEAR);
    el('maxYearTick').textContent = String(MAX_YEAR);
    el('yearSlider').value = String(state.birth.year);
    el('yearDisplay').textContent = String(state.birth.year);
    el('yearUnit').textContent = lang === 'ko' ? '년생' : '';
    el('yearMinus').disabled = state.birth.year <= MIN_YEAR;
    el('yearPlus').disabled = state.birth.year >= MAX_YEAR;
    el('birthMonth').value = String(state.birth.month);
    el('birthDay').value = String(state.birth.day);
    el('refDate').value = formatYmd(state.ref.year, state.ref.month, state.ref.day);
    el('refToday').disabled = isSameDate(state.ref, today);
  }

  function saveState() {
    safeSet(storageStateKey, JSON.stringify({
      schemaVersion: SCHEMA_VERSION,
      birth: formatYmd(state.birth.year, state.birth.month, state.birth.day),
      ref: formatYmd(state.ref.year, state.ref.month, state.ref.day)
    }));
  }

  function loadInitialState() {
    // URL hash parameters (#birth=YYYY-MM-DD&ref=YYYY-MM-DD) apply for this view without overwriting stored state.
    const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));
    const hashBirth = parseYmd(hashParams.get('birth'));
    const hashTarget = parseYmd(hashParams.get('ref'));
    if (hashBirth && hashBirth.year >= MIN_YEAR && hashBirth.year <= MAX_YEAR) {
      state.birth = hashBirth;
      if (hashTarget && hashTarget.year >= MIN_YEAR && hashTarget.year <= 2100) state.ref = hashTarget;
      return;
    }
    const raw = safeGet(storageStateKey);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const b = parseYmd(parsed.birth);
        const r = parseYmd(parsed.ref);
        if (b && b.year >= MIN_YEAR && b.year <= MAX_YEAR) state.birth = b;
        if (r && r.year >= MIN_YEAR && r.year <= 2100) state.ref = r;
      }
    } catch {
      // Corrupt JSON falls back safely to defaults.
    }
  }

  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  choice ||= matchLanguage(safeGet(storageLangKey));
  el('version').textContent = RELEASE;
  language.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

  function translate() {
    const code = choice || detectLanguage(navigator.languages, navigator.language);
    const t = messages[code];
    document.documentElement.lang = code;
    document.documentElement.dir = 'ltr';
    document.title = t.appTitle;
    language.options[0].textContent = t.auto;
    language.value = choice || 'auto';
    for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
    el('yearMinus').setAttribute('aria-label', t.yearMinus);
    el('yearPlus').setAttribute('aria-label', t.yearPlus);
    el('yearSlider').setAttribute('aria-label', t.yearSliderAria);
    el('refToday').setAttribute('aria-label', t.refTodayAria);
    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (t[key] !== undefined) node.textContent = t[key];
    }
    renderRichText(el('guideIntro'), t.guideIntro);
    renderRichText(el('guideAgesBody'), t.guideAgesBody);
    renderRichText(el('guideDisclaimerBody'), t.guideDisclaimerBody);

    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : '';
      const params = new URLSearchParams({ app: 'kr-age-man', v: ver, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
    populateMonthOptions(code);
    populateDayOptions(code);
    render();
  }

  language.onchange = () => {
    choice = matchLanguage(language.value);
    if (choice) safeSet(storageLangKey, choice);
    else safeRemove(storageLangKey);
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    translate();
  };
  window.addEventListener('languagechange', () => { if (!choice) translate(); });

  el('help').onclick = () => dialog.showModal();

  // Birth date & slider listeners
  function updateBirthYear(newYear) {
    const clamped = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Number(newYear) || DEFAULT_BIRTH.year));
    if (clamped === state.birth.year) return;
    state.birth.year = clamped;
    dirty = true;
    populateDayOptions(currentLang());
    saveState();
    render();
  }

  el('yearSlider').addEventListener('input', e => updateBirthYear(e.target.value));
  el('yearMinus').onclick = () => updateBirthYear(state.birth.year - 1);
  el('yearPlus').onclick = () => updateBirthYear(state.birth.year + 1);

  el('birthMonth').onchange = e => {
    state.birth.month = Math.max(1, Math.min(12, Number(e.target.value) || 1));
    dirty = true;
    populateDayOptions(currentLang());
    saveState();
    render();
  };
  el('birthDay').onchange = e => {
    const maxD = daysInMonth(state.birth.year, state.birth.month);
    state.birth.day = Math.max(1, Math.min(maxD, Number(e.target.value) || 1));
    dirty = true;
    saveState();
    render();
  };
  el('refDate').onchange = e => {
    const parsed = parseYmd(e.target.value);
    if (!parsed || parsed.year < MIN_YEAR || parsed.year > 2100) {
      e.target.value = formatYmd(state.ref.year, state.ref.month, state.ref.day);
      return;
    }
    state.ref = parsed;
    dirty = true;
    saveState();
    render();
  };
  el('refToday').onclick = () => {
    state.ref = { ...today };
    saveState();
    render();
  };

  // Share / Copy Summary (R053 + R102)
  el('shareBtn').onclick = async () => {
    const lang = currentLang();
    const t = messages[lang];
    const res = computeKoreanAges(state.birth, state.ref);
    const birthStr = formatYmd(state.birth.year, state.birth.month, state.birth.day);
    const refStr = formatYmd(state.ref.year, state.ref.month, state.ref.day);
    const manStr = (!res.isFuture && res.manNai === 0 && res.months > 0)
      ? `${res.months}${t.unitMonths}` : `${res.manNai}${t.unitAge}`;
    const zodiacStr = lang === 'ko'
      ? formatTemplate(t.zodiacTitle, { gapja: res.zodiac.gapjaKo, animal: res.zodiac.ko })
      : formatTemplate(t.zodiacTitle, { gapja: res.zodiac.gapjaEn, animal: res.zodiac.en });
    const baseUrl = location.protocol === 'file:'
      ? 'https://peterkuo.github.io/kr-age-man/'
      : location.origin + location.pathname;
    const shareUrl = `${baseUrl}#birth=${birthStr}&ref=${refStr}`;
    const summary = formatTemplate(t.shareSummary, {
      ref: refStr,
      birth: birthStr,
      manNai: manStr,
      yeonNai: `${res.yeonNai}${t.unitAge}`,
      koreanAge: `${res.koreanAge}${t.unitAge}`,
      zodiac: zodiacStr,
      url: shareUrl
    });

    if (navigator.share && location.protocol !== 'file:') {
      try {
        await navigator.share({ title: t.appTitle, text: summary, url: shareUrl });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
        showToast(t.copiedToast);
        return;
      }
    } catch {}
    showToast(t.copyFailedToast, 2400);
  };

  // Reset with Undo (R099)
  el('resetBtn').onclick = () => {
    const t = messages[currentLang()];
    previousSnapshot = { birth: { ...state.birth }, ref: { ...state.ref } };
    state = { birth: { ...DEFAULT_BIRTH }, ref: { ...today } };
    dirty = false;
    safeRemove(storageStateKey);
    populateDayOptions(currentLang());
    render();
    showToast(t.resetToast, 4200, true);
  };

  el('undoBtn').onclick = () => {
    if (!previousSnapshot) return;
    const t = messages[currentLang()];
    state = { birth: { ...previousSnapshot.birth }, ref: { ...previousSnapshot.ref } };
    previousSnapshot = null;
    dirty = true;
    saveState();
    populateDayOptions(currentLang());
    render();
    showToast(t.undoneToast, 1800, false);
  };

  // '?' keyboard shortcut (outside inputs/dialogs)
  document.addEventListener('keydown', e => {
    if (e.key === '?' && !dialog.open && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      dialog.showModal();
    }
  });

  window.hasUnsavedWork = () => dirty;

  loadInitialState();
  translate();
}

if (typeof module !== 'undefined') {
  module.exports = { computeKoreanAges, getZodiac, daysInMonth, parseYmd, formatYmd, birthdayDateInYear };
}
