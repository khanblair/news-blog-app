import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const { data: article, error } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        content,
        status,
        category,
        image_url,
        created_at,
        updated_at,
        published_at,
        tags,
        author:users!author_id (
          id,
          username,
          email
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching article:', error);
      return Response.json({ error: 'Failed to fetch article' }, { status: 500 });
    }

    if (!article) {
      return Response.json({ error: 'Article not found' }, { status: 404 });
    }

    return Response.json(article);
  } catch (error) {
    console.error('Error in article detail API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
