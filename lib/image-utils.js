/**
 * Image utility functions for handling Supabase URLs and image validation
 */

/**
 * Validates and fixes Supabase image URLs to ensure they're complete and absolute
 * @param {string} imageUrl - The image URL to validate
 * @param {string} bucket - The expected bucket name (e.g., 'article-images', 'profile-images')
 * @returns {string|null} - The validated URL or null if invalid
 */
export function validateSupabaseImageUrl(imageUrl, bucket = 'article-images') {
  if (!imageUrl) return null;
  
  // If it's not a Supabase URL, assume it's external and return as-is if it's a valid HTTP URL
  if (!imageUrl.includes('supabase.co')) {
    // Check if it's a valid HTTP/HTTPS URL
    try {
      const url = new URL(imageUrl);
      return (url.protocol === 'http:' || url.protocol === 'https:') ? imageUrl : null;
    } catch {
      return null;
    }
  }
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  
  // Check if URL is complete (has filename)
  const urlParts = imageUrl.split('/');
  const hasFilename = urlParts.length >= 8 && urlParts[urlParts.length - 1].includes('.');
  
  if (!hasFilename) {
    console.warn('🚨 Incomplete Supabase URL detected (missing filename):', imageUrl);
    return null;
  }
  
  // If it's a relative URL, make it absolute
  if (imageUrl.startsWith('/storage/v1/object/public/')) {
    return `${supabaseUrl}${imageUrl}`;
  }
  
  // If it's already absolute and complete, return as-is
  if (imageUrl.startsWith('http') && hasFilename) {
    return imageUrl;
  }
  
  console.warn('🚨 Invalid Supabase URL format:', imageUrl);
  return null;
}

/**
 * Gets a category-based placeholder image URL
 * @param {string} category - The article category
 * @returns {string} - Unsplash placeholder URL
 */
export function getCategoryPlaceholder(category) {
  const placeholders = {
    university: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop&crop=center',
    regional: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&crop=center',
    national: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop&crop=center',
    world: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop&crop=center',
    sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop&crop=center',
    jokes: 'https://images.unsplash.com/photo-1533158628620-7e35717d36e8?w=800&h=600&fit=crop&crop=center',
    general: 'https://images.unsplash.com/photo-1586953420806-a3fb6886f7d4?w=800&h=600&fit=crop&crop=center'
  };
  
  return placeholders[category] || placeholders.general;
}

/**
 * Analyzes a Supabase image URL and returns debug information
 * @param {string} imageUrl - The image URL to analyze
 * @returns {object} - Analysis results
 */
export function analyzeSupabaseUrl(imageUrl) {
  if (!imageUrl || !imageUrl.includes('supabase.co')) {
    return {
      isSupabase: false,
      isValid: imageUrl?.startsWith('http') || false,
      type: 'external'
    };
  }
  
  const urlParts = imageUrl.split('/');
  const bucket = urlParts[6];
  const filename = urlParts[urlParts.length - 1];
  
  return {
    isSupabase: true,
    isValid: urlParts.length >= 8 && filename.includes('.'),
    bucket: bucket,
    filename: filename,
    isComplete: urlParts.length >= 8 && filename.includes('.'),
    isAbsolute: imageUrl.startsWith('http'),
    expectedBucket: bucket === 'article-images' || bucket === 'profile-images',
    type: 'supabase'
  };
}
