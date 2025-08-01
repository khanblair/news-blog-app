import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // Fetch count of published articles by category
    const { data: categoryData, error } = await supabase
      .from('articles')
      .select('category')
      .eq('status', 'published');

    if (error) {
      throw error;
    }

    // Count articles by category
    const stats = categoryData.reduce((acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1;
      return acc;
    }, {});

    // Get total article count
    const totalArticles = categoryData.length;

    // Get recent activity (articles from last 24 hours)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const { data: recentData } = await supabase
      .from('articles')
      .select('category')
      .eq('status', 'published')
      .gte('published_at', yesterday.toISOString());

    const recentStats = recentData?.reduce((acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1;
      return acc;
    }, {}) || {};

    return NextResponse.json({
      success: true,
      stats,
      totalArticles,
      recentStats
    });

  } catch (error) {
    console.error('Error fetching category stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch category stats' },
      { status: 500 }
    );
  }
}
