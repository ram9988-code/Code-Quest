import { saveProgress, updateUserXP, getUserById, getUserProgress, awardBadge } from '@/lib/db';
import { checkBadges } from '@/lib/gamification';

export async function POST(request) {
  try {
    const data = await request.json();
    const { user_id, language, level_num, xp_earned, time_taken } = data;

    if (!user_id || !language || level_num === undefined) {
      return new Response(JSON.stringify({ error: 'Missing challenge data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 1. Save progress
    saveProgress(user_id, language, level_num, xp_earned, time_taken);

    // 2. Update XP and Level
    const xpInfo = updateUserXP(user_id, xp_earned);

    // 3. Check for new badges
    const user = getUserById(user_id);
    const progress = getUserProgress(user_id);
    const newBadges = checkBadges(user_id, xpInfo.xp, xpInfo.level, user.streak, progress, awardBadge);

    return new Response(JSON.stringify({
      message: 'Challenge submitted successfully',
      xp: xpInfo.xp,
      level: xpInfo.level,
      new_badges: newBadges
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Submit Error:', err);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
