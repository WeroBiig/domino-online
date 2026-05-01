import DominoTile from './DominoTile';

export default function GameBoard({ boardTiles, t }) {
  return (
    <section className="gb-wrap">
      <div className="gb-title">{t('gbTitle')}</div>
      {boardTiles.length === 0 ? (
        <div className="gb-empty">{t('gbEmpty')}</div>
      ) : (
        <div className="gb-tiles">
          {boardTiles.map((tile) => (
            <DominoTile key={tile.id} tile={tile} onClick={() => {}} disabled />
          ))}
        </div>
      )}
    </section>
  );
}
