import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    // Get userId from query params
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Verify user is a reporter
    const { data: userProfile } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('id', userId)
      .single();

    if (!userProfile || userProfile.role !== 'reporter') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Get all articles for this reporter
    const { data: articles, error: articlesError } = await supabaseAdmin
      .from('articles')
      .select('id, title, content, category, status, created_at, updated_at, published_at, image_url, tags')
      .eq('author_id', userId)
      .order('created_at', { ascending: false });

    if (articlesError) {
      throw articlesError;
    }

    return NextResponse.json(articles || []);

  } catch (error) {
    console.error('Error fetching articles:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, content, category, status, image_url, tags, userId } = await request.json();

    // Validate and fix image URL if needed
    let validatedImageUrl = image_url;
    
    if (image_url) {
      console.log('🔍 Original image URL:', image_url);
      
      // If it's a relative Supabase URL, make it absolute
      if (image_url.startsWith('/storage/v1/object/public/')) {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        validatedImageUrl = `${supabaseUrl}${image_url}`;
        console.log('✅ Fixed relative URL to absolute:', validatedImageUrl);
      }
      // If it's missing the filename (incomplete URL), log warning
      else if (image_url.includes('supabase.co/storage/v1/object/public/article-images') && 
               !image_url.split('/article-images/')[1]) {
        console.error('⚠️ Incomplete image URL detected (missing filename):', image_url);
        // Don't save incomplete URLs - set to null instead
        validatedImageUrl = null;
      }
      // Ensure URL is absolute
      else if (!image_url.startsWith('http')) {
        console.error('⚠️ Invalid image URL (not absolute):', image_url);
        validatedImageUrl = null;
      }
      
      console.log('✅ Final validated image URL:', validatedImageUrl);
    }

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Verify user is a reporter
    const { data: userProfile } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('id', userId)
      .single();

    if (!userProfile || userProfile.role !== 'reporter') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Validate required fields
    if (!title || !content || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create new article
    const articleData = {
      title,
      content,
      category,
      author_id: userId,
      status: status || 'draft',
      image_url: validatedImageUrl,
      tags: tags || []
    };

    // Set published_at if status is published
    if (status === 'published') {
      articleData.published_at = new Date().toISOString();
    }

    const { data: article, error: createError } = await supabaseAdmin
      .from('articles')
      .insert([articleData])
      .select()
      .single();

    if (createError) {
      throw createError;
    }

    return NextResponse.json(article);

  } catch (error) {
    console.error('Error creating article:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
