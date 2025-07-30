import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function GET(request) {
  try {
    // Get total articles count
    const { count: totalArticles } = await supabase
      .from('articles')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'published');

    // Get today's articles count
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const { count: todayArticles } = await supabase
      .from('articles')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'published')
      .gte('created_at', today.toISOString())
      .lt('created_at', tomorrow.toISOString());

    // Get total views (this would need a views table or field in your actual implementation)
    // For now, we'll simulate this data
    const totalViews = Math.floor(Math.random() * 50000) + 20000;

    const stats = {
      totalArticles: totalArticles || 0,
      todayArticles: todayArticles || 0,
      totalViews: totalViews
    };

    return Response.json(stats);
  } catch (error) {
    console.error('Stats API error:', error);
    return Response.json({ 
      totalArticles: 0,
      todayArticles: 0,
      totalViews: 0
    }, { status: 500 });
  }
}
