import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // Fetch the top 4 most recent articles with high engagement for hero section
    const { data: articles, error } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        content,
        category,
        image_url,
        published_at,
        created_at,
        author:users(
          id,
          username,
          profile_picture
        )
      `)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(4);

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

    // Calculate engagement metrics and enhance articles
    const articlesWithMetrics = articles.map(article => {
      const articleReactions = reactions?.filter(r => r.article_id === article.id) || [];
      const articleComments = comments?.filter(c => c.article_id === article.id) || [];
      
      // Create excerpt from content (first 150 characters)
      const excerpt = article.content
        ? article.content.substring(0, 150).trim() + '...'
        : 'Read this compelling story that has captured our readers\' attention...';
      
      return {
        ...article,
        excerpt,
        total_reactions: articleReactions.length,
        total_comments: articleComments.length,
        views: Math.floor(Math.random() * 2000) + 500, // Mock views for now
        reading_time: Math.ceil(article.content?.split(' ').length / 200) || 3 // Estimate reading time
      };
    });

    return NextResponse.json({
      success: true,
      articles: articlesWithMetrics
    });

  } catch (error) {
    console.error('Error fetching featured articles:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch featured articles' },
      { status: 500 }
    );
  }
}
