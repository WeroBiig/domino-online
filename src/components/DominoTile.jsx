export default function DominoTile({ tile, onClick, disabled }) {
  return (
    <button
      type="button"
      className="domino-tile"
      onClick={() => onClick(tile.id)}
      disabled={disabled}
      title={`${tile.left}-${tile.right}`}
    >
      <span className="domino-half">{tile.left}</span>
      <span className="domino-divider" aria-hidden="true"></span>
      <span className="domino-half">{tile.right}</span>
    </button>
  );
}
