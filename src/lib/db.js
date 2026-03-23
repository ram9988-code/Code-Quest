import Database from 'better-sqlite3';
import path from 'path';
import { calculateLevel } from './gamification';

const dbPath = path.join(process.cwd(), 'codequest.db');
const db = new Database(dbPath, { verbose: console.log });

/**
 * Initialize the database tables if they don't exist.
 */
export function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      xp INTEGER DEFAULT 0,
      level INTEGER DEFAULT 1,
      streak INTEGER DEFAULT 0,
      last_active TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      language TEXT NOT NULL,
      level_num INTEGER NOT NULL,
      completed INTEGER DEFAULT 0,
      xp_earned INTEGER DEFAULT 0,
      time_taken INTEGER DEFAULT 0,
      completed_at TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id),
      UNIQUE(user_id, language, level_num)
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS badges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      badge_name TEXT NOT NULL,
      badge_icon TEXT NOT NULL,
      earned_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      UNIQUE(user_id, badge_name)
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS leaderboard (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER UNIQUE NOT NULL,
      total_xp INTEGER DEFAULT 0,
      challenges_solved INTEGER DEFAULT 0,
      rank INTEGER DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);
}

// ========== CRUD OPERATIONS ==========

export function createUser(username, email, passwordHash) {
  try {
    const insertUser = db.prepare(
      'INSERT INTO users (username, email, password_hash, last_active) VALUES (?, ?, ?, ?)'
    );
    const result = insertUser.run(username, email, passwordHash, new Date().toISOString());
    const userId = result.lastInsertRowid;

    const insertLeaderboard = db.prepare('INSERT INTO leaderboard (user_id, total_xp) VALUES (?, 0)');
    insertLeaderboard.run(userId);

    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    return user;
  } catch (err) {
    console.error('Error creating user:', err);
    return null;
  }
}

export function getUserByEmail(email) {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
}

export function getUserById(userId) {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
}

export function updateUserXP(userId, xpToAdd) {
  const user = db.prepare('SELECT xp, level FROM users WHERE id = ?').get(userId);
  const newXP = user.xp + xpToAdd;
  const newLevel = calculateLevel(newXP);

  const updateUser = db.prepare(
    'UPDATE users SET xp = ?, level = ?, last_active = ? WHERE id = ?'
  );
  updateUser.run(newXP, newLevel, new Date().toISOString(), userId);

  const updateLeaderboard = db.prepare(
    'UPDATE leaderboard SET total_xp = ?, challenges_solved = challenges_solved + 1 WHERE user_id = ?'
  );
  updateLeaderboard.run(newXP, userId);

  return { xp: newXP, level: newLevel };
}

export function updateStreak(userId) {
  const user = db.prepare('SELECT streak, last_active FROM users WHERE id = ?').get(userId);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastActive = user.last_active ? new Date(user.last_active) : null;
  const lastDate = lastActive ? new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate()) : null;

  let newStreak = 1;
  if (lastDate) {
    const diffTime = Math.abs(today - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      newStreak = user.streak + 1;
    } else if (diffDays === 0) {
      newStreak = user.streak;
    }
  }

  const update = db.prepare('UPDATE users SET streak = ?, last_active = ? WHERE id = ?');
  update.run(newStreak, now.toISOString(), userId);

  return newStreak;
}

export function saveProgress(userId, language, levelNum, xpEarned, timeTaken) {
  const now = new Date().toISOString();
  const upsert = db.prepare(`
    INSERT INTO progress (user_id, language, level_num, completed, xp_earned, time_taken, completed_at)
    VALUES (?, ?, ?, 1, ?, ?, ?)
    ON CONFLICT(user_id, language, level_num) DO UPDATE SET
        completed = 1, xp_earned = ?, time_taken = ?, completed_at = ?
  `);
  upsert.run(userId, language, levelNum, xpEarned, timeTaken, now, xpEarned, timeTaken, now);
}

export function getUserProgress(userId) {
  return db.prepare('SELECT * FROM progress WHERE user_id = ? ORDER BY language, level_num').all(userId);
}

export function getLeaderboard(limit = 20) {
  return db.prepare(`
    SELECT u.username, u.level, l.total_xp, l.challenges_solved
    FROM leaderboard l JOIN users u ON l.user_id = u.id
    ORDER BY l.total_xp DESC LIMIT ?
  `).all(limit);
}

export function awardBadge(userId, badgeName, badgeIcon) {
  try {
    const insert = db.prepare('INSERT INTO badges (user_id, badge_name, badge_icon) VALUES (?, ?, ?)');
    insert.run(userId, badgeName, badgeIcon);
    return true;
  } catch (err) {
    return false;
  }
}

export function getUserBadges(userId) {
  return db.prepare('SELECT * FROM badges WHERE user_id = ? ORDER BY earned_at DESC').all(userId);
}

initDB();
export default db;
