'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { 
  ArrowLeft,
  Save,
  Eye,
  Upload,
  X,
  Loader2
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/lib/auth';
import Link from 'next/link';

export default function EditArticle() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [article, setArticle] = useState({
    title: '',
    content: '',
    category: 'university',
    status: 'draft',
    image_url: '',
    tags: []
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newTag, setNewTag] = useState('');

  const categories = [
    { value: 'university', label: 'University' },
    { value: 'regional', label: 'Regional' },
    { value: 'national', label: 'National' },
    { value: 'world', label: 'World' },
    { value: 'sports', label: 'Sports' },
    { value: 'jokes', label: 'Jokes' }
  ];

  useEffect(() => {
    if (user?.id && params.id) {
      fetchArticle();
    }
  }, [user, params.id]);

  const fetchArticle = async () => {
    try {
      const response = await fetch(`/api/reporter/articles/${params.id}?userId=${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setArticle({
          ...data,
          tags: data.tags || []
        });
      } else if (response.status === 404) {
        router.push('/reporter/articles');
      }
    } catch (error) {
      console.error('Error fetching article:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setArticle(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !article.tags.includes(newTag.trim())) {
      setArticle(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setArticle(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const saveArticle = async (newStatus = article.status) => {
    if (!article.title.trim() || !article.content.trim()) {
      alert('Please fill in the title and content.');
      return;
    }

    setSaving(true);
    
    try {
      const response = await fetch(`/api/reporter/articles/${params.id}?userId=${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...article,
          status: newStatus
        }),
      });

      if (response.ok) {
        const updatedArticle = await response.json();
        setArticle(updatedArticle);
        
        if (newStatus === 'pending') {
          alert('Article submitted for review successfully!');
        } else {
          alert('Article saved successfully!');
        }
        
        if (newStatus === 'pending') {
          router.push('/reporter/articles');
        }
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error saving article:', error);
      alert('Error saving article. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-navy-blue" />
          <p className="mt-4 text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/reporter/articles">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Articles
                </Button>
              </Link>
              <h1 className="ml-4 text-2xl font-bold text-gray-900">Edit Article</h1>
            </div>
            
            <div className="flex items-center space-x-3">
              {article.status === 'published' && (
                <Link href={`/articles/${params.id}`}>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View Live
                  </Button>
                </Link>
              )}
              
              <Button
                onClick={() => saveArticle('draft')}
                disabled={saving}
                variant="outline"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Save Draft
              </Button>
              
              {(article.status === 'draft' || article.status === 'rejected') && (
                <Button
                  onClick={() => saveArticle('pending')}
                  disabled={saving}
                  className="bg-navy-blue hover:bg-navy-blue/90"
                >
                  Submit for Review
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Article Status */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Article Status</h3>
                <p className="text-sm text-gray-600">Current status of this article</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                article.status === 'published' ? 'bg-green-100 text-green-800' :
                article.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                article.status === 'rejected' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {article.status.charAt(0).toUpperCase() + article.status.slice(1)}
              </span>
            </div>
          </Card>

          {/* Basic Information */}
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <Input
                  value={article.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter article title..."
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={article.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-navy-blue focus:border-navy-blue"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Featured Image URL
                </label>
                <Input
                  value={article.image_url || ''}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full"
                />
              </div>
            </div>
          </Card>

          {/* Content */}
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Content</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Article Content *
              </label>
              <Textarea
                value={article.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Write your article content here..."
                rows={20}
                className="w-full resize-none"
              />
              <p className="mt-2 text-sm text-gray-500">
                You can use Markdown formatting for rich text.
              </p>
            </div>
          </Card>

          {/* Tags */}
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Tags</h3>
            
            <div className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag..."
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && addTag()}
                />
                <Button onClick={addTag} variant="outline">
                  Add Tag
                </Button>
              </div>

              {article.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-navy-blue/10 text-navy-blue"
                    >
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-2 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
