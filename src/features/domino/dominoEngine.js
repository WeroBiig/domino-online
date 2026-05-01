import { getMockChatMessages, getMockPlayerTemplates } from './dominoMockData';
import { canPlaceTileMock } from './dominoRules';
import { createDominoSet, shuffleTiles } from './dominoTiles';

function getHandSize(playersCount) {
  if (playersCount === 2) {
    return 7;
  }

  if (playersCount === 3) {
    return 6;
  }

  return 5;
}

export function createMockGameState(playersCount) {
  const templates = getMockPlayerTemplates().slice(0, playersCount);
  const handSize = getHandSize(playersCount);
  const deck = shuffleTiles(createDominoSet());

  const players = templates.map((player, index) => {
    const hand = deck.slice(index * handSize, index * handSize + handSize);

    return {
      ...player,
      hand,
      isCurrent: index === 0
    };
  });

  const stock = deck.slice(playersCount * handSize);

  return {
    players,
    boardTiles: [],
    stock,
    currentPlayerId: players[0]?.id || null,
    chatMessages: getMockChatMessages()
  };
}

export function playTileMock(state, tileId) {
  if (!state || !state.currentPlayerId) {
    return state;
  }

  const currentPlayer = state.players.find((player) => player.id === state.currentPlayerId);

  if (!currentPlayer) {
    return state;
  }

  const tileToPlay = currentPlayer.hand.find((tile) => tile.id === tileId);

  if (!canPlaceTileMock(tileToPlay, state.boardTiles)) {
    return state;
  }

  const updatedPlayers = state.players.map((player) => {
    if (player.id !== state.currentPlayerId) {
      return player;
    }

    return {
      ...player,
      hand: player.hand.filter((tile) => tile.id !== tileId)
    };
  });

  return {
    ...state,
    players: updatedPlayers,
    boardTiles: [...state.boardTiles, tileToPlay]
  };
}
