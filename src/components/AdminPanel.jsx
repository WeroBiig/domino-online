export default function AdminPanel({ t }) {
  return (
    <article className="panel active-panel">
      <h2>{t('adminTitle')}</h2>
      <div className="admin-cards">
        <div>
          <h4>{t('adminUsers')}</h4>
          <p>{t('adminUsersText')}</p>
        </div>
        <div>
          <h4>{t('adminModeration')}</h4>
          <p>{t('adminModerationText')}</p>
        </div>
        <div>
          <h4>{t('adminEconomy')}</h4>
          <p>{t('adminEconomyText')}</p>
        </div>
      </div>
    </article>
  );
}
