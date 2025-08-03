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

  const fetchUserProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching user profile:', error);
        return null;
      }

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
        
        setUser(authUser);

        if (authUser && session) {
          await persistSession(session);
          const profile = await fetchUserProfile(authUser.id);
          setUserProfile(profile);
          console.log('User profile loaded:', profile ? `Role: ${profile.role}` : 'No profile');
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error getting initial session:', error);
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
          setUser(authUser);

          if (authUser && session) {
            await persistSession(session);
            const profile = await fetchUserProfile(authUser.id);
            setUserProfile(profile);
            console.log('Profile updated after auth change:', profile ? `Role: ${profile.role}` : 'No profile');
          } else {
            await persistSession(null);
            setUserProfile(null);
          }
          
          setLoading(false);
        } catch (error) {
          console.error('Error handling auth state change:', error);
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

      if (data?.session) {
        await persistSession(data.session);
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

      if (data?.session && !error) {
        await persistSession(data.session);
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
      setLoading(true);
      
      const { error } = await supabase.auth.signOut();
      console.log('Supabase signOut result:', error ? 'Error: ' + error.message : 'Success');
      
      // Always clear local state and cookies, even if there was an error
      await persistSession(null);
      setUser(null);
      setUserProfile(null);
      
      console.log('User state cleared');
      return { error };
    } catch (err) {
      console.error('Error in signOut:', err);
      return { error: { message: 'Sign out failed' } };
    } finally {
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
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
