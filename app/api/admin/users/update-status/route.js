import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { userId, status } = await request.json();

    if (!userId || !status) {
      return Response.json({ error: 'User ID and status are required' }, { status: 400 });
    }

    // Validate status
    const validStatuses = ['active', 'suspended', 'banned'];
    if (!validStatuses.includes(status)) {
      return Response.json({ error: 'Invalid status' }, { status: 400 });
    }

    const { data: user, error } = await supabase
      .from('users')
      .update({ 
        role: status === 'banned' ? 'user' : undefined, // You might want to handle status differently
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user status:', error);
      return Response.json({ error: 'Failed to update user status' }, { status: 500 });
    }

    return Response.json({ success: true, user });
  } catch (error) {
    console.error('Error in update user status API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
