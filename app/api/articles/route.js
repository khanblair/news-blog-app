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
    const sort = searchParams.get('sort') || 'latest';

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
        tags,
        author:users!author_id (
          id,
          username,
          profile_picture,
          bio,
          is_student,
          course
        )
      `)
      .eq('status', status)
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    // Handle sorting
    switch (sort) {
      case 'popular':
        // For now, order by creation date - you can enhance this with view counts later
        query = query.order('created_at', { ascending: false });
        break;
      case 'trending':
        // For now, order by published date - you can enhance this with engagement metrics later
        query = query.order('published_at', { ascending: false });
        break;
      case 'latest':
      default:
        query = query.order('published_at', { ascending: false });
        break;
    }

    const { data: articles, error } = await query;

    if (error) {
      console.error('Error fetching articles:', error);
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to fetch articles' 
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      articles: articles || [],
      count: articles?.length || 0
    });
  } catch (error) {
    console.error('Error in articles API:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}
