import { createServerClient } from '@/lib/supabase';

export async function GET() {
  try {
    const supabase = createServerClient();
    const { data: users, error } = await supabase
      .from('users')
      .select(`
        id,
        username,
        email,
        role,
        profile_picture,
        bio,
        is_student,
        course,
        created_at,
        updated_at
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching users:', error);
      return Response.json({ error: 'Failed to fetch users' }, { status: 500 });
    }

    return Response.json(users);
  } catch (error) {
    console.error('Error in users API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
