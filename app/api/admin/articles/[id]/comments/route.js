import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const { data: comments, error } = await supabase
      .from('comments')
      .select(`
        id,
        content,
        status,
        created_at,
        user:users!user_id (
          id,
          username,
          email
        )
      `)
      .eq('article_id', id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching comments:', error);
      return Response.json({ error: 'Failed to fetch comments' }, { status: 500 });
    }

    return Response.json(comments || []);
  } catch (error) {
    console.error('Error in comments API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
