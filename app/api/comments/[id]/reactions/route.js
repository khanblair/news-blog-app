import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(request, { params }) {
  try {
    const { id } = params; // comment_id
    const { reactionType } = await request.json();
    
    if (!reactionType || !['like', 'insightful', 'funny', 'support'].includes(reactionType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid reaction type' },
        { status: 400 }
      );
    }

    // Get user from cookies/session
    const cookieStore = cookies();
    const token = cookieStore.get('sb-access-token')?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'Invalid authentication' },
        { status: 401 }
      );
    }

    // Check if comment exists
    const { data: comment, error: commentError } = await supabase
      .from('comments')
      .select('id')
      .eq('id', id)
      .single();

    if (commentError || !comment) {
      return NextResponse.json(
        { success: false, error: 'Comment not found' },
        { status: 404 }
      );
    }

    // Check if user already reacted with this type
    const { data: existingReaction } = await supabase
      .from('comment_reactions')
      .select('id')
      .eq('comment_id', id)
      .eq('user_id', user.id)
      .eq('reaction_type', reactionType)
      .single();

    if (existingReaction) {
      // Remove existing reaction (toggle off)
      const { error: deleteError } = await supabase
        .from('comment_reactions')
        .delete()
        .eq('id', existingReaction.id);

      if (deleteError) {
        return NextResponse.json(
          { success: false, error: 'Failed to remove reaction' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        action: 'removed',
        reactionType
      });
    } else {
      // Add new reaction
      const { error: insertError } = await supabase
        .from('comment_reactions')
        .insert({
          comment_id: id,
          user_id: user.id,
          reaction_type: reactionType
        });

      if (insertError) {
        return NextResponse.json(
          { success: false, error: 'Failed to add reaction' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        action: 'added',
        reactionType
      });
    }
  } catch (error) {
    console.error('Comment reaction error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request, { params }) {
  try {
    const { id } = params; // comment_id
    
    // Get reaction counts for the comment
    const { data: reactions, error } = await supabase
      .from('comment_reactions')
      .select('reaction_type')
      .eq('comment_id', id);

    if (error) {
      return NextResponse.json(
        { success: false, error: 'Failed to fetch reactions' },
        { status: 500 }
      );
    }

    // Count reactions by type
    const reactionCounts = reactions.reduce((acc, reaction) => {
      acc[reaction.reaction_type] = (acc[reaction.reaction_type] || 0) + 1;
      return acc;
    }, {});

    return NextResponse.json({
      success: true,
      reactionCounts
    });
  } catch (error) {
    console.error('Get comment reactions error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
