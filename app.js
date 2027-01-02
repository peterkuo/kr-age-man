'use strict';

// Dual-environment bridge: loads compiled single-repo calculator-kit & descriptor
// in both classic browser / offline.html scripts and CommonJS Node unit tests.
const _CK = (typeof globalThis !== 'undefined' && globalThis.CalculatorKit)
  ? globalThis.CalculatorKit
  : (typeof require === 'function' ? require('./calc-kit.js') : null);
const _CD = (typeof globalThis !== 'undefined' && globalThis.CalculatorDescriptor)
  ? globalThis.CalculatorDescriptor
  : (typeof require === 'function' ? require('./calc-descriptor.js') : null);

if (!_CK || !_CD) {
  throw new Error('calculator-kit runtime or descriptor failed to load');
}

const LAW_META = Object.freeze({
  ..._CD.LAW_META,
  region: 'KR',
  taxYear: 2027,
  effectiveFrom: '2023-06-28',
  reviewDue: '2027-12-31',
  authority: 'Ministry of Government Legislation (MOLEG) & National Law Information Center',
  officialUrl: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%96%89%EC%A0%95%EA%B8%B0%EB%B3%B8%EB%B2%95'
});
const CALC_ENGINE = _CK.createCalculatorEngine(_CD);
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
  const parsed = _CK.parseStrictIsoDate(typeof str === 'string' ? str.trim() : '');
  if (parsed.status !== 'ok') return null;
  return { year: parsed.value.year, month: parsed.value.month, day: parsed.value.day };
}

function formatZodiacFromIndices(sIdx, bIdx, prevIdx) {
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

function getZodiac(year) {
  const bIdx = ((year - 4) % 12 + 12) % 12;
  const sIdx = ((year - 4) % 10 + 10) % 10;
  return formatZodiacFromIndices(sIdx, bIdx, (bIdx + 11) % 12);
}

function birthdayDateInYear(birthMonth, birthDay, targetYear) {
  // Under Korean Civil Act Arts. 158, 159 & 160(3), Feb 29 births advance at 00:00 on Mar 1 in non-leap years.
  if (birthMonth === 2 && birthDay === 29 && daysInMonth(targetYear, 2) < 29) {
    return { year: targetYear, month: 3, day: 1 };
  }
  return { year: targetYear, month: birthMonth, day: Math.min(birthDay, daysInMonth(targetYear, birthMonth)) };
}

function resolveEvalDateForKit(opts = {}) {
  if (opts && opts.evaluationDate) return opts.evaluationDate;
  const now = new Date();
  const todayIso = formatYmd(now.getFullYear(), now.getMonth() + 1, now.getDate());
  if (todayIso >= LAW_META.effectiveFrom && todayIso <= LAW_META.effectiveTo) {
    return todayIso;
  }
  return LAW_META.effectiveFrom;
}

function computeKoreanAges(birth, ref, opts = {}) {
  const birthIso = formatYmd(birth.year, birth.month, birth.day);
  const refIso = formatYmd(ref.year, ref.month, ref.day);
  const evalDate = resolveEvalDateForKit(opts);
  const evalRes = CALC_ENGINE.evaluate({
    birthDate: birthIso,
    refDate: refIso,
    birthYear: String(birth.year),
    birthMonth: String(birth.month),
    birthDay: String(birth.day),
    refYear: String(ref.year),
    refMonth: String(ref.month),
    refDay: String(ref.day)
  }, { evaluationDate: evalDate });

  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    throw new RangeError(`Invalid age calculation input (${evalRes.errorField || 'input'}: ${evalRes.reason || evalRes.status})`);
  }

  const out = evalRes.snapshot.outputs;
  const num = v => Number(v);
  const zodiac = formatZodiacFromIndices(
    num(out.zodiacStemIdx),
    num(out.zodiacBranchIdx),
    num(out.zodiacPrevBranchIdx)
  );

  return {
    isFuture: Boolean(out.isFuture),
    manNai: num(out.manNai),
    yeonNai: num(out.yeonNai),
    koreanAge: num(out.koreanAge),
    months: num(out.months),
    birthdayPassed: Boolean(out.birthdayPassed),
    isBirthdayToday: Boolean(out.isBirthdayToday),
    daysToNextBday: num(out.daysToNextBday),
    yeonManDiff: num(out.yeonManDiff),
    koreanManDiff: num(out.koreanManDiff),
    zodiac,
    milestones: {
      alcohol: { eligible: Boolean(out.alcoholEligible), year: num(out.alcoholYear) },
      military: { eligible: Boolean(out.militaryEligible), year: num(out.militaryYear) },
      vote: {
        eligible: Boolean(out.voteEligible),
        date: formatYmd(num(out.voteYear), num(out.voteMonth), num(out.voteDay))
      },
      adult: {
        eligible: Boolean(out.adultEligible),
        date: formatYmd(num(out.adultYear), num(out.adultMonth), num(out.adultDay))
      }
    },
    reviewNotice: evalRes.reviewNotice,
    shareFragment: evalRes.snapshot.shareFragment
  };
}

function createAgeStateStorage(maxYear) {
  const isValidStateObj = obj => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
    const b = parseYmd(obj.birth);
    const r = parseYmd(obj.ref);
    return Boolean(b && r && b.year >= MIN_YEAR && b.year <= maxYear && r.year >= MIN_YEAR && r.year <= 2100);
  };
  const makeDefault = () => ({
    schemaVersion: 2,
    birth: formatYmd(Math.min(maxYear, Math.max(MIN_YEAR, 2008)), 1, 5),
    ref: formatYmd(Math.min(2100, Math.max(MIN_YEAR, 2027)), 1, 1)
  });
  return _CK.createRevisionSafeStorage({
    appId: 'kr-age-man',
    legacyKey: 'kr-age-man.state',
    v2Key: 'kr-age-man.state.v2',
    targetSchemaVersion: 2,
    defaultState: makeDefault(),
    validateV2: s => s?.schemaVersion === 2 && isValidStateObj(s),
    transformV1ToV2: v1 => {
      if (!isValidStateObj(v1)) return null;
      return { schemaVersion: 2, birth: v1.birth, ref: v1.ref };
    },
    projectV2ToV1: v2 => {
      if (!isValidStateObj(v2)) return { lossless: false, v1State: null };
      return { lossless: true, v1State: { schemaVersion: 1, birth: v2.birth, ref: v2.ref } };
    }
  });
}

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);
  const storageLangKey = 'kr-age-man.language';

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
  const stateStorage = createAgeStateStorage(MAX_YEAR);
  let state = { birth: { ...DEFAULT_BIRTH }, ref: { ...today } };
  let previousSnapshot = null;
  let dirty = false;

  // Safe browser storage helpers (isolated get/set/remove calls for archive compatibility)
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

    for (const id of ['manNaiVal', 'yeonNaiVal', 'koreanAgeVal']) {
      const value = el(id);
      if (res.isFuture) value.textContent = '—';
      value.nextElementSibling.hidden = res.isFuture;
      if (res.isFuture) value.setAttribute('aria-label', t.bdayFuture);
      else value.removeAttribute('aria-label');
    }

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
    stateStorage.save({
      schemaVersion: 2,
      birth: formatYmd(state.birth.year, state.birth.month, state.birth.day),
      ref: formatYmd(state.ref.year, state.ref.month, state.ref.day)
    });
  }

  function applyHashState() {
    // Strictly validate URL hash parameters (#birth=YYYY-MM-DD&ref=YYYY-MM-DD or #v=1&birthDate=...&refDate=...)
    // without overwriting stored state; malformed hashes fail closed to stored/default state.
    const parsedHash = _CK.parseStrictScenarioHash(location.hash, ['v', 'birth', 'ref', 'birthDate', 'refDate']);
    if (parsedHash.status !== 'valid') return false;
    const hashBirth = parseYmd(parsedHash.params.birth || parsedHash.params.birthDate);
    const hashTarget = parseYmd(parsedHash.params.ref || parsedHash.params.refDate);
    if (!hashBirth || hashBirth.year < MIN_YEAR || hashBirth.year > MAX_YEAR) return false;
    state.birth = hashBirth;
    if (hashTarget && hashTarget.year >= MIN_YEAR && hashTarget.year <= 2100) state.ref = hashTarget;
    return true;
  }

  function loadInitialState() {
    if (applyHashState()) return;

    const loaded = stateStorage.load();
    if (loaded && loaded.status !== 'fresh-default' && loaded.state) {
      const b = parseYmd(loaded.state.birth);
      const r = parseYmd(loaded.state.ref);
      if (b && b.year >= MIN_YEAR && b.year <= MAX_YEAR) state.birth = b;
      if (r && r.year >= MIN_YEAR && r.year <= 2100) state.ref = r;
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
  window.addEventListener('hashchange', () => {
    if (applyHashState()) {
      populateDayOptions(currentLang());
      render();
    }
  });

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

  // Share / Copy Summary (R053 + R102, preserving legacy #birth=...&ref=... links)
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
      manNai: res.isFuture ? t.bdayFuture : manStr,
      yeonNai: res.isFuture ? t.bdayFuture : `${res.yeonNai}${t.unitAge}`,
      koreanAge: res.isFuture ? t.bdayFuture : `${res.koreanAge}${t.unitAge}`,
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
      await copyWithFallback(summary);
      showToast(t.copiedToast);
      return;
    } catch {}
    showToast(t.copyFailedToast, 2400);
  };

  // Reset with Undo (R099) — save defaults through stateStorage so CAS revision stays synchronized for Undo.
  el('resetBtn').onclick = () => {
    const t = messages[currentLang()];
    previousSnapshot = { birth: { ...state.birth }, ref: { ...state.ref } };
    state = { birth: { ...DEFAULT_BIRTH }, ref: { ...today } };
    dirty = false;
    saveState();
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

async function copyWithFallback(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {}
  }
  const previous = document.activeElement;
  const field = document.createElement('textarea');
  field.readOnly = true;
  field.value = text;
  field.style.cssText = 'position:fixed;inset:0 auto auto 0;width:1px;height:1px;opacity:0';
  (document.querySelector('dialog:modal') || document.body).appendChild(field);
  try {
    field.select();
    if (!document.execCommand('copy')) throw Error('Copy unavailable');
  } finally {
    field.remove();
    previous?.focus({ preventScroll: true });
  }
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    computeKoreanAges,
    getZodiac,
    daysInMonth,
    parseYmd,
    formatYmd,
    birthdayDateInYear,
    createAgeStateStorage
  };
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof document.getElementById !== 'function') return;
  function getFields() {
    var form = (document.querySelector && (document.querySelector('main form') || document.querySelector('form') || document.querySelector('main'))) || document.body;
    if (!form || typeof form.querySelectorAll !== 'function') return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    if (typeof location === 'undefined') return;
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = typeof v.closest === 'function' ? v.closest('.kpi, .kpi-card, .metric, div') : null;
      var lblEl = card && typeof card.querySelector === 'function' ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1 && typeof document.querySelectorAll === 'function') {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol || '');
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = (document.documentElement && document.documentElement.lang) || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn || typeof btn.addEventListener !== 'function') return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      try {
        btn.disabled = !!copyBtn.disabled;
        new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
          .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
      } catch (_) {}
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      if (typeof area.focus === 'function') area.focus();
      if (typeof area.select === 'function') area.select();
    }
  }
  try {
    if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
      document.addEventListener('DOMContentLoaded', initShareResult);
    } else {
      initShareResult();
    }
  } catch (_) {}
})();
