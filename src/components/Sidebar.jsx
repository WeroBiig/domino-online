const MENU_KEYS = [
  { id: 'games', key: 'menuGames' },
  { id: 'rules', key: 'menuRules' },
  { id: 'settings', key: 'menuSettings' },
  { id: 'feedback', key: 'menuFeedback' },
  { id: 'profile', key: 'menuProfile' },
  { id: 'rating', key: 'menuRating' },
  { id: 'support', key: 'menuSupport' },
  { id: 'admin', key: 'menuAdmin' }
];

export default function Sidebar({ activeSection, onChangeSection, t }) {
  return (
    <aside className="sidebar">
      <nav className="menu" aria-label="Main menu">
        {MENU_KEYS.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onChangeSection(item.id)}
          >
            {t(item.key)}
          </button>
        ))}
      </nav>

      <div className="sidebar-links">
        <a href="#">{t('vkCommunity')}</a>
        <a href="#">{t('mobileVersion')}</a>
      </div>

      <section className="best-players">
        <h3>{t('bestPlayers')}</h3>
        <ol>
          <li>{t('best1')}</li>
          <li>{t('best2')}</li>
          <li>{t('best3')}</li>
        </ol>
      </section>
    </aside>
  );
}
