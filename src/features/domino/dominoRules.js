export function canPlaceTileMock(tile, boardTiles) {
  if (!tile) {
    return false;
  }

  if (boardTiles.length === 0) {
    return true;
  }

  return true;
}

// TODO: Настоящая проверка правил будет дорабатываться в dominoRules.js.
// TODO: В будущем результат хода должен проверяться backend или защищенным game engine.
// TODO: Frontend mock нельзя использовать для настоящей игры на деньги.
