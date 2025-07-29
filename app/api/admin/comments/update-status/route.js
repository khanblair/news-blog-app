import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { commentId, status } = await request.json();

    if (!commentId || !status) {
      return Response.json({ error: 'Comment ID and status are required' }, { status: 400 });
    }

    // Validate status
    const validStatuses = ['pending', 'approved', 'rejected'];
    if (!validStatuses.includes(status)) {
      return Response.json({ error: 'Invalid status' }, { status: 400 });
    }

    const { data: comment, error } = await supabase
      .from('comments')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', commentId)
      .select()
      .single();

    if (error) {
      console.error('Error updating comment status:', error);
      return Response.json({ error: 'Failed to update comment status' }, { status: 500 });
    }

    return Response.json({ success: true, comment });
  } catch (error) {
    console.error('Error in update comment status API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
