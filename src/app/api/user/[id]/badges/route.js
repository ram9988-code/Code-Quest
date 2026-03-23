import { getUserBadges } from '@/lib/db';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const badges = getUserBadges(id);
    return new Response(JSON.stringify({ badges }), {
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
