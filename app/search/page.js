'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Search, 
  Calendar, 
  User, 
  Eye, 
  MessageCircle, 
  Heart,
  Clock,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List
} from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [filterCategory, setFilterCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [totalResults, setTotalResults] = useState(0);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'university', label: 'University' },
    { value: 'regional', label: 'Regional' },
    { value: 'national', label: 'National' },
    { value: 'world', label: 'World' },
    { value: 'sports', label: 'Sports' },
    { value: 'jokes', label: 'Entertainment' }
  ];

  const categoryColors = {
    university: 'from-navy-blue-500 to-navy-blue-700',
    regional: 'from-maroon-500 to-maroon-700',
    national: 'from-navy-blue-600 to-maroon-600',
    world: 'from-maroon-600 to-navy-blue-600',
    sports: 'from-navy-blue-400 to-maroon-500',
    jokes: 'from-maroon-400 to-navy-blue-500'
  };

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = async (query) => {
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const params = new URLSearchParams({
        q: query,
        category: filterCategory !== 'all' ? filterCategory : '',
        sort: sortBy
      });

      const response = await fetch(`/api/search?${params}`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSearchResults(data.articles);
          setTotalResults(data.total);
        }
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const url = new URL(window.location);
      url.searchParams.set('q', searchQuery);
      window.history.pushState({}, '', url);
      performSearch(searchQuery);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffInHours = Math.floor((now - published) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return formatDate(dateString);
  };

  useEffect(() => {
    if (searchQuery && initialQuery) {
      performSearch(searchQuery);
    }
  }, [filterCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="pt-16">
        {/* Search Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Search Articles
              </h1>
              
              {/* Search Form */}
              <form onSubmit={handleSearch} className="relative mb-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for articles, topics, or authors..."
                    className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-navy-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-navy-blue-600 text-white px-6 py-2 rounded-lg hover:bg-navy-blue-700 transition-colors"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* Search Stats */}
              {searchQuery && (
                <div className="text-center text-gray-600 dark:text-gray-400">
                  {loading ? (
                    <p>Searching...</p>
                  ) : (
                    <p>
                      {totalResults > 0 
                        ? `Found ${totalResults} result${totalResults !== 1 ? 's' : ''} for "${searchQuery}"`
                        : searchQuery && `No results found for "${searchQuery}"`
                      }
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Filters and Results */}
        {searchQuery && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap items-center gap-4">
                {/* Category Filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort Filter */}
                <div className="flex items-center gap-2">
                  <SortAsc className="w-4 h-4 text-gray-500" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="relevance">Most Relevant</option>
                    <option value="date">Newest First</option>
                    <option value="date_asc">Oldest First</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-navy-blue-600 text-white' 
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-navy-blue-600 text-white' 
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-blue-600"></div>
              </div>
            )}

            {/* Search Results */}
            {!loading && searchResults.length > 0 && (
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
                  : 'space-y-6'
              }`}>
                {searchResults.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link href={`/articles/${article.id}`}>
                      <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group ${
                        viewMode === 'list' ? 'flex' : ''
                      }`}>
                        {/* Article Image */}
                        <div className={`${
                          viewMode === 'list' ? 'w-48 flex-shrink-0' : 'h-48'
                        } relative overflow-hidden bg-gray-200 dark:bg-gray-700`}>
                          {article.image_url ? (
                            <Image
                              src={article.image_url}
                              alt={article.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                e.target.src = '/placeholder-article.jpg';
                              }}
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${categoryColors[article.category] || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
                              <div className="text-white text-center">
                                <div className="text-3xl mb-2">📰</div>
                                <span className="text-sm font-medium uppercase tracking-wider">
                                  {article.category}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Article Content */}
                        <div className="p-6 flex-1">
                          {/* Category Badge */}
                          <div className="flex items-center justify-between mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${categoryColors[article.category] || 'from-gray-500 to-gray-600'}`}>
                              {article.category.toUpperCase()}
                            </span>
                            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                              <Clock className="w-3 h-3 mr-1" />
                              {formatTimeAgo(article.published_at || article.created_at)}
                            </div>
                          </div>

                          {/* Title */}
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-navy-blue-600 dark:group-hover:text-navy-blue-400 transition-colors">
                            {article.title}
                          </h3>

                          {/* Content Preview */}
                          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
                            {article.content?.replace(/<[^>]*>/g, '').substring(0, 150)}...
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
                                <MessageCircle className="w-3 h-3" />
                                <span>{article.comments_count || 0}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Heart className="w-3 h-3" />
                                <span>{article.reactions_count || 0}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}

            {/* No Results */}
            {!loading && searchQuery && searchResults.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No articles found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search terms or browse our categories
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {categories.slice(1).map(cat => (
                    <Link
                      key={cat.value}
                      href={`/${cat.value}`}
                      className="px-4 py-2 bg-navy-blue-600 text-white rounded-lg hover:bg-navy-blue-700 transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Default State */}
        {!searchQuery && (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Search our article database
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Enter keywords, topics, or author names to find relevant articles
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                Popular searches:
              </span>
              {['University', 'Regional news', 'Sports', 'Technology', 'Culture'].map(term => (
                <button
                  key={term}
                  onClick={() => {
                    setSearchQuery(term);
                    performSearch(term);
                  }}
                  className="px-3 py-1 bg-navy-blue-100 dark:bg-navy-blue-900 text-navy-blue-700 dark:text-navy-blue-300 rounded-full text-sm hover:bg-navy-blue-200 dark:hover:bg-navy-blue-800 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
