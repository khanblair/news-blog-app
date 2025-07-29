import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { articleId, status } = await request.json();

    if (!articleId || !status) {
      return Response.json({ error: 'Article ID and status are required' }, { status: 400 });
    }

    // Validate status
    const validStatuses = ['draft', 'pending', 'published', 'rejected'];
    if (!validStatuses.includes(status)) {
      return Response.json({ error: 'Invalid status' }, { status: 400 });
    }

    const { data: article, error } = await supabase
      .from('articles')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', articleId)
      .select()
      .single();

    if (error) {
      console.error('Error updating article status:', error);
      return Response.json({ error: 'Failed to update article status' }, { status: 500 });
    }

    return Response.json({ success: true, article });
  } catch (error) {
    console.error('Error in update article status API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
