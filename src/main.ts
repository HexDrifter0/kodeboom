import '@fontsource/bungee/400.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/700.css';
import './theme.css';
import './style.css';
import { LANGS, TIERS, visible, type Filters, type Lang } from './data';
import { applyTheme, mountThemePicker, readChoice } from './theme';
import { applyMeta, currentLocale, fill, mountLangPicker } from './i18n';
import { PACKS } from './locales';

const LOC = currentLocale();
const P = PACKS[LOC];
const U = P.ui;
const tierName = (n: number) => P.tiers[n].name;
const tierBlurb = (n: number) => P.tiers[n].blurb;
const L = (l: Lang) => ({ ...l, ...P.langs[l.id], name: P.langs[l.id]?.name ?? l.name });
const stLabel = (l: Lang) => (l.status === 'live' ? U.live : l.status === 'next' ? U.next : fill(U.round, { n: l.round }));
const where = (l: Lang) => (l.track === 'browser' ? U.browser : U.app);
// append ?lang= to links into course sites so the choice travels across domains
const withLang = (url: string) => { const u = new URL(url); u.searchParams.set('lang', LOC); return u.toString(); };

function translateStatic() {
  const ui = U as unknown as Record<string, string>;
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((e) => { const v = ui[e.dataset.i18n!]; if (typeof v === 'string') e.textContent = v; });
  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((e) => { const v = ui[e.dataset.i18nAria!]; if (v) e.setAttribute('aria-label', v); });
  document.querySelectorAll<HTMLElement>('[data-i18n-alt]').forEach((e) => { const v = ui[e.dataset.i18nAlt!]; if (v) e.setAttribute('alt', v); });
  $('#bubble').textContent = P.mascot[0];
  $<HTMLAnchorElement>('#cta-js').href = withLang('https://kodeboom-js.pages.dev/');
  applyMeta(LOC, 'https://kodeboom.pages.dev/', P.meta);
  document.documentElement.removeAttribute('data-i18n-wait');
}

const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const F: Filters = { track: 'all', tiers: new Set(), onlyLive: false };

// Wrap DOM changes in a View Transition when the browser has it and motion is OK,
// so nodes glide to their new place when filters change.
function animate(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduced()) doc.startViewTransition(update);
  else update();
}

// ---------- roadmap ----------
function nodeFor(l0: Lang): HTMLLIElement {
  const l = L(l0);
  const li = el('li', `lang lang-${l.track} st-${l.status}`);
  li.style.setProperty('view-transition-name', `lang-${l.id}`);
  const b = el('button', 'lang-btn');
  b.type = 'button';
  b.setAttribute('aria-label', fill(U.levelAria, { name: l.name, where: where(l).replace(/^\S+\s/, ''), status: stLabel(l) }));
  const badge = el('span', 'lang-badge', l.short);
  const txt = el('span', 'lang-txt');
  txt.append(el('span', 'lang-name', l.name), el('span', 'lang-why', l.why));
  const st = el('span', `lang-st`, stLabel(l));
  b.append(badge, txt, st);
  b.addEventListener('click', () => openDrawer(l0));
  li.append(b);
  return li;
}

function render() {
  const list = $('#roadmap-list');
  list.dataset.track = F.track;
  const rows: HTMLElement[] = [];
  let shown = 0;
  for (const t of TIERS) {
    const langs = LANGS.filter((l) => l.tier === t.n && visible(l, F));
    if (langs.length === 0) continue;
    shown += langs.length;
    const row = el('li', 'tier-row');
    row.style.setProperty('view-transition-name', `tier-${t.n}`);
    const head = el('div', 'tier-head');
    head.append(el('span', 'tier-emoji', t.emoji), el('span', 'tier-n', fill(U.level, { n: t.n })), el('span', 'tier-name', tierName(t.n)), el('span', 'tier-blurb', tierBlurb(t.n)));
    const cols = el('div', 'tier-cols');
    const left = el('ul', 'col col-browser');
    const right = el('ul', 'col col-app');
    left.setAttribute('aria-label', fill(U.colBrowser, { tier: tierName(t.n) }));
    right.setAttribute('aria-label', fill(U.colApp, { tier: tierName(t.n) }));
    langs.filter((l) => l.track === 'browser').forEach((l) => left.append(nodeFor(l)));
    langs.filter((l) => l.track === 'app').forEach((l) => right.append(nodeFor(l)));
    if (F.track !== 'app') cols.append(left);
    if (F.track !== 'browser') cols.append(right);
    row.append(head, cols);
    rows.push(row);
  }
  list.replaceChildren(...rows);
  $('#empty').hidden = shown > 0;
  $('#count').textContent = fill(shown === 1 ? U.count1 : U.countN, { n: shown });
}

function setupFilters() {
  // every course runs in the browser now: hide the 'external app' filter and legend when nothing uses it
  if (!LANGS.some((l) => l.track === 'app')) document.querySelectorAll<HTMLElement>('button[data-track="app"], .lg-app').forEach((x) => (x.hidden = true));
  document.querySelectorAll<HTMLButtonElement>('[data-track]').forEach((b) => {
    if (b.tagName !== 'BUTTON') return;
    b.addEventListener('click', () => {
      F.track = b.dataset.track as Filters['track'];
      document.querySelectorAll('button[data-track]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      animate(render);
    });
  });
  const tc = $('#tier-chips');
  const all = el('button', 'chip tier-chip', U.allTiers);
  all.setAttribute('aria-pressed', 'true');
  all.addEventListener('click', () => {
    F.tiers.clear();
    syncTierChips();
    animate(render);
  });
  tc.append(all);
  for (const t of TIERS) {
    const c = el('button', 'chip tier-chip');
    c.dataset.tier = String(t.n);
    c.append(el('span', 'tc-emoji', t.emoji), document.createTextNode(` ${t.n} · ${tierName(t.n)}`));
    c.title = tierBlurb(t.n);
    c.setAttribute('aria-pressed', 'false');
    c.addEventListener('click', () => {
      if (F.tiers.has(t.n)) F.tiers.delete(t.n);
      else F.tiers.add(t.n);
      syncTierChips();
      animate(render);
    });
    tc.append(c);
  }
  $<HTMLInputElement>('#only-live').addEventListener('change', (e) => {
    F.onlyLive = (e.target as HTMLInputElement).checked;
    animate(render);
  });
}
function syncTierChips() {
  document.querySelectorAll<HTMLButtonElement>('.tier-chip').forEach((c) => {
    const n = c.dataset.tier ? Number(c.dataset.tier) : 0;
    c.setAttribute('aria-pressed', String(n === 0 ? F.tiers.size === 0 : F.tiers.has(n)));
  });
}

// ---------- drawer ----------
function openDrawer(l0: Lang) {
  const l = L(l0);
  const t = TIERS.find((x) => x.n === l.tier)!;
  const body = $('#drawer-body');
  const dl = el('dl', 'facts');
  const add = (k: string, v: string) => dl.append(el('dt', '', k), el('dd', '', v));
  add(U.dDifficulty, `${t.emoji} ${fill(U.level, { n: t.n })} · ${tierName(t.n)}`);
  add(U.dWhere, where(l));
  add(U.dRuns, l.runs);
  add(U.dBuild, l.build);
  if (l.note) add(U.dNote, l.note);
  const kids: HTMLElement[] = [el('span', `d-badge lang-${l.track}`, l.short), el('h2', 'd-name', l.name), el('p', 'd-why', l.why), dl];
  kids[1].id = 'd-name';
  if (l.status === 'live' && l.url) {
    const a = el('a', 'btn btn-run', fill(U.dStart, { name: l.name }));
    a.href = withLang(l.url);
    kids.push(a);
  } else {
    kids.push(el('p', 'd-soon', l.status === 'next' ? U.dSoonNext : fill(U.dSoonRound, { n: l.round })));
  }
  body.replaceChildren(...kids);
  const d = $<HTMLDialogElement>('#drawer');
  d.showModal();
}

// ---------- mascot ----------
const LINES = P.mascot;
function setupMascot() {
  const m = $('#mascot');
  const b = $('#bubble');
  let i = 0;
  m.addEventListener('click', () => {
    i = (i + 1) % LINES.length;
    b.textContent = LINES[i];
    if (!reduced()) {
      m.classList.remove('shake');
      void m.offsetWidth;
      m.classList.add('shake');
    }
  });
  m.setAttribute('role', 'button');
  m.tabIndex = 0;
  m.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), m.click()));
}

$('#drawer-close').addEventListener('click', () => $<HTMLDialogElement>('#drawer').close());
$('#drawer').addEventListener('click', (e) => e.target === e.currentTarget && $<HTMLDialogElement>('#drawer').close());
applyTheme(readChoice(localStorage));
translateStatic();
mountLangPicker($('#lang-host'), LOC, U.langMenu);
mountThemePicker($('#theme-host'), { label: U.theme, menu: U.themeMenu, names: U.themes });
setupFilters();
setupMascot();
render();
