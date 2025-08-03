import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAuthenticatedUserFromHeader } from '@/lib/auth-utils';

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const { content, parent_id } = await request.json();
    
    if (!content || !content.trim()) {
      return NextResponse.json(
        { success: false, error: 'Comment content is required' },
        { status: 400 }
      );
    }

    // Use improved authentication
    const { user, error: authError } = await getAuthenticatedUserFromHeader(request);
    
    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Use admin client for database operations
    if (!supabaseAdmin) {
      return NextResponse.json(
        { success: false, error: 'Service configuration error' },
        { status: 500 }
      );
    }

    // If parent_id is provided, verify it exists and belongs to this article
    if (parent_id) {
      const { data: parentComment, error: parentError } = await supabaseAdmin
        .from('comments')
        .select('id, article_id')
        .eq('id', parent_id)
        .eq('article_id', id)
        .single();

      if (parentError || !parentComment) {
        return NextResponse.json(
          { success: false, error: 'Invalid parent comment' },
          { status: 400 }
        );
      }
    }

    // Insert comment with auto-approval
    const { data: comment, error: insertError } = await supabaseAdmin
      .from('comments')
      .insert({
        article_id: id,
        user_id: user.id,
        content: content.trim(),
        parent_id: parent_id || null,
        status: 'approved' // Auto-approve comments for immediate display
      })
      .select(`
        *,
        user:users(
          id,
          username,
          profile_picture,
          role
        )
      `)
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      throw insertError;
    }

    return NextResponse.json({
      success: true,
      comment,
      message: 'Comment posted successfully'
    });

  } catch (error) {
    console.error('Error submitting comment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit comment' },
      { status: 500 }
    );
  }
}

export async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!supabaseAdmin) {
      return NextResponse.json(
        { success: false, error: 'Service configuration error' },
        { status: 500 }
      );
    }

    // Fetch approved comments for this article with user information including role
    const { data: comments, error } = await supabaseAdmin
      .from('comments')
      .select(`
        *,
        user:users(
          id,
          username,
          profile_picture,
          role
        )
      `)
      .eq('article_id', id)
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch comments error:', error);
      throw error;
    }

    return NextResponse.json({
      success: true,
      comments: comments || []
    });

  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch comments' },
      { status: 500 }
    );
  }
}
