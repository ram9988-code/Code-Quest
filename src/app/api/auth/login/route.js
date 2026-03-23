import { getUserByEmail, updateStreak } from '@/lib/db';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Missing fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const user = getUserByEmail(email);
    if (!user || user.password_hash !== password) {
      return new Response(JSON.stringify({ error: 'Invalid email or password' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Update streak on login
    const newStreak = updateStreak(user.id);
    user.streak = newStreak;

    // Remove password hash before returning
    const { password_hash, ...userWithoutPassword } = user;

    return new Response(JSON.stringify({ message: 'Login successful', user: userWithoutPassword }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
