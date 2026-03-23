/**
 * CODE QUEST — Gamification & Badge System (JavaScript Port)
 */

export const BADGE_DEFINITIONS = [
  { name: "First Steps", icon: "fa-solid fa-flag-checkered", condition: "complete_first_challenge", desc: "Complete your first challenge" },
  { name: "Streak Starter", icon: "fa-solid fa-fire", condition: "streak_3", desc: "Achieve a 3-day streak" },
  { name: "Streak Master", icon: "fa-solid fa-gem", condition: "streak_7", desc: "Achieve a 7-day streak" },
  { name: "Python Beginner", icon: "fa-brands fa-python", condition: "python_5", desc: "Complete 5 Python challenges" },
  { name: "JS Beginner", icon: "fa-brands fa-js", condition: "javascript_5", desc: "Complete 5 JavaScript challenges" },
  { name: "HTML Beginner", icon: "fa-brands fa-html5", condition: "html_5", desc: "Complete 5 HTML challenges" },
  { name: "C Beginner", icon: "fa-solid fa-gear", condition: "c_5", desc: "Complete 5 C challenges" },
  { name: "CSS Beginner", icon: "fa-brands fa-css3-alt", condition: "css_5", desc: "Complete 5 CSS challenges" },
  { name: "Python Master", icon: "fa-solid fa-crown", condition: "python_10", desc: "Complete all Python challenges" },
  { name: "JS Master", icon: "fa-solid fa-crown", condition: "javascript_10", desc: "Complete all JS challenges" },
  { name: "XP Hunter", icon: "fa-solid fa-coins", condition: "xp_1000", desc: "Earn 1000 total XP" },
  { name: "XP Legend", icon: "fa-solid fa-trophy", condition: "xp_5000", desc: "Earn 5000 total XP" },
  { name: "Level 10", icon: "fa-solid fa-star", condition: "level_10", desc: "Reach Level 10" },
  { name: "Polyglot", icon: "fa-solid fa-earth-americas", condition: "all_languages", desc: "Complete challenges in all languages" },
];

export const LEVEL_THRESHOLDS = [0, 500, 1200, 2000, 3000, 4500, 6500, 9000, 12000, 16000, 20000];

export function calculateLevel(xp) {
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp < LEVEL_THRESHOLDS[i]) {
      return i;
    }
  }
  return LEVEL_THRESHOLDS.length;
}

export function getXpForNextLevel(xp) {
  const level = calculateLevel(xp);
  if (level < LEVEL_THRESHOLDS.length) {
    return LEVEL_THRESHOLDS[level];
  }
  return xp + 5000;
}

export function checkBadges(userId, userXP, userLevel, userStreak, progressList, awardBadge) {
  const earned = [];
  const langCounts = {};

  progressList.forEach((p) => {
    if (p.completed) {
      const lang = p.language;
      langCounts[lang] = (langCounts[lang] || 0) + 1;
    }
  });

  const totalCompleted = Object.values(langCounts).reduce((a, b) => a + b, 0);

  const checks = {
    complete_first_challenge: totalCompleted >= 1,
    streak_3: userStreak >= 3,
    streak_7: userStreak >= 7,
    python_5: (langCounts.python || 0) >= 5,
    javascript_5: (langCounts.javascript || 0) >= 5,
    html_5: (langCounts.html || 0) >= 5,
    c_5: (langCounts.c || 0) >= 5,
    css_5: (langCounts.css || 0) >= 5,
    python_10: (langCounts.python || 0) >= 10,
    javascript_10: (langCounts.javascript || 0) >= 10,
    xp_1000: userXP >= 1000,
    xp_5000: userXP >= 5000,
    level_10: userLevel >= 10,
    all_languages: Object.keys(langCounts).length >= 4,
  };

  BADGE_DEFINITIONS.forEach((badge) => {
    if (checks[badge.condition]) {
      if (awardBadge(userId, badge.name, badge.icon)) {
        earned.push(badge);
      }
    }
  });

  return earned;
}
