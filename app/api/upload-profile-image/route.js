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

    console.log('=== SERVER-SIDE UPLOAD DEBUG ===');
    console.log('User ID:', userId);
    console.log('File details:', {
      name: file.name,
      size: file.size,
      type: file.type,
    });

    // Check if bucket exists
    const { data: buckets, error: bucketsError } = await supabaseAdmin.storage.listBuckets();
    if (bucketsError) {
      console.error('Failed to list buckets:', bucketsError);
      return NextResponse.json(
        { error: 'Storage connection failed' },
        { status: 500 }
      );
    }

    console.log('Available buckets:', buckets.map(b => ({ id: b.id, name: b.name })));
    
    const profileBucket = buckets.find(bucket => bucket.id === 'profile-images');
    if (!profileBucket) {
      console.error('profile-images bucket not found');
      return NextResponse.json(
        { error: 'Storage bucket not configured' },
        { status: 500 }
      );
    }

    console.log('✅ profile-images bucket found');

    // Create file path
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/profile.${fileExt}`;
    console.log('Upload path:', fileName);

    // Convert File to ArrayBuffer for upload
    const fileBuffer = await file.arrayBuffer();
    
    // Upload to Supabase Storage
    const { data, error } = await supabaseAdmin.storage
      .from('profile-images')
      .upload(fileName, fileBuffer, {
        contentType: file.type,
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      console.error('Upload failed:', error);
      return NextResponse.json(
        { error: `Upload failed: ${error.message}` },
        { status: 500 }
      );
    }

    console.log('✅ Upload successful:', data);

    // Get public URL
    const { data: { publicUrl } } = supabaseAdmin.storage
      .from('profile-images')
      .getPublicUrl(fileName);

    console.log('✅ Public URL:', publicUrl);
    console.log('=== SERVER UPLOAD COMPLETE ===');

    return NextResponse.json({ 
      success: true, 
      url: publicUrl,
      path: fileName
    });

  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
