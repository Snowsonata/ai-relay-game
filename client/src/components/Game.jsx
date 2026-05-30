import { useState } from 'react';
import { socket } from '../socket';

export default function Game({ room, story, isMyTurn }) {
  const [text, setText] = useState('');

  function submitTurn() {
    if (!text.trim()) return;
    socket.emit('submit_turn', { roomId: room?.id, text: text.trim() });
    setText('');
  }

  return (
    <div>
      <h2>Story so far</h2>
      <div style={{ background: '#f5f5f5', padding: 16, borderRadius: 8, minHeight: 120, marginBottom: 16 }}>
        {story.length === 0 && <em>The story begins when someone takes their turn...</em>}
        {story.map((entry, i) => (
          <p key={i}><strong>{entry.name}:</strong> {entry.text}</p>
        ))}
      </div>

      {isMyTurn ? (
        <div style={{ display: 'flex', gap: 8 }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Continue the story..."
            rows={3}
            style={{ flex: 1, padding: 8, fontSize: 15 }}
          />
          <button onClick={submitTurn} style={{ padding: '0 16px' }}>Submit</button>
        </div>
      ) : (
        <p style={{ color: '#888', textAlign: 'center' }}>Waiting for another player's turn...</p>
      )}
    </div>
  );
}
