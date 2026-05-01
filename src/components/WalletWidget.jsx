export default function WalletWidget({ t, amount = 1250 }) {
  return (
    <div className="wallet">
      <h3>{t('walletTitle')}</h3>
      <p>
        <span>{t('walletBalance')}</span> <strong>{amount.toLocaleString('ru-RU')}</strong> <span>{t('coins')}</span>
      </p>
      <button className="green-btn">{t('walletTopup')}</button>
    </div>
  );
}
