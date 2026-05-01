import { useMemo, useState } from 'react';
import { createMockGameState, playTileMock } from '../features/domino/dominoEngine';
import GameBoard from './GameBoard';
import PlayerHand from './PlayerHand';
import GameStatusBar from './GameStatusBar';

const ranks = [
  { pos: 56, avatar: '🐰', name: 'Matth***', score: 2 },
  { pos: 57, avatar: '🐮', name: 'Ivan***', score: 2 },
  { pos: 58, avatar: '🦄', name: 'Roman', score: 2 },
  { pos: 59, avatar: '🐹', name: 'Zhanna', score: 2 },
  { pos: 60, avatar: '🎲', name: 'sergey32vvv', score: 2, me: true },
  { pos: 61, avatar: '🐼', name: 'Veron***', score: 1 }
];

export default function GameRoom({ onClose, t }) {
  const [playersCount, setPlayersCount] = useState(2);
  const [roomMode, setRoomMode] = useState('lobbyRoom');
  const [gameState, setGameState] = useState(null);

  const currentPlayer = useMemo(() => {
    if (!gameState) {
      return null;
    }

    return gameState.players.find((player) => player.id === gameState.currentPlayerId) || null;
  }, [gameState]);

  const handleStartGame = () => {
    setGameState(createMockGameState(playersCount));
    setRoomMode('gameBoard');
  };

  const handlePlayTile = (tileId) => {
    setGameState((prev) => playTileMock(prev, tileId));
  };

  const handleBackToMainRoom = () => {
    setRoomMode('lobbyRoom');
    setGameState(null);
  };

  return (
    <div className="game-room open">
      <div className="gr-header">
        <button className="gr-leave-btn" onClick={onClose}>{t('grLeave')}</button>
        <div className="gr-self">
          <div className="gr-self-avatar">
            <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="60" height="60" rx="10" fill="#e8773a" />
              <circle cx="15" cy="15" r="6" fill="#111" />
              <circle cx="30" cy="15" r="6" fill="#111" />
              <circle cx="45" cy="15" r="6" fill="#111" />
              <circle cx="15" cy="30" r="6" fill="#111" />
              <circle cx="45" cy="30" r="6" fill="#111" />
              <circle cx="15" cy="45" r="6" fill="#111" />
              <circle cx="30" cy="45" r="6" fill="#111" />
              <circle cx="45" cy="45" r="6" fill="#111" />
            </svg>
          </div>
          <span className="gr-self-name">sergey32vvv</span>
        </div>
      </div>

      {roomMode === 'lobbyRoom' ? (
        <>
          <div className="gr-body">
            <div className="gr-rank-panel">
              <div className="gr-rank-title">{t('grRankTitle')}</div>
              <div className="gr-rank-cols">
                <span>{t('grRankRating')}</span>
                <span>{t('grRankCategory')}</span>
                <span>{t('grRankWins')}</span>
              </div>
              <ul className="gr-rank-list" id="grRankList">
                {ranks.map((row) => (
                  <li key={row.pos} className={row.me ? 'gr-rank-me' : ''}>
                    <span className="gr-rank-pos">{row.pos}</span>
                    <span className="gr-rank-avatar">{row.avatar}</span>
                    <span className="gr-rank-name">{row.name}</span>
                    <span className="gr-rank-badge">🥉</span>
                    <span className="gr-rank-cat">{t('rankNovice')}</span>
                    <span className="gr-rank-score">{row.score}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gr-center">
              <div className="gr-rank-badge-big">
                <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="gr-badge-svg">
                  <polygon points="60,4 80,20 104,20 116,42 108,66 90,80 60,116 30,80 12,66 4,42 16,20 40,20" fill="#b07840" stroke="#7a4f20" strokeWidth="3" />
                  <polygon points="60,14 76,26 96,26 106,46 99,66 84,78 60,106 36,78 21,66 14,46 24,26 44,26" fill="#c8965a" stroke="#9a6530" strokeWidth="2" />
                  <polygon points="60,35 68,55 90,55 73,67 80,88 60,75 40,88 47,67 30,55 52,55" fill="#e8b878" stroke="#b07840" strokeWidth="2" />
                  <circle cx="60" cy="56" r="18" fill="#d4a060" stroke="#9a6530" strokeWidth="2" />
                </svg>
                <div className="gr-rank-name-big">{t('rankNovice')}</div>
              </div>
              <button className="gr-shop-btn">
                <span className="gr-shop-icon">💎</span>
                <span>{t('grShopLabel')}</span>
              </button>
            </div>
          </div>

          <div className="gr-footer">
            <div className="gr-modes">
              <button className={`gr-mode ${playersCount === 2 ? 'active' : ''}`} onClick={() => setPlayersCount(2)}>
                <span className="gr-mode-icon">🁣</span>
                <span>{t('mode2p')}</span>
              </button>
              <button className={`gr-mode ${playersCount === 3 ? 'active' : ''}`} onClick={() => setPlayersCount(3)}>
                <span className="gr-mode-icon">🁣</span>
                <span>{t('mode3p')}</span>
              </button>
              <button className={`gr-mode ${playersCount === 4 ? 'active' : ''}`} onClick={() => setPlayersCount(4)}>
                <span className="gr-mode-icon">🁣</span>
                <span>{t('mode4p')}</span>
              </button>
            </div>
            <button className="gr-start-btn" onClick={handleStartGame}>{t('grStart')}</button>
          </div>
        </>
      ) : (
        <div className="gm-layout">
          <div className="gm-main">
            <GameStatusBar
              currentPlayerName={currentPlayer?.name || '-'}
              stockCount={gameState?.stock?.length || 0}
              t={t}
            />
            <GameBoard boardTiles={gameState?.boardTiles || []} t={t} />
            <PlayerHand tiles={currentPlayer?.hand || []} onPlayTile={handlePlayTile} t={t} />
            <div className="gm-back-wrap">
              <button type="button" className="gr-back-main-btn" onClick={handleBackToMainRoom}>{t('grBackMain')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
