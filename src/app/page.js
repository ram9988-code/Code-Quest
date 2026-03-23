"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [heroCodeInitialized, setHeroCodeInitialized] = useState(false);
  const [codeLines, setCodeLines] = useState([]);

  useEffect(() => {
    if (!heroCodeInitialized) {
      const lines = [
        "# Welcome to Code Quest 🔥",
        "class Coder:",
        "    def __init__(self):",
        '        self.name = "You"',
        "        self.xp = 0",
        "        self.level = 1",
        "",
        "    def learn(self, lang):",
        "        self.xp += 100",
        '        print(f"Learning {lang}!")',
        "",
        "coder = Coder()",
        'coder.learn("Python")',
      ];

      lines.forEach((line, i) => {
        setTimeout(() => {
          setCodeLines((prev) => [...prev, line]);
        }, i * 150);
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHeroCodeInitialized(true);
    }
  }, [heroCodeInitialized]);

  return (
    <section className="page-section active">
      <div className="hero">
        <div className="hero-text">
          <h1>
            Level Up Your
            <br />
            <span className="gradient-text">Coding Skills</span>
          </h1>
          <p>
            Join thousands of developers on Code Quest — master Python, HTML,
            CSS, and JavaScript through interactive challenges, multiplayer
            battles, and AI-powered learning.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" id="heroStartBtn">
              🚀 Start Learning
            </button>
            <button className="btn btn-secondary" id="heroPlayBtn">
              🎮 Play Game
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-glow hero-glow-1"></div>
          <div className="hero-glow hero-glow-2"></div>
          <div className="hero-code-block">
            {codeLines.map((line, i) => (
              <div className="code-line" key={i}>
                {line || "&nbsp;"}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="stats-row"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        <StatCard
          icon="👥"
          number="1,500"
          suffix="+"
          label="Active Coders Today"
        />
        <StatCard
          icon="📜"
          number="12,000"
          suffix=""
          label="Challenges Solved Daily"
        />
        <StatCard
          icon="💎"
          number="850"
          suffix="k"
          label="Total XP Earned This Week"
        />
      </div>

      <h2 className="section-title" style={{ marginTop: "60px" }}>
        Why Code Quest?
      </h2>
      <p className="section-subtitle">
        Experience the future of interactive education designed for modern
        developers.
      </p>

      <div
        className="features-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        <FeatureCard
          icon="fa-solid fa-wand-magic-sparkles"
          title="AI Coding Teacher"
          desc="Your personal AI tutor, available 24/7 to explain complex logic in simple steps."
        />
        <FeatureCard
          icon="fa-solid fa-swords"
          title="Real-time Battles"
          desc="Challenge friends or random opponents to timed coding matches. Faster code wins!"
        />
        <FeatureCard
          icon="fa-solid fa-medal"
          title="Leaderboards"
          desc="Climb the ranks from Newbie to Code Master and earn unique profile badges."
        />
      </div>
    </section>
  );
}

function StatCard({ icon, number, suffix, label }) {
  return (
    <div className="glass-card stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-number">
        {number}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass-card feature-card">
      <span className="feature-icon">
        <i className={icon}></i>
      </span>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
