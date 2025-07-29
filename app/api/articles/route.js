import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'published';
    const limit = parseInt(searchParams.get('limit')) || 10;
    const category = searchParams.get('category');

    let query = supabase
      .from('articles')
      .select(`
        id,
        title,
        content,
        category,
        image_url,
        created_at,
        published_at,
        author:users!author_id (
          id,
          username,
          profile_picture
        )
      `)
      .eq('status', status)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data: articles, error } = await query;

    if (error) {
      console.error('Error fetching articles:', error);
      return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 });
    }

    return NextResponse.json(articles || []);
  } catch (error) {
    console.error('Error in articles API:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
