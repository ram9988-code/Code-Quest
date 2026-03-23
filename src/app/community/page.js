'use client';

import { useState, useEffect, useRef } from 'react';

export default function CommunityChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, user: 'Admin', text: 'Welcome to the Code Quest community! 🚀', time: '10:00 AM', isOwn: false },
    { id: 2, user: 'PythonPro', text: 'Anyone figured out the recursive challenge yet?', time: '10:30 AM', isOwn: false },
    { id: 3, user: 'JS_Master', text: 'Yeah, I just solved it! Check the base case.', time: '10:35 AM', isOwn: false },
  ]);
  const [inputText, setInputText] = useState('');
  const chatRef = useRef(null);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now(),
      user: 'You',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="page-section active">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Community Chat</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Connect with other coders, share tips, and learn together.</p>
      </header>

      <div className="glass-card chat-container">
        <div className="chat-messages" ref={chatRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.isOwn ? 'chat-bubble-user' : 'chat-bubble-other'}`}>
              <div style={{ fontSize: '0.75rem', fontWeight: '800', marginBottom: '4px', opacity: 0.8 }}>
                {msg.user} • {msg.time}
              </div>
              <div>{msg.text}</div>
            </div>
          ))}
        </div>

        <form className="chat-input-area" onSubmit={sendMessage}>
          <input 
            type="text" 
            className="input-field" 
            placeholder="Type your message..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 24px' }}>
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>

      <div style={{ marginTop: '32px' }}>
        <h3>Online Now (15)</h3>
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
           {['PythonPro', 'JS_Master', 'RubyDev', 'Gopher_2', 'C++_Warrior'].map(u => (
             <div key={u} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></div>
                <span style={{ fontSize: '0.8rem' }}>{u}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
