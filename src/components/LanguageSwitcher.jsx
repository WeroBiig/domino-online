export default function LanguageSwitcher({ lang, onChange, t }) {
  return (
    <label className="lang-switch" htmlFor="langSelect">
      <span>{t('langLabel')}</span>
      <select id="langSelect" value={lang} onChange={(e) => onChange(e.target.value)} aria-label={t('langLabel')}>
        <option value="ru">Русский</option>
        <option value="en">English</option>
        <option value="es">Espanol</option>
      </select>
    </label>
  );
}
