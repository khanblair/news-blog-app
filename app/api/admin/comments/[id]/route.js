import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting comment:', error);
      return Response.json({ error: 'Failed to delete comment' }, { status: 500 });
    }

    return Response.json({ success: true, message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Error in delete comment API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
