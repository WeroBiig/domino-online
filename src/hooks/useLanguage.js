import { useMemo, useState } from 'react';
import { translate } from '../services/i18n';
import { translations } from '../data/translations';

const STORAGE_KEY = 'domino_lang';

export function useLanguage() {
  const [lang, setLang] = useState(() => localStorage.getItem(STORAGE_KEY) || 'ru');

  const t = useMemo(() => {
    return (key) => translate(translations, lang, key);
  }, [lang]);

  const changeLanguage = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem(STORAGE_KEY, nextLang);
  };

  return { lang, changeLanguage, t };
}
