import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

export async function POST(request) {
  try {
    console.log('🧹 Starting article image URL cleanup...');

    // Step 1: Find and log problematic URLs before cleanup
    const { data: beforeCleanup, error: beforeError } = await supabaseAdmin
      .from('articles')
      .select('id, title, image_url, category')
      .not('image_url', 'is', null)
      .neq('image_url', '');

    if (beforeError) {
      console.error('Error fetching articles before cleanup:', beforeError);
      return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 });
    }

    const problematicUrls = beforeCleanup.filter(article => {
      if (!article.image_url.includes('supabase.co')) return false;
      
      const isIncomplete = article.image_url.includes('supabase.co/storage/v1/object/public/article-images') && 
                          !article.image_url.split('/article-images/')[1];
      const isWrongBucket = article.image_url.includes('profile-images');
      
      return isIncomplete || isWrongBucket;
    });

    console.log(`📊 Found ${problematicUrls.length} articles with problematic image URLs`);
    console.log('🔍 Problematic URLs:', problematicUrls.map(a => ({
      id: a.id,
      title: a.title.substring(0, 30),
      url: a.image_url.substring(0, 80)
    })));

    // Step 2: Clear incomplete Supabase URLs
    const { error: step1Error } = await supabaseAdmin
      .from('articles')
      .update({ image_url: null })
      .like('image_url', '%supabase.co/storage/v1/object/public/article-images')
      .not('image_url', 'like', '%supabase.co/storage/v1/object/public/article-images/%/%');

    if (step1Error) {
      console.error('Step 1 error:', step1Error);
      return NextResponse.json({ error: 'Step 1 failed' }, { status: 500 });
    }

    // Step 3: Clear URLs using wrong bucket
    const { error: step2Error } = await supabaseAdmin
      .from('articles')
      .update({ image_url: null })
      .like('image_url', '%profile-images%');

    if (step2Error) {
      console.error('Step 2 error:', step2Error);
      return NextResponse.json({ error: 'Step 2 failed' }, { status: 500 });
    }

    // Step 4: Verify cleanup results
    const { data: afterCleanup, error: afterError } = await supabaseAdmin
      .from('articles')
      .select('id, title, image_url, category, status')
      .eq('status', 'published');

    if (afterError) {
      console.error('Error fetching articles after cleanup:', afterError);
      return NextResponse.json({ error: 'Failed to verify cleanup' }, { status: 500 });
    }

    // Categorize remaining image URLs
    const summary = {
      noImage: afterCleanup.filter(a => !a.image_url || a.image_url === '').length,
      supabaseArticleImages: afterCleanup.filter(a => a.image_url?.includes('supabase.co') && a.image_url?.includes('article-images')).length,
      unsplash: afterCleanup.filter(a => a.image_url?.includes('unsplash')).length,
      amazon: afterCleanup.filter(a => a.image_url?.includes('amazon')).length,
      otherExternal: afterCleanup.filter(a => a.image_url && !a.image_url.includes('supabase.co') && !a.image_url.includes('unsplash') && !a.image_url.includes('amazon')).length,
      total: afterCleanup.length
    };

    console.log('✅ Cleanup completed successfully');
    console.log('📊 Summary after cleanup:', summary);

    return NextResponse.json({
      success: true,
      message: 'Article image URLs cleaned up successfully',
      beforeCleanup: {
        total: beforeCleanup.length,
        problematic: problematicUrls.length
      },
      afterCleanup: summary,
      cleanedUrls: problematicUrls.length
    });

  } catch (error) {
    console.error('💥 Error during cleanup:', error);
    return NextResponse.json(
      { error: 'Internal server error during cleanup' },
      { status: 500 }
    );
  }
}
