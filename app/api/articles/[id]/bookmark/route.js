import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(request, { params }) {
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

    // Check if bookmark already exists
    const { data: existingBookmark } = await supabase
      .from('bookmarks')
      .select('id')
      .eq('article_id', id)
      .eq('user_id', user.id)
      .single();

    if (existingBookmark) {
      // Remove bookmark
      const { error: deleteError } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', existingBookmark.id);

      if (deleteError) {
        throw deleteError;
      }

      return NextResponse.json({
        success: true,
        action: 'removed',
        bookmarked: false
      });
    } else {
      // Add bookmark
      const { error: insertError } = await supabase
        .from('bookmarks')
        .insert({
          article_id: id,
          user_id: user.id
        });

      if (insertError) {
        throw insertError;
      }

      return NextResponse.json({
        success: true,
        action: 'added',
        bookmarked: true
      });
    }

  } catch (error) {
    console.error('Error handling bookmark:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to handle bookmark' },
      { status: 500 }
    );
  }
}
