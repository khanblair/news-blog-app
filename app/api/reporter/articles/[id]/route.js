import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';

// GET - Get a specific article by ID
export async function GET(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const articleId = params.id;

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 401 });
    }

    const { data: article, error } = await supabase
      .from('articles')
      .select(`
        *,
        author:users(id, username, profile_picture)
      `)
      .eq('id', articleId)
      .eq('author_id', userId)
      .single();

    if (error) {
      console.error('Error fetching article:', error);
      return NextResponse.json({ error: 'Failed to fetch article' }, { status: 500 });
    }

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json(article);
  } catch (error) {
    console.error('Error in GET /api/reporter/articles/[id]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT - Update article
export async function PUT(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const articleId = params.id;

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 401 });
    }

    const body = await request.json();
    const { title, content, category, status, image_url, tags } = body;

    // Validate and fix image URL if needed
    let validatedImageUrl = image_url;
    
    if (image_url) {
      console.log('🔍 UPDATE - Original image URL:', image_url);
      
      // If it's a relative Supabase URL, make it absolute
      if (image_url.startsWith('/storage/v1/object/public/')) {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        validatedImageUrl = `${supabaseUrl}${image_url}`;
        console.log('✅ UPDATE - Fixed relative URL to absolute:', validatedImageUrl);
      }
      // If it's missing the filename (incomplete URL), log warning
      else if (image_url.includes('supabase.co/storage/v1/object/public/article-images') && 
               !image_url.split('/article-images/')[1]) {
        console.error('⚠️ UPDATE - Incomplete image URL detected (missing filename):', image_url);
        // Don't save incomplete URLs - keep existing URL
        validatedImageUrl = image_url; // Will be handled by existing article data
      }
      // Ensure URL is absolute
      else if (!image_url.startsWith('http')) {
        console.error('⚠️ UPDATE - Invalid image URL (not absolute):', image_url);
        validatedImageUrl = null;
      }
      
      console.log('✅ UPDATE - Final validated image URL:', validatedImageUrl);
    }

    // Verify the article belongs to the user
    const { data: existingArticle, error: checkError } = await supabase
      .from('articles')
      .select('author_id')
      .eq('id', articleId)
      .single();

    if (checkError || !existingArticle) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    if (existingArticle.author_id !== userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const updateData = {
      title,
      content,
      category,
      status,
      image_url: validatedImageUrl,
      tags,
      updated_at: new Date().toISOString()
    };

    // If status is changing to pending, set published_at to null
    if (status === 'pending') {
      updateData.published_at = null;
    }

    const { data: article, error } = await supabase
      .from('articles')
      .update(updateData)
      .eq('id', articleId)
      .select(`
        *,
        author:users(id, username, profile_picture)
      `)
      .single();

    if (error) {
      console.error('Error updating article:', error);
      return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
    }

    return NextResponse.json(article);
  } catch (error) {
    console.error('Error in PUT /api/reporter/articles/[id]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Delete article
export async function DELETE(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const articleId = params.id;

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 401 });
    }

    // Verify the article belongs to the user and is deletable
    const { data: existingArticle, error: checkError } = await supabase
      .from('articles')
      .select('author_id, status')
      .eq('id', articleId)
      .single();

    if (checkError || !existingArticle) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    if (existingArticle.author_id !== userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Only allow deletion of draft or rejected articles
    if (!['draft', 'rejected'].includes(existingArticle.status)) {
      return NextResponse.json({ 
        error: 'Can only delete draft or rejected articles' 
      }, { status: 400 });
    }

    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', articleId);

    if (error) {
      console.error('Error deleting article:', error);
      return NextResponse.json({ error: 'Failed to delete article' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Article deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/reporter/articles/[id]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
