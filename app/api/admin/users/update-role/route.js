import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { userId, role } = await request.json();

    if (!userId || !role) {
      return Response.json({ error: 'User ID and role are required' }, { status: 400 });
    }

    // Validate role
    const validRoles = ['user', 'reporter', 'admin'];
    if (!validRoles.includes(role)) {
      return Response.json({ error: 'Invalid role' }, { status: 400 });
    }

    const { data: user, error } = await supabase
      .from('users')
      .update({ 
        role,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user role:', error);
      return Response.json({ error: 'Failed to update user role' }, { status: 500 });
    }

    return Response.json({ success: true, user });
  } catch (error) {
    console.error('Error in update user role API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
