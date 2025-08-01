import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // Fetch the latest 5 articles with engagement metrics
    const { data: articles, error } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        image_url,
        category,
        published_at,
        created_at,
        author:users(
          id,
          username
        )
      `)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) {
      throw error;
    }

    // Get engagement metrics for each article
    const articleIds = articles.map(article => article.id);
    
    // Get reaction counts
    const { data: reactions } = await supabase
      .from('reactions')
      .select('article_id, reaction_type')
      .in('article_id', articleIds);

    // Get comment counts
    const { data: comments } = await supabase
      .from('comments')
      .select('article_id')
      .in('article_id', articleIds)
      .eq('status', 'approved');

    // Calculate engagement metrics
    const articlesWithMetrics = articles.map(article => {
      const articleReactions = reactions?.filter(r => r.article_id === article.id) || [];
      const articleComments = comments?.filter(c => c.article_id === article.id) || [];
      
      return {
        ...article,
        total_reactions: articleReactions.length,
        total_comments: articleComments.length,
        views: Math.floor(Math.random() * 1000) + 100 // Mock views for now
      };
    });

    return NextResponse.json({
      success: true,
      articles: articlesWithMetrics
    });

  } catch (error) {
    console.error('Error fetching breaking news:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch breaking news' },
      { status: 500 }
    );
  }
}
