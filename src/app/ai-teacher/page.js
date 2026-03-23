'use client';

import { useState } from 'react';

export default function AITeacher() {
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTeach = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setExplanation('');

    // Simulate AI explanation
    setTimeout(() => {
      setLoading(false);
      setExplanation(`Here is a breakdown of your code:

1. **Function Definition**: You've defined a function.
2. **Logic Check**: The logic seems sound, but you could optimize the loop.
3. **Security**: Ensure you validate user inputs before processing.

**Pro Tip**: Use \`const\` instead of \`let\` for variables that don't change!`);
    }, 2500);
  };

  return (
    <div className="page-section active">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>AI Code Teacher</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Paste your code and let the AI explain it or suggest improvements.</p>
      </header>

      <div className="grid-cols-2">
        <div className="glass-card">
          <form onSubmit={handleTeach}>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600' }}>Paste your code here:</label>
              <textarea 
                className="input-field" 
                style={{ minHeight: '400px', resize: 'vertical', fontFamily: 'var(--font-code)', fontSize: '0.9rem' }}
                placeholder="Paste code to analyze..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-secondary" disabled={loading} style={{ width: '100%', padding: '16px' }}>
               {loading ? 'Analyzing...' : 'Explain My Code'}
            </button>
          </form>
        </div>

        <div className="glass-card">
          <h3>AI Analysis</h3>
          <div style={{ marginTop: '24px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '100px 0' }}>
                 <div className="waiting-animation"></div>
                 <p>AI is thinking...</p>
              </div>
            ) : explanation ? (
              <div className="page-section active">
                <div style={{ whiteSpace: 'pre-wrap' }}>{explanation}</div>
                <div style={{ marginTop: '32px', padding: '16px', background: 'rgba(124, 92, 252, 0.1)', borderRadius: '12px', borderLeft: '4px solid var(--primary)' }}>
                   <h4 style={{ color: 'var(--primary-light)', marginBottom: '8px' }}>Related Concepts</h4>
                   <p style={{ fontSize: '0.85rem' }}>Learn more about: Closures, Hoisting, and ES6+ features in the Languages section.</p>
                </div>
              </div>
            ) : (
              <p>Analysis will appear here after you paste your code and click "Explain My Code".</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
