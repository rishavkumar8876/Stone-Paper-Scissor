const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  roundNumber: {
    type: Number,
    required: true
  },
  player1Choice: {
    type: String,
    enum: ['stone', 'paper', 'scissors'],
    required: true
  },
  player2Choice: {
    type: String,
    enum: ['stone', 'paper', 'scissors'],
    required: true
  },
  winner: {
    type: String,
    enum: ['player1', 'player2', 'tie'],
    required: true
  }
});

const gameSchema = new mongoose.Schema({
  player1: {
    type: String,
    required: true,
    trim: true
  },
  player2: {
    type: String,
    required: true,
    trim: true
  },
  rounds: [roundSchema],
  player1Score: {
    type: Number,
    default: 0
  },
  player2Score: {
    type: Number,
    default: 0
  },
  finalWinner: {
    type: String,
    enum: ['player1', 'player2', 'tie'],
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Game', gameSchema);
