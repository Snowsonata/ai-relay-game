import { useState } from 'react';
import { socket } from '../socket';

export default function Lobby({ onJoined }) {
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [joined, setJoined] = useState(false);
  const [room, setRoom] = useState(null);

  function join() {
    if (!name.trim() || !roomId.trim()) return;
    socket.connect();
    socket.emit('join_room', { roomId: roomId.trim(), playerName: name.trim() });
    socket.on('room_update', (r) => { setRoom(r); setJoined(true); onJoined(r); });
  }

  function startGame() {
    socket.emit('start_game', { roomId: roomId.trim() });
  }

  if (joined && room) {
    return (
      <div>
        <h2>Room: {room.id}</h2>
        <p>Players ({room.players.length}):</p>
        <ul>{room.players.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
        {room.players[0]?.id === socket.id && (
          <button onClick={startGame} disabled={room.players.length < 2}>
            {room.players.length < 2 ? 'Waiting for players...' : 'Start Game'}
          </button>
        )}
        {room.players[0]?.id !== socket.id && <p>Waiting for host to start...</p>}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320, margin: '0 auto' }}>
      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: 8, fontSize: 16 }}
      />
      <input
        placeholder="Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
        style={{ padding: 8, fontSize: 16 }}
      />
      <button onClick={join} style={{ padding: 10, fontSize: 16 }}>Join Room</button>
    </div>
  );
}
