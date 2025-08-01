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

    // Fetch user's reactions for this article
    const { data: reactions, error: reactionsError } = await supabase
      .from('reactions')
      .select('reaction_type')
      .eq('article_id', id)
      .eq('user_id', user.id);

    if (reactionsError) {
      throw reactionsError;
    }

    return NextResponse.json({
      success: true,
      reactions: reactions || []
    });

  } catch (error) {
    console.error('Error fetching user reactions:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user reactions' },
      { status: 500 }
    );
  }
}
