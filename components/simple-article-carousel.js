'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Clock, User, ImageIcon } from 'lucide-react';
import { formatRelativeTime, getCategoryColor } from '@/lib/utils';

export default function SimpleArticleCarousel() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/articles?status=published&limit=6');
      if (response.ok) {
        const data = await response.json();
        setArticles(data);
      }
    } catch (error) {
      console.error('Failed to fetch articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % articles.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  if (loading) {
    return (
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-12"></div>
            <div className="h-80 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </section>
    );
  }

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest <span className="text-navy-blue-600 dark:text-navy-blue-400">News</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Stay updated with the most recent stories from our campus and beyond
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Carousel */}
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {articles.map((article) => (
                <div key={article.id} className="w-full flex-shrink-0">
                  <Link href={`/articles/${article.id}`}>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                      <div className="md:flex">
                        {/* Image Section */}
                        <div className="md:w-1/2 h-64 md:h-80 relative bg-gray-200 dark:bg-gray-700">
                          {article.image_url && article.image_url.trim() !== '' ? (
                            <img
                              src={article.image_url}
                              alt={article.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                console.log('❌ Image failed to load, showing placeholder:', article.image_url);
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                          ) : null}
                          
                          {/* Fallback placeholder */}
                          <div className={`${article.image_url && article.image_url.trim() !== '' ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700`}>
                            <div className="text-center">
                              <ImageIcon className="w-16 h-16 mx-auto text-gray-500 dark:text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                {article.category ? article.category.charAt(0).toUpperCase() + article.category.slice(1) : 'News'}
                              </p>
                            </div>
                          </div>
                          
                          {/* Category Badge */}
                          <div className="absolute top-4 left-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(article.category)}`}>
                              {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                            </span>
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2">
                            {article.title}
                          </h3>
                          
                          <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                            {article.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
                          </p>
                          
                          {/* Meta Information */}
                          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center">
                              <User className="w-4 h-4 mr-1" />
                              <span>{article.author?.username || 'Anonymous'}</span>
                            </div>
                            
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              <span>{formatRelativeTime(article.created_at)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          {articles.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-600"
                aria-label="Previous article"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-600"
                aria-label="Next article"
              >
                <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </>
          )}
        </div>

        {/* Dots Indicator */}
        {articles.length > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            {articles.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-navy-blue-600 scale-125'
                    : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link 
            href="/articles"
            className="inline-flex items-center px-6 py-3 bg-navy-blue-600 hover:bg-navy-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
