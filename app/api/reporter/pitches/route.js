import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    // Get userId from query params
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Verify user is a reporter
    const { data: userProfile } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('id', userId)
      .single();

    if (!userProfile || userProfile.role !== 'reporter') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Get suggestions/pitches for this reporter
    const { data: pitches, error: pitchesError } = await supabaseAdmin
      .from('suggestions')
      .select('id, content, status, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (pitchesError) {
      throw pitchesError;
    }

    return NextResponse.json(pitches || []);

  } catch (error) {
    console.error('Error fetching pitches:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { content, userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Verify user is a reporter
    const { data: userProfile } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('id', userId)
      .single();

    if (!userProfile || userProfile.role !== 'reporter') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Validate required fields
    if (!content || !content.trim()) {
      return NextResponse.json({ error: 'Pitch content is required' }, { status: 400 });
    }

    // Create new pitch (using suggestions table)
    const { data: pitch, error: createError } = await supabaseAdmin
      .from('suggestions')
      .insert([{
        user_id: userId,
        content: content.trim(),
        status: 'pending'
      }])
      .select()
      .single();

    if (createError) {
      throw createError;
    }

    return NextResponse.json(pitch);

  } catch (error) {
    console.error('Error creating pitch:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
