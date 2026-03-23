'use client';

import { useState, useEffect } from 'react';

export default function LeaderboardPage() {
  const [board, setBoard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBoard() {
      try {
        const res = await fetch('/api/leaderboard?limit=10');
        const data = await res.json();
        setBoard(data.leaderboard);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchBoard();
  }, []);

  return (
    <section className="page-section active">
      <h1 className="section-title">Global Rankings</h1>
      <p className="section-subtitle">Compete with coders worldwide. Solve more challenges to climb higher!</p>

      {loading ? (
        <div className="glass-card">Loading rankings...</div>
      ) : (
        <div className="glass-card leaderboard-card" style={{ padding: '0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--orange-50)', textAlign: 'left' }}>
                <th style={{ padding: '16px' }}>Rank</th>
                <th style={{ padding: '16px' }}>Coder</th>
                <th style={{ padding: '16px' }}>Level</th>
                <th style={{ padding: '16px' }}>Total XP</th>
              </tr>
            </thead>
            <tbody>
              {board.map((player, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '16px', fontWeight: '700' }}>#{i + 1}</td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="avatar avatar-sm">{player.username.slice(0, 2).toUpperCase()}</div>
                      <span>{player.username}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}>Lv {player.level}</td>
                  <td style={{ padding: '16px', color: 'var(--primary)', fontWeight: '600' }}>{player.total_xp.toLocaleString()} XP</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
