import { useState, useEffect } from 'react';
import { socket } from './socket';
import Lobby from './components/Lobby';
import Game from './components/Game';
import GameOver from './components/GameOver';

function App() {
  const [phase, setPhase] = useState('lobby'); // lobby | playing | finished
  const [room, setRoom] = useState(null);
  const [story, setStory] = useState([]);
  const [isMyTurn, setIsMyTurn] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    socket.on('room_update', (r) => setRoom(r));
    socket.on('game_started', (r) => { setRoom(r); setPhase('playing'); });
    socket.on('your_turn', ({ playerId }) => setIsMyTurn(playerId === socket.id));
    socket.on('story_update', (s) => setStory(s));
    socket.on('game_over', ({ story: s }) => { setStory(s); setPhase('finished'); });
    socket.on('error', ({ message }) => setError(message));

    return () => socket.removeAllListeners();
  }, []);

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <h1 style={{ textAlign: 'center' }}>🤖 AI Relay Game</h1>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      {phase === 'lobby' && <Lobby onJoined={(r) => setRoom(r)} />}
      {phase === 'playing' && <Game room={room} story={story} isMyTurn={isMyTurn} />}
      {phase === 'finished' && <GameOver story={story} />}
    </div>
  );
}

export default App;
