'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Lightbulb, 
  Plus, 
  Send, 
  Clock, 
  CheckCircle, 
  XCircle,
  MessageSquare,
  ArrowLeft,
  BookOpen
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/lib/auth';
import Link from 'next/link';

export default function StoryPitches() {
  const router = useRouter();
  const [pitches, setPitches] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPitch, setNewPitch] = useState({
    content: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-navy-blue-100 text-navy-blue-800 dark:bg-navy-blue-900/30 dark:text-navy-blue-200',
    implemented: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };

  useEffect(() => {
    if (user?.id) {
      fetchPitches();
    }
  }, [user]);

  const fetchPitches = async () => {
    try {
      const response = await fetch(`/api/reporter/pitches?userId=${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setPitches(data);
      }
    } catch (error) {
      console.error('Error fetching pitches:', error);
    } finally {
      setLoading(false);
    }
  };

  const submitPitch = async () => {
    if (!newPitch.content.trim()) {
      alert('Please enter your story pitch.');
      return;
    }

    setSubmitting(true);
    
    try {
      const response = await fetch(`/api/reporter/pitches?userId=${user.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPitch),
      });

      if (response.ok) {
        const savedPitch = await response.json();
        setPitches([savedPitch, ...pitches]);
        setNewPitch({ content: '' });
        setShowCreateForm(false);
        alert('Story pitch submitted successfully!');
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error submitting pitch:', error);
      alert('Error submitting pitch. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'implemented': return <CheckCircle className="w-4 h-4" />;
      case 'reviewed': return <MessageSquare className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <Lightbulb className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-blue mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading pitches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Back to Site
                </Button>
              </Link>
              <Link href="/reporter">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Story Pitches</h1>
                <p className="mt-2 text-gray-600">Submit your story ideas and track their status</p>
              </div>
            </div>
            
            {!showCreateForm && (
              <Button
                onClick={() => setShowCreateForm(true)}
                className="bg-navy-blue hover:bg-navy-blue/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Pitch
              </Button>
            )}
          </div>
        </div>

        {/* Create Pitch Form */}
        {showCreateForm && (
          <Card className="p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Submit New Story Pitch</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pitch Details *
                </label>
                <Textarea
                  placeholder="Describe your story idea, including the angle, potential sources, and why it's newsworthy..."
                  value={newPitch.content}
                  onChange={(e) => setNewPitch({ ...newPitch, content: e.target.value })}
                  className="w-full min-h-[120px]"
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowCreateForm(false);
                    setNewPitch({ content: '' });
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={submitPitch}
                  disabled={submitting}
                  className="bg-navy-blue hover:bg-navy-blue/90"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {submitting ? 'Submitting...' : 'Submit Pitch'}
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Pitches List */}
        <div className="space-y-4">
          {pitches.length > 0 ? (
            pitches.map((pitch) => (
              <Card key={pitch.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusColors[pitch.status]}`}>
                        {getStatusIcon(pitch.status)}
                        <span>{pitch.status.charAt(0).toUpperCase() + pitch.status.slice(1)}</span>
                      </span>
                      <span className="text-sm text-gray-500">
                        Submitted {new Date(pitch.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="prose prose-sm max-w-none">
                      <p className="text-gray-700 whitespace-pre-wrap">{pitch.content}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12">
              <div className="text-center">
                <Lightbulb className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No story pitches yet</h3>
                <p className="text-gray-600 mb-6">
                  Submit your first story idea to share with the editorial team.
                </p>
                <Button
                  onClick={() => setShowCreateForm(true)}
                  className="bg-navy-blue hover:bg-navy-blue/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Submit Your First Pitch
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Info Box */}
        <Card className="p-6 mt-8 bg-navy-blue-50 border-navy-blue-200 dark:bg-navy-blue-900/20 dark:border-navy-blue-700">
          <div className="flex items-start space-x-3">
            <Lightbulb className="w-6 h-6 text-navy-blue-600 dark:text-navy-blue-400 mt-1" />
            <div>
              <h3 className="font-medium text-navy-blue-900 dark:text-navy-blue-100 mb-2">Tips for Great Story Pitches</h3>
              <ul className="text-navy-blue-800 dark:text-navy-blue-200 text-sm space-y-1">
                <li>• Be specific about the story angle and why it matters</li>
                <li>• Include potential sources and interview subjects</li>
                <li>• Explain the timeline and urgency</li>
                <li>• Mention any exclusive access or unique perspective</li>
                <li>• Consider the target audience and category</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
