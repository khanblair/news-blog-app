import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // Get current date and time boundaries
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Fetch total published articles
    const { data: allArticles, error: articlesError } = await supabase
      .from('articles')
      .select('id, created_at, published_at, category')
      .eq('status', 'published');

    if (articlesError) throw articlesError;

    // Fetch total users
    const { data: allUsers, error: usersError } = await supabase
      .from('users')
      .select('id, created_at, role');

    if (usersError) throw usersError;

    // Fetch comments from today
    const { data: todayComments, error: commentsError } = await supabase
      .from('comments')
      .select('id')
      .eq('status', 'approved')
      .gte('created_at', today.toISOString());

    if (commentsError) throw commentsError;

    // Fetch reactions for engagement calculation
    const { data: allReactions, error: reactionsError } = await supabase
      .from('reactions')
      .select('id, created_at');

    if (reactionsError) throw reactionsError;

    // Calculate basic stats
    const totalArticles = allArticles.length;
    const activeUsers = allUsers.length;
    const commentsToday = todayComments.length;
    
    // Articles this week
    const articlesThisWeek = allArticles.filter(article => 
      new Date(article.created_at) > weekAgo
    ).length;

    // Simulated total views (you'd replace this with actual view tracking)
    const totalViews = totalArticles * 127; // Placeholder calculation

    // Calculate engagement rate (reactions + comments per article)
    const totalReactions = allReactions.length;
    const totalComments = await supabase
      .from('comments')
      .select('id', { count: 'exact' })
      .eq('status', 'approved');
    
    const engagementRate = totalArticles > 0 
      ? Math.min(100, Math.round(((totalReactions + (totalComments.count || 0)) / totalArticles) * 10))
      : 0;

    // Recent activity - fetch recent articles, comments, and reactions
    const { data: recentArticles } = await supabase
      .from('articles')
      .select(`
        id, title, created_at,
        users!articles_author_id_fkey(username)
      `)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(3);

    const { data: recentComments } = await supabase
      .from('comments')
      .select(`
        id, content, created_at,
        users!comments_user_id_fkey(username),
        articles!comments_article_id_fkey(title)
      `)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(2);

    const { data: recentReactions } = await supabase
      .from('reactions')
      .select(`
        id, reaction_type, created_at,
        users!reactions_user_id_fkey(username),
        articles!reactions_article_id_fkey(title)
      `)
      .order('created_at', { ascending: false })
      .limit(2);

    // Format recent activities
    const recentActivities = [];
    
    // Add recent articles
    recentArticles?.forEach(article => {
      recentActivities.push({
        type: 'article',
        user: article.users?.username || 'Unknown',
        action: 'published',
        content: article.title,
        time: getTimeAgo(article.created_at),
        icon: 'BookOpen'
      });
    });

    // Add recent comments
    recentComments?.forEach(comment => {
      recentActivities.push({
        type: 'comment',
        user: comment.users?.username || 'Unknown',
        action: 'commented on',
        content: comment.articles?.title || 'an article',
        time: getTimeAgo(comment.created_at),
        icon: 'MessageSquare'
      });
    });

    // Add recent reactions
    recentReactions?.forEach(reaction => {
      recentActivities.push({
        type: 'like',
        user: reaction.users?.username || 'Unknown',
        action: `${reaction.reaction_type}d`,
        content: reaction.articles?.title || 'an article',
        time: getTimeAgo(reaction.created_at),
        icon: 'Heart'
      });
    });

    // Sort by time and limit to 5 most recent
    recentActivities.sort((a, b) => {
      const timeA = new Date(a.time);
      const timeB = new Date(b.time);
      return timeB - timeA;
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalArticles,
        activeUsers,
        commentsToday,
        totalViews,
        articlesThisWeek,
        engagementRate
      },
      recentActivities: recentActivities.slice(0, 5)
    });

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}

// Helper function to calculate time ago
function getTimeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const diffInMinutes = Math.floor((now - date) / (1000 * 60));

  if (diffInMinutes < 1) return 'just now';
  if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;
  
  return date.toLocaleDateString();
}
