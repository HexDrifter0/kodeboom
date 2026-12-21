import type { Locale } from '../i18n';
import type { HubPack } from './types';
import es from './es';
import en from './en';
import pt from './pt';
import fr from './fr';
import de from './de';
import it from './it';

export const PACKS: Record<Locale, HubPack> = { es, en, pt, fr, de, it };
