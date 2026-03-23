import { createUser } from '@/lib/db';

export async function POST(request) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return new Response(JSON.stringify({ error: 'Missing fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const newUser = createUser(username, email, password);
    if (!newUser) {
      return new Response(JSON.stringify({ error: 'Username or email already exists' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Remove password hash before returning
    const { password_hash, ...userWithoutPassword } = newUser;

    return new Response(JSON.stringify({ message: 'User created successfully', user: userWithoutPassword }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
