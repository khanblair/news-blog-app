'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FileText, ImageIcon } from 'lucide-react';
import { validateSupabaseImageUrl, getCategoryPlaceholder, analyzeSupabaseUrl } from '@/lib/image-utils';

export default function SafeImage({ 
  src, 
  alt, 
  fill = false, 
  width, 
  height, 
  className = '', 
  fallback = null,
  category = 'general',
  ...props 
}) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [validatedSrc, setValidatedSrc] = useState(null);

  // Validate and clean the image URL when src changes
  useEffect(() => {
    if (!src) {
      setValidatedSrc(null);
      return;
    }

    const validated = validateSupabaseImageUrl(src);
    setValidatedSrc(validated);
    
    // Reset error state when src changes
    setImageError(false);
    setIsLoading(true);

    // Debug logging (only for development)
    if (process.env.NODE_ENV === 'development') {
      const analysis = analyzeSupabaseUrl(src);
      console.log('�️ SafeImage - URL Analysis:', {
        original: src,
        validated: validated,
        analysis: analysis,
        category: category,
        alt: alt?.substring(0, 50)
      });
    }
  }, [src, category, alt]);

  const getCategoryColor = (cat) => {
    const colors = {
      university: 'from-navy-blue-500 to-navy-blue-700',
      regional: 'from-green-500 to-green-700',
      national: 'from-maroon-500 to-maroon-700',
      world: 'from-purple-500 to-purple-700',
      sports: 'from-orange-500 to-orange-700',
      jokes: 'from-yellow-500 to-yellow-600',
      general: 'from-gray-500 to-slate-600'
    };
    return colors[cat] || colors.general;
  };

  const handleImageError = () => {
    if (process.env.NODE_ENV === 'development') {
      console.log('❌ Image failed to load:', src);
      console.log('❌ Error details:', { 
        src, 
        category, 
        alt: alt?.substring(0, 30),
        isSupabaseUrl: src?.includes('supabase'),
        isComplete: src && src.split('/').length > 5,
        hasFilename: src && src.split('/').pop().includes('.')
      });
      
      // Additional debugging for Supabase URLs
      if (src?.includes('supabase')) {
        const urlParts = src.split('/');
        console.log('🔍 Supabase URL analysis:', {
          protocol: urlParts[0],
          domain: urlParts[2],
          pathLength: urlParts.length,
          bucket: urlParts[6],
          filename: urlParts[urlParts.length - 1],
          isCompleteUrl: urlParts.length >= 8 && urlParts[urlParts.length - 1].includes('.')
        });
      }
    }
    setImageError(true);
    setIsLoading(false);
  };

  const handleImageLoad = () => {
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ Image loaded successfully:', src);
    }
    setIsLoading(false);
  };

  // If there's an error, no src, or validation failed, show fallback
  if (imageError || !src || !validatedSrc) {
    if (process.env.NODE_ENV === 'development') {
      console.log('🎨 Showing fallback for:', { 
        src: src?.substring(0, 50), 
        validatedSrc: validatedSrc?.substring(0, 50),
        imageError, 
        category 
      });
    }
    
    if (fallback) {
      return fallback;
    }

    // Use category placeholder as ultimate fallback
    const placeholderSrc = getCategoryPlaceholder(category);
    
    return (
      <div className={`relative ${className}`}>
        <Image
          src={placeholderSrc}
          alt={`${category} news placeholder`}
          fill={fill}
          width={!fill ? width : undefined}
          height={!fill ? height : undefined}
          className="object-cover"
          {...props}
        />
        {/* Overlay indicator for placeholder */}
        {process.env.NODE_ENV === 'development' && (
          <div className="absolute top-0 right-0 z-50 bg-yellow-500 text-black text-xs px-1 rounded">
            📷 Placeholder
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Debug overlay in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-0 left-0 z-50 bg-black/80 text-white text-xs p-1 rounded">
          {isLoading ? '🔄 Loading...' : imageError ? '❌ Error' : '✅ OK'}
        </div>
      )}
      
      {isLoading && (
        <div 
          className="absolute inset-0 bg-gray-200 animate-pulse rounded z-10"
          style={!fill ? { width, height } : undefined}
        />
      )}
      <Image
        src={validatedSrc}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={`${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 object-cover`}
        onError={handleImageError}
        onLoad={handleImageLoad}
        {...props}
      />
    </div>
  );
}
