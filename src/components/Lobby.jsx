export default function Lobby({ onCreateTable, t }) {
  return (
    <>
      <h2>{t('gamesTitle')}</h2>
      <p>{t('gamesIntro1')}</p>
      <p>{t('gamesIntro2')}</p>

      <p className="news">
        <span>🔥</span> <a href="#">{t('newsMobile')}</a>
      </p>
      <p className="donate">{t('donate')}</p>

      <div className="games-toolbar">
        <button className="green-btn" onClick={onCreateTable}>{t('createTable')}</button>
        <div className="filter-wrap">
          <label htmlFor="tableFilter">{t('filter')}</label>
          <select id="tableFilter" defaultValue="all">
            <option value="all">{t('filterAll')}</option>
            <option value="beginners">{t('filterBeginners')}</option>
            <option value="pro">{t('filterPro')}</option>
          </select>
        </div>
        <div className="online">{t('onlinePlayers')}</div>
      </div>

      <div className="game-grid">
        <div className="tables-box">
          <div className="table-header">
            <span>{t('teamA')}</span>
            <span>{t('teamB')}</span>
          </div>
          <div className="table-row">
            <div className="player-tags"><span>AAn</span><span>slov</span></div>
            <div className="score">3 : 5</div>
            <div className="player-tags"><span>Shurik777</span><span>Zhenya444</span></div>
          </div>
          <div className="table-row">
            <div className="player-tags"><span>Natalya37</span><span>nikolai346</span></div>
            <div className="score">7 : 6</div>
            <div className="player-tags"><span>Ijv121</span><span>Afina</span></div>
          </div>
          <div className="table-row">
            <div className="player-tags"><span>CTAC 57</span><span>COMRAD</span></div>
            <div className="score">12 : 9</div>
            <div className="player-tags"><span>TANKARD</span><span>Parus25</span></div>
          </div>
        </div>

        <aside className="messages-box">
          <h4>{t('messages')}</h4>
          <div className="msg"><b>10:31:59 - maxus</b><br />{t('msgRestart')}</div>
          <div className="msg"><b>10:44:12 - admin</b><br />{t('msgTournament')}</div>
        </aside>
      </div>
    </>
  );
}
