# AI Relay Game

A real-time multiplayer collaborative storytelling game. Players take turns adding sentences to build a shared story together.

## Stack

- **Frontend**: React + Vite, Socket.io-client
- **Backend**: Node.js, Express, Socket.io

## Getting Started

### 1. Start the server

```bash
cd server
npm install
npm run dev
```

### 2. Start the client

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in two browser tabs. Create a room in one tab and join with the same Room ID in the other.

## How to Play

1. Enter your name and a Room ID, then click **Join Room**.
2. Share the Room ID with friends (or open another tab).
3. The host clicks **Start Game** once at least 2 players have joined.
4. Players take turns adding a sentence to a shared story.
5. After each player has contributed 3 turns, the full story is revealed.

## Project Structure

```
ai-relay-game/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── Lobby.jsx
│       │   ├── Game.jsx
│       │   └── GameOver.jsx
│       ├── socket.js
│       └── App.jsx
└── server/          # Node.js + Socket.io backend
    └── src/
        └── index.js
```
