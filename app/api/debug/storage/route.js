import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

export async function GET(request) {
  try {
    console.log('🔍 Debugging storage configuration...');
    
    // Check buckets
    const { data: buckets, error: bucketsError } = await supabaseAdmin.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ Error listing buckets:', bucketsError);
      return NextResponse.json({ error: 'Failed to list buckets', details: bucketsError }, { status: 500 });
    }
    
    console.log('📦 Available buckets:', buckets);
    
    // Check article-images bucket specifically
    const articleImagesBucket = buckets.find(bucket => bucket.id === 'article-images');
    
    if (!articleImagesBucket) {
      return NextResponse.json({ 
        error: 'article-images bucket not found',
        availableBuckets: buckets.map(b => ({ id: b.id, name: b.name, public: b.public }))
      }, { status: 404 });
    }
    
    // List files in article-images bucket
    const { data: files, error: filesError } = await supabaseAdmin.storage
      .from('article-images')
      .list('', { limit: 10 });
      
    if (filesError) {
      console.error('❌ Error listing files:', filesError);
    }
    
    // Test a public URL generation
    const testUrl = supabaseAdmin.storage
      .from('article-images')
      .getPublicUrl('test.jpg');
    
    return NextResponse.json({
      success: true,
      buckets: buckets.map(b => ({ 
        id: b.id, 
        name: b.name, 
        public: b.public,
        isArticleBucket: b.id === 'article-images'
      })),
      articleImagesBucket,
      filesInBucket: files?.length || 0,
      sampleFiles: files?.slice(0, 5)?.map(f => f.name) || [],
      testPublicUrl: testUrl.data.publicUrl,
      supabaseUrl,
      urlPattern: `${supabaseUrl}/storage/v1/object/public/article-images/`
    });
    
  } catch (error) {
    console.error('💥 Debug error:', error);
    return NextResponse.json({ error: 'Debug failed', details: error.message }, { status: 500 });
  }
}
