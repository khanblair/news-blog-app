import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    // Get authorization header
    const authorization = request.headers.get('authorization');
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const token = authorization.split(' ')[1];
    
    // Verify token and get user
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'Invalid authentication' },
        { status: 401 }
      );
    }

    // Check if article is bookmarked by this user
    const { data: bookmark, error: bookmarkError } = await supabase
      .from('bookmarks')
      .select('id')
      .eq('article_id', id)
      .eq('user_id', user.id)
      .single();

    if (bookmarkError && bookmarkError.code !== 'PGRST116') {
      throw bookmarkError;
    }

    return NextResponse.json({
      success: true,
      isBookmarked: !!bookmark
    });

  } catch (error) {
    console.error('Error fetching bookmark status:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookmark status' },
      { status: 500 }
    );
  }
}
