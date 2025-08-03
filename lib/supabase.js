import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables:', {
    url: !!supabaseUrl,
    anonKey: !!supabaseAnonKey,
    serviceKey: !!supabaseServiceRoleKey
  });
  throw new Error('Missing Supabase environment variables. Please check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.');
}

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce', // Use PKCE flow for better security
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
  global: {
    headers: {
      'X-Client-Info': 'right-media-client',
    },
  },
});

// Server-side client with service role key for admin operations
export const supabaseAdmin = (() => {
  if (!supabaseServiceRoleKey) {
    console.warn('SUPABASE_SERVICE_ROLE_KEY not found. Admin operations will be limited.');
    return null;
  }
  
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    global: {
      headers: {
        'X-Client-Info': 'right-media-admin',
      },
    },
  });
})();

// Helper function to get authenticated user with role information
export const getUserWithRole = async (accessToken) => {
  if (!accessToken) {
    return { user: null, error: 'No access token provided' };
  }

  try {
    // Create a temporary client with the user's token
    const userClient = createClient(supabaseUrl, supabaseAnonKey);
    
    // Set the session with the provided token
    const { data: { user }, error: authError } = await userClient.auth.getUser(accessToken);
    
    if (authError || !user) {
      return { user: null, error: authError?.message || 'Failed to authenticate user' };
    }

    // Fetch user profile with role information
    const { data: profile, error: profileError } = await userClient
      .from('users')
      .select('id, email, role, username, profile_picture, bio, is_student, course')
      .eq('id', user.id)
      .single();

    if (profileError) {
      console.error('Error fetching user profile:', profileError);
      return { user: { ...user, role: 'user' }, error: null }; // Default to user role
    }

    return { 
      user: { 
        ...user, 
        ...profile 
      }, 
      error: null 
    };
  } catch (error) {
    console.error('Error in getUserWithRole:', error);
    return { user: null, error: error.message };
  }
};
