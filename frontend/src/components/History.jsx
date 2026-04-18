import { useState, useEffect } from 'react';
import axios from 'axios';
import './History.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const emojis = {
  stone: '✊',
  paper: '✋',
  scissors: '✌️'
};

function History() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedGame, setExpandedGame] = useState(null);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/games`);
      setGames(response.data);
    } catch (error) {
      console.error('Error fetching games:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (gameId) => {
    setExpandedGame(expandedGame === gameId ? null : gameId);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="history-container">
        <div className="loading">Loading battle history...</div>
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <div className="history-container">
        <div className="empty-state">
          <h2>No Battles Yet</h2>
          <p>Play your first game to see history here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-container">
      <h2 className="history-title">Battle History</h2>
      <p className="history-subtitle">{games.length} epic battles fought</p>
      
      <div className="games-list">
        {games.map((game) => {
          const isExpanded = expandedGame === game._id;
          const winner = game.finalWinner === 'player1' ? game.player1 :
                        game.finalWinner === 'player2' ? game.player2 : null;
          
          return (
            <div key={game._id} className="game-card">
              <div className="game-summary" onClick={() => toggleExpand(game._id)}>
                <div className="game-players">
                  <span className="player">{game.player1}</span>
                  <span className="vs">vs</span>
                  <span className="player">{game.player2}</span>
                </div>
                
                <div className="game-score">
                  <span className={game.finalWinner === 'player1' ? 'winner-score' : ''}>
                    {game.player1Score}
                  </span>
                  <span className="dash">-</span>
                  <span className={game.finalWinner === 'player2' ? 'winner-score' : ''}>
                    {game.player2Score}
                  </span>
                </div>
                
                <div className="game-meta">
                  <span className="game-date">{formatDate(game.createdAt)}</span>
                  {game.finalWinner !== 'tie' && (
                    <span className="game-winner">👑 {winner}</span>
                  )}
                  {game.finalWinner === 'tie' && (
                    <span className="game-tie">🤝 Tie</span>
                  )}
                </div>
                
                <button className="expand-btn">
                  {isExpanded ? '▼' : '▶'}
                </button>
              </div>
              
              {isExpanded && (
                <div className="game-details">
                  <h4>Round by Round</h4>
                  <div className="rounds-grid">
                    {game.rounds.map((round) => (
                      <div key={round.roundNumber} className="detail-round">
                        <div className="round-header">
                          <span className="round-label">Round {round.roundNumber}</span>
                        </div>
                        <div className="round-battle">
                          <div className={`round-choice ${round.winner === 'player1' ? 'won' : ''}`}>
                            <span className="choice-emoji">{emojis[round.player1Choice]}</span>
                            <span className="choice-label">{round.player1Choice}</span>
                          </div>
                          <span className="versus">vs</span>
                          <div className={`round-choice ${round.winner === 'player2' ? 'won' : ''}`}>
                            <span className="choice-emoji">{emojis[round.player2Choice]}</span>
                            <span className="choice-label">{round.player2Choice}</span>
                          </div>
                        </div>
                        <div className="round-outcome">
                          {round.winner === 'tie' ? '🤝 Tie' :
                           round.winner === 'player1' ? `${game.player1} wins` :
                           `${game.player2} wins`}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default History;