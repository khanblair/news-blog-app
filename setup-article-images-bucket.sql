-- Create article-images bucket for article uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'article-images',
  'article-images', 
  true,  -- Make bucket public
  10485760,  -- 10MB limit for articles
  ARRAY['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/jpg']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/jpg'];

-- Policies for article-images bucket
CREATE POLICY "Public Access for Articles" ON storage.objects FOR SELECT USING ( bucket_id = 'article-images' );

CREATE POLICY "Allow authenticated article uploads" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'article-images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Allow authenticated article updates" ON storage.objects FOR UPDATE USING (
  bucket_id = 'article-images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Allow authenticated article deletes" ON storage.objects FOR DELETE USING (
  bucket_id = 'article-images' 
  AND auth.role() = 'authenticated'
);
