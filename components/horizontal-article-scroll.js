'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, ChevronRight, ImageIcon } from 'lucide-react';
import { formatRelativeTime, getCategoryColor } from '@/lib/utils';

export default function HorizontalArticleScroll() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/articles?status=published&limit=8');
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
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-48 mb-6"></div>
            <div className="flex space-x-4 overflow-hidden">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-72 h-48 bg-gray-200 rounded-lg"></div>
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
    <section className="py-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Latest Stories
          </h2>
          <Link 
            href="/articles"
            className="flex items-center text-navy-blue-600 hover:text-navy-blue-700 dark:text-navy-blue-400 font-medium text-sm group"
          >
            See all
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Horizontal Scroll */}
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {articles.map((article) => (
            <Link key={article.id} href={`/articles/${article.id}`}>
              <div className="flex-shrink-0 w-72 bg-gray-50 dark:bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
                <div className="flex">
                  {/* Image */}
                  <div className="w-24 h-24 relative flex-shrink-0 bg-gray-200 dark:bg-gray-700">
                    {article.image_url && article.image_url.trim() !== '' ? (
                      <img
                        src={article.image_url}
                        alt={article.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.log('❌ Horizontal scroll image failed to load, showing placeholder:', article.image_url);
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    
                    {/* Fallback placeholder */}
                    <div className={`${article.image_url && article.image_url.trim() !== '' ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700`}>
                      <ImageIcon className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-3">
                    <div className="mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(article.category)}`}>
                        {article.category}
                      </span>
                    </div>
                    
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2 text-sm leading-tight">
                      {article.title}
                    </h3>
                    
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>{formatRelativeTime(article.created_at)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
