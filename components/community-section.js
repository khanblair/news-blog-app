'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Users, 
  Trophy, 
  Heart,
  MessageSquare,
  User,
  Clock,
  TrendingUp,
  Star,
  ChevronRight,
  Send,
  Smile,
  Hash,
  BarChart3
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatRelativeTime } from '@/lib/utils';

// Mock data - replace with actual API calls
const mockChatMessages = [
  {
    id: 1,
    user: { username: 'sarah_chen', profile_picture: null },
    content: 'Just saw the latest tech summit announcement! Who else is excited? 🚀',
    room_id: 'general',
    created_at: new Date(Date.now() - 2 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    user: { username: 'mike_dev', profile_picture: null },
    content: 'Count me in! The AI workshop looks particularly interesting.',
    room_id: 'general',
    created_at: new Date(Date.now() - 5 * 60 * 1000).toISOString()
  },
  {
    id: 3,
    user: { username: 'alex_sports', profile_picture: null },
    content: 'Great match yesterday! Our team really showed up 💪',
    room_id: 'sports',
    created_at: new Date(Date.now() - 10 * 60 * 1000).toISOString()
  },
  {
    id: 4,
    user: { username: 'emma_writer', profile_picture: null },
    content: 'Working on a new article about campus sustainability initiatives',
    room_id: 'general',
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString()
  }
];

const mockRecentComments = [
  {
    id: 1,
    user: { username: 'david_researcher', profile_picture: null },
    content: 'This research breakthrough could change everything in renewable energy!',
    article: { title: 'New Solar Technology Breakthrough', id: 1 },
    created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    user: { username: 'lisa_student', profile_picture: null },
    content: 'Finally! This new library system will make studying so much easier.',
    article: { title: 'Digital Library System Launch', id: 2 },
    created_at: new Date(Date.now() - 45 * 60 * 1000).toISOString()
  },
  {
    id: 3,
    user: { username: 'tom_athlete', profile_picture: null },
    content: 'What an incredible game! The team spirit was amazing to witness.',
    article: { title: 'Championship Victory Celebration', id: 3 },
    created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString()
  }
];

const mockTopContributors = [
  {
    id: 1,
    username: 'reporter_jane',
    role: 'reporter',
    articles_count: 24,
    comments_count: 156,
    profile_picture: null,
    badge: 'Top Reporter'
  },
  {
    id: 2,
    username: 'community_bob',
    role: 'user',
    articles_count: 0,
    comments_count: 89,
    profile_picture: null,
    badge: 'Community Leader'
  },
  {
    id: 3,
    username: 'student_alice',
    role: 'user',
    articles_count: 3,
    comments_count: 67,
    profile_picture: null,
    badge: 'Rising Star'
  }
];

const mockPoll = {
  id: 1,
  question: 'What type of campus events would you like to see more of?',
  options: [
    { text: 'Tech Workshops', votes: 45, percentage: 35 },
    { text: 'Cultural Events', votes: 32, percentage: 25 },
    { text: 'Sports Tournaments', votes: 28, percentage: 22 },
    { text: 'Career Fairs', votes: 23, percentage: 18 }
  ],
  total_votes: 128,
  user_voted: false
};

export default function CommunitySection() {
  const [chatMessages, setChatMessages] = useState([]);
  const [recentComments, setRecentComments] = useState([]);
  const [topContributors, setTopContributors] = useState([]);
  const [currentPoll, setCurrentPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    fetchCommunityData();
    // Simulate real-time updates
    const interval = setInterval(() => {
      // Add occasional new message
      if (Math.random() > 0.8) {
        addRandomMessage();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchCommunityData = async () => {
    try {
      // Simulate API calls - replace with actual endpoints
      setTimeout(() => {
        setChatMessages(mockChatMessages);
        setRecentComments(mockRecentComments);
        setTopContributors(mockTopContributors);
        setCurrentPoll(mockPoll);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to fetch community data:', error);
      setLoading(false);
    }
  };

  const addRandomMessage = () => {
    const randomMessages = [
      "Great discussion everyone! 👏",
      "Looking forward to the next event!",
      "Thanks for sharing this insight!",
      "Anyone else attending the workshop?",
      "This is such valuable information!"
    ];
    
    const newMsg = {
      id: Date.now(),
      user: { username: 'community_member', profile_picture: null },
      content: randomMessages[Math.floor(Math.random() * randomMessages.length)],
      room_id: 'general',
      created_at: new Date().toISOString()
    };

    setChatMessages(prev => [newMsg, ...prev.slice(0, 9)]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      user: { username: 'you', profile_picture: null },
      content: newMessage,
      room_id: 'general',
      created_at: new Date().toISOString()
    };

    setChatMessages(prev => [message, ...prev.slice(0, 9)]);
    setNewMessage('');
  };

  const handleVote = (optionIndex) => {
    if (currentPoll.user_voted) return;

    const updatedPoll = { ...currentPoll };
    updatedPoll.options[optionIndex].votes += 1;
    updatedPoll.total_votes += 1;
    updatedPoll.user_voted = true;

    // Recalculate percentages
    updatedPoll.options.forEach(option => {
      option.percentage = Math.round((option.votes / updatedPoll.total_votes) * 100);
    });

    setCurrentPoll(updatedPoll);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-maroon-50 via-navy-blue-50 to-maroon-50 dark:from-maroon-900/10 dark:via-navy-blue-900/10 dark:to-maroon-900/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 left-16 w-80 h-80 bg-green-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-32 right-16 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            <span className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">
              Community Hub
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Join the <span className="bg-gradient-to-r from-maroon-600 to-navy-blue-600 bg-clip-text text-transparent">Conversation</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Connect with fellow readers, share insights, and stay engaged with our vibrant community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Chat Preview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-maroon-500 to-navy-blue-500 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Live Community Chat</h3>
                      <p className="text-green-100 text-sm">Join the discussion</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">Live</span>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 max-h-80 overflow-y-auto space-y-4">
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="animate-pulse flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  chatMessages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-start space-x-3 group hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded-lg transition-colors"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-maroon-400 to-navy-blue-400 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {message.user.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold text-gray-900 dark:text-white text-sm">
                            {message.user.username}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {formatRelativeTime(message.created_at)}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-sm">
                          {message.content}
                        </p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Chat Input */}
              <div className="border-t border-gray-200 dark:border-gray-600 p-4">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                  <div className="flex-1 relative">
                    <Input
                      type="text"
                      placeholder="Join the conversation..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      <Smile className="w-4 h-4" />
                    </button>
                  </div>
                  <Button type="submit" size="sm" className="bg-green-600 hover:bg-green-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
                <div className="mt-2 text-center">
                  <Link href="/chat" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                    View full chat room →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Recent Comments */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <MessageSquare className="w-5 h-5 text-blue-500" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Comments</h3>
              </div>

              <div className="space-y-4">
                {recentComments.map((comment) => (
                  <div key={comment.id} className="group">
                    <Link href={`/articles/${comment.article.id}`}>
                      <div className="p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-navy-blue-400 to-maroon-400 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                            {comment.user.username.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white text-sm">
                            {comment.user.username}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {formatRelativeTime(comment.created_at)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
                          {comment.content}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 group-hover:underline">
                          on "{comment.article.title}"
                        </p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Contributors */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Top Contributors</h3>
              </div>

              <div className="space-y-4">
                {topContributors.map((contributor, index) => (
                  <div key={contributor.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div className="relative">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                        index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                        index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                        'bg-gradient-to-br from-orange-400 to-orange-600'
                      }`}>
                        {contributor.username.charAt(0).toUpperCase()}
                      </div>
                      <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' :
                        index === 1 ? 'bg-gray-500' :
                        'bg-orange-500'
                      }`}>
                        {index + 1}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900 dark:text-white text-sm">
                          {contributor.username}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          contributor.role === 'reporter' 
                            ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                            : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        }`}>
                          {contributor.badge}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400 mt-1">
                        <span>{contributor.articles_count} articles</span>
                        <span>•</span>
                        <span>{contributor.comments_count} comments</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Poll Section */}
        {currentPoll && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <BarChart3 className="w-6 h-6 text-purple-500" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Community Poll</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                    {currentPoll.question}
                  </h4>

                  <div className="space-y-4">
                    {currentPoll.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleVote(index)}
                        disabled={currentPoll.user_voted}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                          currentPoll.user_voted
                            ? 'cursor-not-allowed'
                            : 'cursor-pointer hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-md'
                        } ${
                          currentPoll.user_voted
                            ? 'border-gray-200 dark:border-gray-600'
                            : 'border-gray-200 dark:border-gray-600'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {option.text}
                          </span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                              {option.percentage}%
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              ({option.votes} votes)
                            </span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <motion.div
                            className="bg-gradient-to-r from-maroon-500 to-navy-blue-500 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${option.percentage}%` }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-maroon-50 to-navy-blue-50 dark:from-maroon-900/20 dark:to-navy-blue-900/20 rounded-xl p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {currentPoll.total_votes}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">Total Votes</p>
                    
                    {currentPoll.user_voted ? (
                      <div className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-4 py-2 rounded-lg text-sm font-medium">
                        ✓ Thanks for voting!
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Click an option to vote
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">1.2K+</div>
              <p className="text-sm text-gray-600 dark:text-gray-300">Active Members</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">890</div>
              <p className="text-sm text-gray-600 dark:text-gray-300">Comments Today</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">45</div>
              <p className="text-sm text-gray-600 dark:text-gray-300">Online Now</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">98%</div>
              <p className="text-sm text-gray-600 dark:text-gray-300">Satisfaction</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
