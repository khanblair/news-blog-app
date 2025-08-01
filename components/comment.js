'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  Heart, 
  ThumbsUp, 
  Smile, 
  Award, 
  MessageCircle, 
  MoreHorizontal,
  Reply
} from 'lucide-react';
import { useAuth } from '@/lib/auth';

const reactionTypes = {
  like: { icon: ThumbsUp, label: 'Like', color: 'text-blue-600' },
  insightful: { icon: Award, label: 'Insightful', color: 'text-purple-600' },
  funny: { icon: Smile, label: 'Funny', color: 'text-yellow-600' },
  support: { icon: Heart, label: 'Support', color: 'text-red-600' }
};

export default function Comment({ 
  comment, 
  articleId, 
  onReply, 
  onReactionUpdate,
  isReply = false 
}) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReplies, setShowReplies] = useState(true);
  const [userReactions, setUserReactions] = useState({});

  const { user } = useAuth();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleReaction = async (reactionType) => {
    if (!user) return;

    try {
      const response = await fetch(`/api/comments/${comment.id}/reactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reactionType }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Update local user reactions
        setUserReactions(prev => ({
          ...prev,
          [reactionType]: data.action === 'added'
        }));

        // Notify parent to update comment data
        if (onReactionUpdate) {
          onReactionUpdate(comment.id, reactionType, data.action);
        }
      }
    } catch (error) {
      console.error('Error handling reaction:', error);
    }
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!user || !replyContent.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/articles/${articleId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          content: replyContent.trim(),
          parent_id: comment.id 
        }),
      });

      if (response.ok) {
        setReplyContent('');
        setShowReplyForm(false);
        if (onReply) {
          onReply();
        }
      }
    } catch (error) {
      console.error('Error submitting reply:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${isReply ? 'ml-12 border-l-2 border-gray-200 dark:border-gray-700 pl-4' : ''}`}
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
        {/* Comment Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
            {comment.user?.profile_picture ? (
              <Image
                src={comment.user.profile_picture}
                alt={comment.user.username}
                width={40}
                height={40}
                className="object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <span 
              className={`text-white font-semibold text-sm ${comment.user?.profile_picture ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}
            >
              {comment.user?.username?.charAt(0)?.toUpperCase() || 'A'}
            </span>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {comment.user?.username || 'Anonymous'}
              </h4>
              <span className="text-sm text-gray-500">
                {formatDate(comment.created_at)}
              </span>
            </div>
            
            {/* Comment Content */}
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
              {comment.content}
            </p>

            {/* Comment Actions */}
            <div className="flex items-center gap-4">
              {/* Reactions */}
              <div className="flex items-center gap-2">
                {Object.entries(reactionTypes).map(([type, config]) => {
                  const IconComponent = config.icon;
                  const count = comment.reactionCounts?.[type] || 0;
                  const isActive = userReactions[type];
                  
                  return (
                    <button
                      key={type}
                      onClick={() => handleReaction(type)}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-colors ${
                        isActive 
                          ? `${config.color} bg-gray-100 dark:bg-gray-700` 
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                      disabled={!user}
                    >
                      <IconComponent className="w-3 h-3" />
                      {count > 0 && <span>{count}</span>}
                    </button>
                  );
                })}
              </div>

              {/* Reply Button */}
              {!isReply && user && (
                <button
                  onClick={() => setShowReplyForm(!showReplyForm)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Reply className="w-3 h-3" />
                  Reply
                </button>
              )}

              {/* Show/Hide Replies */}
              {!isReply && comment.replies && comment.replies.length > 0 && (
                <button
                  onClick={() => setShowReplies(!showReplies)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  {showReplies ? 'Hide' : 'Show'} {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Reply Form */}
        {showReplyForm && user && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleReplySubmit}
            className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
          >
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                {user.profile_picture ? (
                  <Image
                    src={user.profile_picture}
                    alt={user.username}
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                ) : (
                  <span className="text-white font-semibold text-xs">
                    {user.username?.charAt(0)?.toUpperCase()}
                  </span>
                )}
              </div>
              
              <div className="flex-1">
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder={`Reply to ${comment.user?.username}...`}
                  rows={3}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-navy-blue focus:border-transparent"
                />
                
                <div className="flex justify-between items-center mt-2">
                  <button
                    type="button"
                    onClick={() => setShowReplyForm(false)}
                    className="px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    Cancel
                  </button>
                  
                  <button
                    type="submit"
                    disabled={!replyContent.trim() || isSubmitting}
                    className="px-4 py-1 bg-navy-blue text-white rounded-lg text-sm hover:bg-navy-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? 'Posting...' : 'Reply'}
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </div>

      {/* Replies */}
      {!isReply && showReplies && comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-3">
          {comment.replies.map((reply) => (
            <Comment
              key={reply.id}
              comment={reply}
              articleId={articleId}
              onReply={onReply}
              onReactionUpdate={onReactionUpdate}
              isReply={true}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
