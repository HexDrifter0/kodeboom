import '@fontsource/bungee/400.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/700.css';
import './theme.css';
import './style.css';
import { LANGS, TIERS, visible, statusLabel, type Filters, type Lang } from './data';
import { applyTheme, mountThemePicker, readChoice } from './theme';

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
function nodeFor(l: Lang): HTMLLIElement {
  const li = el('li', `lang lang-${l.track} st-${l.status}`);
  li.style.setProperty('view-transition-name', `lang-${l.id}`);
  const b = el('button', 'lang-btn');
  b.type = 'button';
  b.setAttribute('aria-label', `${l.name}. ${l.track === 'browser' ? 'En el navegador' : 'Con app externa'}. ${statusLabel(l)}`);
  const badge = el('span', 'lang-badge', l.short);
  const txt = el('span', 'lang-txt');
  txt.append(el('span', 'lang-name', l.name), el('span', 'lang-why', l.why));
  const st = el('span', `lang-st`, statusLabel(l));
  b.append(badge, txt, st);
  b.addEventListener('click', () => openDrawer(l));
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
    head.append(el('span', 'tier-emoji', t.emoji), el('span', 'tier-n', `Nivel ${t.n}`), el('span', 'tier-name', t.name), el('span', 'tier-blurb', t.blurb));
    const cols = el('div', 'tier-cols');
    const left = el('ul', 'col col-browser');
    const right = el('ul', 'col col-app');
    left.setAttribute('aria-label', `${t.name}: en el navegador`);
    right.setAttribute('aria-label', `${t.name}: con app externa`);
    langs.filter((l) => l.track === 'browser').forEach((l) => left.append(nodeFor(l)));
    langs.filter((l) => l.track === 'app').forEach((l) => right.append(nodeFor(l)));
    if (F.track !== 'app') cols.append(left);
    if (F.track !== 'browser') cols.append(right);
    row.append(head, cols);
    rows.push(row);
  }
  list.replaceChildren(...rows);
  $('#empty').hidden = shown > 0;
  $('#count').textContent = `${shown} ${shown === 1 ? 'lenguaje' : 'lenguajes'}`;
}

function setupFilters() {
  document.querySelectorAll<HTMLButtonElement>('[data-track]').forEach((b) => {
    if (b.tagName !== 'BUTTON') return;
    b.addEventListener('click', () => {
      F.track = b.dataset.track as Filters['track'];
      document.querySelectorAll('button[data-track]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      animate(render);
    });
  });
  const tc = $('#tier-chips');
  const all = el('button', 'chip tier-chip', 'Todos');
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
    c.append(el('span', 'tc-emoji', t.emoji), document.createTextNode(` ${t.n} · ${t.name}`));
    c.title = t.blurb;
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
function openDrawer(l: Lang) {
  const t = TIERS.find((x) => x.n === l.tier)!;
  const body = $('#drawer-body');
  const dl = el('dl', 'facts');
  const add = (k: string, v: string) => dl.append(el('dt', '', k), el('dd', '', v));
  add('Dificultad', `${t.emoji} Nivel ${t.n} · ${t.name}`);
  add('Dónde', l.track === 'browser' ? '🌐 En el navegador' : '💻 Con app externa');
  add('Cómo se ejecuta', l.runs);
  add('Proyecto final', l.build);
  if (l.note) add('Ojo', l.note);
  const kids: HTMLElement[] = [el('span', `d-badge lang-${l.track}`, l.short), el('h2', 'd-name', l.name), el('p', 'd-why', l.why), dl];
  kids[1].id = 'd-name';
  if (l.status === 'live' && l.url) {
    const a = el('a', 'btn btn-run', `Empezar ${l.name} →`);
    a.href = l.url;
    kids.push(a);
  } else {
    kids.push(el('p', 'd-soon', l.status === 'next' ? '🔜 Es lo siguiente que llega.' : `🗓️ Llega en la ronda ${l.round}. Vamos de dos en dos, de fácil a difícil.`));
  }
  body.replaceChildren(...kids);
  const d = $<HTMLDialogElement>('#drawer');
  d.showModal();
}

// ---------- mascot ----------
const LINES = ['¡Rómpeme!', 'Equivocarse aquí suma puntos.', 'Un error es una pista, no un suspenso.', '¿Bucle infinito? Yo lo paro.', 'Si no peta, no aprendes.', 'Hoy rompemos JavaScript.'];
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
mountThemePicker($('#theme-host'));
setupFilters();
setupMascot();
render();
