export function translate(translations, lang, key) {
  if (!translations?.[lang]) {
    return translations?.ru?.[key] || key;
  }
  return translations[lang][key] || translations.ru?.[key] || key;
}
