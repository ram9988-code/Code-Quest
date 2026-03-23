'use client';

import { useState, useEffect } from 'react';
import { challenges } from '@/lib/challenges';

export default function PlayPage() {
  const [lang, setLang] = useState('javascript');
  const [level, setLevel] = useState('level1');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('Output will appear here...');
  const [timeLeft, setTimeLeft] = useState(300);
  const [solved, setSolved] = useState(false);

  const currentChallenge = challenges[lang][level];

  useEffect(() => {
    if (currentChallenge) {
      setCode(currentChallenge.starter);
      setSolved(false);
      setOutput('Output will appear here...');
    }
  }, [lang, level]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    if (code.length < 15) return alert('Write some code first!');
    
    const user = JSON.parse(localStorage.getItem('cq_user'));
    if (!user) return alert('Please login to save progress!');

    const res = await fetch('/api/challenges/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user.id,
        language: lang,
        level_num: parseInt(level.replace('level', '')),
        xp_earned: currentChallenge.xp,
        time_taken: 300 - timeLeft
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setSolved(true);
      setOutput('🎉 Congratulations! Challenge Solved. +' + currentChallenge.xp + ' XP!');
      // Update local user data if needed
      user.xp = data.xp;
      user.level = data.level;
      localStorage.setItem('cq_user', JSON.stringify(user));
      window.dispatchEvent(new Event('cq-user-update'));
    } else {
      setOutput('❌ Error submitting challenge.');
    }
  };

  return (
    <section className="page-section active">
      <div className="game-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 className="section-title">Play Game</h1>
          <p className="section-subtitle">Solve challenges to earn XP and level up!</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="game-timer" style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary)' }}>⏳ {formatTime(timeLeft)}</div>
          <div className="game-xp" style={{ color: 'var(--green)', fontWeight: '600' }}>+{currentChallenge?.xp || 0} XP</div>
        </div>
      </div>

      <div className="challenge-lang-selector" style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {Object.keys(challenges).map((l) => (
          <button 
            key={l}
            className={`btn btn-secondary ${lang === l ? 'active' : ''}`}
            onClick={() => setLang(l)}
            style={{ textTransform: 'uppercase' }}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="game-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '32px' }}>
        <div className="challenge-panel glass-card">
          <h3>{currentChallenge?.title}</h3>
          <div className="challenge-desc" style={{ marginTop: '16px' }}>{currentChallenge?.desc}</div>
          <div className="challenge-actions" style={{ marginTop: '24px', display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary btn-small" onClick={() => setOutput('💡 Hint: ' + (currentChallenge?.hint || 'No hint available.'))}>Show Hint</button>
            <button className="btn btn-secondary btn-small" onClick={() => setOutput('🤖 AI Teacher: ' + (currentChallenge?.solution ? `Try to use "${currentChallenge.solution}" in your code.` : 'I recommend checking the lesson for this topic.'))}>Ask AI Teacher</button>
          </div>
        </div>

        <div className="editor-panel">
          <div className="glass-card editor-card" style={{ padding: '0', overflow: 'hidden' }}>
            <textarea 
              className="code-editor" 
              style={{ width: '100%', height: '300px', background: 'var(--bg-code)', color: '#fff', border: 'none', padding: '20px', fontFamily: 'var(--font-code)', fontSize: '14px', outline: 'none' }}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <div className="editor-actions" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)' }}>
              <button className="btn btn-secondary" onClick={() => setCode(currentChallenge.starter)}>Reset</button>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-secondary" onClick={() => {
                  if (currentChallenge?.solution && code.includes(currentChallenge.solution)) {
                    setOutput('✅ Test passed! Your code contains the required logic.');
                  } else {
                    setOutput('❌ Test failed. Make sure your code is correct.');
                  }
                }}>▶ Test</button>
                {!solved ? (
                  <button className="btn btn-primary" onClick={handleSubmit}>🚀 Submit</button>
                ) : (
                  <button className="btn btn-primary" onClick={() => {
                    const levels = Object.keys(challenges[lang]);
                    const currentIndex = levels.indexOf(level);
                    if (currentIndex < levels.length - 1) {
                      setLevel(levels[currentIndex + 1]);
                    } else {
                      alert('You completed all levels for this language!');
                    }
                  }}>Next Level 🔥</button>
                )}
              </div>
            </div>
          </div>
          <div className="output-panel" style={{ marginTop: '16px', padding: '16px', background: 'var(--bg-input)', borderRadius: '8px', fontSize: '13px', border: '1px solid var(--border)' }}>
            <strong>Console:</strong>
            <pre style={{ marginTop: '8px' }}>{output}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
