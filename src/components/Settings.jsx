export default function Settings({ t }) {
  return (
    <article className="panel active-panel">
      <h2>{t('settingsTitle')}</h2>
      <div className="card-form">
        <label>{t('setTheme')}</label>
        <select>
          <option>{t('setClassic')}</option>
          <option>{t('setContrast')}</option>
        </select>
        <label>{t('setSound')}</label>
        <input type="checkbox" defaultChecked />
        <label>{t('setHints')}</label>
        <input type="checkbox" defaultChecked />
      </div>
    </article>
  );
}
