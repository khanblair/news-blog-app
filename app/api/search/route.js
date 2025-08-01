import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    const sort = searchParams.get('sort') || 'relevance';
    const limit = parseInt(searchParams.get('limit')) || 20;

    if (!query || query.trim().length === 0) {
      return NextResponse.json({
        success: false,
        error: 'Search query is required'
      }, { status: 400 });
    }

    // Build the base query
    let dbQuery = supabase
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
      .eq('status', 'published');

    // Add text search - search in title and content
    const searchTerm = query.trim();
    dbQuery = dbQuery.or(`title.ilike.%${searchTerm}%,content.ilike.%${searchTerm}%`);

    // Add category filter if specified
    if (category && category !== 'all') {
      dbQuery = dbQuery.eq('category', category);
    }

    // Add sorting
    switch (sort) {
      case 'date':
        dbQuery = dbQuery.order('published_at', { ascending: false });
        break;
      case 'date_asc':
        dbQuery = dbQuery.order('published_at', { ascending: true });
        break;
      case 'popular':
        // For now, sort by created_at. Later can be enhanced with view counts
        dbQuery = dbQuery.order('created_at', { ascending: false });
        break;
      case 'relevance':
      default:
        // For relevance, prioritize title matches over content matches
        // This is a simplified relevance - could be enhanced with full-text search
        dbQuery = dbQuery.order('created_at', { ascending: false });
        break;
    }

    dbQuery = dbQuery.limit(limit);

    const { data: articles, error } = await dbQuery;

    if (error) {
      throw error;
    }

    // Get engagement stats for the articles
    const articleIds = articles.map(article => article.id);
    
    let commentCounts = {};
    let reactionCounts = {};
    
    if (articleIds.length > 0) {
      // Get comment counts
      const { data: comments } = await supabase
        .from('comments')
        .select('article_id')
        .in('article_id', articleIds)
        .eq('status', 'approved');

      commentCounts = comments?.reduce((acc, comment) => {
        acc[comment.article_id] = (acc[comment.article_id] || 0) + 1;
        return acc;
      }, {}) || {};

      // Get reaction counts
      const { data: reactions } = await supabase
        .from('reactions')
        .select('article_id')
        .in('article_id', articleIds);

      reactionCounts = reactions?.reduce((acc, reaction) => {
        acc[reaction.article_id] = (acc[reaction.article_id] || 0) + 1;
        return acc;
      }, {}) || {};
    }

    // Enhance articles with engagement stats
    const articlesWithStats = articles.map(article => ({
      ...article,
      views: Math.floor(Math.random() * 1000) + 50, // Mock views for now
      comments_count: commentCounts[article.id] || 0,
      reactions_count: reactionCounts[article.id] || 0
    }));

    // For relevance sorting, prioritize title matches
    if (sort === 'relevance') {
      articlesWithStats.sort((a, b) => {
        const aInTitle = a.title.toLowerCase().includes(searchTerm.toLowerCase());
        const bInTitle = b.title.toLowerCase().includes(searchTerm.toLowerCase());
        
        if (aInTitle && !bInTitle) return -1;
        if (!aInTitle && bInTitle) return 1;
        
        // If both or neither have title matches, sort by date
        return new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at);
      });
    }

    return NextResponse.json({
      success: true,
      articles: articlesWithStats,
      total: articlesWithStats.length,
      query: searchTerm,
      category,
      sort
    });

  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to perform search' },
      { status: 500 }
    );
  }
}
