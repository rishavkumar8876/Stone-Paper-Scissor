import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Game from './components/Game';
import History from './components/History';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1 className="logo">
              <span className="rock">✊</span>
              <span className="paper">✋</span>
              <span className="scissors">✌️</span>
              <span className="title">Battle Arena</span>
            </h1>
            <nav className="nav">
              <Link to="/" className="nav-link">Play Game</Link>
              <Link to="/history" className="nav-link">History</Link>
            </nav>
          </div>
        </header>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Game />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
        
        <footer className="footer">
          <p>Built with React + Express + MongoDB</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
