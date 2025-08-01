import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const { reactionType } = await request.json();
    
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

    // Check if reaction already exists
    const { data: existingReaction } = await supabase
      .from('reactions')
      .select('id')
      .eq('article_id', id)
      .eq('user_id', user.id)
      .eq('reaction_type', reactionType)
      .single();

    if (existingReaction) {
      // Remove existing reaction
      const { error: deleteError } = await supabase
        .from('reactions')
        .delete()
        .eq('id', existingReaction.id);

      if (deleteError) {
        throw deleteError;
      }

      return NextResponse.json({
        success: true,
        action: 'removed',
        reactionType
      });
    } else {
      // Add new reaction
      const { error: insertError } = await supabase
        .from('reactions')
        .insert({
          article_id: id,
          user_id: user.id,
          reaction_type: reactionType
        });

      if (insertError) {
        throw insertError;
      }

      return NextResponse.json({
        success: true,
        action: 'added',
        reactionType
      });
    }

  } catch (error) {
    console.error('Error handling reaction:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to handle reaction' },
      { status: 500 }
    );
  }
}
