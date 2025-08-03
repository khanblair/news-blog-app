import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Environment variable checks
    const checks = {
      supabaseUrl: {
        present: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
        length: process.env.NEXT_PUBLIC_SUPABASE_URL?.length || 0,
        valid: process.env.NEXT_PUBLIC_SUPABASE_URL?.startsWith('https://') || false
      },
      supabaseAnonKey: {
        present: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        length: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0,
        valid: (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0) > 100
      },
      supabaseServiceKey: {
        present: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
        length: process.env.SUPABASE_SERVICE_ROLE_KEY?.length || 0,
        valid: (process.env.SUPABASE_SERVICE_ROLE_KEY?.length || 0) > 100
      }
    };

    // Runtime environment info
    const runtime = {
      environment: process.env.NODE_ENV,
      vercel: {
        env: process.env.VERCEL_ENV,
        url: process.env.VERCEL_URL,
        region: process.env.VERCEL_REGION,
        deployment: !!process.env.VERCEL
      },
      timestamp: new Date().toISOString(),
      nodeVersion: process.version
    };

    // Test Supabase connection
    let connectionTest = { success: false, error: null };
    try {
      if (checks.supabaseUrl.present && checks.supabaseAnonKey.present) {
        const { createClient } = await import('@supabase/supabase-js');
        const testClient = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        );
        
        // Simple connection test
        const { data, error } = await testClient
          .from('users')
          .select('count', { count: 'exact', head: true })
          .limit(1);
        
        connectionTest = {
          success: !error,
          error: error?.message || null,
          userCount: data || 0
        };
      }
    } catch (testError) {
      connectionTest = {
        success: false,
        error: testError.message
      };
    }

    // Overall health check
    const healthy = checks.supabaseUrl.valid && 
                   checks.supabaseAnonKey.valid && 
                   checks.supabaseServiceKey.present &&
                   connectionTest.success;

    return NextResponse.json({
      status: healthy ? 'healthy' : 'unhealthy',
      checks,
      runtime,
      connectionTest,
      recommendations: healthy ? [] : generateRecommendations(checks, connectionTest)
    });

  } catch (error) {
    return NextResponse.json({
      status: 'error',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

function generateRecommendations(checks, connectionTest) {
  const recommendations = [];

  if (!checks.supabaseUrl.present) {
    recommendations.push('Add NEXT_PUBLIC_SUPABASE_URL to environment variables');
  } else if (!checks.supabaseUrl.valid) {
    recommendations.push('NEXT_PUBLIC_SUPABASE_URL should start with https://');
  }

  if (!checks.supabaseAnonKey.present) {
    recommendations.push('Add NEXT_PUBLIC_SUPABASE_ANON_KEY to environment variables');
  } else if (!checks.supabaseAnonKey.valid) {
    recommendations.push('NEXT_PUBLIC_SUPABASE_ANON_KEY appears to be invalid or too short');
  }

  if (!checks.supabaseServiceKey.present) {
    recommendations.push('Add SUPABASE_SERVICE_ROLE_KEY to environment variables');
  } else if (!checks.supabaseServiceKey.valid) {
    recommendations.push('SUPABASE_SERVICE_ROLE_KEY appears to be invalid or too short');
  }

  if (!connectionTest.success) {
    recommendations.push(`Database connection failed: ${connectionTest.error}`);
    recommendations.push('Check Supabase project status and network connectivity');
  }

  if (process.env.VERCEL && !process.env.VERCEL_ENV) {
    recommendations.push('Vercel environment variables may not be properly configured');
  }

  return recommendations;
}
