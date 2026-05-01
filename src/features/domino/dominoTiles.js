export function createDominoSet() {
  const tiles = [];
  let idCounter = 1;

  for (let left = 0; left <= 6; left += 1) {
    for (let right = left; right <= 6; right += 1) {
      tiles.push({
        id: `tile-${idCounter}`,
        left,
        right
      });
      idCounter += 1;
    }
  }

  return tiles;
}

export function shuffleTiles(inputTiles) {
  const deck = [...inputTiles];

  for (let i = deck.length - 1; i > 0; i -= 1) {
    const swapIndex = Math.floor(Math.random() * (i + 1));
    const temp = deck[i];
    deck[i] = deck[swapIndex];
    deck[swapIndex] = temp;
  }

  return deck;
}
