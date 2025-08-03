import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function middleware(request) {
  try {
    const res = NextResponse.next();
    
    // Get the pathname of the request
    const pathname = request.nextUrl.pathname;

    // Skip middleware for certain paths
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/api/debug') ||
      pathname.includes('.') ||
      pathname === '/manifest.json' ||
      pathname.startsWith('/icons/') ||
      pathname.startsWith('/images/')
    ) {
      return res;
    }

    // Create a Supabase client configured to use cookies
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Get the access token from cookies
    const accessToken = request.cookies.get('sb-access-token')?.value;
    
    if (accessToken) {
      // Verify the token and get user info
      const { data: { user }, error } = await supabase.auth.getUser(accessToken);
      
      if (!error && user) {
        // Add user info to request headers for API routes
        res.headers.set('x-user-id', user.id);
        res.headers.set('x-user-email', user.email);
        
        // Optionally fetch user role for role-based routing
        try {
          const { data: profile } = await supabase
            .from('users')
            .select('role')
            .eq('id', user.id)
            .single();
          
          if (profile?.role) {
            res.headers.set('x-user-role', profile.role);
          }
        } catch (profileError) {
          console.error('Error fetching user profile in middleware:', profileError);
        }
      }
    }

    // Handle protected routes
    const protectedPaths = ['/admin', '/reporter', '/profile'];
    const isProtectedPath = protectedPaths.some(path => pathname.startsWith(path));
    
    if (isProtectedPath && !accessToken) {
      // Redirect to login if accessing protected route without token
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('redirectTo', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return res;
  } catch (error) {
    console.error('Middleware error:', error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico|sw.js|workbox-*).*)',
  ],
};
