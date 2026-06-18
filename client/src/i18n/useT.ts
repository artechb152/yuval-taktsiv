import { useSettings } from '../state/SettingsContext';
import { strings, type StringKey } from './strings';
import type { LocalizedText, Lang } from '../types';

/**
 * Localization hook. `t(key)` resolves a UI string for the current language;
 * `L(localized)` resolves any `{ en, he }` value (e.g. game content from the DB).
 */
export function useT() {
  const { lang } = useSettings();
  const t = (key: StringKey): string => strings[key][lang];
  const L = (text: LocalizedText | undefined): string => (text ? text[lang] : '');
  const dir: 'rtl' | 'ltr' = lang === 'he' ? 'rtl' : 'ltr';
  return { t, L, lang: lang as Lang, dir };
}
