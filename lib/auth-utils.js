import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Get the authenticated user from the server-side request
 * This function properly handles authentication in production environments
 */
export async function getAuthenticatedUser(request = null) {
  try {
    // Get the cookies from the request
    const cookieStore = cookies();
    
    // Get the access token from cookies
    const accessToken = cookieStore.get('sb-access-token')?.value;
    const refreshToken = cookieStore.get('sb-refresh-token')?.value;
    
    if (!accessToken) {
      return { user: null, error: 'No access token found' };
    }

    // Create a server-side Supabase client
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // Verify the token and get user info
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      console.error('Auth error:', authError);
      return { user: null, error: authError?.message || 'Authentication failed' };
    }

    // Fetch the user's profile including role information
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('id, email, role, username, profile_picture, bio, is_student, course')
      .eq('id', user.id)
      .single();

    if (profileError) {
      console.error('Profile error:', profileError);
      // Return user with default role if profile fetch fails
      return { 
        user: { 
          ...user, 
          role: 'user',
          username: user.email?.split('@')[0] || 'User'
        }, 
        error: null 
      };
    }

    return { 
      user: { 
        ...user, 
        ...profile 
      }, 
      error: null 
    };
  } catch (error) {
    console.error('Error in getAuthenticatedUser:', error);
    return { user: null, error: error.message };
  }
}

/**
 * Check if user has required role permissions
 */
export function hasPermission(user, requiredRole) {
  if (!user || !user.role) return false;
  
  const roleHierarchy = {
    'user': 0,
    'reporter': 1,
    'admin': 2
  };
  
  const userLevel = roleHierarchy[user.role] || 0;
  const requiredLevel = roleHierarchy[requiredRole] || 0;
  
  return userLevel >= requiredLevel;
}

/**
 * Authentication middleware for API routes
 */
export async function withAuth(handler, requiredRole = 'user') {
  return async (request, context) => {
    try {
      const { user, error } = await getAuthenticatedUser(request);
      
      if (error || !user) {
        return Response.json(
          { error: 'Authentication required' },
          { status: 401 }
        );
      }
      
      if (requiredRole && !hasPermission(user, requiredRole)) {
        return Response.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        );
      }
      
      // Add user to request context
      request.user = user;
      
      return handler(request, context);
    } catch (error) {
      console.error('Auth middleware error:', error);
      return Response.json(
        { error: 'Authentication error' },
        { status: 500 }
      );
    }
  };
}

/**
 * Alternative authentication method using Authorization header
 */
export async function getAuthenticatedUserFromHeader(request) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { user: null, error: 'No valid authorization header' };
    }
    
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return { user: null, error: 'No token provided' };
    }

    // Create a server-side Supabase client
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Verify the token
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return { user: null, error: authError?.message || 'Invalid token' };
    }

    // Fetch user profile
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('id, email, role, username, profile_picture, bio, is_student, course')
      .eq('id', user.id)
      .single();

    if (profileError) {
      console.error('Profile error:', profileError);
      return { 
        user: { 
          ...user, 
          role: 'user',
          username: user.email?.split('@')[0] || 'User'
        }, 
        error: null 
      };
    }

    return { 
      user: { 
        ...user, 
        ...profile 
      }, 
      error: null 
    };
  } catch (error) {
    console.error('Error in getAuthenticatedUserFromHeader:', error);
    return { user: null, error: error.message };
  }
}
