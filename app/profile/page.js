'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  User, 
  Mail, 
  GraduationCap, 
  Edit3, 
  Camera,
  Save,
  X,
  Upload
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { user, userProfile, updateProfile, loading } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    bio: '',
    course: '',
  });
  const [newProfileImage, setNewProfileImage] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (userProfile) {
      setFormData({
        username: userProfile.username || '',
        bio: userProfile.bio || '',
        course: userProfile.course || '',
      });
    }
  }, [userProfile]);

  const uploadProfileImage = async (userId, file) => {
    try {
      console.log('=== PROFILE IMAGE UPLOAD DEBUG ===');
      console.log('User ID:', userId);
      console.log('File details:', {
        name: file.name,
        size: file.size,
        type: file.type,
      });

      // Use API endpoint for upload
      console.log('Starting server-side upload...');
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userId', userId);

      const response = await fetch('/api/upload-profile-image', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('❌ Upload failed:', result.error);
        return null;
      }

      console.log('✅ Upload successful:', result);
      console.log('✅ Public URL generated:', result.url);
      console.log('=== UPLOAD DEBUG COMPLETE ===');
      return result.url;
    } catch (err) {
      console.error('❌ Exception in uploadProfileImage:', err);
      return null;
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError('Image size must be less than 5MB');
        return;
      }
      
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setError('Only JPEG, PNG, and WebP images are allowed');
        return;
      }

      setNewProfileImage(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => setProfileImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleSave = async () => {
    setSaveLoading(true);
    setError('');
    setSuccess('');

    try {
      const updates = {
        username: formData.username,
        bio: formData.bio,
      };

      // Only update course if user is a student
      if (userProfile?.is_student) {
        updates.course = formData.course;
      }

      // Upload new profile image if provided
      if (newProfileImage && user) {
        const imageUrl = await uploadProfileImage(user.id, newProfileImage);
        if (imageUrl) {
          updates.profile_picture = imageUrl;
        }
      }

      const { error } = await updateProfile(updates);

      if (error) {
        setError(error.message);
      } else {
        setSuccess('Profile updated successfully!');
        setEditing(false);
        setNewProfileImage(null);
        setProfileImagePreview(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleCancel = () => {
    if (userProfile) {
      setFormData({
        username: userProfile.username || '',
        bio: userProfile.bio || '',
        course: userProfile.course || '',
      });
    }
    setEditing(false);
    setNewProfileImage(null);
    setProfileImagePreview(null);
    setError('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center pt-16">
        <div className="w-8 h-8 border-4 border-navy-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center pt-16">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Access Denied
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Please log in to view your profile.
          </p>
          <Button>
            <a href="/auth/login">Go to Login</a>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-headline font-bold text-gray-900 dark:text-white mb-2">
              Profile
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your Right Media account settings and preferences.
            </p>
          </div>

          {/* Success/Error Messages */}
          {success && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg"
            >
              <p className="text-green-700 text-sm">{success}</p>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
            >
              <p className="text-red-600 text-sm">{error}</p>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <Card className="lg:col-span-1 p-6">
              <div className="text-center">
                {/* Avatar */}
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden relative">
                    {profileImagePreview ? (
                      <img 
                        src={profileImagePreview} 
                        alt="Profile Preview" 
                        className="w-full h-full object-cover"
                      />
                    ) : userProfile?.profile_picture ? (
                      <Image 
                        src={userProfile.profile_picture} 
                        alt="Profile" 
                        width={96}
                        height={96}
                        className="object-cover"
                        onError={(e) => {
                          console.log('Profile image failed to load:', userProfile.profile_picture);
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <span 
                      className={cn(
                        "text-white font-bold text-2xl absolute inset-0 flex items-center justify-center",
                        (profileImagePreview || userProfile?.profile_picture) ? "hidden" : "flex"
                      )}
                    >
                      {userProfile?.username?.charAt(0)?.toUpperCase() || user.email.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  {editing && (
                    <>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <button 
                        type="button"
                        className="absolute bottom-0 right-0 w-8 h-8 bg-white dark:bg-gray-800 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <Camera className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                    </>
                  )}
                  {!editing && (
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-white dark:bg-gray-800 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center">
                      <Camera className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </div>
                  )}
                </div>

                {/* User Info */}
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {userProfile?.username || 'User'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  {user.email}
                </p>
                
                {/* Student Badge */}
                {userProfile?.is_student && (
                  <div className="inline-flex items-center px-3 py-1 bg-navy-blue/10 text-navy-blue rounded-full text-sm">
                    <GraduationCap className="w-4 h-4 mr-1" />
                    Student
                  </div>
                )}

                {/* Course Info */}
                {userProfile?.is_student && userProfile?.course && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {userProfile.course}
                  </p>
                )}

                {/* Bio */}
                {userProfile?.bio && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                    {userProfile.bio}
                  </p>
                )}
              </div>
            </Card>

            {/* Profile Settings */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Profile Information
                </h3>
                {!editing ? (
                  <Button
                    onClick={() => setEditing(true)}
                    variant="outline"
                    size="sm"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button
                      onClick={handleSave}
                      disabled={saveLoading}
                      size="sm"
                    >
                      {saveLoading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      ) : (
                        <Save className="w-4 h-4 mr-2" />
                      )}
                      Save
                    </Button>
                    <Button
                      onClick={handleCancel}
                      variant="outline"
                      size="sm"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Email (Read-only) */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      value={user.email}
                      disabled
                      className="pl-10 bg-gray-50 dark:bg-gray-800"
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Email cannot be changed. Contact support if needed.
                  </p>
                </div>

                {/* Username */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      disabled={!editing}
                      className={cn("pl-10", !editing && "bg-gray-50 dark:bg-gray-800")}
                      placeholder="Enter your username"
                    />
                  </div>
                </div>

                {/* Course (only for students) */}
                {userProfile?.is_student && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Course/Program
                    </label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        disabled={!editing}
                        className={cn("pl-10", !editing && "bg-gray-50 dark:bg-gray-800")}
                        placeholder="Enter your course or program"
                      />
                    </div>
                  </div>
                )}

                {/* Bio */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bio
                  </label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    disabled={!editing}
                    rows={4}
                    className={cn(
                      "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue focus:border-transparent resize-none dark:bg-gray-800 dark:text-white",
                      !editing && "bg-gray-50 dark:bg-gray-800"
                    )}
                    placeholder="Tell us a bit about yourself..."
                  />
                  <p className="text-xs text-gray-500">
                    Brief description that appears on your profile.
                  </p>
                </div>

                {/* Account Info */}
                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Account Information
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Account Type:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">
                        {userProfile?.is_student ? 'Student' : 'General User'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Role:</span>
                      <span className="ml-2 text-gray-900 dark:text-white capitalize">
                        {userProfile?.role || 'User'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Member Since:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">
                        {userProfile?.created_at ? new Date(userProfile.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
