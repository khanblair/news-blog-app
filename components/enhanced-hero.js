'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Clock, 
  ArrowRight,
  Eye,
  MessageCircle,
  Heart,
  Bookmark,
  Share2,
  ChevronLeft,
  Play
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const categoryColors = {
  university: 'from-navy-blue-500 to-navy-blue-700',
  regional: 'from-maroon-500 to-maroon-700',
  national: 'from-navy-blue-600 to-maroon-600',
  world: 'from-maroon-600 to-navy-blue-600',
  sports: 'from-navy-blue-400 to-maroon-500',
  jokes: 'from-maroon-400 to-navy-blue-500'
};

const categories = [
  { name: 'University', key: 'university', icon: '🎓', description: 'Campus news & events' },
  { name: 'Regional', key: 'regional', icon: '🏘️', description: 'Local community stories' },
  { name: 'National', key: 'national', icon: '🏛️', description: 'Country-wide coverage' },
  { name: 'World', key: 'world', icon: '🌍', description: 'Global perspectives' },
  { name: 'Sports', key: 'sports', icon: '⚽', description: 'Athletic achievements' },
  { name: 'Entertainment', key: 'jokes', icon: '🎭', description: 'Fun & lifestyle' }
];

// Mock featured articles as fallback
const mockFeaturedArticles = [
  {
    id: 1,
    title: 'Fort Portal Hosts Annual Cultural Festival',
    content: 'On July 20, 2025, Fort Portal welcomed thousands to the annual Tooro Cultural Festival, celebrating...',
    category: 'regional',
    image_url: null, // Will use category gradient instead
    published_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    author: { username: 'sarah_reporter', profile_picture: null }
  },
  {
    id: 2,
    title: 'MMU Launches New Computer Science Lab to Support Student Innovation',
    content: 'Mountains of the Moon University (MMU) unveiled a state-of-the-art computer science laboratory...',
    category: 'university',
    image_url: null, // Will use category gradient instead
    published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    author: { username: 'tech_reporter', profile_picture: null }
  },
  {
    id: 3,
    title: 'Kabarole District Faces Water Shortage Amid Dry Season',
    content: 'Kabarole District, home to MMU, is grappling with a water shortage as the dry season intensifies...',
    category: 'regional',
    image_url: null, // Will use category gradient instead
    published_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    author: { username: 'environment_reporter', profile_picture: null }
  },
  {
    id: 4,
    title: 'MMU Student Develops App to Track Campus Events',
    content: 'A third-year software engineering student at Mountains of the Moon University has developed...',
    category: 'university',
    image_url: null, // Will use category gradient instead
    published_at: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
    author: { username: 'student_reporter', profile_picture: null }
  }
];

export default function EnhancedHero() {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categoryStats, setCategoryStats] = useState({});
  const [recentStats, setRecentStats] = useState({});

  useEffect(() => {
    fetchFeaturedArticles();
    fetchCategoryStats();
  }, []);

  const fetchCategoryStats = async () => {
    try {
      const response = await fetch('/api/articles/category-stats');
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setCategoryStats(data.stats);
          setRecentStats(data.recentStats || {});
        }
      }
    } catch (error) {
      console.error('Error fetching category stats:', error);
    }
  };

  useEffect(() => {
    // Reset current slide when featured articles change
    if (featuredArticles.length > 0) {
      setCurrentSlide(0);
    }
  }, [featuredArticles]);

  useEffect(() => {
    // Auto-rotate slides every 10 seconds, only if we have articles
    if (featuredArticles.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % featuredArticles.length);
      }, 10000);

      return () => clearInterval(interval);
    }
  }, [featuredArticles.length]);

  useEffect(() => {
    // Debounced search suggestions
    if (searchQuery.length > 2) {
      const debounce = setTimeout(() => {
        fetchSearchSuggestions(searchQuery);
      }, 300);
      return () => clearTimeout(debounce);
    } else {
      setSearchSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const fetchFeaturedArticles = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/articles/featured');
      
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.articles?.length > 0) {
          setFeaturedArticles(data.articles);
        }
      }
    } catch (error) {
      console.error('Error fetching featured articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSearchSuggestions = async (query) => {
    try {
      const response = await fetch(`/api/articles/search?q=${encodeURIComponent(query)}&limit=5`);
      if (response.ok) {
        const data = await response.json();
        setSearchSuggestions(data);
        setShowSuggestions(true);
      }
    } catch (error) {
      console.error('Failed to fetch search suggestions:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  if (loading) {
    return (
      <section className="relative min-h-[90vh] bg-gradient-to-br from-gray-50 to-navy-blue-50 dark:from-gray-900 dark:to-navy-blue-900/20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-navy-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading featured content...</p>
        </div>
      </section>
    );
  }

  const currentArticle = featuredArticles[currentSlide];

  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-gray-50 via-white to-navy-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-navy-blue-900/20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-transparent to-gray-200 dark:from-gray-700 dark:via-transparent dark:to-gray-700 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="pt-16 pb-8 min-h-[90vh] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-2 text-navy-blue-600 dark:text-navy-blue-400">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Latest Updates</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                  Stay{' '}
                  <span className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 bg-clip-text text-transparent">
                    Informed
                  </span>
                  <br />
                  Stay{' '}
                  <span className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 bg-clip-text text-transparent">
                    Connected
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg">
                  Your premier source for university news, regional updates, and global perspectives. 
                  Join our community of informed readers.
                </p>
              </motion.div>

              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <form onSubmit={handleSearch} className="relative">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-navy-blue-600 transition-colors" />
                    <Input
                      type="text"
                      placeholder="Search articles, topics, or authors..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => searchSuggestions.length > 0 && setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                      className="pl-12 pr-16 py-4 text-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-600 focus:border-navy-blue-500 dark:focus:border-navy-blue-400 rounded-2xl shadow-lg"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-navy-blue-600 hover:bg-navy-blue-700 text-white rounded-xl"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </form>

                {/* Search Suggestions */}
                <AnimatePresence>
                  {showSuggestions && searchSuggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 backdrop-blur-sm z-50"
                    >
                      {searchSuggestions.map((article) => (
                        <Link
                          key={article.id}
                          href={`/articles/${article.id}`}
                          className="flex items-center space-x-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-100 to-blue-100 dark:from-navy-blue-900 dark:to-blue-900 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-semibold text-navy-blue-700 dark:text-navy-blue-300">
                              {article.category.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 dark:text-white line-clamp-1">
                              {article.title}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {article.category} • {new Date(article.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Category Quick Access */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Access</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map((category, index) => {
                    const count = (categoryStats && categoryStats[category.key]) || 0;
                    const recentCount = (recentStats && recentStats[category.key]) || 0;
                    
                    return (
                      <motion.div
                        key={category.key}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 * index }}
                      >
                        <Link
                          href={`/${category.key}`}
                          className="group block p-3 bg-white/60 dark:bg-gray-800/60 rounded-xl hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 border border-gray-200 dark:border-gray-600 hover:shadow-lg hover:scale-105 relative overflow-hidden"
                        >
                          {/* Recent activity indicator */}
                          {recentCount > 0 && (
                            <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          )}
                          
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-2xl">{category.icon}</span>
                            <div className="text-right">
                              <div className="text-sm font-bold text-navy-blue-600 dark:text-navy-blue-400">
                                {count}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                article{count !== 1 ? 's' : ''}
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white group-hover:text-navy-blue-600 dark:group-hover:text-navy-blue-400 transition-colors">
                              {category.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {category.description}
                            </p>
                            {recentCount > 0 && (
                              <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">
                                +{recentCount} new today
                              </p>
                            )}
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Featured Article Spotlight */}
            <div className="relative">
              {featuredArticles.length > 0 ? (
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative group"
                >
                  <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                    {/* Article Image */}
                    {currentArticle?.image_url ? (
                      <img
                        src={currentArticle.image_url}
                        alt={currentArticle.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${categoryColors[currentArticle?.category] || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
                        <div className="text-center text-white">
                          <div className="text-6xl mb-4">
                            {categories.find(c => c.key === currentArticle?.category)?.icon || '📰'}
                          </div>
                          <p className="text-xl font-bold">{currentArticle?.category}</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${categoryColors[currentArticle?.category] || 'from-gray-500 to-gray-700'}`}>
                            {currentArticle?.category?.toUpperCase()}
                          </span>
                          <div className="flex items-center space-x-2 text-white/80">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">
                              {currentArticle?.created_at ? new Date(currentArticle.created_at).toLocaleDateString() : 'Recent'}
                            </span>
                          </div>
                        </div>
                        
                        <h3 className="text-2xl md:text-3xl font-bold text-white line-clamp-3">
                          {currentArticle?.title || 'Featured Article'}
                        </h3>
                        
                        <p className="text-white/90 line-clamp-2">
                          {currentArticle?.content ? currentArticle.content.replace(/<[^>]*>/g, '').substring(0, 150) + '...' : 'Discover the latest news and stories...'}
                        </p>
                        
                        <Link href={`/articles/${currentArticle?.id || 1}`}>
                          <Button className="bg-white text-gray-900 hover:bg-gray-100 transition-colors">
                            Read Full Article
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Play Button Overlay */}
                    <div className="absolute top-6 right-6">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Article Navigation */}
                  {featuredArticles.length > 1 && (
                    <div className="flex items-center justify-center mt-6 space-x-2">
                      {featuredArticles.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide
                              ? 'bg-navy-blue-600 scale-125'
                              : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                          }`}
                          aria-label={`View article ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                /* Fallback when no featured articles */
                <div className="h-[600px] rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <div className="text-6xl mb-4">📰</div>
                    <h3 className="text-xl font-semibold mb-2">No Featured Articles</h3>
                    <p className="text-sm">Check back soon for featured content</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2 text-gray-500 dark:text-gray-400">
          <span className="text-sm font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-gray-400 dark:bg-gray-500 rounded-full mt-2"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
