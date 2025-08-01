'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Calendar, 
  User, 
  Eye, 
  Heart, 
  MessageCircle,
  Share2,
  Bookmark,
  ChevronRight,
  Filter,
  Search,
  TrendingUp
} from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const categoryInfo = {
  university: {
    title: 'University News',
    description: 'Latest news and updates from MMU and academic institutions',
    color: 'from-blue-600 to-purple-600',
    icon: '🎓'
  },
  regional: {
    title: 'Regional News',
    description: 'Local news and events from your community',
    color: 'from-green-600 to-blue-600',
    icon: '🏘️'
  },
  national: {
    title: 'National News',
    description: 'Breaking news and updates from across the nation',
    color: 'from-red-600 to-orange-600',
    icon: '🏛️'
  },
  world: {
    title: 'World News',
    description: 'International news and global developments',
    color: 'from-purple-600 to-pink-600',
    icon: '🌍'
  },
  sports: {
    title: 'Sports News',
    description: 'Latest sports news, scores, and athlete updates',
    color: 'from-orange-600 to-red-600',
    icon: '⚽'
  },
  jokes: {
    title: 'Jokes & Fun',
    description: 'Light-hearted content and entertaining stories',
    color: 'from-yellow-500 to-orange-500',
    icon: '😄'
  }
};

export default function CategoryPage({ category }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [featuredArticle, setFeaturedArticle] = useState(null);

  const categoryData = categoryInfo[category] || categoryInfo.university;

  useEffect(() => {
    fetchArticles();
  }, [category, sortBy]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        category,
        status: 'published',
        sort: sortBy,
        limit: '20'
      });

      const response = await fetch(`/api/articles?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setArticles(data.articles || []);
        // Set the first article as featured if it exists
        if (data.articles && data.articles.length > 0) {
          setFeaturedArticle(data.articles[0]);
        }
      } else if (Array.isArray(data)) {
        // Handle legacy API format
        setArticles(data);
        if (data.length > 0) {
          setFeaturedArticle(data[0]);
        }
      } else {
        console.error('Unexpected API response format:', data);
        setArticles([]);
      }
    } catch (error) {
      console.error('Error fetching articles:', error);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = articles.filter(article =>
    article && article.title && article.content &&
    (article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.content.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid date';
    }
  };

  const truncateContent = (content, maxLength = 150) => {
    if (!content || typeof content !== 'string') return '';
    if (content.length <= maxLength) return content;
    return content.substr(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="pt-16 flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-blue"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className={`bg-gradient-to-br ${categoryData.color} text-white py-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="text-6xl mb-4">{categoryData.icon}</div>
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
                {categoryData.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                {categoryData.description}
              </p>
              <div className="mt-8 flex justify-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                  <span className="text-white/90">{filteredArticles.length} articles available</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                />
              </div>

              {/* Sort */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Most Popular</option>
                    <option value="trending">Trending</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        {featuredArticle && (
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-navy-blue" />
                  <h2 className="text-2xl font-headline font-bold text-navy-blue dark:text-white">
                    Featured Article
                  </h2>
                </div>
                
                <Link href={`/articles/${featuredArticle.id}`}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                    <div className="md:flex">
                      <div className="md:w-1/2">
                        <div className="h-64 md:h-full relative">
                          <Image
                            src={featuredArticle.image_url || '/placeholder-article.jpg'}
                            alt={featuredArticle.title}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              e.target.src = '/placeholder-article.jpg';
                            }}
                          />
                        </div>
                      </div>
                      <div className="md:w-1/2 p-8">
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(featuredArticle.published_at || featuredArticle.created_at)}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {featuredArticle.author?.username || 'Anonymous'}
                          </div>
                        </div>
                        
                        <h3 className="text-2xl font-headline font-bold text-gray-900 dark:text-white mb-4">
                          {featuredArticle.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {truncateContent(featuredArticle.content, 200)}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              <span>0</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              <span>0</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-4 h-4" />
                              <span>0</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center text-navy-blue font-medium">
                            Read More
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </div>
          </section>
        )}

        {/* Articles Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-headline font-bold text-navy-blue dark:text-white">
                All Articles
              </h2>
              <span className="text-gray-600 dark:text-gray-400">
                {filteredArticles.length} articles found
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📰</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No articles found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {searchTerm ? 'Try adjusting your search terms' : 'Check back later for new content'}
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.slice(featuredArticle ? 1 : 0).map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Link href={`/articles/${article.id}`}>
                      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group">
                        <div className="h-48 relative">
                          <Image
                            src={article.image_url || '/placeholder-article.jpg'}
                            alt={article.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = '/placeholder-article.jpg';
                            }}
                          />
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {formatDate(article.published_at || article.created_at)}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {article.author?.username || 'Anonymous'}
                            </div>
                          </div>
                          
                          <h3 className="text-xl font-headline font-bold text-gray-900 dark:text-white mb-3 group-hover:text-navy-blue dark:group-hover:text-navy-blue transition-colors">
                            {article.title}
                          </h3>
                          
                          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                            {truncateContent(article.content)}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                <span>0</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Heart className="w-4 h-4" />
                                <span>0</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <button className="p-2 text-gray-400 hover:text-navy-blue transition-colors">
                                <Bookmark className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-gray-400 hover:text-navy-blue transition-colors">
                                <Share2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
