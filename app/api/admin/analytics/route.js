import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range') || '7d';
    
    // Calculate date range
    const now = new Date();
    const daysAgo = parseInt(range.replace('d', ''));
    const startDate = new Date(now.getTime() - (daysAgo * 24 * 60 * 60 * 1000));

    // Get total users
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id, created_at')
      .gte('created_at', startDate.toISOString());

    // Get published articles
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('id, title, created_at, status')
      .eq('status', 'published')
      .gte('created_at', startDate.toISOString());

    // Get total comments
    const { data: comments, error: commentsError } = await supabase
      .from('comments')
      .select('id, created_at, status')
      .eq('status', 'approved')
      .gte('created_at', startDate.toISOString());

    // Get all users count
    const { data: allUsers, error: allUsersError } = await supabase
      .from('users')
      .select('id', { count: 'exact' });

    // Get all articles count
    const { data: allArticles, error: allArticlesError } = await supabase
      .from('articles')
      .select('id', { count: 'exact' })
      .eq('status', 'published');

    // Get all comments count
    const { data: allComments, error: allCommentsError } = await supabase
      .from('comments')
      .select('id', { count: 'exact' })
      .eq('status', 'approved');

    // Calculate growth percentages (mock data for now)
    const userGrowth = users ? Math.round((users.length / (allUsers?.length || 1)) * 100) : 0;
    const articleGrowth = articles ? Math.round((articles.length / (allArticles?.length || 1)) * 100) : 0;
    const commentGrowth = comments ? Math.round((comments.length / (allComments?.length || 1)) * 100) : 0;

    // Get top articles (mock data since we don't have views tracking yet)
    const topArticles = articles?.slice(0, 5).map((article, index) => ({
      id: article.id,
      title: article.title,
      views: Math.floor(Math.random() * 1000) + 100 // Mock views
    })) || [];

    // Generate recent activity (mock data)
    const recentActivity = [
      {
        action: 'New user registered',
        timestamp: '2 minutes ago'
      },
      {
        action: 'Article published',
        timestamp: '15 minutes ago'
      },
      {
        action: 'Comment approved',
        timestamp: '1 hour ago'
      },
      {
        action: 'User promoted to reporter',
        timestamp: '2 hours ago'
      }
    ];

    const analytics = {
      totalUsers: allUsers?.length || 0,
      publishedArticles: allArticles?.length || 0,
      totalComments: allComments?.length || 0,
      pageViews: Math.floor(Math.random() * 10000) + 5000, // Mock page views
      userGrowth,
      articleGrowth,
      commentGrowth,
      viewGrowth: Math.floor(Math.random() * 50) + 10, // Mock view growth
      topArticles,
      recentActivity
    };

    return Response.json(analytics);
  } catch (error) {
    console.error('Error in analytics API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
