import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit')) || 5;

    if (!query || query.length < 2) {
      return Response.json([]);
    }

    const { data: articles, error } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        category,
        created_at,
        author:users(username)
      `)
      .eq('status', 'published')
      .or(`title.ilike.%${query}%, content.ilike.%${query}%`)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Search error:', error);
      return Response.json({ error: 'Failed to search articles' }, { status: 500 });
    }

    return Response.json(articles || []);
  } catch (error) {
    console.error('Search API error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
