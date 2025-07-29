'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Camera, 
  Save, 
  Mail, 
  Calendar,
  ArrowLeft,
  Book,
  GraduationCap,
  BookOpen
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/lib/auth';
import Link from 'next/link';

export default function ReporterProfile() {
  const router = useRouter();
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    bio: '',
    profile_picture: '',
    is_student: false,
    course: '',
    created_at: ''
  });
  const [originalProfile, setOriginalProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchProfile();
    }
  }, [user]);

  useEffect(() => {
    // Check if there are any changes
    const changed = JSON.stringify(profile) !== JSON.stringify(originalProfile);
    setHasChanges(changed);
  }, [profile, originalProfile]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/reporter/profile?userId=${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
        setOriginalProfile(data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const saveProfile = async () => {
    setSaving(true);
    
    try {
      const response = await fetch(`/api/reporter/profile?userId=${user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });

      if (response.ok) {
        const updatedProfile = await response.json();
        setProfile(updatedProfile);
        setOriginalProfile(updatedProfile);
        alert('Profile updated successfully!');
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const discardChanges = () => {
    setProfile(originalProfile);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-blue mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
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
                <h1 className="text-3xl font-bold text-gray-900">Reporter Profile</h1>
                <p className="mt-2 text-gray-600">Manage your public reporter profile</p>
              </div>
            </div>
            
            {hasChanges && (
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={discardChanges}
                >
                  Discard Changes
                </Button>
                <Button
                  onClick={saveProfile}
                  disabled={saving}
                  className="bg-navy-blue hover:bg-navy-blue/90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Picture & Basic Info */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="text-center">
                <div className="relative inline-block">
                  {profile.profile_picture ? (
                    <img
                      src={profile.profile_picture}
                      alt={profile.username}
                      className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow-lg">
                      <User className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                  <button className="absolute bottom-0 right-0 bg-navy-blue text-white p-2 rounded-full shadow-lg hover:bg-navy-blue/90">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                
                <h2 className="text-xl font-semibold text-gray-900 mt-4">{profile.username}</h2>
                <p className="text-gray-600">{profile.email}</p>
                
                <div className="mt-4 space-y-2 text-sm text-gray-500">
                  <div className="flex items-center justify-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {new Date(profile.created_at).toLocaleDateString()}</span>
                  </div>
                  
                  {profile.is_student && (
                    <div className="flex items-center justify-center space-x-2">
                      <GraduationCap className="w-4 h-4" />
                      <span>Student</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6 mt-6">
              <h3 className="text-lg font-semibold mb-4">Reporter Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Articles Published</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Views</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Story Pitches</span>
                  <span className="font-medium">0</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Profile Details Form */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Profile Information</h2>
              
              <div className="space-y-6">
                {/* Profile Picture URL */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Picture URL
                  </label>
                  <Input
                    placeholder="https://example.com/your-photo.jpg"
                    value={profile.profile_picture}
                    onChange={(e) => handleInputChange('profile_picture', e.target.value)}
                  />
                </div>

                {/* Username */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <Input
                    placeholder="Your username"
                    value={profile.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  <Textarea
                    placeholder="Tell readers about yourself, your experience, and what you like to write about..."
                    value={profile.bio || ''}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    className="min-h-[120px]"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    This will be displayed on your public reporter profile and article bylines.
                  </p>
                </div>

                {/* Student Information */}
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <input
                      type="checkbox"
                      id="is_student"
                      checked={profile.is_student}
                      onChange={(e) => handleInputChange('is_student', e.target.checked)}
                      className="rounded border-gray-300 text-navy-blue focus:ring-navy-blue"
                    />
                    <label htmlFor="is_student" className="text-sm font-medium text-gray-700">
                      I am a student
                    </label>
                  </div>
                  
                  {profile.is_student && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Course/Program
                      </label>
                      <Input
                        placeholder="e.g., Computer Science, Business Administration"
                        value={profile.course || ''}
                        onChange={(e) => handleInputChange('course', e.target.value)}
                      />
                    </div>
                  )}
                </div>

                {/* Email (Read-only) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    value={profile.email}
                    disabled
                    className="bg-gray-50"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Email cannot be changed here. Contact an admin if you need to update your email.
                  </p>
                </div>
              </div>
            </Card>

            {/* Public Profile Preview */}
            <Card className="p-6 mt-6">
              <h2 className="text-xl font-semibold mb-4">Public Profile Preview</h2>
              
              <div className="border rounded-lg p-4 bg-gray-50">
                <div className="flex items-center space-x-4 mb-4">
                  {profile.profile_picture ? (
                    <img
                      src={profile.profile_picture}
                      alt={profile.username}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                      <User className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">{profile.username}</h3>
                    <p className="text-sm text-gray-600">Reporter</p>
                    {profile.is_student && profile.course && (
                      <p className="text-sm text-gray-500">{profile.course} Student</p>
                    )}
                  </div>
                </div>
                
                {profile.bio && (
                  <p className="text-gray-700 text-sm">{profile.bio}</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
