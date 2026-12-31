import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const { messages, detectLanguage } = require('../locales.js');
const { LAW_META, computeKoreanAges, getZodiac, daysInMonth, parseYmd, createAgeStateStorage } = require('../app.js');
const CalculatorKit = require('../calc-kit.js');
const CalculatorDescriptor = require('../calc-descriptor.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('(A) region-locked KR languages (ko, en), complete labels and safe English fallback', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'ko']);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], field);
  }
  assert.equal(detectLanguage(['ko-KR']), 'ko');
  assert.equal(detectLanguage(['en-US']), 'en');
  assert.equal(detectLanguage(['pl-PL', 'ko-KR']), 'en');
  assert.equal(detectLanguage(['zh-Hant-TW']), 'en');
  assert.equal(detectLanguage([], 'ja-JP'), 'en');
});

test('Korean Man-Nai, Yeon-Nai, Traditional Age, Leap Day, and Zodiac calculations', () => {
  // Before birthday vs on birthday
  const before = computeKoreanAges({ year: 2007, month: 12, day: 30 }, { year: 2026, month: 12, day: 26 });
  assert.equal(before.manNai, 18);
  assert.equal(before.yeonNai, 19);
  assert.equal(before.koreanAge, 20);
  assert.equal(before.birthdayPassed, false);
  assert.equal(before.daysToNextBday, 4);
  assert.equal(before.milestones.alcohol.eligible, true);
  assert.equal(before.milestones.military.eligible, true);
  assert.equal(before.milestones.vote.eligible, true);
  assert.equal(before.milestones.adult.eligible, false);
  assert.equal(before.milestones.adult.date, '2026-12-30');
  assert.equal(before.zodiac.ko, '돼지');
  assert.equal(before.zodiac.gapjaKo, '정해');

  const onDay = computeKoreanAges({ year: 2007, month: 12, day: 26 }, { year: 2026, month: 12, day: 26 });
  assert.equal(onDay.manNai, 19);
  assert.equal(onDay.isBirthdayToday, true);
  assert.equal(onDay.milestones.adult.eligible, true);

  // Feb 29 leap-day birth in non-leap year: turns older on Mar 1
  assert.equal(daysInMonth(2024, 2), 29);
  assert.equal(daysInMonth(2026, 2), 28);
  const leapFeb28 = computeKoreanAges({ year: 2000, month: 2, day: 29 }, { year: 2026, month: 2, day: 28 });
  assert.equal(leapFeb28.manNai, 25);
  assert.equal(leapFeb28.birthdayPassed, false);
  const leapMar1 = computeKoreanAges({ year: 2000, month: 2, day: 29 }, { year: 2026, month: 3, day: 1 });
  assert.equal(leapMar1.manNai, 26);
  assert.equal(leapMar1.isBirthdayToday, true);

  // Infant months (< 1 year)
  const infant = computeKoreanAges({ year: 2026, month: 5, day: 10 }, { year: 2026, month: 12, day: 26 });
  assert.equal(infant.manNai, 0);
  assert.equal(infant.months, 7);

  // Zodiac 2026 (Byeongo / Horse) and 2024 (Gapjin / Dragon)
  assert.equal(getZodiac(2026).ko, '말');
  assert.equal(getZodiac(2026).gapjaKo, '병오');
  assert.equal(getZodiac(2024).ko, '용');
  assert.equal(getZodiac(2024).gapjaKo, '갑진');
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html, offlineHTML(), 'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  assert.match(read('version.js').trim(), /^const RELEASE = 'v(?:\d{3}|[1-9]\d{3,})';$/);
  assert.ok(html.includes(read('version.js').trim()));
  const stripped = html.replace(/<a id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"]*" target="_blank" rel="noopener noreferrer" data-text="feedback">[^<]*<\/a>/g, '').replace('<a id="moreApps" href="https://peterkuo.github.io/webApps/" target="_blank" rel="noopener noreferrer">TaiOne Web Apps ↗</a>', '');
  assert.ok(html.includes('<a id="moreApps" href="https://peterkuo.github.io/webApps/" target="_blank" rel="noopener noreferrer">TaiOne Web Apps ↗</a>'));
  assert.doesNotMatch(stripped, /(?:href|src)\s*=|goatcounter|google-site-verification/i);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=[^"&]+&amp;lang=en"/);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.match(read('index.html'), /href="\.\/offline.html" download=/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), {
    document: {
      addEventListener(type, fn) { if (type === 'keydown') keydown = fn; },
      getElementById(id) { assert.equal(id, 'offline'); return { click() { calls++; } }; }
    }
  });
  for (const [ctrlKey, metaKey] of [[false, true], [true, false], [false, false]]) {
    keydown({ ctrlKey, metaKey, key: 's', cancelable: true, preventDefault() {} });
  }
  assert.equal(calls, 2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url), url);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="browserUpdates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking', 'latest', 'updated', 'updateFailed', 'checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.updates.includes(t.checkUpdate) && t.downloadHelp.includes('HTML'));
    assert.ok(t.updates && t.browserUpdates && t.updates !== t.browserUpdates && t.fixedVersion.includes('HTML'));
  }
  assert.equal(messages.ko.checkUpdate, '업데이트 확인 및 설치');
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true, false]) {
    const link = { href: './offline.html' };
    const urls = [];
    runInNewContext(read('version.js') + '\n' + read('download.js'), {
      document: { getElementById: () => link, addEventListener() {} },
      installedMode: true, window: { caches: {} }, navigator: { serviceWorker: { ready: Promise.resolve({ scope: 'https://example.org/app/' }) } },
      caches: {
        match: async (url, options) => {
          assert.equal(options.cacheName, 'webapp:https://example.org/app/:manual');
          return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
        }
      },
      URL: { createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; } }
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('opening and worker replacement keep the installed release until a manual request', async () => {
  const events = {}, calls = [], replies = [];
  let online = 2, installed = 2;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const cache = {
    match: async () => version(installed),
    addAll: async requests => {
      calls.push('install');
      assert.ok(requests.length > 5);
      if (online === 4) throw Error('incomplete download');
      installed = online;
    }
  };
  const self = {
    registration: { scope: 'https://example.org/app/' },
    addEventListener(type, fn) { events[type] = fn; }, skipWaiting() {}, clients: { claim() {} }
  };
  runInNewContext(read('sw.js'), {
    self, Request: class {},
    caches: { open: async () => cache, keys: async () => ['webapp:https://example.org/other/:manual'] },
    fetch: async url => { calls.push(url); return version(online); }
  });
  let ready;
  const event = { waitUntil(p) { ready = p; }, ports: [{ postMessage: n => replies.push(n) }] };
  for (const stage of ['install', 'activate']) {
    events[stage](event);
    await ready;
  }
  assert.deepEqual(calls, []);
  for (online of [2, 3, 4]) {
    events.message({ ...event, data: 'check-and-update' });
    await ready;
  }
  assert.deepEqual(calls, ['./version.js', './version.js', 'install', './version.js', 'install']);
  assert.deepEqual(replies, [2, 3, null]);
  assert.equal(installed, 3);
});

test('only a click checks for updates and work in progress prevents a reload', async () => {
  for (const busy of [false, true]) {
    let checks = 0, reloads = 0;
    const hint = { dataset: { text: 'browserUpdates' } };
    const elements = {
      update: {}, updateStatus: { dataset: {} }, language: { addEventListener() {} },
      trash: { disabled: !busy }, undo: { disabled: true }
    };
    const document = {
      documentElement: { lang: 'en' }, visibilityState: 'visible',
      getElementById: id => elements[id], querySelector: q => q === '[data-text="browserUpdates"]' ? hint : q === 'dialog' ? { open: true } : null
    };
    const active = {
      postMessage(message, [port]) {
        assert.equal(message, 'check-and-update');
        checks++;
        port.postMessage(10);
      }
    };
    const navigator = { standalone: true, serviceWorker: { controller: active, register: async () => ({}), ready: Promise.resolve({ active }) } };
    runInNewContext(read('site.js'), {
      document, navigator, messages, RELEASE: 'v009', hasUnsavedWork: () => busy,
      matchLanguage: () => null, URLSearchParams, MessageChannel, setTimeout, clearTimeout,
      location: { protocol: 'https:', search: '', reload: () => reloads++ }
    });
    assert.equal(hint.dataset.text, 'updates');
    assert.equal(hint.textContent, messages.en.updates);
    assert.equal(checks, 0);
    await elements.update.onclick();
    assert.equal(checks, 1);
    assert.equal(reloads, busy ? 0 : 1);
    assert.equal(elements.updateStatus.textContent, messages.en.updated);
  }
});

test('reserve extra space below the top inset', () => {
  assert.match(read('index.html'), /viewport-fit=cover/);
  const css = read('style.css');
  assert.match(css, /calc\(env\(safe-area-inset-top,\s*0px\) \+ var\(--top-gap\)\)/);
  assert.match(css, /--top-gap:\s*[1-9]\d*px/);
});

test('localized public directory names (all 18 languages)', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  assert.equal(Object.keys(names).length, 18);
  validateDirectoryNames(names, 'kr-age-man');
});

test('browser launches advance independently from installed windows, including offline retries', async () => {
  const scope = 'https://example.org/app/';
  const events = {}, state = { manual: 1, browser: 1 };
  let online = 2, checks = 0, broken = false;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const mode = key => key.split(':').at(-1);
  const caches = {
    open: async key => ({
      match: async () => version(state[mode(key)]),
      addAll: async () => { if (broken) throw Error('offline'); state[mode(key)] = online; }
    }),
    match: async (file, { cacheName }) => new Response('<head></head><script src="./app.js"></script>' + state[mode(cacheName)])
  };
  const self = { registration: { scope }, addEventListener(k, fn) { events[k] = fn; } };
  runInNewContext(read('sw.js'), {
    self, caches, Request: class {}, Response, URL, setTimeout, clearTimeout,
    fetch: async () => { checks++; return version(online); }
  });
  async function open(search) {
    let result;
    events.fetch({ request: { url: scope + search, mode: 'navigate', method: 'GET' }, respondWith(p) { result = p; } });
    return (await result).text();
  }
  assert.match(await open('?lang=ko'), /navigator.standalone/);
  assert.match(await open('?__launch=installed'), /__assets=installed.*1$/);
  assert.equal(checks, 0);
  assert.match(await open('?__launch=browser'), /__assets=browser.*2$/);
  assert.equal(checks, 1);
  online = 3; broken = true;
  assert.match(await open('?__launch=browser'), /__assets=browser.*2$/);
  assert.equal(checks, 2);
  broken = false;
  assert.match(await open('?__launch=installed'), /__assets=installed.*1$/);
  assert.equal(checks, 2);
  assert.match(await open('?__launch=browser'), /__assets=browser.*3$/);
  assert.deepEqual(state, { manual: 1, browser: 3 });
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/kr-age-man/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location: new URL(url), navigator: { onLine: online }, window: { self, top: frame ? {} : self },
      document, fetch: (u, options) => { hits.push([new URL(u), options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length, 0);
    document.visibilityState = 'visible';
    for (let i = 0; i < 2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=ko&room=private#private', 'index.html']) {
    const hits = simulate(entry + suffix);
    assert.equal(hits.length, 1);
    const [[u, options]] = hits;
    assert.equal(u.origin + u.pathname, 'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()], ['p', 't', 'rnd']);
    assert.equal(u.searchParams.get('p'), '/kr-age-man/');
    assert.equal(u.searchParams.get('t'), 'kr-age-man');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'origin');
  }
  for (const addr of ['file:///kr-age-man/index.html', 'http://localhost/kr-age-man/',
    'https://example.org/kr-age-man/', entry + 'other.html', entry + 'offline.html', entry + 'nested/']) {
    assert.equal(simulate(addr).length, 0);
  }
  assert.equal(simulate(entry, false).length, 0);
  assert.equal(simulate(entry, true, true).length, 0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page, /src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker, /\.\/history\//);
  assert.doesNotMatch(read('offline.html'), /id="versions"|\.\/history\/|src="\.\/versions\.js"/);
  for (const t of Object.values(messages)) {
    for (const key of ['pastTitle', 'pastCurrent', 'pastHint', 'openPast', 'savePast', 'pastAll',
      'pastLoading', 'pastEmpty', 'pastUnavailable']) assert.ok(t[key]?.trim(), key);
  }
});

test('archive index is complete, newest first, with isolated, fixed, licensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  const blocked = JSON.parse(read('tools/blocked-versions.json'));
  assert.ok(Array.isArray(rows) && Array.isArray(blocked));
  const files = ['index.json'];
  let previous = Infinity;
  for (const version of blocked) assert.match(version, /^v\d{3,}$/);
  for (const { version, date, commit } of rows) {
    assert.match(version, /^v\d{3,}$/);
    assert.ok(!blocked.includes(version), version + ' is blocked');
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(commit, /^[0-9a-f]{40}$/);
    const number = Number(version.slice(1));
    assert.ok(number > 0 && number < previous);
    previous = number;
    const file = version + '.html';
    files.push(file);
    const html = read('history/' + file);
    assert.ok(html.includes("const RELEASE = '" + version + "';"));
    assert.match(html, /Content-Security-Policy.*default-src 'none'/);
    assert.match(html, /MIT License/);
    assert.doesNotMatch(html, /serviceWorker|goatcounter|indexedDB|sessionStorage|\bfetch\s*\(/i);
    for (const call of html.matchAll(/localStorage\.\w+\((.*)/g)) {
      assert.ok(call[1].startsWith("'archive:kr-age-man:" + version + ":' + "), file);
    }
  }
  assert.deepEqual(readdirSync('history').sort(), files.sort());
});

test('archive builder refuses networked, unlicensed or unsupported storage copies', () => {
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html + 'fetch(url)', version, license));
  assert.throws(() => fixedHTML(html, version, ''));
  assert.throws(() => fixedHTML(html + 'localStorage.clear()', version, license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('qr.js helper must be called directly instead of QrEncode.encodeQR', () => {
  if (!existsSync('qr.js')) return;
  const targets = ['index.html', ...readdirSync('.').filter(f => f.endsWith('.js') && f !== 'qr.js')];
  for (const file of targets) {
    assert.doesNotMatch(read(file), /\bQrEncode\.encodeQR\b/, file + ' must call QrEncode(url, ...) directly');
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});

test('calculator-kit L1 runtime parity, LAW_META, independent oracles, and Civil Act 160(3) infant edge', () => {
  assert.deepEqual({ ...LAW_META }, CalculatorDescriptor.LAW_META);
  assert.equal(LAW_META.region, 'KR');
  assert.equal(LAW_META.effectiveFrom, '2023-06-28');
  assert.equal(LAW_META.timeZone, 'Asia/Seoul');
  assert.equal(CalculatorDescriptor.id, 'kr-age-man');
  assert.equal(CalculatorDescriptor.modules, undefined);
  assert.deepEqual(CalculatorDescriptor.templates, ['C', 'D', 'E']);

  const oracleDoc = JSON.parse(read('tools/oracles/index.json'));
  const engine = CalculatorKit.createCalculatorEngine(CalculatorDescriptor);
  for (const oc of oracleDoc.cases) {
    const res = engine.evaluate(oc.input, oc.evaluationDate ? { evaluationDate: oc.evaluationDate } : {});
    assert.equal(res.actionsAllowed, true, oc.id);
    for (const [k, exp] of Object.entries(oc.expected)) {
      const got = res.snapshot.outputs[k];
      assert.equal(typeof got === 'bigint' ? got.toString() : got, exp, `${oc.id}.${k}`);
    }
  }

  // Cross-check exported computeKoreanAges wrapper on infant Jan 31 -> Feb 28 (0 mo) vs Mar 1 (1 mo)
  const feb28 = computeKoreanAges({ year: 2026, month: 1, day: 31 }, { year: 2026, month: 2, day: 28 }, { evaluationDate: '2026-02-28' });
  assert.equal(feb28.manNai, 0);
  assert.equal(feb28.months, 0);
  const mar01 = computeKoreanAges({ year: 2026, month: 1, day: 31 }, { year: 2026, month: 3, day: 1 }, { evaluationDate: '2026-03-01' });
  assert.equal(mar01.manNai, 0);
  assert.equal(mar01.months, 1);

  // Pre-birth and impossible calendar dates
  const pre = computeKoreanAges({ year: 2027, month: 5, day: 1 }, { year: 2026, month: 7, day: 6 }, { evaluationDate: '2026-07-06' });
  assert.equal(pre.isFuture, true);
  assert.equal(pre.milestones.alcohol.eligible, false);
  assert.equal(pre.milestones.adult.eligible, false);
  assert.equal(parseYmd('2023-02-29'), null);
  assert.throws(() => computeKoreanAges({ year: 2023, month: 2, day: 29 }, { year: 2027, month: 1, day: 1 }));
});

test('strict URL scenario hash parsing rejects malformed fragments while preserving legacy keys', () => {
  const allowed = ['v', 'birth', 'ref', 'birthDate', 'refDate'];
  const legacyOk = CalculatorKit.parseStrictScenarioHash('#birth=2007-07-10&ref=2026-07-06', allowed);
  assert.equal(legacyOk.status, 'valid');
  assert.equal(legacyOk.params.birth, '2007-07-10');

  const kitOk = CalculatorKit.parseStrictScenarioHash('#v=1&birthDate=2004-02-29&refDate=2023-03-01', allowed);
  assert.equal(kitOk.status, 'valid');
  assert.equal(kitOk.params.birthDate, '2004-02-29');

  for (const bad of ['#?birth=2007-07-10', '#birth=2007-07-10&&ref=2026-07-06', '#evil=1', '#birth=2007-07-10&birth=2008-01-01']) {
    assert.equal(CalculatorKit.parseStrictScenarioHash(bad, allowed).status, 'invalid', bad);
  }
});

test('lossless v1 -> v2 storage migration, save/mirror, rollback, and re-upgrade preserve user dates', () => {
  const mem = new Map();
  const adapter = {
    get: k => (mem.has(k) ? mem.get(k) : null),
    set: (k, v) => { mem.set(k, String(v)); return true; },
    remove: k => { mem.delete(k); return true; }
  };
  const makeStore = () => CalculatorKit.createRevisionSafeStorage({
    appId: 'kr-age-man',
    legacyKey: 'kr-age-man.state',
    v2Key: 'kr-age-man.state.v2',
    targetSchemaVersion: 2,
    defaultState: { schemaVersion: 2, birth: '2008-01-05', ref: '2027-01-01' },
    validateV2: s => s?.schemaVersion === 2 && Boolean(parseYmd(s.birth)) && Boolean(parseYmd(s.ref)),
    transformV1ToV2: v1 => (parseYmd(v1?.birth) && parseYmd(v1?.ref) ? { schemaVersion: 2, birth: v1.birth, ref: v1.ref } : null),
    projectV2ToV1: v2 => ({ lossless: true, v1State: { schemaVersion: 1, birth: v2.birth, ref: v2.ref } }),
    adapter
  });

  // Seed legacy v1 state + unrelated language key
  mem.set('kr-age-man.language', 'ko');
  mem.set('kr-age-man.state', JSON.stringify({ schemaVersion: 1, birth: '2004-02-29', ref: '2023-03-01' }));

  const s1 = makeStore();
  const l1 = s1.load();
  assert.equal(l1.status, 'migrated-v1-to-v2');
  assert.equal(l1.state.birth, '2004-02-29');
  assert.equal(mem.get('kr-age-man.language'), 'ko');

  // Edit in v2 -> verify mirror sync to v1
  const saved = s1.save({ schemaVersion: 2, birth: '2000-02-29', ref: '2020-02-29' });
  assert.equal(saved.saved, true);
  assert.equal(saved.mirrorSaved, true);
  assert.equal(JSON.parse(mem.get('kr-age-man.state')).birth, '2000-02-29');

  // Simulate rollback (remove v2, edit in v1, then re-upgrade)
  mem.delete('kr-age-man.state.v2');
  mem.set('kr-age-man.state', JSON.stringify({ schemaVersion: 1, birth: '1999-12-31', ref: '2026-01-01' }));
  const s2 = makeStore();
  const l2 = s2.load();
  assert.equal(l2.status, 'migrated-v1-to-v2');
  assert.equal(l2.state.birth, '1999-12-31');
  assert.equal(l2.state.ref, '2026-01-01');
  assert.equal(typeof createAgeStateStorage, 'function');
});
