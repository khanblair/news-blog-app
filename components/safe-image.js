'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FileText, ImageIcon } from 'lucide-react';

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

  const getCategoryColor = (cat) => {
    const colors = {
      university: 'from-blue-500 to-indigo-600',
      regional: 'from-purple-500 to-pink-600',
      national: 'from-red-500 to-orange-600',
      world: 'from-green-500 to-teal-600',
      sports: 'from-yellow-500 to-orange-600',
      jokes: 'from-pink-500 to-rose-600',
      general: 'from-gray-500 to-slate-600'
    };
    return colors[cat] || colors.general;
  };

  const handleImageError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  // If there's an error or no src, show fallback
  if (imageError || !src) {
    if (fallback) {
      return fallback;
    }

    return (
      <div 
        className={`bg-gradient-to-br ${getCategoryColor(category)} flex items-center justify-center relative ${className}`}
        style={!fill ? { width, height } : undefined}
      >
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded" />
        )}
        <div className="text-center text-white">
          <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-80" />
          <p className="text-sm font-medium opacity-90">
            {category.charAt(0).toUpperCase() + category.slice(1)} News
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div 
          className="absolute inset-0 bg-gray-200 animate-pulse rounded z-10"
          style={!fill ? { width, height } : undefined}
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={`${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onError={handleImageError}
        onLoad={handleImageLoad}
        {...props}
      />
    </div>
  );
}
