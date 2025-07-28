'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  ArrowLeft, 
  GraduationCap,
  Users,
  Camera,
  Upload
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    isStudent: false,
    course: '',
    bio: '',
    profileImage: null,
  });
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const { signUp } = useAuth();
  const router = useRouter();

  // Test storage connection on component mount
  useEffect(() => {
    const testStorageConnection = async () => {
      console.log('=== STORAGE CONNECTION TEST ===');
      try {
        // Use regular client to list buckets
        const { data: buckets, error } = await supabase.storage.listBuckets();
        if (error) {
          console.error('❌ Storage connection failed:', error);
        } else {
          console.log('✅ Storage connection successful');
          console.log('Available buckets:', buckets?.map(b => ({ id: b.id, name: b.name, public: b.public })));
          
          const profileBucket = buckets?.find(b => b.id === 'profile-images');
          if (profileBucket) {
            console.log('✅ profile-images bucket found:', profileBucket);
          } else {
            console.log('❌ profile-images bucket NOT found');
            console.log('Available buckets:', buckets?.map(b => b.id));
          }
        }
      } catch (err) {
        console.error('❌ Storage test exception:', err);
      }
      console.log('=== STORAGE TEST COMPLETE ===');
    };

    testStorageConnection();
  }, []);

  const uploadProfileImage = async (userId, file) => {
    try {
      console.log('=== PROFILE IMAGE UPLOAD DEBUG ===');
      console.log('User ID:', userId);
      console.log('File details:', {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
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
        setError(`Image upload failed: ${result.error}`);
        return null;
      }

      console.log('✅ Upload successful:', result);
      console.log('✅ Public URL generated:', result.url);
      console.log('=== UPLOAD DEBUG COMPLETE ===');
      return result.url;
    } catch (err) {
      console.error('❌ Exception in uploadProfileImage:', err);
      setError(`Unexpected error during image upload: ${err.message}`);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    if (formData.isStudent && !formData.course.trim()) {
      setError('Course is required for student accounts');
      setLoading(false);
      return;
    }

    try {
      // Sign up with Supabase Auth
      const { data, error: signUpError } = await signUp(
        formData.email,
        formData.password,
        {
          username: formData.username,
          is_student: formData.isStudent,
          course: formData.isStudent ? formData.course : null,
          bio: formData.bio,
          role: 'user', // Default role
        }
      );

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      // Wait for auth user to be created, then create profile
      if (data.user) {
        console.log('=== USER REGISTRATION DEBUG ===');
        console.log('Auth user created:', data.user.id);
        console.log('Profile image provided:', !!formData.profileImage);
        
        // Upload profile image if provided
        let profileImageUrl = null;
        if (formData.profileImage) {
          console.log('Starting profile image upload...');
          profileImageUrl = await uploadProfileImage(data.user.id, formData.profileImage);
          console.log('Upload result:', profileImageUrl ? '✅ Success' : '❌ Failed');
        } else {
          console.log('No profile image provided, skipping upload');
        }

        console.log('Creating user profile in database...');
        const profileData = {
          id: data.user.id,
          email: formData.email,
          username: formData.username,
          is_student: formData.isStudent,
          course: formData.isStudent ? formData.course : null,
          bio: formData.bio,
          role: 'user',
          profile_picture: profileImageUrl,
        };
        console.log('Profile data to insert:', profileData);

        // Create user profile in our users table
        const { error: profileError } = await supabase
          .from('users')
          .insert([profileData]);

        if (profileError) {
          console.error('❌ Error creating user profile:', profileError);
          setError('Account created but profile setup failed. Please complete your profile in settings.');
        } else {
          console.log('✅ User profile created successfully');
        }
        console.log('=== REGISTRATION DEBUG COMPLETE ===');
      }

      // Redirect to home page
      router.push('/');
      
    } catch (err) {
      console.error('Registration error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    console.log('=== IMAGE SELECTION DEBUG ===');
    console.log('File selected:', !!file);
    
    if (file) {
      console.log('File details:', {
        name: file.name,
        size: file.size,
        type: file.type,
        sizeInMB: (file.size / (1024 * 1024)).toFixed(2)
      });

      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        console.log('❌ File too large:', file.size);
        setError('Image size must be less than 5MB');
        return;
      }
      
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        console.log('❌ Invalid file type:', file.type);
        setError('Only JPEG, PNG, and WebP images are allowed');
        return;
      }

      console.log('✅ File validation passed, adding to form data');
      setFormData({ ...formData, profileImage: file });
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        console.log('✅ Image preview created');
        setProfileImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
      setError('');
      console.log('=== IMAGE SELECTION COMPLETE ===');
    } else {
      console.log('No file selected');
    }
  };

  const nextStep = () => {
    if (step === 1) {
      // Validate basic info before proceeding
      if (!formData.email || !formData.username) {
        setError('Please fill in all required fields');
        return;
      }
      setError('');
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-blue via-slate-900 to-maroon flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10 p-2">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </motion.div>

        <Card className="p-8 bg-white/95 backdrop-blur-md border-0 shadow-2xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">RM</span>
            </div>
            <h1 className="text-2xl font-headline font-bold text-navy-blue mb-2">
              Join Right Media
            </h1>
            <p className="text-gray-600">
              Create your account to start engaging with MMU news
            </p>
          </motion.div>

          {/* Progress indicator */}
          <div className="flex justify-center mb-6">
            <div className="flex space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i <= step ? "bg-navy-blue" : "bg-gray-300"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
            >
              <p className="text-red-600 text-sm">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Profile Image Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Profile Picture (Optional)
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden">
                        {profileImagePreview ? (
                          <img 
                            src={profileImagePreview} 
                            alt="Preview" 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Camera className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <div className="flex-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => document.querySelector('input[type="file"]').click()}
                        className="w-full"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Choose Image
                      </Button>
                      <p className="text-xs text-gray-500 mt-1">
                        Max 5MB. JPEG, PNG, or WebP format.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="username" className="text-sm font-medium text-gray-700">
                    Username *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="username"
                      name="username"
                      type="text"
                      required
                      value={formData.username}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="Choose a unique username"
                    />
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-gradient-to-r from-navy-blue to-maroon"
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {/* Step 2: Student Information */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <label className="text-sm font-medium text-gray-700">
                    Are you a student at MMU?
                  </label>
                  
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="isStudent"
                        value="true"
                        checked={formData.isStudent === true}
                        onChange={() => setFormData({ ...formData, isStudent: true })}
                        className="text-navy-blue focus:ring-navy-blue"
                      />
                      <GraduationCap className="w-5 h-5 text-navy-blue" />
                      <div>
                        <span className="font-medium">Yes, I'm a student</span>
                        <p className="text-sm text-gray-500">Access student-specific content</p>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="isStudent"
                        value="false"
                        checked={formData.isStudent === false}
                        onChange={() => setFormData({ ...formData, isStudent: false, course: '' })}
                        className="text-navy-blue focus:ring-navy-blue"
                      />
                      <Users className="w-5 h-5 text-maroon" />
                      <div>
                        <span className="font-medium">No, I'm not a student</span>
                        <p className="text-sm text-gray-500">General community access</p>
                      </div>
                    </label>
                  </div>

                  {formData.isStudent && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-2"
                    >
                      <label htmlFor="course" className="text-sm font-medium text-gray-700">
                        Course/Program *
                      </label>
                      <Input
                        id="course"
                        name="course"
                        type="text"
                        required={formData.isStudent}
                        value={formData.course}
                        onChange={handleChange}
                        placeholder="e.g., Computer Science, Business Administration"
                      />
                    </motion.div>
                  )}
                </div>

                <div className="flex space-x-3">
                  <Button
                    type="button"
                    onClick={prevStep}
                    variant="outline"
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex-1 bg-gradient-to-r from-navy-blue to-maroon"
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Password and Bio */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 pr-10"
                      placeholder="Choose a strong password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">Must be at least 6 characters long</p>
                </div>

                <div className="space-y-2">
                  <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10 pr-10"
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="bio" className="text-sm font-medium text-gray-700">
                    Bio (Optional)
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-blue focus:border-transparent resize-none"
                    placeholder="Tell us a bit about yourself..."
                  />
                  <p className="text-xs text-gray-500">Optional - you can add this later</p>
                </div>

                <div className="flex space-x-3">
                  <Button
                    type="button"
                    onClick={prevStep}
                    variant="outline"
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-navy-blue to-maroon hover:from-navy-blue/90 hover:to-maroon/90 transition-all duration-200"
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Creating Account...</span>
                      </div>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </form>

          {/* Sign In Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link 
                href="/auth/login" 
                className="text-navy-blue hover:text-maroon font-medium transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
}
