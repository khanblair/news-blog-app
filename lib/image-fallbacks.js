// Utility functions for handling images and fallbacks

// Create a simple placeholder data URL
export const createPlaceholderDataUrl = (width = 400, height = 300, text = 'Image') => {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#f3f4f6"/>
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="#d1d5db" stroke-width="2"/>
      <text x="${width / 2}" y="${height / 2}" font-family="Arial" font-size="${Math.min(width, height) / 15}" fill="#6b7280" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

export const handleImageError = (e, fallbackType = 'article') => {
  // Prevent infinite loops by checking if error has already been handled
  if (e.target.dataset.errorHandled) {
    return;
  }
  
  e.target.dataset.errorHandled = 'true';
  
  // Different placeholder configurations
  const placeholderConfig = {
    article: { width: 400, height: 300, text: 'Article Image' },
    profile: { width: 100, height: 100, text: 'Profile' },
    developer: { width: 200, height: 200, text: 'Developer' },
    breaking: { width: 300, height: 200, text: 'Breaking News' }
  };
  
  const config = placeholderConfig[fallbackType] || placeholderConfig.article;
  e.target.src = createPlaceholderDataUrl(config.width, config.height, config.text);
};

export const getImageSrc = (src, fallback = null) => {
  if (!src || src.trim() === '') {
    return fallback || createPlaceholderDataUrl();
  }
  return src;
};

// Category-specific placeholder colors
export const getCategoryPlaceholder = (category) => {
  const categoryData = {
    university: { emoji: '🎓', name: 'University' },
    regional: { emoji: '🏘️', name: 'Regional' },
    national: { emoji: '🏛️', name: 'National' },
    world: { emoji: '🌍', name: 'World' },
    sports: { emoji: '⚽', name: 'Sports' },
    jokes: { emoji: '🎭', name: 'Entertainment' }
  };
  
  return categoryData[category] || categoryData.university;
};
