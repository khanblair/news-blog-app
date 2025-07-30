'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  TrendingUp, 
  Filter, 
  Eye, 
  MessageSquare, 
  BookOpen,
  ChevronDown,
  Zap,
  Users,
  Calendar
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { formatRelativeTime, getCategoryColor } from '@/lib/utils';

const categories = [
  { key: 'all', name: 'All News', icon: '📰' },
  { key: 'university', name: 'University', icon: '🎓' },
  { key: 'regional', name: 'Regional', icon: '🏘️' },
  { key: 'national', name: 'National', icon: '🏛️' },
  { key: 'world', name: 'World', icon: '🌍' },
  { key: 'sports', name: 'Sports', icon: '⚽' },
  { key: 'jokes', name: 'Entertainment', icon: '🎭' }
];

const sortOptions = [
  { key: 'latest', name: 'Latest First', icon: Clock },
  { key: 'trending', name: 'Trending', icon: TrendingUp },
  { key: 'popular', name: 'Most Read', icon: Eye }
];

export default function LatestNewsHub() {
  const [articles, setArticles] = useState([]);
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('latest');
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    totalArticles: 0,
    todayArticles: 0,
    totalViews: 0
  });

  useEffect(() => {
    fetchLatestNews();
    fetchTrendingNews();
    fetchStats();
  }, [selectedCategory, selectedSort]);

  const fetchLatestNews = async () => {
    setLoading(true);
    try {
      const categoryParam = selectedCategory !== 'all' ? `&category=${selectedCategory}` : '';
      const sortParam = `&sortBy=${selectedSort === 'latest' ? 'created_at' : selectedSort === 'trending' ? 'views' : 'views'}`;
      
      const response = await fetch(`/api/articles?status=published&limit=12${categoryParam}${sortParam}`);
      if (response.ok) {
        const data = await response.json();
        setArticles(data);
      }
    } catch (error) {
      console.error('Failed to fetch latest news:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTrendingNews = async () => {
    try {
      const response = await fetch('/api/articles?status=published&limit=5&sortBy=views');
      if (response.ok) {
        const data = await response.json();
        setTrendingArticles(data);
      }
    } catch (error) {
      console.error('Failed to fetch trending news:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/articles/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const getReadTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.replace(/<[^>]*>/g, '').split(' ').length;
    const readTime = Math.ceil(words / wordsPerMinute);
    return `${readTime} min read`;
  };

  return (
    <section className="py-16 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-blue-50/50 to-maroon-50/50 dark:from-navy-blue-900/10 dark:to-maroon-900/10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-navy-blue-400/10 to-maroon-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-maroon-400/10 to-navy-blue-400/10 rounded-full blur-3xl" />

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
            <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Live News Feed
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Latest <span className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 bg-clip-text text-transparent">Updates</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Stay informed with real-time news updates from across campus and beyond
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-gradient-to-r from-navy-blue-500 to-navy-blue-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8" />
            <div className="relative">
              <BookOpen className="w-8 h-8 mb-3" />
              <p className="text-3xl font-bold">{stats.totalArticles.toLocaleString()}</p>
              <p className="text-navy-blue-100">Total Articles</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-maroon-500 to-maroon-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8" />
            <div className="relative">
              <Calendar className="w-8 h-8 mb-3" />
              <p className="text-3xl font-bold">{stats.todayArticles}</p>
              <p className="text-maroon-100">Published Today</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8" />
            <div className="relative">
              <Eye className="w-8 h-8 mb-3" />
              <p className="text-3xl font-bold">{(stats.totalViews / 1000).toFixed(1)}K</p>
              <p className="text-gray-100">Total Views</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700">
                {/* Category Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.key}
                      onClick={() => setSelectedCategory(category.key)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedCategory === category.key
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <span className="mr-2">{category.icon}</span>
                      {category.name}
                    </button>
                  ))}
                </div>

                {/* Sort Options */}
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.key} value={option.key}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Articles Grid */}
            <AnimatePresence mode="wait">
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-2xl mb-4" />
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
                        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <motion.div
                  key={`${selectedCategory}-${selectedSort}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {articles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group"
                    >
                      <Link href={`/articles/${article.id}`}>
                        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 transition-all duration-500 group-hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                          {/* Image */}
                          <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                            {article.image_url ? (
                              <img
                                src={article.image_url}
                                alt={article.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 flex items-center justify-center">
                                <span className="text-4xl">
                                  {categories.find(c => c.key === article.category)?.icon || '📰'}
                                </span>
                              </div>
                            )}
                            
                            <div className="absolute top-4 left-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(article.category)}`}>
                                {article.category.toUpperCase()}
                              </span>
                            </div>

                            <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm rounded-full p-2">
                              <Clock className="w-4 h-4 text-white" />
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                              <span>{formatRelativeTime(article.created_at)}</span>
                              <span>•</span>
                              <span>{getReadTime(article.content)}</span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {article.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                              {article.content.replace(/<[^>]*>/g, '').substring(0, 120)}...
                            </p>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center space-x-1">
                                  <Eye className="w-4 h-4" />
                                  <span>{article.views || 0}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MessageSquare className="w-4 h-4" />
                                  <span>{article.comments_count || 0}</span>
                                </div>
                              </div>

                              <div className="text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-sm font-medium">Read more →</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Load More Button */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 hover:from-navy-blue-700 hover:to-maroon-700 text-white px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Load More Articles
                <ChevronDown className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>

          {/* Sidebar - Trending */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="sticky top-8"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Trending Now</h3>
                </div>

                <div className="space-y-4">
                  {trendingArticles.map((article, index) => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.id}`}
                      className="block group"
                    >
                      <div className="flex space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <div className="flex-shrink-0 w-2 h-16 bg-gradient-to-b from-maroon-500 to-navy-blue-500 rounded-full" />
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-lg font-bold text-red-500">#{index + 1}</span>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(article.category)}`}>
                              {article.category}
                            </span>
                          </div>
                          
                          <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {article.title}
                          </h4>
                          
                          <div className="flex items-center space-x-2 mt-2 text-xs text-gray-500 dark:text-gray-400">
                            <Eye className="w-3 h-3" />
                            <span>{article.views || 0} views</span>
                            <span>•</span>
                            <span>{formatRelativeTime(article.created_at)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                  <Link href="/articles?sort=trending">
                    <Button variant="outline" className="w-full">
                      View All Trending
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
