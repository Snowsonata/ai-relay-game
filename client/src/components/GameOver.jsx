export default function GameOver({ story }) {
  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Game Over — The Full Story</h2>
      <div style={{ background: '#f5f5f5', padding: 16, borderRadius: 8 }}>
        {story.map((entry, i) => (
          <p key={i}><strong>{entry.name}:</strong> {entry.text}</p>
        ))}
      </div>
      <button
        style={{ display: 'block', margin: '24px auto', padding: '10px 24px', fontSize: 16 }}
        onClick={() => window.location.reload()}
      >
        Play Again
      </button>
    </div>
  );
}
