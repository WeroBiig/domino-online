export default function Feedback({ t }) {
  return (
    <article className="panel active-panel">
      <h2>{t('feedbackTitle')}</h2>
      <div className="card-form">
        <label>{t('feedbackNick')}</label>
        <input type="text" placeholder="player123" />
        <label>{t('feedbackTime')}</label>
        <input type="text" placeholder="21:34" />
        <label>{t('feedbackMsg')}</label>
        <textarea rows="5" placeholder="..." />
        <button className="green-btn">{t('feedbackSend')}</button>
      </div>
    </article>
  );
}
