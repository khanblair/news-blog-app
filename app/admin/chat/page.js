'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Search, 
  MessageCircle, 
  Users, 
  Flag, 
  Ban,
  Check,
  X,
  Eye,
  Shield,
  Calendar,
  User,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const reportReasons = {
  spam: 'Spam',
  harassment: 'Harassment',
  inappropriate: 'Inappropriate Content',
  hate_speech: 'Hate Speech',
  misinformation: 'Misinformation',
  other: 'Other'
};

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  resolved: 'bg-green-100 text-green-800',
  dismissed: 'bg-gray-100 text-gray-800'
};

export default function ChatModeration() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reasonFilter, setReasonFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [chatStats, setChatStats] = useState(null);

  useEffect(() => {
    if (!loading && (!user || userProfile?.role !== 'admin')) {
      router.push('/');
      return;
    }

    if (userProfile?.role === 'admin') {
      fetchChatReports();
      fetchChatStats();
    }
  }, [user, userProfile, loading, router]);

  useEffect(() => {
    filterReports();
  }, [reports, searchTerm, statusFilter, reasonFilter]);

  const fetchChatReports = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/admin/chat/reports');
      if (response.ok) {
        const data = await response.json();
        setReports(data);
      }
    } catch (error) {
      console.error('Error fetching chat reports:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchChatStats = async () => {
    try {
      const response = await fetch('/api/admin/chat/stats');
      if (response.ok) {
        const data = await response.json();
        setChatStats(data);
      }
    } catch (error) {
      console.error('Error fetching chat stats:', error);
    }
  };

  const filterReports = () => {
    let filtered = reports;

    if (searchTerm) {
      filtered = filtered.filter(report =>
        report.message_content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.reported_user?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.reporter?.username?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(report => report.status === statusFilter);
    }

    if (reasonFilter !== 'all') {
      filtered = filtered.filter(report => report.reason === reasonFilter);
    }

    setFilteredReports(filtered);
  };

  const updateReportStatus = async (reportId, newStatus, action = null) => {
    try {
      const response = await fetch('/api/admin/chat/reports/update', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reportId, status: newStatus, action }),
      });

      if (response.ok) {
        setReports(prevReports =>
          prevReports.map(report =>
            report.id === reportId ? { ...report, status: newStatus } : report
          )
        );
      }
    } catch (error) {
      console.error('Error updating report status:', error);
    }
  };

  const moderateUser = async (userId, action) => {
    try {
      const response = await fetch('/api/admin/chat/moderate-user', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, action }),
      });

      if (response.ok) {
        fetchChatReports(); // Refresh reports
      }
    } catch (error) {
      console.error('Error moderating user:', error);
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-navy-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat moderation...</p>
        </div>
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
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Chat Moderation
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Monitor and moderate chat messages and reports
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Chat Stats */}
        {chatStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Total Messages
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {chatStats.totalMessages}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <MessageCircle className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Active Users
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {chatStats.activeUsers}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Pending Reports
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {chatStats.pendingReports}
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-100 rounded-full">
                    <Flag className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Actions Taken
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {chatStats.actionsTaken}
                    </p>
                  </div>
                  <div className="p-3 bg-red-100 rounded-full">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        )}

        {/* Filters and Search */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search reports by message, user..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-40">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-blue"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="resolved">Resolved</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>
            <div className="sm:w-40">
              <select
                value={reasonFilter}
                onChange={(e) => setReasonFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-blue"
              >
                <option value="all">All Reasons</option>
                {Object.entries(reportReasons).map(([key, value]) => (
                  <option key={key} value={key}>{value}</option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Reports List */}
        <div className="grid gap-6">
          {filteredReports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[report.status]}`}>
                        {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        {reportReasons[report.reason] || report.reason}
                      </span>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Reported Message:
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">
                        "{report.message_content}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        Reported User: {report.reported_user?.username || 'Unknown'}
                      </div>
                      <div className="flex items-center">
                        <Flag className="w-4 h-4 mr-1" />
                        Reporter: {report.reporter?.username || 'Anonymous'}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(report.created_at).toLocaleDateString()}
                      </div>
                    </div>

                    {report.admin_notes && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                        <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                          Admin Notes:
                        </p>
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          {report.admin_notes}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    {report.status === 'pending' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 border-green-600 hover:bg-green-50"
                          onClick={() => updateReportStatus(report.id, 'resolved', 'message_removed')}
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Remove Message
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() => moderateUser(report.reported_user?.id, 'ban')}
                        >
                          <Ban className="w-4 h-4 mr-1" />
                          Ban User
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          className="text-gray-600 border-gray-600 hover:bg-gray-50"
                          onClick={() => updateReportStatus(report.id, 'dismissed')}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Dismiss
                        </Button>
                      </>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/admin/chat/reports/${report.id}`)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <Card className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <AlertTriangle className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No reports found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              All chat reports will appear here for moderation
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
