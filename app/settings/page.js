'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Moon, 
  Sun, 
  Globe,
  Save,
  Camera,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { useAuth } from '@/lib/auth';
import { useTheme } from '@/lib/theme';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  
  const { user, userProfile, updateProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  // Form states
  const [profileData, setProfileData] = useState({
    username: '',
    bio: '',
    is_student: false,
    course: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notificationSettings, setNotificationSettings] = useState({
    email_notifications: true,
    article_updates: true,
    comment_notifications: true,
    marketing_emails: false
  });

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    if (userProfile) {
      setProfileData({
        username: userProfile.username || '',
        bio: userProfile.bio || '',
        is_student: userProfile.is_student || false,
        course: userProfile.course || ''
      });
    }
  }, [user, userProfile]);

  const handleProfileUpdate = async () => {
    try {
      setLoading(true);
      const response = await updateProfile(profileData);
      if (response.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    try {
      setLoading(true);
      // Implement password change logic here
      // This would require Supabase auth password update
      alert('Password change functionality would be implemented here');
    } catch (error) {
      console.error('Error changing password:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'account', label: 'Account', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: theme === 'dark' ? Moon : Sun }
  ];

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="pt-16">
        {/* Header */}
        <section className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden">
                {userProfile?.profile_picture ? (
                  <Image
                    src={userProfile.profile_picture}
                    alt="Profile"
                    width={64}
                    height={64}
                    className="object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <span 
                  className={`text-white font-semibold text-2xl ${userProfile?.profile_picture ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}
                >
                  {userProfile?.username?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-headline font-bold text-gray-900 dark:text-white">
                  Settings
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your account and preferences
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors mb-2 ${
                        activeTab === tab.id
                          ? 'bg-navy-blue text-white'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                      Profile Information
                    </h2>

                    <div className="space-y-6">
                      {/* Profile Picture */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Profile Picture
                        </label>
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden">
                            {userProfile?.profile_picture ? (
                              <Image
                                src={userProfile.profile_picture}
                                alt="Profile"
                                width={80}
                                height={80}
                                className="object-cover"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  e.target.nextSibling.style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <span 
                              className={`text-white font-semibold text-2xl ${userProfile?.profile_picture ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}
                            >
                              {userProfile?.username?.charAt(0)?.toUpperCase() || 'U'}
                            </span>
                          </div>
                          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                            <Camera className="w-4 h-4" />
                            Change Photo
                          </button>
                        </div>
                      </div>

                      {/* Username */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Username
                        </label>
                        <input
                          type="text"
                          value={profileData.username}
                          onChange={(e) => setProfileData({...profileData, username: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                        />
                      </div>

                      {/* Bio */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Bio
                        </label>
                        <textarea
                          rows={4}
                          value={profileData.bio}
                          onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                          placeholder="Tell us about yourself..."
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                        />
                      </div>

                      {/* Student Status */}
                      <div>
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={profileData.is_student}
                            onChange={(e) => setProfileData({...profileData, is_student: e.target.checked})}
                            className="w-4 h-4 text-navy-blue border-gray-300 rounded focus:ring-navy-blue"
                          />
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            I am a student
                          </span>
                        </label>
                      </div>

                      {/* Course (if student) */}
                      {profileData.is_student && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Course/Program
                          </label>
                          <input
                            type="text"
                            value={profileData.course}
                            onChange={(e) => setProfileData({...profileData, course: e.target.value})}
                            placeholder="e.g., Computer Science, Engineering..."
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                          />
                        </div>
                      )}

                      {/* Save Button */}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={handleProfileUpdate}
                          disabled={loading}
                          className="flex items-center gap-2 px-6 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 disabled:opacity-50 transition-colors"
                        >
                          {loading ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          ) : saved ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                          {saved ? 'Saved!' : 'Save Changes'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Account Tab */}
                {activeTab === 'account' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                      Account Security
                    </h2>

                    <div className="space-y-6">
                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            type="email"
                            value={user?.email || ''}
                            disabled
                            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-500"
                          />
                          <span className="text-sm text-gray-500">Email cannot be changed</span>
                        </div>
                      </div>

                      {/* Password Change */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          Change Password
                        </h3>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Current Password
                          </label>
                          <div className="relative">
                            <input
                              type={showCurrentPassword ? 'text' : 'password'}
                              value={passwordData.currentPassword}
                              onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            New Password
                          </label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={passwordData.newPassword}
                              onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Confirm New Password
                          </label>
                          <input
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-navy-blue dark:bg-gray-700 dark:text-white"
                          />
                        </div>

                        <button
                          onClick={handlePasswordChange}
                          disabled={loading || !passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
                          className="px-6 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 disabled:opacity-50 transition-colors"
                        >
                          Update Password
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                      Notification Preferences
                    </h2>

                    <div className="space-y-6">
                      {Object.entries(notificationSettings).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                              {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {key === 'email_notifications' && 'Receive important updates via email'}
                              {key === 'article_updates' && 'Get notified when new articles are published'}
                              {key === 'comment_notifications' && 'Notifications for comments on your articles'}
                              {key === 'marketing_emails' && 'Promotional emails and newsletters'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={(e) => setNotificationSettings({
                                ...notificationSettings,
                                [key]: e.target.checked
                              })}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-navy-blue/20 dark:peer-focus:ring-navy-blue/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-navy-blue"></div>
                          </label>
                        </div>
                      ))}

                      <button
                        className="px-6 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 transition-colors"
                      >
                        Save Preferences
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Appearance Tab */}
                {activeTab === 'appearance' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                      Appearance Settings
                    </h2>

                    <div className="space-y-6">
                      {/* Theme Selection */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                          Theme Preference
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <button
                            onClick={theme === 'dark' ? toggleTheme : undefined}
                            className={`p-4 border-2 rounded-lg flex items-center gap-3 ${
                              theme === 'light' 
                                ? 'border-navy-blue bg-navy-blue/10' 
                                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            <Sun className="w-6 h-6" />
                            <div className="text-left">
                              <div className="font-medium">Light Mode</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                Clean and bright interface
                              </div>
                            </div>
                          </button>

                          <button
                            onClick={theme === 'light' ? toggleTheme : undefined}
                            className={`p-4 border-2 rounded-lg flex items-center gap-3 ${
                              theme === 'dark' 
                                ? 'border-navy-blue bg-navy-blue/10' 
                                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            <Moon className="w-6 h-6" />
                            <div className="text-left">
                              <div className="font-medium">Dark Mode</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                Easy on the eyes in low light
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Language (Future Feature) */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                          Language
                        </h3>
                        <select 
                          disabled
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-500"
                        >
                          <option>English (US)</option>
                        </select>
                        <p className="text-sm text-gray-500 mt-2">
                          More languages coming soon
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
