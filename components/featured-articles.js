'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  User, 
  Eye,
  Heart,
  Share2,
  TrendingUp,
  ArrowRight,
  Bookmark,
  BookOpen,
  ImageIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRelativeTime, getCategoryColor } from '@/lib/utils';

export default function FeaturedArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      console.log('🔍 Fetching articles from API...');
      const response = await fetch('/api/articles?status=published&limit=8');
      if (response.ok) {
        const data = await response.json();
        console.log('📊 API Response:', data);
        console.log('🖼️ Article images analysis:', data.map(article => ({
          id: article.id,
          title: article.title?.substring(0, 40),
          image_url: article.image_url,
          category: article.category,
          hasImage: !!article.image_url,
          imageSource: article.image_url ? (
            article.image_url.includes('article-images') ? '📦 Article bucket' :
            article.image_url.includes('profile-images') ? '👤 Profile bucket (wrong!)' :
            article.image_url.includes('unsplash') ? '🌐 Unsplash' :
            article.image_url.includes('supabase') ? '🗃️ Supabase (other)' :
            '🌍 External'
          ) : '❌ No image'
        })));
        
        console.log(`📈 Total articles: ${data.length}, With images: ${data.filter(a => a.image_url).length}, Without images: ${data.filter(a => !a.image_url).length}`);
        
        setArticles(data);
      } else {
        console.error('❌ Failed to fetch articles:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('💥 Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(articles.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(articles.length / 3)) % Math.ceil(articles.length / 3));
  };

  const getVisibleArticles = () => {
    const articlesPerSlide = 3;
    const start = currentSlide * articlesPerSlide;
    return articles.slice(start, start + articlesPerSlide);
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-br from-gray-50 to-navy-blue-50 dark:from-gray-900 dark:to-navy-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-navy-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-navy-blue-900/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-navy-blue-200 dark:bg-navy-blue-800/50 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-maroon-200 dark:bg-maroon-800/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-gray-200 dark:bg-gray-800/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-navy-blue-100 dark:bg-navy-blue-900/30 rounded-full mb-6">
            <TrendingUp className="w-5 h-5 text-navy-blue-600 dark:text-navy-blue-400 mr-2" />
            <span className="text-navy-blue-800 dark:text-navy-blue-300 font-medium">Latest Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured <span className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 bg-clip-text text-transparent">Articles</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the most engaging stories from our campus, region, and beyond. 
            Stay informed with our carefully curated news and insights.
          </p>
        </motion.div>

        {articles.length > 0 && (
          <>
            {/* Main Featured Article */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="relative group cursor-pointer">
                <div className="relative h-[500px] rounded-2xl overflow-hidden bg-gray-900">
                  {articles[0].image_url && articles[0].image_url.trim() !== '' ? (
                    <img
                      src={articles[0].image_url}
                      alt={articles[0].title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        console.log('❌ Featured image failed to load, showing placeholder:', articles[0].image_url);
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  
                  {/* Fallback placeholder */}
                  <div className={`${articles[0].image_url && articles[0].image_url.trim() !== '' ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800`}>
                    <div className="text-center">
                      <ImageIcon className="w-24 h-24 mx-auto text-gray-400 mb-4" />
                      <p className="text-lg text-gray-300 font-medium">
                        {articles[0].category ? articles[0].category.charAt(0).toUpperCase() + articles[0].category.slice(1) : 'Featured News'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Glassmorphism overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="backdrop-blur-lg bg-white/10 rounded-xl p-6 border border-white/20">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(articles[0].category)}`}>
                          {articles[0].category.charAt(0).toUpperCase() + articles[0].category.slice(1)}
                        </span>
                        <div className="flex items-center text-white/80 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {formatRelativeTime(articles[0].created_at)}
                        </div>
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                        {articles[0].title}
                      </h3>
                      
                      <p className="text-gray-200 mb-4 line-clamp-2">
                        {articles[0].content.substring(0, 150)}...
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-white/80">
                          <User className="w-4 h-4 mr-2" />
                          <span>By {articles[0].author?.username || 'Anonymous'}</span>
                        </div>
                        
                        <Link href={`/articles/${articles[0].id}`}>
                          <Button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 transition-all duration-300">
                            Read More
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Articles Grid with Slider */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -300 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {getVisibleArticles().map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      onHoverStart={() => setHoveredCard(article.id)}
                      onHoverEnd={() => setHoveredCard(null)}
                      className="group"
                    >
                      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700">
                        {/* Article Image */}
                        <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
                          {article.image_url && article.image_url.trim() !== '' ? (
                            <img
                              src={article.image_url}
                              alt={article.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              onError={(e) => {
                                console.log('❌ Article image failed to load, showing placeholder:', article.image_url);
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                          ) : null}
                          
                          {/* Fallback placeholder */}
                          <div className={`${article.image_url && article.image_url.trim() !== '' ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800`}>
                            <div className="text-center">
                              <ImageIcon className="w-12 h-12 mx-auto text-gray-500 dark:text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                {article.category ? article.category.charAt(0).toUpperCase() + article.category.slice(1) : 'News'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          {/* Floating Action Buttons */}
                          <div className={`absolute top-4 right-4 flex space-x-2 transition-all duration-300 ${
                            hoveredCard === article.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                          }`}>
                            <button className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-2 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200">
                              <Heart className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                            </button>
                            <button className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-2 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200">
                              <Bookmark className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                            </button>
                            <button className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-2 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200">
                              <Share2 className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                            </button>
                          </div>
                          
                          {/* Category Badge */}
                          <div className="absolute bottom-4 left-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.category)}`}>
                              {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                            </span>
                          </div>
                        </div>

                        {/* Article Content */}
                        <div className="p-6">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-navy-blue-600 dark:group-hover:text-navy-blue-300 transition-colors duration-200">
                            {article.title}
                          </h3>
                          
                          <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 text-sm leading-relaxed">
                            {article.content.substring(0, 120)}...
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                              <User className="w-4 h-4 mr-1" />
                              <span>{article.author?.username || 'Anonymous'}</span>
                            </div>
                            
                            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                              <Clock className="w-4 h-4 mr-1" />
                              <span>{formatRelativeTime(article.created_at)}</span>
                            </div>
                          </div>
                          
                          <Link href={`/articles/${article.id}`}>
                            <Button className="w-full mt-4 bg-gradient-to-r from-navy-blue-600 to-maroon-600 hover:from-navy-blue-700 hover:to-maroon-700 text-white font-medium transition-all duration-300 transform group-hover:scale-105">
                              Read Full Article
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              {articles.length > 3 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-700 hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 border border-gray-200 dark:border-gray-600"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>
                  
                  <button
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-700 hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 border border-gray-200 dark:border-gray-600"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                  </button>
                </>
              )}
            </div>

            {/* Slide Indicators */}
            {articles.length > 3 && (
              <div className="flex justify-center mt-12 space-x-2">
                {[...Array(Math.ceil(articles.length / 3))].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-navy-blue-600 scale-125'
                        : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* View All Articles Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link href="/articles">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 hover:from-navy-blue-700 hover:to-maroon-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  View All Articles
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
