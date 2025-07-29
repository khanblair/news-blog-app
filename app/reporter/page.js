'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Plus, 
  FileText, 
  Bell, 
  Calendar, 
  Users, 
  TrendingUp,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  MessageSquare,
  Lightbulb,
  BookOpen
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import Link from 'next/link';

export default function ReporterDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalArticles: 0,
    publishedArticles: 0,
    pendingArticles: 0,
    draftArticles: 0,
    totalViews: 0,
    notifications: 0
  });
  const [recentArticles, setRecentArticles] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, articlesResponse, notificationsResponse] = await Promise.all([
        fetch(`/api/reporter/stats?userId=${user.id}`),
        fetch(`/api/reporter/articles/recent?userId=${user.id}`),
        fetch(`/api/reporter/notifications?userId=${user.id}`)
      ]);

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }

      if (articlesResponse.ok) {
        const articlesData = await articlesResponse.json();
        setRecentArticles(articlesData);
      }

      if (notificationsResponse.ok) {
        const notificationsData = await notificationsResponse.json();
        setNotifications(notificationsData);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'published': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'draft': return <Edit className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-blue mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Reporter Dashboard</h1>
              <p className="text-gray-600">Manage your articles and collaborate with the team</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Back to Site
                </Button>
              </Link>
              <Button
                onClick={() => router.push('/reporter/articles/create')}
                className="bg-navy-blue hover:bg-navy-blue/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Article
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Articles</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalArticles}</p>
              </div>
              <FileText className="w-8 h-8 text-navy-blue" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Published</p>
                <p className="text-3xl font-bold text-green-600">{stats.publishedArticles}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingArticles}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Views</p>
                <p className="text-3xl font-bold text-navy-blue-600 dark:text-navy-blue-400">{stats.totalViews}</p>
              </div>
              <Eye className="w-8 h-8 text-navy-blue-600 dark:text-navy-blue-400" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link href="/reporter/articles">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-3">
                <FileText className="w-6 h-6 text-navy-blue" />
                <span className="font-medium">My Articles</span>
              </div>
            </Card>
          </Link>

          <Link href="/reporter/articles/create">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-3">
                <Plus className="w-6 h-6 text-green-600" />
                <span className="font-medium">Create Article</span>
              </div>
            </Card>
          </Link>

          <Link href="/reporter/pitches">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-3">
                <Lightbulb className="w-6 h-6 text-yellow-600" />
                <span className="font-medium">Story Pitches</span>
              </div>
            </Card>
          </Link>

          <Link href="/reporter/calendar">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-3">
                <Calendar className="w-6 h-6 text-purple-600" />
                <span className="font-medium">Content Calendar</span>
              </div>
            </Card>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Articles */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Recent Articles</h2>
                <Link href="/reporter/articles">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </div>

              <div className="space-y-4">
                {recentArticles.length > 0 ? (
                  recentArticles.map((article) => (
                    <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 mb-1">{article.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{article.category}</span>
                          <span>•</span>
                          <span>{new Date(article.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(article.status)}`}>
                          {getStatusIcon(article.status)}
                          <span>{article.status.charAt(0).toUpperCase() + article.status.slice(1)}</span>
                        </span>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/reporter/articles/${article.id}`)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No articles yet</h3>
                    <p className="text-gray-600 mb-4">Start creating your first article to see it here.</p>
                    <Button onClick={() => router.push('/reporter/articles/create')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Article
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Notifications & Activities */}
          <div>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Recent Notifications</h2>
                <Link href="/reporter/notifications">
                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              <div className="space-y-4">
                {notifications.length > 0 ? (
                  notifications.slice(0, 5).map((notification) => (
                    <div key={notification.id} className="p-3 border rounded-lg">
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${notification.is_read ? 'bg-gray-300 dark:bg-gray-600' : 'bg-navy-blue-500 dark:bg-navy-blue-400'}`}></div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(notification.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <Bell className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">No new notifications</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Links */}
            <Card className="p-6 mt-6">
              <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
              <div className="space-y-3">
                <Link href="/reporter/profile" className="flex items-center space-x-3 text-gray-700 hover:text-navy-blue">
                  <Users className="w-4 h-4" />
                  <span>My Profile</span>
                </Link>
                <Link href="/reporter/collaboration" className="flex items-center space-x-3 text-gray-700 hover:text-navy-blue">
                  <MessageSquare className="w-4 h-4" />
                  <span>Team Chat</span>
                </Link>
                <Link href="/reporter/analytics" className="flex items-center space-x-3 text-gray-700 hover:text-navy-blue">
                  <TrendingUp className="w-4 h-4" />
                  <span>Analytics</span>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
