import { useState } from 'react';
import axios from 'axios';
import './Game.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const choices = ['stone', 'paper', 'scissors'];
const emojis = {
  stone: '✊',
  paper: '✋',
  scissors: '✌️'
};

function Game() {
  const [gameState, setGameState] = useState('setup'); // setup, playing, finished
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [gameId, setGameId] = useState(null);
  const [currentRound, setCurrentRound] = useState(1);
  const [player1Choice, setPlayer1Choice] = useState(null);
  const [player2Choice, setPlayer2Choice] = useState(null);
  const [roundResults, setRoundResults] = useState([]);
  const [scores, setScores] = useState({ player1: 0, player2: 0 });
  const [finalWinner, setFinalWinner] = useState(null);
  const [showChoices, setShowChoices] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const startGame = async () => {
    if (!player1Name.trim() || !player2Name.trim()) {
      alert('Please enter both player names!');
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/api/games`, {
        player1: player1Name,
        player2: player2Name
      });
      setGameId(response.data._id);
      setGameState('playing');
    } catch (error) {
      console.error('Error starting game:', error);
      alert('Failed to start game. Please try again.');
    }
  };

  const makeChoice = (player, choice) => {
    if (player === 1) {
      setPlayer1Choice(choice);
    } else {
      setPlayer2Choice(choice);
    }
  };

  const playRound = async () => {
    if (!player1Choice || !player2Choice) {
      alert('Both players must make a choice!');
      return;
    }

    setIsProcessing(true);
    setShowChoices(true);

    // Dramatic reveal delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const response = await axios.post(
        `${API_URL}/api/games/${gameId}/rounds`,
        {
          player1Choice,
          player2Choice
        }
      );

      const game = response.data;
      const latestRound = game.rounds[game.rounds.length - 1];
      
      setRoundResults(game.rounds);
      setScores({
        player1: game.player1Score,
        player2: game.player2Score
      });

      // Wait for animation
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (game.rounds.length === 6) {
        setFinalWinner(game.finalWinner);
        setGameState('finished');
      } else {
        setCurrentRound(currentRound + 1);
        setPlayer1Choice(null);
        setPlayer2Choice(null);
        setShowChoices(false);
      }
    } catch (error) {
      console.error('Error playing round:', error);
      alert('Failed to play round. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setPlayer1Name('');
    setPlayer2Name('');
    setGameId(null);
    setCurrentRound(1);
    setPlayer1Choice(null);
    setPlayer2Choice(null);
    setRoundResults([]);
    setScores({ player1: 0, player2: 0 });
    setFinalWinner(null);
    setShowChoices(false);
  };

  if (gameState === 'setup') {
    return (
      <div className="game-container">
        <div className="setup-card">
          <h2 className="setup-title">Enter the Arena</h2>
          <p className="setup-subtitle">6 rounds of epic battles await!</p>
          
          <div className="player-inputs">
            <div className="input-group">
              <label>Player 1</label>
              <input
                type="text"
                placeholder="Enter name"
                value={player1Name}
                onChange={(e) => setPlayer1Name(e.target.value)}
                maxLength={20}
              />
            </div>
            
            <div className="vs-divider">VS</div>
            
            <div className="input-group">
              <label>Player 2</label>
              <input
                type="text"
                placeholder="Enter name"
                value={player2Name}
                onChange={(e) => setPlayer2Name(e.target.value)}
                maxLength={20}
              />
            </div>
          </div>
          
          <button className="start-button" onClick={startGame}>
            Start Battle
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    const winner = finalWinner === 'player1' ? player1Name :
                   finalWinner === 'player2' ? player2Name : null;
    
    return (
      <div className="game-container">
        <div className="results-card">
          <h2 className="results-title">Battle Complete!</h2>
          
          <div className="final-score">
            <div className="player-final">
              <span className="player-name">{player1Name}</span>
              <span className="player-score">{scores.player1}</span>
            </div>
            <div className="score-divider">-</div>
            <div className="player-final">
              <span className="player-score">{scores.player2}</span>
              <span className="player-name">{player2Name}</span>
            </div>
          </div>
          
          <div className="winner-announcement">
            {finalWinner === 'tie' ? (
              <h3 className="tie-message">It's a Tie! 🤝</h3>
            ) : (
              <h3 className="winner-message">
                👑 {winner} Wins! 👑
              </h3>
            )}
          </div>
          
          <div className="round-history">
            <h4>Round History</h4>
            {roundResults.map((round) => (
              <div key={round.roundNumber} className="history-round">
                <span className="round-num">Round {round.roundNumber}</span>
                <div className="round-choices">
                  <span className={round.winner === 'player1' ? 'winner' : ''}>
                    {emojis[round.player1Choice]}
                  </span>
                  <span className="vs-small">vs</span>
                  <span className={round.winner === 'player2' ? 'winner' : ''}>
                    {emojis[round.player2Choice]}
                  </span>
                </div>
                <span className="round-result">
                  {round.winner === 'tie' ? 'Tie' :
                   round.winner === 'player1' ? player1Name : player2Name}
                </span>
              </div>
            ))}
          </div>
          
          <button className="play-again-button" onClick={resetGame}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div className="game-header">
        <div className="round-info">
          <h2>Round {currentRound} of 6</h2>
          <div className="score-display">
            <span className="score-item">{player1Name}: {scores.player1}</span>
            <span className="score-divider">|</span>
            <span className="score-item">{player2Name}: {scores.player2}</span>
          </div>
        </div>
      </div>

      <div className="battle-arena">
        <div className="player-section">
          <h3 className="player-title">{player1Name}</h3>
          {showChoices ? (
            <div className="choice-reveal">
              <span className="choice-emoji animate-reveal">
                {emojis[player1Choice]}
              </span>
            </div>
          ) : (
            <div className="choice-buttons">
              {choices.map((choice) => (
                <button
                  key={choice}
                  className={`choice-btn ${player1Choice === choice ? 'selected' : ''}`}
                  onClick={() => makeChoice(1, choice)}
                  disabled={isProcessing}
                >
                  {emojis[choice]}
                  <span>{choice}</span>
                </button>
              ))}
            </div>
          )}
          {player1Choice && !showChoices && (
            <p className="choice-locked">✓ Choice Locked</p>
          )}
        </div>

        <div className="vs-section">
          <div className="vs-circle">VS</div>
        </div>

        <div className="player-section">
          <h3 className="player-title">{player2Name}</h3>
          {showChoices ? (
            <div className="choice-reveal">
              <span className="choice-emoji animate-reveal">
                {emojis[player2Choice]}
              </span>
            </div>
          ) : (
            <div className="choice-buttons">
              {choices.map((choice) => (
                <button
                  key={choice}
                  className={`choice-btn ${player2Choice === choice ? 'selected' : ''}`}
                  onClick={() => makeChoice(2, choice)}
                  disabled={isProcessing}
                >
                  {emojis[choice]}
                  <span>{choice}</span>
                </button>
              ))}
            </div>
          )}
          {player2Choice && !showChoices && (
            <p className="choice-locked">✓ Choice Locked</p>
          )}
        </div>
      </div>

      <div className="action-section">
        <button
          className="fight-button"
          onClick={playRound}
          disabled={!player1Choice || !player2Choice || isProcessing}
        >
          {isProcessing ? 'Fighting...' : 'Fight!'}
        </button>
      </div>

      {roundResults.length > 0 && (
        <div className="recent-rounds">
          <h4>Recent Rounds</h4>
          <div className="rounds-list">
            {roundResults.slice(-3).map((round) => (
              <div key={round.roundNumber} className="mini-round">
                <span>R{round.roundNumber}</span>
                <span>{emojis[round.player1Choice]} vs {emojis[round.player2Choice]}</span>
                <span className="mini-winner">
                  {round.winner === 'tie' ? '🤝' :
                   round.winner === 'player1' ? '👈' : '👉'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Game;