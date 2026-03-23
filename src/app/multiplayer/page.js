'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function MultiplayerPage() {
  const [searching, setSearching] = useState(false);
  const [matchFound, setMatchFound] = useState(false);
  const [opponent, setOpponent] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [oppScore, setOppScore] = useState(0);

  const startSearch = () => {
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      setMatchFound(true);
      setOpponent({ name: 'CyberCoder_99', level: 12, avatar: 'CC' });
    }, 3000);
  };

  const startGame = () => {
    setMatchFound(false);
    setGameStarted(true);
    setTimeLeft(30);
  };

  useEffect(() => {
    let timer;
    if (gameStarted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        // Simulate opponent scoring
        if (Math.random() > 0.7) setOppScore((s) => s + 10);
      }, 1000);
    } else if (timeLeft === 0) {
      setGameStarted(false);
    }
    return () => clearInterval(timer);
  }, [gameStarted, timeLeft]);

  const handleAction = () => {
    if (gameStarted) {
      setScore((s) => s + 15);
    }
  };

  return (
    <div className="page-section active">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Multiplayer Arena</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Battle with coders around the world in real-time.</p>
      </header>

      {!searching && !matchFound && !gameStarted && (
        <div className="glass-card lobby-card">
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>⚔️</div>
          <h2>Ready for a Challenge?</h2>
          <p style={{ margin: '20px 0 32px', color: 'var(--text-secondary)' }}>
            Join the queue to find a worthy opponent.
          </p>
          <button className="btn btn-primary" onClick={startSearch}>
            <i className="fa-solid fa-bolt"></i> Find Match
          </button>
        </div>
      )}

      {searching && (
        <div className="glass-card lobby-card">
          <div className="waiting-animation"></div>
          <h2>Searching for Opponent...</h2>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Estimated wait: 5 seconds</p>
          <button className="btn btn-secondary" style={{ marginTop: '32px' }} onClick={() => setSearching(false)}>
            Cancel Search
          </button>
        </div>
      )}

      {matchFound && (
        <div className="glass-card lobby-card">
          <div className="grid-cols-2" style={{ alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ textAlign: 'right' }}>
              <div className="avatar" style={{ marginLeft: 'auto', marginBottom: '12px', width: '60px', height: '60px', fontSize: '1.5rem' }}>YOU</div>
              <h3>Player One</h3>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div className="avatar" style={{ marginRight: 'auto', marginBottom: '12px', width: '60px', height: '60px', fontSize: '1.5rem', background: 'var(--accent)' }}>
                {opponent.avatar}
              </div>
              <h3>{opponent.name}</h3>
            </div>
          </div>
          <h2 style={{ color: 'var(--success)', marginBottom: '32px' }}>MATCH FOUND!</h2>
          <button className="btn btn-primary" onClick={startGame}>
            START BATTLE
          </button>
        </div>
      )}

      {gameStarted && (
        <div className="glass-card">
          <div className="grid-cols-3" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>YOUR SCORE</p>
              <h2 style={{ fontSize: '3rem', color: 'var(--primary)' }}>{score}</h2>
            </div>
            <div>
              <p style={{ color: 'var(--error)', fontWeight: 'bold' }}>TIME LEFT</p>
              <h2 style={{ fontSize: '3rem' }}>{timeLeft}s</h2>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>OPPONENT</p>
              <h2 style={{ fontSize: '3rem', color: 'var(--accent)' }}>{oppScore}</h2>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '40px', borderRadius: '12px', textAlign: 'center', border: '1px dashed var(--border)' }}>
             <h3 style={{ marginBottom: '20px' }}>Quick! Type the missing keyword:</h3>
             <code style={{ fontSize: '1.2rem', display: 'block', margin: '20px 0' }}>
                ___ myFunc() &#11232; console.log("Hello"); &#11233;
             </code>
             <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={handleAction}>function</button>
                <button className="btn btn-secondary" onClick={handleAction}>const</button>
                <button className="btn btn-secondary" onClick={handleAction}>let</button>
             </div>
          </div>
        </div>
      )}

      {!gameStarted && timeLeft === 0 && (
        <div className="glass-card lobby-card">
          <h2 style={{ color: score > oppScore ? 'var(--success)' : 'var(--error)' }}>
            {score > oppScore ? 'YOU WIN!' : 'DEFEAT'}
          </h2>
          <div className="grid-cols-2" style={{ margin: '32px 0' }}>
             <div>
               <p>Your Score</p>
               <h3>{score}</h3>
             </div>
             <div>
               <p>Opponent Score</p>
               <h3>{oppScore}</h3>
             </div>
          </div>
          <button className="btn btn-primary" onClick={() => { setTimeLeft(30); setScore(0); setOppScore(0); }}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
