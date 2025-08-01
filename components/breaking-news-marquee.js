'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Clock, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';

export default function BreakingNewsMarquee() {
  const [breakingNews, setBreakingNews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBreakingNews();
    
    // Only set up interval if we have breaking news
    let interval;
    if (breakingNews.length > 0) {
      // Auto-rotate news every 8 seconds
      interval = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % breakingNews.length);
      }, 8000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [breakingNews.length]);

  const fetchBreakingNews = async () => {
    try {
      // Fetch latest 5 articles for breaking news
      const response = await fetch('/api/articles?status=published&limit=5&sortBy=created_at');
      if (response.ok) {
        const data = await response.json();
        setBreakingNews(data);
        // Reset current index when news is updated
        setCurrentIndex(0);
      }
    } catch (error) {
      console.error('Failed to fetch breaking news:', error);
      setBreakingNews([]);
      setCurrentIndex(0);
    } finally {
      setLoading(false);
    }
  };

  if (loading || breakingNews.length === 0) {
    return (
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 dark:from-red-700 dark:via-red-600 dark:to-orange-600 text-white py-2 border-b border-red-400 dark:border-red-500 mt-16">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="flex items-center space-x-1 sm:space-x-2 animate-pulse">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white/30 rounded"></div>
              <div className="w-16 sm:w-20 h-3 sm:h-4 bg-white/30 rounded"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="w-full max-w-xs sm:max-w-md h-3 sm:h-4 bg-white/30 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentNews = breakingNews[currentIndex];

  // Don't render if there's no current news
  if (!currentNews) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 dark:from-red-700 dark:via-red-600 dark:to-orange-600 text-white shadow-lg border-b border-red-400 dark:border-red-500 relative overflow-hidden mt-16">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 relative">
        <div className="flex items-center py-2 sm:py-3 space-x-2 sm:space-x-4">
          {/* Breaking News Label */}
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <div className="relative">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 animate-pulse" />
              <div className="absolute inset-0 w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 animate-ping opacity-75">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
            <span className="font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/20 px-2 sm:px-3 py-1 rounded-full backdrop-blur-sm whitespace-nowrap">
              Breaking
            </span>
          </div>

          {/* News Content */}
          <div className="flex-1 min-w-0 overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <Link 
                href={`/articles/${currentNews?.id || ''}`}
                className="block hover:underline transition-all duration-300 group w-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0">
                  {/* Time and Category - Mobile: Stacked, Desktop: Inline */}
                  <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-medium text-yellow-200 whitespace-nowrap">
                        {currentNews?.created_at ? new Date(currentNews.created_at).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        }) : '--:--'}
                      </span>
                    </div>
                    
                    <span className="text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 bg-white/20 rounded text-yellow-200 uppercase font-semibold whitespace-nowrap">
                      {currentNews?.category || 'News'}
                    </span>
                  </div>

                  {/* Title - Full width on mobile */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base font-medium group-hover:text-yellow-200 transition-colors line-clamp-1 sm:line-clamp-1">
                      {currentNews?.title || 'Breaking News'}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Navigation Dots - Show on all screens but smaller on mobile */}
          <div className="flex items-center space-x-1 sm:space-x-2 ml-2 sm:ml-6 flex-shrink-0">
            {breakingNews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-yellow-300 scale-125' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`View news ${index + 1}`}
              />
            ))}
          </div>

          {/* Trending Indicator - Hidden on small screens */}
          <div className="hidden sm:flex items-center space-x-2 ml-2 sm:ml-4 flex-shrink-0">
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300" />
            <span className="text-xs font-medium text-yellow-200 whitespace-nowrap">Live</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <motion.div
          className="h-full bg-yellow-300"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 8, ease: "linear", repeat: Infinity }}
        />
      </div>
    </div>
  );
}
