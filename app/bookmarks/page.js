'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Bookmark, 
  Calendar, 
  User, 
  Trash2,
  Search,
  Filter,
  BookmarkX
} from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  
  const { user, userProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    fetchBookmarks();
  }, [user]);

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/bookmarks');
      const data = await response.json();
      
      if (data.success) {
        setBookmarks(data.bookmarks);
      }
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = async (articleId) => {
    try {
      const response = await fetch(`/api/articles/${articleId}/bookmark`, {
        method: 'POST',
      });

      if (response.ok) {
        setBookmarks(bookmarks.filter(bookmark => bookmark.article.id !== articleId));
      }
    } catch (error) {
      console.error('Error removing bookmark:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substr(0, maxLength) + '...';
  };

  const filteredBookmarks = bookmarks.filter(bookmark => {
    const matchesSearch = bookmark.article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bookmark.article.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || bookmark.article.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(bookmarks.map(bookmark => bookmark.article.category))];

  if (!user) {
    return null; // Will redirect to login
  }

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
        {/* Header */}
        <section className="bg-gradient-to-br from-navy-blue to-maroon text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="text-6xl mb-4">📚</div>
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
                Your Bookmarks
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Articles you've saved for later reading
              </p>
              <div className="mt-8 flex justify-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                  <span className="text-white/90">{filteredBookmarks.length} bookmarked articles</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search bookmarks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bookmarks Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredBookmarks.length === 0 ? (
              <div className="text-center py-20">
                <BookmarkX className="w-20 h-20 text-gray-400 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  {searchTerm || filterCategory !== 'all' ? 'No matching bookmarks found' : 'No bookmarks yet'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  {searchTerm || filterCategory !== 'all' 
                    ? 'Try adjusting your search or filter criteria' 
                    : 'Start bookmarking articles to see them here'
                  }
                </p>
                {!searchTerm && filterCategory === 'all' && (
                  <Link href="/">
                    <button className="px-6 py-3 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 transition-colors">
                      Browse Articles
                    </button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBookmarks.map((bookmark, index) => (
                  <motion.div
                    key={bookmark.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                      <Link href={`/articles/${bookmark.article.id}`}>
                        <div className="h-48 relative cursor-pointer">
                          <Image
                            src={bookmark.article.image_url || '/placeholder-article.jpg'}
                            alt={bookmark.article.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = '/placeholder-article.jpg';
                            }}
                          />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-navy-blue text-white text-sm rounded-full capitalize">
                              {bookmark.article.category}
                            </span>
                          </div>
                        </div>
                      </Link>
                      
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(bookmark.article.published_at || bookmark.article.created_at)}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {bookmark.article.author?.username || 'Anonymous'}
                          </div>
                        </div>
                        
                        <Link href={`/articles/${bookmark.article.id}`}>
                          <h3 className="text-xl font-headline font-bold text-gray-900 dark:text-white mb-3 hover:text-navy-blue dark:hover:text-navy-blue transition-colors cursor-pointer">
                            {bookmark.article.title}
                          </h3>
                        </Link>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                          {truncateContent(bookmark.article.content)}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                            Bookmarked {formatDate(bookmark.created_at)}
                          </div>
                          
                          <button
                            onClick={() => removeBookmark(bookmark.article.id)}
                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Remove bookmark"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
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
