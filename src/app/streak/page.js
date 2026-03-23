'use client';

import { useState, useEffect } from 'react';

export default function StreakPage() {
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    // Load streak from local storage or mock API
    const storedStreak = localStorage.getItem('cq_streak') || 7;
    setStreak(parseInt(storedStreak));
    
    // Mock history
    setHistory([
      { date: 'Mar 23', active: true },
      { date: 'Mar 22', active: true },
      { date: 'Mar 21', active: true },
      { date: 'Mar 20', active: true },
      { date: 'Mar 19', active: true },
      { date: 'Mar 18', active: true },
      { date: 'Mar 17', active: true },
    ]);
  }, []);

  const handleClaim = () => {
    setClaiming(true);
    setTimeout(() => {
      setClaiming(false);
      setStreak((s) => s + 1);
      localStorage.setItem('cq_streak', streak + 1);
    }, 1500);
  };

  return (
    <div className="page-section active">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Your Daily Streak</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Keep up the momentum and earn exclusive rewards.</p>
      </header>

      <div className="glass-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div className="streak-counter">
          {streak}
        </div>
        <div className="streak-label">Day {streak > 1 ? 'Streak' : 'Start'}</div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', margin: '40px 0' }}>
          {history.map((day, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: day.active ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: day.active ? 'none' : '1px solid var(--border)',
                marginBottom: '8px',
                boxShadow: day.active ? '0 0 15px var(--primary-glow)' : 'none'
              }}>
                {day.active ? <i className="fa-solid fa-check" style={{ color: 'white' }}></i> : ''}
              </div>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{day.date}</span>
            </div>
          ))}
        </div>

        <button 
          className="btn btn-primary" 
          disabled={claiming} 
          onClick={handleClaim}
          style={{ padding: '16px 40px', fontSize: '1.1rem' }}
        >
          {claiming ? 'Claiming...' : 'Claim Daily Reward'}
        </button>
      </div>

      <div className="grid-cols-2" style={{ marginTop: '32px' }}>
        <div className="glass-card">
          <h3>Streak Rewards</h3>
          <ul style={{ marginTop: '20px' }}>
            <li style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="tag tag-orange">7 Days</span>
              <span>Double XP for 1 hour</span>
            </li>
            <li style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="tag tag-orange">15 Days</span>
              <span>Exclusive "Fire Coder" Badge</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="tag tag-orange">30 Days</span>
              <span>Premium Dark Theme Unlocked</span>
            </li>
          </ul>
        </div>
        <div className="glass-card">
          <h3>Why maintain a streak?</h3>
          <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
            Consistent practice is the key to mastering any language. Maintaining a streak helps your brain build long-term memory and muscle-memory for syntax.
          </p>
          <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(0,210,255,0.05)', borderRadius: '12px', border: '1px solid var(--secondary)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>
              <i className="fa-solid fa-info-circle"></i> Tip: Practice at least 15 minutes a day to keep your streak alive!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
