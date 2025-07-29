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
    // Get userId from query params (client will send this)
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

    // Get article stats for this reporter
    const { data: articles, error: articlesError } = await supabaseAdmin
      .from('articles')
      .select('id, status, created_at')
      .eq('author_id', userId);

    if (articlesError) {
      throw articlesError;
    }

    // Calculate stats
    const totalArticles = articles.length;
    const publishedArticles = articles.filter(article => article.status === 'published').length;
    const pendingArticles = articles.filter(article => article.status === 'pending').length;
    const draftArticles = articles.filter(article => article.status === 'draft').length;

    // Get total views (mock data since we don't have views tracking yet)
    const totalViews = publishedArticles * 150; // Placeholder calculation

    // Get unread notifications count
    const { count: notificationsCount } = await supabaseAdmin
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false);

    return NextResponse.json({
      totalArticles,
      publishedArticles,
      pendingArticles,
      draftArticles,
      totalViews,
      notifications: notificationsCount || 0
    });

  } catch (error) {
    console.error('Error fetching reporter stats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
