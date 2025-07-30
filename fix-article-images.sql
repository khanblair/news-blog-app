-- Fix article image URLs in the database
-- This script addresses incomplete Supabase URLs and wrong bucket usage

-- Step 1: Clear all incomplete Supabase URLs (missing filenames)
UPDATE articles 
SET image_url = NULL 
WHERE image_url LIKE '%supabase.co/storage/v1/object/public/article-images'
AND image_url NOT LIKE '%supabase.co/storage/v1/object/public/article-images/%/%';

-- Step 2: Clear all URLs using wrong bucket (profile-images instead of article-images)
UPDATE articles 
SET image_url = NULL 
WHERE image_url LIKE '%profile-images%';

-- Step 3: Clear any malformed Supabase URLs
UPDATE articles 
SET image_url = NULL 
WHERE image_url LIKE '%supabase.co%'
AND image_url NOT LIKE '%supabase.co/storage/v1/object/public/article-images/%'
AND image_url NOT LIKE 'https://images.unsplash.com%'
AND image_url NOT LIKE 'https://m.media-amazon.com%';

-- Verification queries to check the cleanup
-- Count articles by image source after cleanup
SELECT 
  CASE 
    WHEN image_url IS NULL OR image_url = '' THEN 'No Image'
    WHEN image_url LIKE '%supabase.co%' AND image_url LIKE '%article-images%' THEN 'Supabase Article Images'
    WHEN image_url LIKE '%unsplash%' THEN 'Unsplash'
    WHEN image_url LIKE '%amazon%' THEN 'Amazon'
    ELSE 'Other External'
  END as image_source,
  COUNT(*) as count
FROM articles 
GROUP BY 
  CASE 
    WHEN image_url IS NULL OR image_url = '' THEN 'No Image'
    WHEN image_url LIKE '%supabase.co%' AND image_url LIKE '%article-images%' THEN 'Supabase Article Images'
    WHEN image_url LIKE '%unsplash%' THEN 'Unsplash'
    WHEN image_url LIKE '%amazon%' THEN 'Amazon'
    ELSE 'Other External'
  END
ORDER BY count DESC;

-- Show sample of remaining image URLs
SELECT 
  id, 
  title, 
  CASE 
    WHEN image_url IS NULL OR image_url = '' THEN '[No Image]'
    ELSE LEFT(image_url, 80)
  END as image_url_preview,
  category,
  status
FROM articles 
WHERE status = 'published'
ORDER BY created_at DESC 
LIMIT 10;
