import { describe, expect, it } from 'vitest';
import { LOCALES, pickLocale, normalize, fill } from '../src/i18n';
import { PACKS } from '../src/locales';
import { LANGS, TIERS } from '../src/data';

const keys = (o: unknown, p = ''): string[] =>
  o && typeof o === 'object' && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => keys(v, p ? `${p}.${k}` : k))
    : [p];

describe('i18n', () => {
  it('picks locale: query > saved > browser > en', () => {
    expect(pickLocale({ query: 'fr', saved: 'de', browser: ['it'] })).toBe('fr');
    expect(pickLocale({ query: 'xx', saved: 'de', browser: ['it'] })).toBe('de');
    expect(pickLocale({ browser: ['ja-JP', 'pt-BR'] })).toBe('pt');
    expect(pickLocale({ browser: ['ja'] })).toBe('en');
    expect(normalize('EN_us')).toBe('en');
  });
  it('fills placeholders', () => expect(fill('Ronda {n} {x}', { n: 3 })).toBe('Ronda 3 {x}'));
  const ref = keys(PACKS.es).filter((k) => !k.startsWith('langs.') || !k.endsWith('.note') && !k.endsWith('.name')).sort();
  for (const { id } of LOCALES) {
    it(`${id} has every key, non-empty, same placeholders`, () => {
      const p = PACKS[id];
      const mine = new Set(keys(p));
      for (const k of ref) expect(mine.has(k), `${id} missing ${k}`).toBe(true);
      for (const l of LANGS) expect(p.langs[l.id], `${id} lang ${l.id}`).toBeTruthy();
      for (const t of TIERS) expect(p.tiers[t.n]?.name).toBeTruthy();
      expect(p.mascot.length).toBe(PACKS.es.mascot.length);
      const ui = p.ui as unknown as Record<string, unknown>;
      for (const [k, v] of Object.entries(PACKS.es.ui)) {
        if (typeof v !== 'string') continue;
        const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
        expect(ph(ui[k] as string), `${id}.${k}`).toBe(ph(v));
      }
      for (const l of LANGS) expect(!!p.langs[l.id].note, `${id} note ${l.id}`).toBe(!!PACKS.es.langs[l.id].note);
    });
  }
});
