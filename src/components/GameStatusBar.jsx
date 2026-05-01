export default function GameStatusBar({ currentPlayerName, stockCount, t }) {
  return (
    <div className="gs-wrap">
      <span>{t('gsTurn')} {currentPlayerName}</span>
      <span>{t('gsStock')} {stockCount}</span>
    </div>
  );
}
