import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export async function GET() {
  try {
    const supabase = createServerClient();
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

    // Define category mapping with icons and colors
    const categoryMapping = {
      'university': { icon: '🎓', color: 'from-navy-blue-500 to-navy-blue-600' },
      'regional': { icon: '🏘️', color: 'from-maroon-500 to-maroon-600' },
      'national': { icon: '🏛️', color: 'from-navy-blue-600 to-maroon-600' },
      'world': { icon: '🌍', color: 'from-maroon-600 to-navy-blue-600' },
      'sports': { icon: '⚽', color: 'from-navy-blue-400 to-maroon-500' },
      'jokes': { icon: '😄', color: 'from-orange-500 to-red-500' }
    };

    // Format stats for frontend
    const formattedStats = Object.entries(stats)
      .map(([category, count]) => ({
        name: category.charAt(0).toUpperCase() + category.slice(1),
        count,
        percentage: totalArticles > 0 ? Math.round((count / totalArticles) * 100) : 0,
        icon: categoryMapping[category]?.icon || '📰',
        color: categoryMapping[category]?.color || 'from-gray-500 to-gray-600'
      }))
      .sort((a, b) => b.count - a.count); // Sort by count descending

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
      stats: stats, // Object with category keys and counts as values
      categoryStats: formattedStats, // Array of formatted category objects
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
