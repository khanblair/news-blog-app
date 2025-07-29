import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { userId, action } = await request.json();

    if (!userId || !action) {
      return Response.json({ error: 'User ID and action are required' }, { status: 400 });
    }

    const validActions = ['warn', 'suspend', 'ban', 'unban'];
    if (!validActions.includes(action)) {
      return Response.json({ error: 'Invalid action' }, { status: 400 });
    }

    let updateData = {};
    
    switch (action) {
      case 'warn':
        // Just log the warning, don't change status
        break;
      case 'suspend':
        updateData.status = 'suspended';
        break;
      case 'ban':
        updateData.status = 'banned';
        break;
      case 'unban':
        updateData.status = 'active';
        break;
    }

    if (Object.keys(updateData).length > 0) {
      updateData.updated_at = new Date().toISOString();
      
      const { data: user, error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        console.error('Error moderating user:', error);
        return Response.json({ error: 'Failed to moderate user' }, { status: 500 });
      }

      return Response.json({ success: true, user, action });
    }

    return Response.json({ success: true, action: 'warning_logged' });
  } catch (error) {
    console.error('Error in moderate user API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
