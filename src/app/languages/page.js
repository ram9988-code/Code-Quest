'use client';

import { useState } from 'react';
import Link from 'next/link';
import { lessonData } from '@/lib/lessonData';

export default function LanguagesPage() {
  const [selectedLang, setSelectedLang] = useState(null);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(null);

  const handleLangClick = (lang) => {
    setSelectedLang(lang);
    setSelectedLessonIndex(null);
  };

  const currentLesson = selectedLang !== null && selectedLessonIndex !== null 
    ? lessonData[selectedLang][selectedLessonIndex] 
    : null;

  return (
    <section className="page-section active">
      {!selectedLang ? (
        <>
          <h1 className="section-title">Select Your Path</h1>
          <p className="section-subtitle">Choose a language and start your journey with structured, gamified steps.</p>

          <div className="lang-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {Object.keys(lessonData).map((lang) => (
              <div 
                key={lang} 
                className={`glass-card lang-card lang-${lang}`} 
                onClick={() => handleLangClick(lang)}
                style={{ cursor: 'pointer' }}
              >
                <div className="lang-header" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div className="lang-icon" style={{ fontSize: '32px' }}>
                    {lang === 'python' && <i className="fa-brands fa-python" style={{ color: '#3776AB' }}></i>}
                    {lang === 'javascript' && <i className="fa-brands fa-js" style={{ color: '#F7DF1E' }}></i>}
                    {lang === 'html' && <i className="fa-brands fa-html5" style={{ color: '#E34F26' }}></i>}
                  </div>
                  <div className="lang-info">
                    <h3 style={{ textTransform: 'capitalize' }}>{lang}</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Start your {lang} journey here.</p>
                  </div>
                </div>
                <div className="lang-progress" style={{ marginTop: '20px' }}>
                  <div className="progress-label" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
                    <span>Progress</span>
                    <span>0%</span>
                  </div>
                  <div className="xp-bar-container">
                    <div className="xp-bar" style={{ width: '0%' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div id="dynamic-lesson-panel" className="glass-card lesson-viewer-panel">
          <div className="lesson-exit-btn" onClick={() => setSelectedLang(null)} style={{ cursor: 'pointer', marginBottom: '20px', color: 'var(--primary)', fontWeight: '600' }}>
            ← Back to Paths
          </div>
          <div className="lesson-split-layout" style={{ display: 'flex', gap: '32px' }}>
            {/* Sidebar */}
            <div className="lesson-sidebar" style={{ width: '250px', flexShrink: 0 }}>
              <h3 style={{ textTransform: 'capitalize', marginBottom: '16px' }}>{selectedLang} Core</h3>
              <div className="lesson-topic-list">
                {lessonData[selectedLang].map((lesson, index) => (
                  <div 
                    key={index} 
                    className={`nav-item ${selectedLessonIndex === index ? 'active' : ''}`}
                    onClick={() => setSelectedLessonIndex(index)}
                    style={{ marginBottom: '8px' }}
                  >
                    <span className="lesson-dot"></span>
                    <div className="lesson-sidebar-info">
                      <h4 style={{ fontSize: '14px' }}>{lesson.title}</h4>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{lesson.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="lesson-content-view" style={{ flex: 1 }}>
              {!currentLesson ? (
                <div className="lesson-content-empty" style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📂</div>
                  <h3>Select a topic to start learning</h3>
                </div>
              ) : (
                <div className="lesson-content-full">
                  <h2 className="lesson-content-title">{currentLesson.title}</h2>
                  <div className="lesson-meta" style={{ display: 'flex', gap: '12px', margin: '16px 0' }}>
                    <span className="tag tag-orange">{currentLesson.duration}</span>
                    <span className="tag tag-green">+10 XP Reward</span>
                  </div>
                  
                  <div className="lesson-theory" dangerouslySetInnerHTML={{ __html: currentLesson.theory }} />

                  <div className="lesson-code-section" style={{ marginTop: '24px' }}>
                    <h4 style={{ marginBottom: '12px' }}>Interactive Code Example</h4>
                    <div className="code-editor-sim" style={{ background: 'var(--bg-code)', padding: '16px', borderRadius: '8px', color: '#fff', fontFamily: 'var(--font-code)' }}>
                      <pre><code>{currentLesson.code}</code></pre>
                    </div>
                  </div>

                  <div className="lesson-actions" style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
                    <button 
                      className="btn btn-primary" 
                      onClick={async () => {
                        const user = JSON.parse(localStorage.getItem('cq_user'));
                        if (user && user.id) {
                          try {
                            const res = await fetch('/api/languages/complete', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ user_id: user.id, xp_earned: 10 }),
                            });
                            if (res.ok) {
                              const data = await res.json();
                              user.xp = data.xp;
                              user.level = data.level;
                              localStorage.setItem('cq_user', JSON.stringify(user));
                              alert('Topic completed! +10 XP earned.');
                              window.dispatchEvent(new Event('cq-user-update'));
                            }
                          } catch (err) {
                            console.error(err);
                          }
                        } else {
                          // Fallback for guest
                          const guestUser = user || { name: 'Guest Player', xp: 0, level: 1 };
                          guestUser.xp += 10;
                          localStorage.setItem('cq_user', JSON.stringify(guestUser));
                          alert('Topic completed! +10 XP earned (Guest).');
                          window.dispatchEvent(new Event('cq-user-update'));
                        }
                      }}
                    >
                      ✅ Mark as Read (+10 XP)
                    </button>
                    <Link href="/play" className="btn btn-secondary">🎯 Practice with Challenge</Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
