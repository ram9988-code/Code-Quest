'use client';

import { useState } from 'react';

export default function AIApp() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResult('');

    // Simulate AI generation
    setTimeout(() => {
      setLoading(false);
      setResult(`// Generated code for: ${prompt}

function solveChallenge() {
  console.log("Generating smart code...");
  // ... sophisticated logic here ...
  return true;
}

solveChallenge();`);
    }, 2000);
  };

  return (
    <div className="page-section active">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>AI Code Generator</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Describe what you want to build, and let the AI do the heavy lifting.</p>
      </header>

      <div className="glass-card">
        <form onSubmit={handleGenerate}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '600' }}>What should I generate?</label>
            <textarea 
              className="input-field" 
              style={{ minHeight: '120px', resize: 'vertical' }}
              placeholder="e.g. Create a responsive React navbar with a search bar and user profile dropdown..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '16px' }}>
             {loading ? <><div className="waiting-animation" style={{ width: '20px', height: '20px', display: 'inline-block', margin: '0 10px 0 0', border: '2px solid white', borderTopColor: 'transparent' }}></div> Generating...</> : 'Generate Code'}
          </button>
        </form>

        {result && (
          <div style={{ marginTop: '40px' }}>
             <h3 style={{ marginBottom: '16px' }}>Generated Result:</h3>
             <pre className="page-section active" style={{ position: 'relative' }}>
                <button 
                  onClick={() => navigator.clipboard.writeText(result)}
                  style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  <i className="fa-solid fa-copy"></i>
                </button>
                <code style={{ fontSize: '0.9rem' }}>{result}</code>
             </pre>
          </div>
        )}
      </div>
    </div>
  );
}
