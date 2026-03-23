"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState({ name: "Guest Player", xp: 0, level: 1 });

  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem('cq_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };

    loadUser();
    window.addEventListener('storage', loadUser);
    window.addEventListener('cq-user-update', loadUser);
    return () => {
      window.removeEventListener('storage', loadUser);
      window.removeEventListener('cq-user-update', loadUser);
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("cq_user");
    // Also clear session via API if needed, but for now client-side is enough for this prototype
    router.push("/login");
  };

  const navItems = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
    { name: "Languages", path: "/languages", icon: "fa-solid fa-book-open" },
    { name: "Play Game", path: "/play", icon: "fa-solid fa-gamepad" },
    { name: "Leaderboard", path: "/leaderboard", icon: "fa-solid fa-trophy" },
  ];

  const socialItems = [
    {
      name: "Multiplayer",
      path: "/multiplayer",
      icon: "fa-solid fa-swords",
      badge: "LIVE",
    },
    { name: "Streak", path: "/streak", icon: "fa-solid fa-fire" },
    {
      name: "Community Chat",
      path: "/community",
      icon: "fa-solid fa-comments",
    },
  ];

  const aiItems = [
    {
      name: "AI Code Generator",
      path: "/ai-generator",
      icon: "fa-solid fa-bolt",
    },
    {
      name: "AI Coding Teacher",
      path: "/ai-teacher",
      icon: "fa-solid fa-brain",
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🔥</div>
        <h1>CODE QUEST</h1>
      </div>

      <div className="sidebar-user">
        <div className="avatar">
          {(user.username || user.name || "G").slice(0, 2).toUpperCase()}
        </div>
        <div className="user-meta">
          <div className="user-name">{user.username || user.name}</div>
          <div className="user-level-info">
            <span className="user-xp-total">{user.xp.toLocaleString()} XP</span>
          </div>
        </div>
      </div>

      <nav className="nav-section">
        <div className="nav-section-title">Main</div>
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`nav-item ${pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">
              <i className={item.icon}></i>
            </span>{" "}
            {item.name}
          </Link>
        ))}
      </nav>

      <nav className="nav-section">
        <div className="nav-section-title">Social</div>
        {socialItems.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`nav-item ${pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">
              <i className={item.icon}></i>
            </span>{" "}
            {item.name}
            {item.badge && <span className="badge">{item.badge}</span>}
          </Link>
        ))}
      </nav>

      <nav className="nav-section">
        <div className="nav-section-title">AI Tools</div>
        {aiItems.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`nav-item ${pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">
              <i className={item.icon}></i>
            </span>{" "}
            {item.name}
          </Link>
        ))}
      </nav>

      <nav className="nav-section nav-bottom">
        {user.name === "Guest Player" ? (
          <Link href="/login" className="nav-item">
            <span className="nav-icon">
              <i className="fa-solid fa-user"></i>
            </span>{" "}
            Login / Signup
          </Link>
        ) : (
          <button
            onClick={handleSignOut}
            className="nav-item"
            style={{
              background: "none",
              border: "none",
              width: "100%",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            <span className="nav-icon">
              <i className="fa-solid fa-right-from-bracket"></i>
            </span>{" "}
            Sign Out
          </button>
        )}
      </nav>
    </aside>
  );
}
