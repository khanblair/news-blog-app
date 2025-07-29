import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    const { data: comments, error } = await supabase
      .from('comments')
      .select(`
        id,
        content,
        status,
        created_at,
        updated_at,
        user:users!user_id (
          id,
          username,
          email
        ),
        article:articles!article_id (
          id,
          title
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching comments:', error);
      return Response.json({ error: 'Failed to fetch comments' }, { status: 500 });
    }

    return Response.json(comments);
  } catch (error) {
    console.error('Error in comments API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
