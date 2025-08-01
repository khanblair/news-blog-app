'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { handleImageError } from '@/lib/image-fallbacks';
import { 
  Clock, 
  Eye, 
  MessageCircle, 
  Heart, 
  TrendingUp,
  ChevronLeft,
  ChevronRight 
} from 'lucide-react';

export default function BreakingNewsMarquee() {
  const [breakingNews, setBreakingNews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    fetchBreakingNews();
  }, []);

  const fetchBreakingNews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/articles/breaking');
      
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.articles?.length > 0) {
          setBreakingNews(data.articles);
          setCurrentIndex(0);
        }
      }
    } catch (error) {
      console.error('Error fetching breaking news:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (breakingNews.length <= 1 || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % breakingNews.length;
        return nextIndex;
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [breakingNews.length, isHovered]);

  const nextNews = () => {
    if (breakingNews.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % breakingNews.length);
    }
  };

  const prevNews = () => {
    if (breakingNews.length > 0) {
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? breakingNews.length - 1 : prevIndex - 1
      );
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-2 md:py-3 mt-16 z-40">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex items-center gap-2 md:gap-4">
            <div className="bg-white text-red-600 px-2 py-1 md:px-3 md:py-1 rounded text-xs md:text-sm font-bold flex-shrink-0">
              <span className="hidden xs:inline">BREAKING</span>
              <span className="xs:hidden">🔥</span>
            </div>
            <div className="flex-1">
              <div className="animate-pulse bg-red-500/30 h-4 md:h-6 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!breakingNews.length) {
    return null;
  }

  const currentNews = breakingNews[currentIndex];

  if (!currentNews) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-2 md:py-3 relative overflow-hidden mt-16 z-40">
      <div className="absolute inset-0 bg-black/10"></div>
      
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 relative z-10">
        <div 
          className="flex items-center gap-2 md:gap-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Breaking Badge */}
          <div className="bg-white text-red-600 px-2 py-1 md:px-3 md:py-1 rounded text-xs md:text-sm font-bold flex items-center gap-1 flex-shrink-0">
            <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
            <span className="hidden xs:inline">BREAKING</span>
            <span className="xs:hidden">🔥</span>
          </div>

          {/* Navigation Arrows - Desktop Only */}
          {breakingNews.length > 1 && (
            <button
              onClick={prevNews}
              className="hidden md:block p-1 hover:bg-white/20 rounded transition-colors flex-shrink-0"
              aria-label="Previous news"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* News Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <Link 
                  href={`/articles/${currentNews?.id || ''}`}
                  className="block hover:underline transition-all duration-300 group w-full"
                >
                  <div className="flex items-center space-x-2 md:space-x-4">
                    {/* Article Image - Hidden on very small screens */}
                    {currentNews?.image_url && (
                      <div className="hidden sm:block flex-shrink-0">
                        <div className="w-12 h-9 md:w-16 md:h-12 lg:w-20 lg:h-14 rounded overflow-hidden bg-red-500/20">
                          <Image
                            src={currentNews.image_url}
                            alt={currentNews?.title || 'Breaking news'}
                            width={80}
                            height={56}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              handleImageError(e, 'breaking');
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Article Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-4">
                        <h3 className="text-sm md:text-lg font-semibold line-clamp-1 md:line-clamp-2 group-hover:text-red-100 transition-colors">
                          {currentNews?.title || 'Breaking News Update'}
                        </h3>
                        
                        <div className="flex items-center space-x-2 md:space-x-4 text-xs md:text-sm text-red-100 flex-shrink-0">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="hidden sm:inline">{formatDate(currentNews?.published_at || currentNews?.created_at)}</span>
                            <span className="sm:hidden">
                              {(() => {
                                const date = new Date(currentNews?.published_at || currentNews?.created_at);
                                const now = new Date();
                                const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
                                return diffInHours < 1 ? 'now' : `${diffInHours}h`;
                              })()}
                            </span>
                          </div>
                          
                          <div className="hidden lg:flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              <span>{currentNews?.total_reactions || 0}</span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" />
                              <span>{currentNews?.total_comments || 0}</span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              <span>{currentNews?.views || 0}</span>
                            </div>
                          </div>

                          {/* Mobile engagement stats */}
                          <div className="lg:hidden flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              <span>{currentNews?.total_reactions || 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" />
                              <span>{currentNews?.total_comments || 0}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Category and Author - Hidden on mobile to save space */}
                      <div className="hidden md:flex items-center gap-2 text-xs text-red-200 mt-1">
                        <span className="px-2 py-0.5 bg-white/20 rounded-full capitalize">
                          {currentNews?.category || 'News'}
                        </span>
                        <span>•</span>
                        <span>By {currentNews?.author?.username || 'Staff Writer'}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows - Desktop Only */}
          {breakingNews.length > 1 && (
            <button
              onClick={nextNews}
              className="hidden md:block p-1 hover:bg-white/20 rounded transition-colors flex-shrink-0"
              aria-label="Next news"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          {/* Progress Indicators - Desktop Only */}
          {breakingNews.length > 1 && (
            <div className="hidden lg:flex items-center gap-1 flex-shrink-0">
              {breakingNews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-white' : 'bg-white/40'
                  }`}
                  aria-label={`Go to news ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Mobile swipe indicator */}
          {breakingNews.length > 1 && (
            <div className="md:hidden flex items-center gap-1 flex-shrink-0">
              <div className="text-xs text-red-200">
                {currentIndex + 1}/{breakingNews.length}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile touch gestures area */}
      {breakingNews.length > 1 && (
        <div className="md:hidden absolute inset-0 flex">
          <button
            onClick={prevNews}
            className="flex-1 opacity-0"
            aria-label="Previous news"
          />
          <button
            onClick={nextNews}
            className="flex-1 opacity-0"
            aria-label="Next news"
          />
        </div>
      )}
    </div>
  );
}
