'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  MessageSquare, 
  BookOpen, 
  TrendingUp, 
  Clock,
  Eye,
  Heart,
  Share2,
  Calendar,
  Activity,
  Target,
  Zap
} from 'lucide-react';

export default function InteractiveDashboard() {
  const [stats, setStats] = useState({
    totalArticles: 0,
    activeUsers: 0,
    commentsToday: 0,
    totalViews: 0,
    articlesThisWeek: 0,
    engagementRate: 0
  });
  const [categoryStats, setCategoryStats] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [animatedStats, setAnimatedStats] = useState({});

  useEffect(() => {
    fetchDashboardStats();
    fetchCategoryStats();
  }, []);

  useEffect(() => {
    // Animate numbers when stats change
    if (!loading) {
      Object.keys(stats).forEach(key => {
        animateNumber(key, 0, stats[key], 2000);
      });
    }
  }, [stats, loading]);

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats');
      const data = await response.json();
      
      if (data.success) {
        setStats(data.stats);
        setRecentActivities(data.recentActivities);
      } else {
        console.error('Failed to fetch dashboard stats:', data.error);
        // Fallback to default values
        setStats({
          totalArticles: 0,
          activeUsers: 0,
          commentsToday: 0,
          totalViews: 0,
          articlesThisWeek: 0,
          engagementRate: 0
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Fallback to default values
      setStats({
        totalArticles: 0,
        activeUsers: 0,
        commentsToday: 0,
        totalViews: 0,
        articlesThisWeek: 0,
        engagementRate: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryStats = async () => {
    try {
      const response = await fetch('/api/articles/category-stats');
      const data = await response.json();
      
      if (data.success) {
        setCategoryStats(data.categoryStats || []);
      } else {
        console.error('Failed to fetch category stats:', data.error);
        setCategoryStats([]);
      }
    } catch (error) {
      console.error('Error fetching category stats:', error);
      setCategoryStats([]);
    }
  };

  // Helper function to get icon component from string
  const getIconComponent = (iconName) => {
    const icons = {
      BookOpen,
      MessageSquare,
      Heart,
      Share2
    };
    return icons[iconName] || BookOpen;
  };

  const animateNumber = (key, start, end, duration) => {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      setAnimatedStats(prev => ({ ...prev, [key]: Math.floor(current) }));
    }, 16);
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-400/5 rounded-full blur-3xl" />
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
            <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Live Analytics
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Platform <span className="bg-gradient-to-r from-maroon-600 to-navy-blue-600 bg-clip-text text-transparent">Insights</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-time statistics and engagement metrics from our news community
          </p>
        </motion.div>

        {/* Main Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {/* Total Articles */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-navy-blue-500/10 to-navy-blue-600/10 rounded-full -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-500 to-navy-blue-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {loading ? '...' : animatedStats.totalArticles || 0}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Total Articles</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-navy-blue-500 to-navy-blue-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                  />
                </div>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">+12%</span>
              </div>
            </div>
          </div>

          {/* Active Users */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-maroon-500/10 to-maroon-600/10 rounded-full -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-maroon-500 to-maroon-600 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {loading ? '...' : formatNumber(animatedStats.activeUsers || 0)}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Active Users</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-maroon-500 to-maroon-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    transition={{ duration: 1, delay: 0.7 }}
                    viewport={{ once: true }}
                  />
                </div>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">+8%</span>
              </div>
            </div>
          </div>

          {/* Today's Comments */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-navy-blue-600/10 to-maroon-600/10 rounded-full -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-600 to-maroon-600 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {loading ? '...' : animatedStats.commentsToday || 0}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Comments Today</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '76%' }}
                    transition={{ duration: 1, delay: 0.9 }}
                    viewport={{ once: true }}
                  />
                </div>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">+23%</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-navy-blue-500 to-maroon-600 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Popular Categories</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Content distribution by category</p>
                </div>
              </div>

              <div className="space-y-6">
                {categoryStats.length > 0 ? categoryStats.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{category.icon}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">{category.count}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">articles</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <motion.div
                          className={`bg-gradient-to-r ${category.color} h-3 rounded-full group-hover:shadow-lg transition-shadow duration-300`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${category.percentage}%` }}
                          transition={{ duration: 1, delay: 0.2 * index }}
                          viewport={{ once: true }}
                        />
                      </div>
                      <span className="absolute right-0 top-0 transform translate-y-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                        {category.percentage}%
                      </span>
                    </div>
                  </motion.div>
                )) : (
                  <div className="text-center py-8">
                    <BarChart3 className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-500 dark:text-gray-400">No category data available</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Recent Activity & Additional Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {loading ? '...' : formatNumber(animatedStats.totalViews || 0)}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">This Week</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {loading ? '...' : animatedStats.articlesThisWeek || 0}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <Zap className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Activity</h3>
              </div>

              <div className="space-y-4">
                {recentActivities.length > 0 ? recentActivities.map((activity, index) => {
                  const IconComponent = getIconComponent(activity.icon);
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === 'article' ? 'bg-blue-100 dark:bg-blue-900' :
                        activity.type === 'comment' ? 'bg-green-100 dark:bg-green-900' :
                        activity.type === 'like' ? 'bg-red-100 dark:bg-red-900' :
                        'bg-purple-100 dark:bg-purple-900'
                      }`}>
                        <IconComponent className={`w-4 h-4 ${
                          activity.type === 'article' ? 'text-blue-600 dark:text-blue-400' :
                          activity.type === 'comment' ? 'text-green-600 dark:text-green-400' :
                          activity.type === 'like' ? 'text-red-600 dark:text-red-400' :
                          'text-purple-600 dark:text-purple-400'
                        }`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 dark:text-white">
                          <span className="font-semibold">{activity.user}</span>{' '}
                          <span className="text-gray-600 dark:text-gray-400">{activity.action}</span>{' '}
                          <span className="font-medium">{activity.content}</span>
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </motion.div>
                  );
                }) : (
                  <div className="text-center py-8">
                    <Activity className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-500 dark:text-gray-400">No recent activity</p>
                  </div>
                )}
              </div>
            </div>

            {/* Engagement Rate */}
            <div className="bg-gradient-to-br from-navy-blue-500 to-maroon-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-6 -mt-6" />
              <div className="relative">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="w-5 h-5" />
                  <span className="text-sm font-medium text-indigo-100">Engagement Rate</span>
                </div>
                <div className="text-3xl font-bold mb-4">
                  {loading ? '...' : `${animatedStats.engagementRate || 0}%`}
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-green-300" />
                  <span className="text-sm text-indigo-100">+5% from last month</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
