import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(request, { params }) {
  try {
    const { id } = params;

    // Fetch the main article with author information
    const { data: article, error: articleError } = await supabase
      .from('articles')
      .select(`
        *,
        author:users(
          id,
          username,
          profile_picture,
          bio,
          is_student,
          course
        )
      `)
      .eq('id', id)
      .eq('status', 'published')
      .single();

    if (articleError || !article) {
      return NextResponse.json(
        { success: false, error: 'Article not found' },
        { status: 404 }
      );
    }

    // Fetch related articles from the same category
    const { data: relatedArticles, error: relatedError } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        image_url,
        published_at,
        created_at,
        author:users(username)
      `)
      .eq('category', article.category)
      .eq('status', 'published')
      .neq('id', id)
      .order('published_at', { ascending: false })
      .limit(6);

    // Fetch recent articles from all categories
    const { data: recentArticles, error: recentError } = await supabase
      .from('articles')
      .select(`
        id,
        title,
        image_url,
        category,
        published_at,
        created_at,
        author:users(username)
      `)
      .eq('status', 'published')
      .neq('id', id)
      .order('published_at', { ascending: false })
      .limit(5);

    // Fetch comments for this article (parent comments only)
    const { data: parentComments, error: commentsError } = await supabase
      .from('comments')
      .select(`
        *,
        user:users(
          id,
          username,
          profile_picture
        )
      `)
      .eq('article_id', id)
      .eq('status', 'approved')
      .is('parent_id', null)
      .order('created_at', { ascending: false });

    // Fetch all replies for these comments
    const parentCommentIds = parentComments?.map(comment => comment.id) || [];
    let replies = [];
    
    if (parentCommentIds.length > 0) {
      const { data: repliesData } = await supabase
        .from('comments')
        .select(`
          *,
          user:users(
            id,
            username,
            profile_picture
          )
        `)
        .in('parent_id', parentCommentIds)
        .eq('status', 'approved')
        .order('created_at', { ascending: true });
      
      replies = repliesData || [];
    }

    // Fetch comment reaction counts for all comments
    const allCommentIds = [
      ...(parentComments?.map(c => c.id) || []),
      ...replies.map(r => r.id)
    ];
    
    let commentReactions = [];
    if (allCommentIds.length > 0) {
      const { data: reactionsData } = await supabase
        .from('comment_reactions')
        .select('comment_id, reaction_type')
        .in('comment_id', allCommentIds);
      
      commentReactions = reactionsData || [];
    }

    // Group reactions by comment_id
    const commentReactionCounts = commentReactions.reduce((acc, reaction) => {
      if (!acc[reaction.comment_id]) {
        acc[reaction.comment_id] = {};
      }
      acc[reaction.comment_id][reaction.reaction_type] = 
        (acc[reaction.comment_id][reaction.reaction_type] || 0) + 1;
      return acc;
    }, {});

    // Organize comments with their replies and reaction counts
    const commentsWithReplies = parentComments?.map(comment => ({
      ...comment,
      reactionCounts: commentReactionCounts[comment.id] || {},
      replies: replies
        .filter(reply => reply.parent_id === comment.id)
        .map(reply => ({
          ...reply,
          reactionCounts: commentReactionCounts[reply.id] || {}
        }))
    })) || [];

    // Fetch reaction counts
    const { data: reactions, error: reactionsError } = await supabase
      .from('reactions')
      .select('reaction_type')
      .eq('article_id', id);

    const reactionCounts = reactions?.reduce((acc, reaction) => {
      acc[reaction.reaction_type] = (acc[reaction.reaction_type] || 0) + 1;
      return acc;
    }, {}) || {};

    return NextResponse.json({
      success: true,
      article: {
        ...article,
        reactionCounts
      },
      relatedArticles: relatedArticles || [],
      recentArticles: recentArticles || [],
      comments: commentsWithReplies
    });

  } catch (error) {
    console.error('Error fetching article:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch article' },
      { status: 500 }
    );
  }
}
