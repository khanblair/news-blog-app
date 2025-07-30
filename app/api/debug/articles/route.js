import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);

export async function GET() {
  try {
    // Get all articles with their image URLs
    const { data: articles, error } = await supabaseAdmin
      .from('articles')
      .select('id, title, image_url, category, status, created_at')
      .limit(20);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const summary = {
      totalArticles: articles?.length || 0,
      publishedArticles: articles?.filter(a => a.status === 'published').length || 0,
      articlesWithImages: articles?.filter(a => a.image_url).length || 0,
      articlesWithSupabaseImages: articles?.filter(a => a.image_url?.includes('supabase')).length || 0,
      articlesWithArticleBucketImages: articles?.filter(a => a.image_url?.includes('article-images')).length || 0,
      imageUrlSamples: articles?.filter(a => a.image_url).slice(0, 5).map(a => ({
        id: a.id,
        title: a.title?.substring(0, 30),
        image_url: a.image_url,
        status: a.status
      })) || [],
      allArticles: articles?.map(a => ({
        id: a.id,
        title: a.title?.substring(0, 40),
        hasImage: !!a.image_url,
        imageUrl: a.image_url?.substring(0, 80),
        status: a.status,
        category: a.category
      })) || []
    };

    return NextResponse.json(summary);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
