export default function PlayersPanel({ players, currentPlayerId, t }) {
  return (
    <aside className="pp-wrap">
      <div className="pp-title">{t('ppTitle')}</div>
      <ul className="pp-list">
        {players.map((player) => (
          <li key={player.id} className={player.id === currentPlayerId ? 'pp-item active' : 'pp-item'}>
            <span className="pp-avatar">{player.avatar}</span>
            <span className="pp-name">{player.name}</span>
            <span className="pp-count">{player.hand.length}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
