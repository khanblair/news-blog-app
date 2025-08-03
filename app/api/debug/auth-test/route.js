import { NextResponse } from 'next/server';
import { getAuthenticatedUserFromHeader } from '@/lib/auth-utils';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(request) {
  try {
    // Test authentication
    const { user, error: authError } = await getAuthenticatedUserFromHeader(request);
    
    const authTest = {
      authenticated: !!user,
      error: authError || null,
      userId: user?.id || null,
      email: user?.email || null,
      role: user?.role || null,
      username: user?.username || null
    };

    // Test database connection
    let dbTest = { success: false, error: null };
    try {
      if (supabaseAdmin) {
        const { data, error } = await supabaseAdmin
          .from('users')
          .select('count', { count: 'exact', head: true })
          .limit(1);
        
        dbTest = {
          success: !error,
          error: error?.message || null,
          userCount: data || 0,
          adminClientAvailable: true
        };
      } else {
        dbTest = {
          success: false,
          error: 'Admin client not available',
          adminClientAvailable: false
        };
      }
    } catch (testError) {
      dbTest = {
        success: false,
        error: testError.message,
        adminClientAvailable: !!supabaseAdmin
      };
    }

    // Test role permissions
    let roleTest = { success: false, error: null };
    if (user) {
      try {
        const { data: roleData, error: roleError } = await supabaseAdmin
          .from('users')
          .select('id, role, username')
          .eq('id', user.id)
          .single();
        
        roleTest = {
          success: !roleError,
          error: roleError?.message || null,
          databaseRole: roleData?.role || null,
          tokenRole: user.role || null,
          roleMatch: roleData?.role === user.role
        };
      } catch (roleTestError) {
        roleTest = {
          success: false,
          error: roleTestError.message
        };
      }
    }

    const overallHealth = authTest.authenticated && dbTest.success && (!user || roleTest.success);

    return NextResponse.json({
      status: overallHealth ? 'healthy' : 'issues-detected',
      tests: {
        authentication: authTest,
        database: dbTest,
        rolePermissions: roleTest
      },
      timestamp: new Date().toISOString(),
      recommendations: generateAuthRecommendations(authTest, dbTest, roleTest)
    });

  } catch (error) {
    return NextResponse.json({
      status: 'error',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

function generateAuthRecommendations(authTest, dbTest, roleTest) {
  const recommendations = [];

  if (!authTest.authenticated) {
    if (authTest.error?.includes('No valid authorization header')) {
      recommendations.push('Include Authorization: Bearer <token> header in requests');
    } else if (authTest.error?.includes('Invalid token')) {
      recommendations.push('Token may be expired or invalid - try logging in again');
    } else {
      recommendations.push('Authentication failed - check token and Supabase configuration');
    }
  }

  if (!dbTest.success) {
    if (!dbTest.adminClientAvailable) {
      recommendations.push('SUPABASE_SERVICE_ROLE_KEY environment variable is missing');
    } else {
      recommendations.push('Database connection failed - check Supabase project status');
    }
  }

  if (authTest.authenticated && !roleTest.success) {
    if (roleTest.error?.includes('Row Level Security')) {
      recommendations.push('RLS policies may be blocking access to user role data');
    } else {
      recommendations.push('Unable to fetch user role - check users table permissions');
    }
  }

  if (authTest.authenticated && roleTest.success && !roleTest.roleMatch) {
    recommendations.push('Role mismatch between token and database - session may need refresh');
  }

  return recommendations;
}
