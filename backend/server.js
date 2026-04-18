const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Game = require('./models/Game');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rps-game';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Helper function to determine round winner
const determineWinner = (choice1, choice2) => {
  if (choice1 === choice2) return 'tie';
  
  const winConditions = {
    stone: 'scissors',
    scissors: 'paper',
    paper: 'stone'
  };
  
  return winConditions[choice1] === choice2 ? 'player1' : 'player2';
};

// Routes

// Create new game
app.post('/api/games', async (req, res) => {
  try {
    const { player1, player2 } = req.body;
    
    if (!player1 || !player2) {
      return res.status(400).json({ error: 'Both player names are required' });
    }
    
    const game = new Game({ player1, player2, rounds: [] });
    await game.save();
    
    res.status(201).json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add round to game
app.post('/api/games/:id/rounds', async (req, res) => {
  try {
    const { player1Choice, player2Choice } = req.body;
    const game = await Game.findById(req.params.id);
    
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    if (game.rounds.length >= 6) {
      return res.status(400).json({ error: 'Game already has 6 rounds' });
    }
    
    const roundNumber = game.rounds.length + 1;
    const winner = determineWinner(player1Choice, player2Choice);
    
    game.rounds.push({
      roundNumber,
      player1Choice,
      player2Choice,
      winner
    });
    
    // Update scores
    if (winner === 'player1') game.player1Score++;
    if (winner === 'player2') game.player2Score++;
    
    // Check if game is complete
    if (game.rounds.length === 6) {
      if (game.player1Score > game.player2Score) {
        game.finalWinner = 'player1';
      } else if (game.player2Score > game.player1Score) {
        game.finalWinner = 'player2';
      } else {
        game.finalWinner = 'tie';
      }
    }
    
    await game.save();
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single game
app.get('/api/games/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all games (history)
app.get('/api/games', async (req, res) => {
  try {
    const games = await Game.find()
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
