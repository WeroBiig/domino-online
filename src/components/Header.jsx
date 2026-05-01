import LanguageSwitcher from './LanguageSwitcher';

export default function Header({ lang, onLangChange, t }) {
  return (
    <header className="topbar">
      <div className="brand">
        <img src="/assets/logo-domino.svg" alt="Domino logo" className="logo" />
        <div className="brand-text">
          <h1>{t('brandTitle')}</h1>
          <p>{t('brandSubtitle')}</p>
        </div>
      </div>

      <div className="top-right">
        <LanguageSwitcher lang={lang} onChange={onLangChange} t={t} />
        <div className="user-name">{t('username')}</div>
      </div>
    </header>
  );
}
