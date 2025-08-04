'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from './supabase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to validate if current session is still valid
  const validateSession = async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error || !session || !session.user) {
        // Session is invalid, clear state if we think user is logged in
        if (user) {
          console.log('Session validation failed, clearing user state');
          setUser(null);
          setUserProfile(null);
          await persistSession(null);
        }
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Error validating session:', error);
      if (user) {
        setUser(null);
        setUserProfile(null);
        await persistSession(null);
      }
      return false;
    }
  };

  const fetchUserProfile = async (userId) => {
    try {
      console.log('Fetching profile for user:', userId);
      
      // Add a timeout to prevent hanging on slow connections
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Profile fetch timeout')), 10000) // 10 second timeout
      );
      
      const fetchPromise = supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();
      
      const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);

      if (error) {
        console.error('Error fetching user profile:', error);
        return null;
      }

      console.log('Profile fetched successfully:', { userId, role: data?.role });
      return data;
    } catch (err) {
      console.error('Error in fetchUserProfile:', err);
      return null;
    }
  };

  // Enhanced session management with token persistence
  const persistSession = async (session) => {
    if (session?.access_token) {
      // Store tokens in cookies for server-side access
      document.cookie = `sb-access-token=${session.access_token}; path=/; secure; samesite=strict; max-age=${7 * 24 * 60 * 60}`;
      if (session.refresh_token) {
        document.cookie = `sb-refresh-token=${session.refresh_token}; path=/; secure; samesite=strict; max-age=${30 * 24 * 60 * 60}`;
      }
    } else {
      // Clear cookies on logout
      document.cookie = 'sb-access-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = 'sb-refresh-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  };

  useEffect(() => {
    // Get initial session
    const getSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const authUser = session?.user ?? null;
        
        console.log('Initial session:', session ? 'Found' : 'None', authUser ? `User ID: ${authUser.id}` : '');
        
        if (!session || !authUser) {
          console.log('No valid session found, clearing user state');
          setUser(null);
          setUserProfile(null);
          await persistSession(null);
        } else {
          console.log('Valid session found, fetching profile...');
          await persistSession(session);
          
          const profile = await fetchUserProfile(authUser.id);
          if (profile) {
            // Only set user state after profile is successfully loaded
            setUser(authUser);
            setUserProfile(profile);
            console.log('Initial profile loaded:', { role: profile.role });
          } else {
            console.error('Failed to load initial profile');
            setUser(null);
            setUserProfile(null);
            await persistSession(null);
          }
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error getting initial session:', error);
        // Clear state on error
        setUser(null);
        setUserProfile(null);
        await persistSession(null);
        setLoading(false);
      }
    };

    getSession();

    // Listen for auth changes with enhanced error handling
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user ? `User: ${session.user.email}` : 'No user');
        
        try {
          const authUser = session?.user ?? null;
          
          if (event === 'SIGNED_OUT' || !authUser || !session) {
            console.log('User signed out or session invalid, clearing state');
            setUser(null);
            setUserProfile(null);
            await persistSession(null);
            setLoading(false);
          } else if (authUser && session) {
            // Don't set user immediately - wait for profile
            console.log('Auth state changed to signed in, fetching profile...');
            await persistSession(session);
            
            const profile = await fetchUserProfile(authUser.id);
            if (profile) {
              // Only set user state after profile is loaded
              setUser(authUser);
              setUserProfile(profile);
              console.log('Profile loaded after auth change:', { role: profile.role });
            } else {
              console.error('Failed to load profile after auth change');
              // If we can't load profile, sign out
              await supabase.auth.signOut();
            }
            setLoading(false);
          }
        } catch (error) {
          console.error('Error handling auth state change:', error);
          // Clear state on error
          setUser(null);
          setUserProfile(null);
          await persistSession(null);
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email, password, metadata = {}) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      });

      if (error) {
        return { data, error };
      }

      if (data?.session && data?.user) {
        await persistSession(data.session);
        
        // Wait for profile to load before setting user state
        console.log('Fetching user profile after signup...');
        const profile = await fetchUserProfile(data.user.id);
        
        if (profile) {
          // Only set user state after profile is successfully loaded
          setUser(data.user);
          setUserProfile(profile);
          console.log('User and profile set after signup:', { userId: data.user.id, role: profile.role });
        } else {
          console.log('No profile found after signup (this is normal for new users)');
          // For new signups, the profile might not exist yet
          // The auth state change handler will handle this
        }
      }

      return { data, error };
    } catch (err) {
      console.error('Error in signUp:', err);
      return { data: null, error: { message: 'An unexpected error occurred' } };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, password) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { data, error };
      }

      if (data?.session && data?.user) {
        await persistSession(data.session);
        
        // Wait for profile to load before setting user state
        console.log('Fetching user profile before setting user state...');
        const profile = await fetchUserProfile(data.user.id);
        
        if (profile) {
          // Only set user state after profile is successfully loaded
          setUser(data.user);
          setUserProfile(profile);
          console.log('User and profile set:', { userId: data.user.id, role: profile.role });
        } else {
          console.error('Failed to load user profile, not setting user state');
          // Sign out if we can't load the profile
          await supabase.auth.signOut();
          return { data: null, error: { message: 'Failed to load user profile' } };
        }
      }

      return { data, error };
    } catch (err) {
      console.error('Error in signIn:', err);
      return { data: null, error: { message: 'An unexpected error occurred' } };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      console.log('Starting sign out process...');
      
      // First check if we actually have a valid session
      const isValidSession = await validateSession();
      console.log('Session validation result:', isValidSession);
      
      if (!isValidSession) {
        console.log('No valid session found, user already signed out');
        // User is already signed out, just clear any remaining state
        setUser(null);
        setUserProfile(null);
        await persistSession(null);
        return { error: null }; // Return success since goal is achieved
      }
      
      setLoading(true);
      
      console.log('About to call supabase.auth.signOut()...');
      const { error } = await supabase.auth.signOut();
      console.log('Supabase signOut completed');
      console.log('Supabase signOut result:', error ? 'Error: ' + error.message : 'Success');
      
      // Check if error is "Auth session missing" - this should be treated as success
      let actualError = null;
      if (error) {
        console.error('Supabase signOut error details:', error);
        // If the error is "Auth session missing", treat it as success since user is already signed out
        if (error.message && error.message.includes('Auth session missing')) {
          console.log('Auth session missing - treating as successful signout');
          actualError = null;
        } else {
          actualError = error;
        }
      }
      
      // Always clear local state and cookies, even if there was an error
      console.log('Clearing session and state...');
      await persistSession(null);
      setUser(null);
      setUserProfile(null);
      
      console.log('User state cleared successfully');
      console.log('Returning from signOut with error:', actualError);
      return { error: actualError };
    } catch (err) {
      console.error('Exception caught in signOut:', err);
      console.error('Error details:', err.message, err.stack);
      return { error: { message: 'Sign out failed: ' + err.message } };
    } finally {
      console.log('SignOut finally block - setting loading to false');
      setLoading(false);
    }
  };

  const updateProfile = async (updates) => {
    if (!user) return { error: { message: 'No authenticated user' } };

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) {
        return { data: null, error };
      }

      setUserProfile(data);
      return { data, error: null };
    } catch (err) {
      console.error('Error updating profile:', err);
      return { data: null, error: { message: 'Failed to update profile' } };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });
      return { data, error };
    } catch (err) {
      console.error('Error in resetPassword:', err);
      return { data: null, error: { message: 'Failed to send reset email' } };
    } finally {
      setLoading(false);
    }
  };

  const updatePassword = async (password) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.updateUser({
        password,
      });
      return { data, error };
    } catch (err) {
      console.error('Error updating password:', err);
      return { data: null, error: { message: 'Failed to update password' } };
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get current access token for API calls
  const getAccessToken = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      return session?.access_token || null;
    } catch (error) {
      console.error('Error getting access token:', error);
      return null;
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
    updateProfile,
    fetchUserProfile,
    getAccessToken,
    validateSession,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
