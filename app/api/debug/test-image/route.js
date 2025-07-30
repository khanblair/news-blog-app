import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');
  
  if (!imageUrl) {
    return NextResponse.json({ error: 'URL parameter required' }, { status: 400 });
  }
  
  try {
    console.log('🔍 Testing image URL:', imageUrl);
    
    // Test if the image is accessible
    const response = await fetch(imageUrl, { method: 'HEAD' });
    
    const result = {
      url: imageUrl,
      accessible: response.ok,
      status: response.status,
      statusText: response.statusText,
      headers: {
        contentType: response.headers.get('content-type'),
        contentLength: response.headers.get('content-length'),
        cacheControl: response.headers.get('cache-control'),
      },
      isSupabase: imageUrl.includes('supabase'),
      isArticleImage: imageUrl.includes('article-images'),
      isProfileImage: imageUrl.includes('profile-images'),
    };
    
    console.log('📊 Image test result:', result);
    
    return NextResponse.json(result);
  } catch (error) {
    console.error('❌ Image test failed:', error);
    return NextResponse.json({ 
      url: imageUrl,
      accessible: false,
      error: error.message 
    }, { status: 500 });
  }
}
