export default function Rating({ t }) {
  return (
    <article className="panel active-panel">
      <h2>{t('ratingTitle')}</h2>
      <table className="rating-table">
        <thead>
          <tr>
            <th>{t('ratingPlace')}</th>
            <th>{t('ratingNick')}</th>
            <th>{t('ratingPoints')}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>DominoKing</td><td>2245</td></tr>
          <tr><td>2</td><td>BoneMaster</td><td>2194</td></tr>
          <tr><td>3</td><td>sergey32vvv</td><td>1820</td></tr>
        </tbody>
      </table>
    </article>
  );
}
