import { updateUserXP } from '@/lib/db';

export async function POST(request) {
  try {
    const data = await request.json();
    const { user_id, xp_earned } = data;

    if (!user_id || xp_earned === undefined) {
      return new Response(JSON.stringify({ error: 'Missing data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const xpInfo = updateUserXP(user_id, xp_earned);

    return new Response(JSON.stringify({
      message: 'Topic completed successfully',
      xp: xpInfo.xp,
      level: xpInfo.level
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Completion Error:', err);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
