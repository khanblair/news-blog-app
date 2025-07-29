'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Send, ArrowLeft, Image, Tag, Eye, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/lib/auth';
import Link from 'next/link';

export default function CreateArticle() {
  const router = useRouter();
  const [article, setArticle] = useState({
    title: '',
    content: '',
    category: 'university',
    image_url: '',
    tags: []
  });
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const { user } = useAuth();

  const categories = [
    { value: 'university', label: 'University' },
    { value: 'regional', label: 'Regional' },
    { value: 'national', label: 'National' },
    { value: 'world', label: 'World' },
    { value: 'sports', label: 'Sports' },
    { value: 'jokes', label: 'Jokes' }
  ];

  const handleInputChange = (field, value) => {
    setArticle(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTag = () => {
    if (tagInput.trim() && !article.tags.includes(tagInput.trim())) {
      setArticle(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setArticle(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const saveAsDraft = async () => {
    await saveArticle('draft');
  };

  const submitForReview = async () => {
    if (!article.title.trim() || !article.content.trim()) {
      alert('Please fill in the title and content before submitting.');
      return;
    }
    await saveArticle('pending');
  };

  const saveArticle = async (status) => {
    setSaving(true);
    
    try {
      const response = await fetch('/api/reporter/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...article,
          status,
          userId: user?.id
        }),
      });

      if (response.ok) {
        const savedArticle = await response.json();
        
        if (status === 'pending') {
          alert('Article submitted for review successfully!');
        } else {
          alert('Article saved as draft successfully!');
        }
        
        router.push('/reporter/articles');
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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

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
              <Link href="/reporter/articles">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Articles
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Create New Article</h1>
                <p className="mt-2 text-gray-600">Write and submit your article for review</p>
              </div>
            </div>
            
            <Button
              variant="outline"
              onClick={() => setPreview(!preview)}
            >
              <Eye className="w-4 h-4 mr-2" />
              {preview ? 'Edit' : 'Preview'}
            </Button>
          </div>
        </div>

        {!preview ? (
          /* Edit Mode */
          <div className="space-y-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Article Details</h2>
              
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <Input
                    placeholder="Enter article title..."
                    value={article.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={article.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-blue"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Featured Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Featured Image URL
                  </label>
                  <div className="flex space-x-2">
                    <Input
                      placeholder="https://example.com/image.jpg"
                      value={article.image_url}
                      onChange={(e) => handleInputChange('image_url', e.target.value)}
                      className="flex-1"
                    />
                    <Button variant="outline" size="sm">
                      <Image className="w-4 h-4" />
                    </Button>
                  </div>
                  {article.image_url && (
                    <div className="mt-2">
                      <img
                        src={article.image_url}
                        alt="Preview"
                        className="max-w-xs max-h-32 object-cover rounded border"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  <div className="flex space-x-2 mb-2">
                    <Input
                      placeholder="Add a tag..."
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addTag}
                    >
                      <Tag className="w-4 h-4" />
                    </Button>
                  </div>
                  {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {article.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm flex items-center space-x-1"
                        >
                          <span>{tag}</span>
                          <button
                            onClick={() => removeTag(tag)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Content */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Content</h2>
              <Textarea
                placeholder="Write your article content here... You can use Markdown formatting."
                value={article.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                className="w-full min-h-[400px]"
              />
              <p className="text-sm text-gray-500 mt-2">
                Tip: You can use Markdown formatting (** for bold, * for italic, # for headers, etc.)
              </p>
            </Card>

            {/* Actions */}
            <div className="flex justify-between">
              <Link href="/reporter/articles">
                <Button variant="outline">Cancel</Button>
              </Link>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={saveAsDraft}
                  disabled={saving}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving...' : 'Save as Draft'}
                </Button>
                
                <Button
                  onClick={submitForReview}
                  disabled={saving}
                  className="bg-navy-blue hover:bg-navy-blue/90"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {saving ? 'Submitting...' : 'Submit for Review'}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Preview Mode */
          <Card className="p-8">
            <div className="max-w-none prose prose-lg">
              {article.image_url && (
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
              )}
              
              <div className="mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {categories.find(cat => cat.value === article.category)?.label}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-6">{article.title || 'Article Title'}</h1>
              
              {article.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {article.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="whitespace-pre-wrap">
                {article.content || 'Article content will appear here...'}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
