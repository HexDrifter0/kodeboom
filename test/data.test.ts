import { describe, expect, it } from 'vitest';
import { LANGS, TIERS, visible, statusLabel, type Filters } from '../src/data';
import { THEMES, isTheme, resolve, readChoice } from '../src/theme';

const all: Filters = { track: 'all', tiers: new Set(), onlyLive: false };

describe('roadmap data', () => {
  it('has 6 to 8 tiers ordered easiest to hardest', () => {
    expect(TIERS.length).toBeGreaterThanOrEqual(6);
    expect(TIERS.length).toBeLessThanOrEqual(8);
    TIERS.forEach((t, i) => expect(t.n).toBe(i + 1));
    expect(TIERS.at(-1)!.name).toBe('Jefe final');
  });
  it('every language is valid and ids are unique', () => {
    const ids = new Set(LANGS.map((l) => l.id));
    expect(ids.size).toBe(LANGS.length);
    for (const l of LANGS) {
      expect(TIERS.some((t) => t.n === l.tier)).toBe(true);
      expect(['browser', 'app']).toContain(l.track);
      expect(l.runs.length).toBeGreaterThan(10);
      if (l.status === 'live') expect(l.url).toMatch(/^https:\/\/[a-z0-9-]+\.pages\.dev\/$/);
      else expect(l.url).toBeUndefined();
    }
  });
  it('JavaScript is live', () => {
    expect(LANGS.find((l) => l.id === 'js')!.status).toBe('live');
  });
  it('rounds never get easier as they go (pairs, hard ones solo)', () => {
    const planned = LANGS.filter((l) => l.round > 0);
    const byRound = new Map<number, number[]>();
    planned.forEach((l) => byRound.set(l.round, [...(byRound.get(l.round) ?? []), l.tier]));
    for (const [, tiers] of byRound) expect(tiers.length).toBeLessThanOrEqual(2);
    const rounds = [...byRound.keys()].sort((a, b) => a - b);
    for (let i = 1; i < rounds.length; i++) {
      expect(Math.min(...byRound.get(rounds[i])!)).toBeGreaterThanOrEqual(Math.min(...byRound.get(rounds[i - 1])!) - 2);
    }
    for (const l of planned.filter((x) => x.tier >= 7)) expect(byRound.get(l.round)!.length).toBe(1);
  });
  it('every course is live in the browser (Rust was the last)', () => {
    expect(LANGS.every((l) => l.track === 'browser' && l.status === 'live' && l.url)).toBe(true);
  });
});

describe('filters', () => {
  it('no filter shows everything', () => {
    expect(LANGS.filter((l) => visible(l, all)).length).toBe(LANGS.length);
  });
  it('track filter', () => {
    const b = LANGS.filter((l) => visible(l, { ...all, track: 'browser' }));
    expect(b.every((l) => l.track === 'browser')).toBe(true);
    expect(b.length).toBeGreaterThan(0);
  });
  it('tier filter combines', () => {
    const r = LANGS.filter((l) => visible(l, { ...all, tiers: new Set([1, 8]) }));
    expect(r.map((l) => l.id).sort()).toEqual(['htmlcss', 'rust']);
  });
  it('only live', () => {
    expect(LANGS.filter((l) => visible(l, { ...all, onlyLive: true })).map((l) => l.id)).toEqual(['htmlcss', 'js', 'python', 'sql', 'lua', 'ts', 'php', 'git', 'go', 'java', 'csharp', 'kotlin', 'arduino', 'c', 'cpp', 'rust']);
  });
  it('impossible combo is empty', () => {
    expect(LANGS.filter((l) => visible(l, { track: 'app', tiers: new Set([1]), onlyLive: false }))).toEqual([]);
  });
  it('status labels', () => {
    expect(statusLabel(LANGS.find((l) => l.id === 'js')!)).toBe('Disponible');
    expect(statusLabel(LANGS.find((l) => l.id === 'rust')!)).toBe('Disponible');
  });
});

describe('themes', () => {
  it('system is the default and first', () => {
    expect(THEMES[0].id).toBe('system');
    expect(readChoice(null)).toBe('system');
    expect(readChoice({ getItem: () => null })).toBe('system');
  });
  it('ignores junk in storage', () => {
    expect(readChoice({ getItem: () => '<script>' })).toBe('system');
    expect(readChoice({ getItem: () => { throw new Error('blocked'); } })).toBe('system');
    expect(readChoice({ getItem: () => 'matrix' })).toBe('matrix');
  });
  it('system resolves to light or dark', () => {
    expect(resolve('system', false)).toBe('papel');
    expect(resolve('system', true)).toBe('noche');
    expect(resolve('uva', true)).toBe('uva');
  });
  it('has light, dark and colour themes', () => {
    expect(THEMES.length).toBeGreaterThanOrEqual(6);
    expect(isTheme('nope')).toBe(false);
  });
  it('boot script knows every theme', async () => {
    const boot = (await import('../public/theme-boot.js?raw')).default;
    const css = (await import('../src/theme.css?raw')).default;
    for (const t of THEMES.filter((x) => x.id !== 'system')) {
      expect(boot).toContain(`'${t.id}'`);
      expect(css).toContain(`[data-theme='${t.id}']`);
    }
  });
});
