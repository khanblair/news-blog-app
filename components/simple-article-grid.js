'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, ImageIcon } from 'lucide-react';
import { formatRelativeTime, getCategoryColor } from '@/lib/utils';

export default function SimpleArticleGrid() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/articles?status=published&limit=4');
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

  if (loading) {
    return (
      <section className="py-12 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-48 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-64 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Simple Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Recent Articles
          </h2>
          <Link 
            href="/articles"
            className="text-navy-blue-600 hover:text-navy-blue-700 dark:text-navy-blue-400 font-medium text-sm"
          >
            View all →
          </Link>
        </div>

        {/* Simple Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <Link key={article.id} href={`/articles/${article.id}`}>
              <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
                {/* Image */}
                <div className="h-40 relative bg-gray-200 dark:bg-gray-700">
                  {article.image_url && article.image_url.trim() !== '' ? (
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.log('❌ Grid image failed to load, showing placeholder:', article.image_url);
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  
                  {/* Fallback placeholder */}
                  <div className={`${article.image_url && article.image_url.trim() !== '' ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700`}>
                    <div className="text-center">
                      <ImageIcon className="w-8 h-8 mx-auto text-gray-500 dark:text-gray-400 mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                        {article.category ? article.category.charAt(0).toUpperCase() + article.category.slice(1) : 'News'}
                      </p>
                    </div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(article.category)}`}>
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 text-sm">
                    {article.title}
                  </h3>
                  
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{formatRelativeTime(article.created_at)}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
