'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Edit, 
  Check, 
  X, 
  Clock,
  Calendar,
  User,
  Eye,
  MessageSquare,
  Image as ImageIcon
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const statusColors = {
  draft: 'bg-gray-100 text-gray-800',
  pending: 'bg-yellow-100 text-yellow-800',
  published: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800'
};

export default function ArticleDetailAdmin({ params }) {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && (!user || userProfile?.role !== 'admin')) {
      router.push('/');
      return;
    }

    if (userProfile?.role === 'admin' && params.id) {
      fetchArticleDetail();
      fetchArticleComments();
    }
  }, [user, userProfile, loading, router, params.id]);

  const fetchArticleDetail = async () => {
    try {
      const response = await fetch(`/api/admin/articles/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        console.log('🔍 Article data received:', data);
        console.log('📷 Image URL:', data.image_url);
        console.log('📷 Image URL type:', typeof data.image_url);
        console.log('📷 Image URL length:', data.image_url?.length);
        setArticle(data);
      }
    } catch (error) {
      console.error('Error fetching article:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchArticleComments = async () => {
    try {
      const response = await fetch(`/api/admin/articles/${params.id}/comments`);
      if (response.ok) {
        const data = await response.json();
        setComments(data);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const updateArticleStatus = async (newStatus) => {
    try {
      const response = await fetch('/api/admin/articles/update-status', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ articleId: params.id, status: newStatus }),
      });

      if (response.ok) {
        setArticle(prev => ({ ...prev, status: newStatus }));
      }
    } catch (error) {
      console.error('Error updating article status:', error);
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-navy-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Article not found</h2>
          <p className="text-gray-600 mb-4">The requested article could not be found.</p>
          <Link href="/admin/articles">
            <Button>Back to Articles</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/admin/articles">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Articles
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Article Review
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Review and manage article content
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[article.status]}`}>
                {article.status.charAt(0).toUpperCase() + article.status.slice(1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {article.title}
                </h1>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {article.author?.username || 'Unknown Author'}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(article.created_at).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {article.category}
                  </div>
                </div>
              </div>

              {/* Article Image */}
              {(() => {
                console.log('🖼️ Rendering image section...');
                console.log('📷 Article object:', article);
                console.log('📷 Has image_url?', !!article.image_url);
                console.log('📷 Image URL value:', article.image_url);
                console.log('📷 Image URL is empty string?', article.image_url === '');
                console.log('📷 Image URL is null?', article.image_url === null);
                console.log('📷 Image URL is undefined?', article.image_url === undefined);
                return null;
              })()}
              
              {article.image_url && article.image_url.trim() !== '' ? (
                <div className="mb-8">
                  <div className="flex items-center mb-3">
                    <ImageIcon className="w-5 h-5 mr-2 text-gray-500" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Featured Image</h3>
                  </div>
                  <div className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      onLoad={() => console.log('✅ Image loaded successfully:', article.image_url)}
                      onError={(e) => {
                        console.error('❌ Image failed to load:', article.image_url);
                        console.error('❌ Error event:', e);
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    {/* Fallback for broken images */}
                    <div className="hidden w-full h-full items-center justify-center bg-gray-200 dark:bg-gray-700">
                      <div className="text-center">
                        <ImageIcon className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500 dark:text-gray-400">Image failed to load</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium">Image URL:</span>{' '}
                    <span className="break-all">{article.image_url}</span>
                  </div>
                </div>
              ) : (
                <div className="mb-8">
                  <div className="flex items-center mb-3">
                    <ImageIcon className="w-5 h-5 mr-2 text-gray-400" />
                    <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">Featured Image</h3>
                  </div>
                  <div className="relative h-32 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <ImageIcon className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">No featured image</p>
                      <p className="text-xs text-gray-400 mt-1">
                        Debug: {article.image_url === null ? 'null' : 
                               article.image_url === undefined ? 'undefined' : 
                               article.image_url === '' ? 'empty string' : 
                               `"${article.image_url}"`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="prose max-w-none">
                <div 
                  dangerouslySetInnerHTML={{ __html: article.content }}
                  className="text-gray-700 dark:text-gray-300"
                />
              </div>
            </Card>

            {/* Comments Section */}
            {comments.length > 0 && (
              <Card className="p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Comments ({comments.length})
                </h3>
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="border-l-4 border-gray-200 pl-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {comment.user?.username || 'Anonymous'}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(comment.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">
                        {comment.content}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Article Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Article Actions
              </h3>
              <div className="space-y-3">
                {article.status === 'pending' && (
                  <>
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => updateArticleStatus('published')}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Approve & Publish
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full text-red-600 border-red-600 hover:bg-red-50"
                      onClick={() => updateArticleStatus('rejected')}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Reject Article
                    </Button>
                  </>
                )}

                {article.status === 'published' && (
                  <Button
                    variant="outline"
                    className="w-full text-yellow-600 border-yellow-600 hover:bg-yellow-50"
                    onClick={() => updateArticleStatus('draft')}
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Unpublish
                  </Button>
                )}

                {article.status === 'rejected' && (
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => updateArticleStatus('published')}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Approve & Publish
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => router.push(`/articles/${article.id}/edit`)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Article
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(`/articles/${article.id}`, '_blank')}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Page
                </Button>
              </div>
            </Card>

            {/* Article Info */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Article Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Category</label>
                  <p className="text-gray-900 dark:text-white">{article.category}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Created</label>
                  <p className="text-gray-900 dark:text-white">
                    {new Date(article.created_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Updated</label>
                  <p className="text-gray-900 dark:text-white">
                    {new Date(article.updated_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Author</label>
                  <p className="text-gray-900 dark:text-white">
                    {article.author?.username || 'Unknown'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {article.author?.email}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
