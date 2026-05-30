const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: CLIENT_ORIGIN, methods: ['GET', 'POST'] },
});

// Game state
const rooms = {};

function createRoom(roomId) {
  return {
    id: roomId,
    players: [],
    story: [],
    currentTurn: 0,
    phase: 'waiting', // waiting | playing | finished
  };
}

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('join_room', ({ roomId, playerName }) => {
    if (!rooms[roomId]) rooms[roomId] = createRoom(roomId);
    const room = rooms[roomId];

    if (room.phase !== 'waiting') {
      socket.emit('error', { message: 'Game already in progress.' });
      return;
    }

    room.players.push({ id: socket.id, name: playerName });
    socket.join(roomId);
    socket.data.roomId = roomId;

    io.to(roomId).emit('room_update', room);
    console.log(`${playerName} joined room ${roomId}`);
  });

  socket.on('start_game', ({ roomId }) => {
    const room = rooms[roomId];
    if (!room || room.players.length < 2) {
      socket.emit('error', { message: 'Need at least 2 players to start.' });
      return;
    }
    room.phase = 'playing';
    io.to(roomId).emit('game_started', room);
    io.to(roomId).emit('your_turn', { playerId: room.players[0].id });
  });

  socket.on('submit_turn', ({ roomId, text }) => {
    const room = rooms[roomId];
    if (!room || room.phase !== 'playing') return;

    const currentPlayer = room.players[room.currentTurn % room.players.length];
    if (currentPlayer.id !== socket.id) {
      socket.emit('error', { message: 'Not your turn.' });
      return;
    }

    room.story.push({ playerId: socket.id, name: currentPlayer.name, text });
    room.currentTurn++;

    io.to(roomId).emit('story_update', room.story);

    if (room.currentTurn >= room.players.length * 3) {
      room.phase = 'finished';
      io.to(roomId).emit('game_over', { story: room.story });
    } else {
      const next = room.players[room.currentTurn % room.players.length];
      io.to(roomId).emit('your_turn', { playerId: next.id });
    }
  });

  socket.on('disconnect', () => {
    const roomId = socket.data.roomId;
    if (roomId && rooms[roomId]) {
      rooms[roomId].players = rooms[roomId].players.filter((p) => p.id !== socket.id);
      if (rooms[roomId].players.length === 0) delete rooms[roomId];
      else io.to(roomId).emit('room_update', rooms[roomId]);
    }
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
