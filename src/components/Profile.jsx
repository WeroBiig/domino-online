import WalletWidget from './WalletWidget';

export default function Profile({ t }) {
  return (
    <article className="panel active-panel">
      <h2>{t('profileTitle')}</h2>
      <div className="profile-grid">
        <WalletWidget t={t} amount={1250} />
        <div className="stats">
          <h3>{t('statsTitle')}</h3>
          <p>{t('statsGames')}</p>
          <p>{t('statsWins')}</p>
          <p>{t('statsRank')}</p>
        </div>
      </div>
    </article>
  );
}
