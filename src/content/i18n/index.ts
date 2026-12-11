import { useAppStore } from '../../store/useAppStore';
import { enDict } from './en';
import { idDict, type I18nDictionary } from './id';

export function getDictionary(locale: 'id' | 'en'): I18nDictionary {
  return locale === 'en' ? enDict : idDict;
}

export function useI18n(): I18nDictionary {
  const locale = useAppStore((s) => s.locale);
  return getDictionary(locale);
}
