import DominoTile from './DominoTile';

export default function PlayerHand({ tiles, onPlayTile, t }) {
  return (
    <section className="ph-wrap">
      <div className="ph-title">{t('phTitle')}</div>
      <div className="ph-list">
        {tiles.map((tile) => (
          <DominoTile key={tile.id} tile={tile} onClick={onPlayTile} />
        ))}
      </div>
    </section>
  );
}
