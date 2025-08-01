'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Eye, 
  MessageSquare, 
  ArrowUpRight, 
  Heart,
  Bookmark,
  Share2,
  TrendingUp,
  User,
  Pause,
  Play
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { handleImageError } from '@/lib/image-fallbacks';

// Mock data - replace with actual API calls
const mockLatestNews = [
  {
    id: 1,
    title: 'MMU Launches Revolutionary AI Research Lab for Student Innovation',
    content: 'Mountains of the Moon University unveils state-of-the-art artificial intelligence research laboratory, providing students with cutting-edge technology and resources...',
    category: 'university',
    image_url: null,
    published_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    views: 1284,
    comments_count: 23,
    author: { username: 'tech_reporter', profile_picture: null }
  },
  {
    id: 2,
    title: 'Fort Portal Cultural Festival Breaks Attendance Records',
    content: 'The annual Tooro Cultural Festival attracted over 15,000 visitors, showcasing traditional dance, music, and local artisan crafts from across the region...',
    category: 'regional',
    image_url: null,
    published_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    views: 892,
    comments_count: 17,
    author: { username: 'culture_reporter', profile_picture: null }
  },
  {
    id: 3,
    title: 'New Water Treatment Plant Addresses Regional Shortage',
    content: 'Kabarole District officially opens modern water treatment facility, providing clean water access to over 50,000 residents amid ongoing dry season challenges...',
    category: 'regional',
    image_url: null,
    published_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    views: 1456,
    comments_count: 31,
    author: { username: 'environment_reporter', profile_picture: null }
  },
  {
    id: 4,
    title: 'Student Startup Wins National Innovation Competition',
    content: 'MMU students develop groundbreaking mobile app for farmers, securing first place in Uganda National Innovation Challenge and $10,000 funding...',
    category: 'university',
    image_url: null,
    published_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    views: 2103,
    comments_count: 45,
    author: { username: 'student_reporter', profile_picture: null }
  },
  {
    id: 5,
    title: 'Regional Sports Championship Brings Unity to Communities',
    content: 'Inter-district sports competition showcases athletic talent while fostering collaboration between Fort Portal, Kasese, and surrounding communities...',
    category: 'sports',
    image_url: null,
    published_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    views: 743,
    comments_count: 12,
    author: { username: 'sports_reporter', profile_picture: null }
  },
  {
    id: 6,
    title: 'Digital Library Initiative Transforms Student Learning',
    content: 'New digital resource platform provides 24/7 access to academic materials, research databases, and collaborative study tools for university students...',
    category: 'university',
    image_url: null,
    published_at: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
    views: 1567,
    comments_count: 28,
    author: { username: 'education_reporter', profile_picture: null }
  }
];

const categoryColors = {
  university: 'from-navy-blue-500 to-navy-blue-700',
  regional: 'from-maroon-500 to-maroon-700',
  national: 'from-navy-blue-600 to-maroon-600',
  world: 'from-maroon-600 to-navy-blue-600',
  sports: 'from-navy-blue-400 to-maroon-500',
  entertainment: 'from-maroon-400 to-navy-blue-500'
};

const categoryIcons = {
  university: '🎓',
  regional: '🏘️',
  national: '🏛️',
  world: '🌍',
  sports: '⚽',
  entertainment: '🎭'
};

export default function LatestNewsSlider() {
  const [news, setNews] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [loading, setLoading] = useState(true);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetchLatestNews();
    updateItemsPerSlide();
    window.addEventListener('resize', updateItemsPerSlide);
    return () => window.removeEventListener('resize', updateItemsPerSlide);
  }, []);

  useEffect(() => {
    if (isAutoPlaying && news.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide(prev => 
          prev >= Math.ceil(news.length / itemsPerSlide) - 1 ? 0 : prev + 1
        );
      }, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isAutoPlaying, news.length, itemsPerSlide]);

  const updateItemsPerSlide = () => {
    const width = window.innerWidth;
    if (width < 640) setItemsPerSlide(1);
    else if (width < 1024) setItemsPerSlide(2);
    else setItemsPerSlide(3);
  };

  const fetchLatestNews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/articles/latest?limit=12');
      
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.articles?.length > 0) {
          setNews(data.articles);
        } else {
          setNews(mockLatestNews);
        }
      } else {
        setNews(mockLatestNews);
      }
    } catch (error) {
      console.error('Error fetching latest news:', error);
      setNews(mockLatestNews);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide(prev => 
      prev >= Math.ceil(news.length / itemsPerSlide) - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide(prev => 
      prev === 0 ? Math.ceil(news.length / itemsPerSlide) - 1 : prev - 1
    );
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffInMinutes = Math.floor((now - published) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-navy-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-navy-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const totalSlides = Math.ceil(news.length / itemsPerSlide);
  const currentNews = news.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide
  );

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-navy-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-navy-blue-900/20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-maroon-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-navy-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-maroon-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-maroon-600 dark:text-maroon-400 uppercase tracking-wider">
              Breaking Updates
            </span>
            <div className="w-2 h-2 bg-navy-blue-500 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Latest <span className="bg-gradient-to-r from-maroon-600 to-navy-blue-600 bg-clip-text text-transparent">News</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Stay ahead with real-time updates from university, regional, and global sources
          </p>
        </motion.div>

        {/* Slider Controls */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-maroon-500" />
            </button>
            
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-navy-blue-500" />
            </button>

            <button
              onClick={toggleAutoPlay}
              className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
              aria-label={isAutoPlaying ? 'Pause autoplay' : 'Start autoplay'}
            >
              {isAutoPlaying ? (
                <Pause className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-red-500" />
              ) : (
                <Play className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-green-500" />
              )}
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center space-x-2">
            {[...Array(totalSlides)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-gradient-to-r from-maroon-500 to-navy-blue-500 scale-125'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* News Slider */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentNews.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/articles/${article.id}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                      {/* Article Image/Category Visual */}
                      <div className="h-48 relative overflow-hidden">
                        {article.image_url && article.image_url.trim() !== '' ? (
                          <img
                            src={article.image_url}
                            alt={article.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            onError={(e) => {
                              handleImageError(e, 'article');
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        
                        {/* Fallback category placeholder */}
                        <div className={`${article.image_url && article.image_url.trim() !== '' ? 'hidden' : 'flex'} w-full h-full bg-gradient-to-br ${categoryColors[article.category] || 'from-gray-400 to-gray-600'} items-center justify-center`}>
                          <div className="absolute inset-0 bg-black/20"></div>
                          <div className="relative text-center text-white">
                            <div className="text-4xl mb-2">
                              {categoryIcons[article.category] || '📰'}
                            </div>
                            <span className="text-sm font-semibold uppercase tracking-wider">
                              {article.category}
                            </span>
                          </div>
                        </div>
                        
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 right-4">
                            <ArrowUpRight className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      </div>

                      {/* Article Content */}
                      <div className="p-6">
                        {/* Category Badge */}
                        <div className="flex items-center justify-between mb-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${categoryColors[article.category] || 'from-gray-500 to-gray-600'}`}>
                            {article.category.toUpperCase()}
                          </span>
                          <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                            <Clock className="w-3 h-3" />
                            <span>{formatTimeAgo(article.published_at)}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-maroon-600 dark:group-hover:text-maroon-400 transition-colors">
                          {article.title}
                        </h3>

                        {/* Content Preview */}
                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
                          {article.content?.replace(/<[^>]*>/g, '').substring(0, 120)}...
                        </p>

                        {/* Article Stats */}
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                          <span className="font-medium">
                            by {article.author?.username || 'Staff Writer'}
                          </span>
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                              <Eye className="w-3 h-3" />
                              <span>{article.views || 0}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageSquare className="w-3 h-3" />
                              <span>{article.comments_count || 0}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          {/* <Link
            href="/articles"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-maroon-600 to-navy-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <span>View All Articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link> */}
        </motion.div>
      </div>
    </section>
  );
}
