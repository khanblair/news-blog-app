import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'published';
    const limit = parseInt(searchParams.get('limit')) || 10;
    const category = searchParams.get('category');
    const featured = searchParams.get('featured') === 'true';

    let query = supabase
      .from('articles')
      .select(`
        id,
        title,
        content,
        category,
        image_url,
        created_at,
        published_at,
        author:users!author_id (
          id,
          username,
          profile_picture
        )
      `)
      .eq('status', status)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    // For featured articles, we'll get the most recent articles with images
    if (featured) {
      query = query.not('image_url', 'is', null);
    }

    // Only fetch articles with proper image URLs or no images
    // Exclude incomplete Supabase URLs and wrong bucket usage
    const { data: articles, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 });
    }

    // Filter out articles with problematic image URLs
    const filteredArticles = articles?.filter(article => {
      if (!article.image_url || article.image_url === '') {
        return true; // Include articles without images
      }

      // Include external images (Unsplash, etc.)
      if (!article.image_url.includes('supabase.co')) {
        return true;
      }

      // For Supabase URLs, only include properly formatted article-images URLs
      const isArticleImage = article.image_url.includes('article-images');
      const hasFilename = article.image_url.split('/').pop().includes('.');
      const isComplete = article.image_url.split('/').length >= 8;

      if (process.env.NODE_ENV === 'development') {
        if (!isArticleImage || !hasFilename || !isComplete) {
          console.log('🚫 Filtering out problematic URL:', {
            id: article.id,
            title: article.title.substring(0, 30),
            url: article.image_url,
            isArticleImage,
            hasFilename,
            isComplete
          });
        }
      }

      return isArticleImage && hasFilename && isComplete;
    }) || [];

    // Debug filtered results (development only)
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 Filtered articles:', filteredArticles?.map(article => ({
        id: article.id,
        title: article.title?.substring(0, 30),
        image_url: article.image_url?.substring(0, 80),
        hasImage: !!article.image_url,
        imageSource: article.image_url ? (
          article.image_url.includes('article-images') ? 'article-images bucket' :
          article.image_url.includes('profile-images') ? 'profile-images bucket' :
          article.image_url.includes('supabase') ? 'supabase (other)' :
          'external'
        ) : 'no image'
      })));
      console.log(`📊 Original: ${articles?.length || 0}, Filtered: ${filteredArticles?.length || 0}`);
    }

    return NextResponse.json(filteredArticles || []);
  } catch (error) {
    console.error('Error in articles API:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
