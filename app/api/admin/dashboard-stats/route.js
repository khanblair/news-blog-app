import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    // Get request headers to check for auth
    const authHeader = request.headers.get('authorization');
    
    // For now, we'll trust the frontend auth check
    // In production, you'd want to verify the JWT token here

    // Fetch dashboard statistics
    const [usersResult, articlesResult, commentsResult, notificationsResult] = await Promise.all([
      supabase.from('users').select('id', { count: 'exact', head: true }),
      supabase.from('articles').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('comments').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('notifications').select('id', { count: 'exact', head: true }).eq('is_read', false)
    ]);

    const stats = {
      totalUsers: usersResult.count || 0,
      pendingArticles: articlesResult.count || 0,
      pendingComments: commentsResult.count || 0,
      totalNotifications: notificationsResult.count || 0
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard statistics' },
      { status: 500 }
    );
  }
}
