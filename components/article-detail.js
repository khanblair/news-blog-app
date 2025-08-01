'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Calendar, 
  User, 
  Eye, 
  Heart, 
  MessageCircle,
  Share2,
  ThumbsUp,
  Bookmark,
  Smile,
  Award,
  ArrowLeft,
  Clock,
  Tag,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  Check,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Comment from '@/components/comment';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

const reactionTypes = {
  like: { icon: ThumbsUp, label: 'Like', color: 'text-blue-600' },
  insightful: { icon: Award, label: 'Insightful', color: 'text-purple-600' },
  funny: { icon: Smile, label: 'Funny', color: 'text-yellow-600' },
  support: { icon: Heart, label: 'Support', color: 'text-red-600' }
};

export default function ArticleDetail({ articleId }) {
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [recentArticles, setRecentArticles] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [userReactions, setUserReactions] = useState({});
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  
  const { user, userProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Get auth token when user changes
    const getAuthToken = async () => {
      if (user) {
        const { data: { session } } = await supabase.auth.getSession();
        setAuthToken(session?.access_token);
      } else {
        setAuthToken(null);
      }
    };
    getAuthToken();
  }, [user]);

  useEffect(() => {
    if (articleId) {
      fetchArticleData();
      if (user && authToken) {
        fetchUserInteractions();
      }
    }
  }, [articleId, user, authToken]);

  const fetchArticleData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/articles/${articleId}`);
      const data = await response.json();
      
      if (data.success) {
        setArticle(data.article);
        setRelatedArticles(data.relatedArticles);
        setRecentArticles(data.recentArticles);
        setComments(data.comments);
      } else {
        router.push('/404');
      }
    } catch (error) {
      console.error('Error fetching article:', error);
      router.push('/404');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserInteractions = async () => {
    if (!user || !authToken) return;

    try {
      // Fetch user's reactions for this article
      const reactionsResponse = await fetch(`/api/articles/${articleId}/user-reactions`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });

      if (reactionsResponse.ok) {
        const reactionsData = await reactionsResponse.json();
        if (reactionsData.success) {
          const userReactionMap = {};
          reactionsData.reactions.forEach(reaction => {
            userReactionMap[reaction.reaction_type] = true;
          });
          setUserReactions(userReactionMap);
        }
      }

      // Fetch bookmark status
      const bookmarkResponse = await fetch(`/api/articles/${articleId}/bookmark-status`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });

      if (bookmarkResponse.ok) {
        const bookmarkData = await bookmarkResponse.json();
        if (bookmarkData.success) {
          setIsBookmarked(bookmarkData.isBookmarked);
        }
      }
    } catch (error) {
      console.error('Error fetching user interactions:', error);
    }
  };

  const handleReaction = async (reactionType) => {
    if (!user || !authToken) {
      router.push('/auth/login');
      return;
    }

    // Optimistic update
    const isCurrentlyActive = userReactions[reactionType];
    setUserReactions(prev => ({
      ...prev,
      [reactionType]: !isCurrentlyActive
    }));

    // Update article reaction counts optimistically
    setArticle(prev => {
      if (!prev) return prev;
      const currentCount = prev.reactionCounts?.[reactionType] || 0;
      const newCount = isCurrentlyActive ? currentCount - 1 : currentCount + 1;
      return {
        ...prev,
        reactionCounts: {
          ...prev.reactionCounts,
          [reactionType]: Math.max(0, newCount)
        }
      };
    });

    try {
      const response = await fetch(`/api/articles/${articleId}/reactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({ reactionType }),
      });

      if (!response.ok) {
        // Revert optimistic update on failure
        setUserReactions(prev => ({
          ...prev,
          [reactionType]: isCurrentlyActive
        }));
        setArticle(prev => {
          if (!prev) return prev;
          const currentCount = prev.reactionCounts?.[reactionType] || 0;
          const revertedCount = isCurrentlyActive ? currentCount + 1 : currentCount - 1;
          return {
            ...prev,
            reactionCounts: {
              ...prev.reactionCounts,
              [reactionType]: Math.max(0, revertedCount)
            }
          };
        });
        console.error('Reaction failed:', response.status);
      }
    } catch (error) {
      // Revert optimistic update on error
      setUserReactions(prev => ({
        ...prev,
        [reactionType]: isCurrentlyActive
      }));
      console.error('Error handling reaction:', error);
    }
  };

  const handleBookmark = async () => {
    if (!user || !authToken) {
      router.push('/auth/login');
      return;
    }

    try {
      const response = await fetch(`/api/articles/${articleId}/bookmark`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
      });

      if (response.ok) {
        setIsBookmarked(!isBookmarked);
      } else {
        console.error('Bookmark failed:', response.status);
      }
    } catch (error) {
      console.error('Error handling bookmark:', error);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!user || !newComment.trim() || !authToken) return;

    // Create optimistic comment for immediate UI update
    const optimisticComment = {
      id: `temp-${Date.now()}`, // Temporary ID
      content: newComment.trim(),
      created_at: new Date().toISOString(),
      user: {
        id: user.id,
        username: userProfile?.username || user.email,
        profile_picture: userProfile?.profile_picture
      },
      reactionCounts: {},
      replies: []
    };

    // Add optimistic comment to state immediately
    setComments(prev => [...prev, optimisticComment]);
    setNewComment('');

    try {
      const response = await fetch(`/api/articles/${articleId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({ content: newComment.trim() }),
      });

      if (response.ok) {
        // Replace optimistic comment with real data
        fetchArticleData();
      } else {
        // Remove optimistic comment on failure
        setComments(prev => prev.filter(c => c.id !== optimisticComment.id));
        setNewComment(newComment.trim()); // Restore comment text
        console.error('Comment submission failed:', response.status);
      }
    } catch (error) {
      // Remove optimistic comment on error
      setComments(prev => prev.filter(c => c.id !== optimisticComment.id));
      setNewComment(newComment.trim()); // Restore comment text
      console.error('Error submitting comment:', error);
    }
  };

  const handleCommentReactionUpdate = (commentId, reactionType, action) => {
    setComments(prevComments => 
      prevComments.map(comment => {
        if (comment.id === commentId) {
          const newReactionCounts = { ...comment.reactionCounts };
          if (action === 'added') {
            newReactionCounts[reactionType] = (newReactionCounts[reactionType] || 0) + 1;
          } else {
            newReactionCounts[reactionType] = Math.max(0, (newReactionCounts[reactionType] || 0) - 1);
            if (newReactionCounts[reactionType] === 0) {
              delete newReactionCounts[reactionType];
            }
          }
          return { ...comment, reactionCounts: newReactionCounts };
        }
        
        // Check if it's a reply
        if (comment.replies) {
          const updatedReplies = comment.replies.map(reply => {
            if (reply.id === commentId) {
              const newReactionCounts = { ...reply.reactionCounts };
              if (action === 'added') {
                newReactionCounts[reactionType] = (newReactionCounts[reactionType] || 0) + 1;
              } else {
                newReactionCounts[reactionType] = Math.max(0, (newReactionCounts[reactionType] || 0) - 1);
                if (newReactionCounts[reactionType] === 0) {
                  delete newReactionCounts[reactionType];
                }
              }
              return { ...reply, reactionCounts: newReactionCounts };
            }
            return reply;
          });
          
          if (updatedReplies !== comment.replies) {
            return { ...comment, replies: updatedReplies };
          }
        }
        
        return comment;
      })
    );
  };

  const handleShare = async (platform) => {
    const url = window.location.href;
    const title = article?.title || '';
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        break;
    }
    setShareMenuOpen(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getReadingTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.split(' ').length;
    return Math.ceil(words / wordsPerMinute);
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

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="pt-16 text-center py-20">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Article not found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="pt-16">
        {/* Breadcrumb */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Link href="/" className="hover:text-navy-blue">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href={`/${article.category}`} className="hover:text-navy-blue capitalize">
                {article.category}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 dark:text-white truncate">{article.title}</span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Back Button */}
            <button
              onClick={() => router.back()}
              className="flex items-center text-navy-blue hover:text-navy-blue/80 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </button>

            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-blue text-white capitalize">
                <Tag className="w-4 h-4 mr-1" />
                {article.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-headline font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden">
                  {article.author?.profile_picture ? (
                    <Image
                      src={article.author.profile_picture}
                      alt={article.author.username}
                      width={40}
                      height={40}
                      className="object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<span class="text-white font-semibold">${article.author?.username?.charAt(0)?.toUpperCase() || 'A'}</span>`;
                      }}
                    />
                  ) : (
                    <span className="text-white font-semibold">
                      {article.author?.username?.charAt(0)?.toUpperCase() || 'A'}
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {article.author?.username || 'Anonymous'}
                  </div>
                  {article.author?.is_student && article.author?.course && (
                    <div className="text-sm text-navy-blue">
                      {article.author.course}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(article.published_at || article.created_at)}
              </div>

              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {getReadingTime(article.content)} min read
              </div>

              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>0 views</span>
              </div>
            </div>

            {/* Featured Image */}
            {article.image_url && (
              <div className="mb-8">
                <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
                  <Image
                    src={article.image_url}
                    alt={article.title}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      e.target.src = '/placeholder-article.jpg';
                    }}
                  />
                </div>
              </div>
            )}

            {/* Content */}
            <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
              <div className="whitespace-pre-wrap leading-relaxed text-gray-700 dark:text-gray-300">
                {article.content}
              </div>
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Tags:</h3>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions Bar */}
            <div className="flex items-center justify-between py-6 border-t border-b border-gray-200 dark:border-gray-700 mb-8">
              {/* Reactions */}
              <div className="flex items-center gap-4">
                {Object.entries(reactionTypes).map(([type, config]) => {
                  const IconComponent = config.icon;
                  const count = article.reactionCounts?.[type] || 0;
                  const isActive = userReactions[type];
                  
                  return (
                    <button
                      key={type}
                      onClick={() => handleReaction(type)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        isActive 
                          ? `${config.color} bg-gray-100 dark:bg-gray-700` 
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="text-sm">{count}</span>
                      <span className="text-sm hidden sm:inline">{config.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Share & Bookmark */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleBookmark}
                  className={`p-2 rounded-lg transition-colors ${
                    isBookmarked 
                      ? 'text-navy-blue bg-navy-blue/10' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Bookmark className="w-5 h-5" />
                </button>

                <div className="relative">
                  <button
                    onClick={() => setShareMenuOpen(!shareMenuOpen)}
                    className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>

                  {shareMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-10">
                      <button
                        onClick={() => handleShare('twitter')}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Twitter className="w-4 h-4 mr-3" />
                        Share on Twitter
                      </button>
                      <button
                        onClick={() => handleShare('facebook')}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Facebook className="w-4 h-4 mr-3" />
                        Share on Facebook
                      </button>
                      <button
                        onClick={() => handleShare('linkedin')}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Linkedin className="w-4 h-4 mr-3" />
                        Share on LinkedIn
                      </button>
                      <hr className="my-1 border-gray-200 dark:border-gray-700" />
                      <button
                        onClick={() => handleShare('copy')}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 mr-3 text-green-500" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 mr-3" />
                            Copy Link
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Author Bio */}
            {article.author?.bio && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  About the Author
                </h3>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                    {article.author.profile_picture ? (
                      <Image
                        src={article.author.profile_picture}
                        alt={article.author.username}
                        width={64}
                        height={64}
                        className="object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <span 
                      className={`text-white font-semibold text-xl ${article.author.profile_picture ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}
                    >
                      {article.author.username?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {article.author.username}
                    </h4>
                    {article.author.is_student && article.author.course && (
                      <p className="text-sm text-navy-blue mb-2">{article.author.course}</p>
                    )}
                    <p className="text-gray-600 dark:text-gray-300">
                      {article.author.bio}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </article>

        {/* Comments Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-headline font-bold text-gray-900 dark:text-white mb-6">
            Comments ({comments.length})
          </h2>

          {/* Comment Form */}
          {user ? (
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  rows={4}
                  className="w-full border-0 resize-none focus:ring-0 bg-transparent text-gray-900 dark:text-white placeholder-gray-500"
                />
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-500">
                    Comments are moderated and will appear after approval.
                  </span>
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className="px-6 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Post Comment
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 text-center mb-8">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Sign in to join the conversation
              </p>
              <Link href="/auth/login">
                <button className="px-6 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 transition-colors">
                  Sign In
                </button>
              </Link>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map((comment) => (
              <Comment
                key={comment.id}
                comment={comment}
                articleId={articleId}
                onReply={fetchArticleData}
                onReactionUpdate={handleCommentReactionUpdate}
              />
            ))}

            {comments.length === 0 && (
              <div className="text-center py-8">
                <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  No comments yet. Be the first to share your thoughts!
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-headline font-bold text-gray-900 dark:text-white mb-8">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle, index) => (
                <motion.div
                  key={relatedArticle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/articles/${relatedArticle.id}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                      <div className="h-40 relative">
                        <Image
                          src={relatedArticle.image_url || '/placeholder-article.jpg'}
                          alt={relatedArticle.title}
                          fill
                          className="object-cover"
                          onError={(e) => {
                            e.target.src = '/placeholder-article.jpg';
                          }}
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {relatedArticle.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <User className="w-4 h-4" />
                          {relatedArticle.author?.username || 'Anonymous'}
                          <span>•</span>
                          <Calendar className="w-4 h-4" />
                          {formatDate(relatedArticle.published_at || relatedArticle.created_at)}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Recent Articles Sidebar */}
        {recentArticles.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-headline font-bold text-gray-900 dark:text-white mb-8">
              Recent Articles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              {recentArticles.map((recentArticle, index) => (
                <motion.div
                  key={recentArticle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/articles/${recentArticle.id}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                      <div className="h-24 relative">
                        <Image
                          src={recentArticle.image_url || '/placeholder-article.jpg'}
                          alt={recentArticle.title}
                          fill
                          className="object-cover"
                          onError={(e) => {
                            e.target.src = '/placeholder-article.jpg';
                          }}
                        />
                      </div>
                      <div className="p-3">
                        <span className="inline-block px-2 py-1 bg-navy-blue text-white text-xs rounded mb-2 capitalize">
                          {recentArticle.category}
                        </span>
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
                          {recentArticle.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
