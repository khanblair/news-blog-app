import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase environment variables');
}

// Create admin client with service role key
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const userId = formData.get('userId');

    if (!file || !userId) {
      return NextResponse.json(
        { error: 'File and userId are required' },
        { status: 400 }
      );
    }

    console.log('=== ARTICLE IMAGE UPLOAD DEBUG ===');
    console.log('User ID:', userId);
    console.log('File details:', {
      name: file.name,
      size: file.size,
      type: file.type,
    });

    // Create file path with timestamp to avoid conflicts
    const fileExt = file.name.split('.').pop();
    const timestamp = Date.now();
    const fileName = `articles/${userId}/${timestamp}.${fileExt}`;
    console.log('Upload path:', fileName);

    // Convert File to ArrayBuffer for upload
    const fileBuffer = await file.arrayBuffer();
    
    // Upload to Supabase Storage article-images bucket
    const { data, error } = await supabaseAdmin.storage
      .from('article-images')
      .upload(fileName, fileBuffer, {
        contentType: file.type,
        cacheControl: '3600',
        upsert: false // Don't overwrite, create new file each time
      });

    if (error) {
      console.error('Upload failed:', error);
      return NextResponse.json(
        { error: `Upload failed: ${error.message}` },
        { status: 500 }
      );
    }

    console.log('✅ Upload successful:', data);

    // Get public URL - this should always be an absolute URL
    const { data: { publicUrl } } = supabaseAdmin.storage
      .from('article-images')
      .getPublicUrl(fileName);

    // Ensure the URL is absolute and complete
    const completeUrl = publicUrl.startsWith('http') 
      ? publicUrl 
      : `${supabaseUrl}/storage/v1/object/public/article-images/${fileName}`;

    console.log('✅ Public URL from Supabase:', publicUrl);
    console.log('✅ Complete URL to save:', completeUrl);
    console.log('✅ File path used:', fileName);
    console.log('✅ URL validation:', {
      originalUrl: publicUrl,
      finalUrl: completeUrl,
      isAbsolute: completeUrl.startsWith('http'),
      includesFilename: completeUrl.includes(fileName),
      correctBucket: completeUrl.includes('article-images')
    });
    console.log('=== ARTICLE IMAGE UPLOAD COMPLETE ===');

    return NextResponse.json({
      success: true,
      url: completeUrl,
      fileName: fileName,
      debug: {
        originalPublicUrl: publicUrl,
        finalUrl: completeUrl,
        uploadPath: fileName
      }
    });  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
