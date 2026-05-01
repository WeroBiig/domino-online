import { useState } from 'react';
import Lobby from '../components/Lobby';
import GameRoom from '../components/GameRoom';

export default function GamesPage({ t }) {
  const [isRoomOpen, setIsRoomOpen] = useState(false);

  return (
    <article className="panel active-panel">
      {!isRoomOpen ? (
        <Lobby onCreateTable={() => setIsRoomOpen(true)} t={t} />
      ) : (
        <GameRoom onClose={() => setIsRoomOpen(false)} t={t} />
      )}
    </article>
  );
}
