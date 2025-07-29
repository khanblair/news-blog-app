import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    const { data: articles, error } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        content,
        status,
        category,
        created_at,
        updated_at,
        author:users!author_id (
          id,
          username,
          email
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching articles:', error);
      return Response.json({ error: 'Failed to fetch articles' }, { status: 500 });
    }

    return Response.json(articles);
  } catch (error) {
    console.error('Error in articles API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
