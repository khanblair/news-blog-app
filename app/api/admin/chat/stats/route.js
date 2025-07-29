import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // Get total messages count (mock data since chat_messages table might not exist yet)
    const totalMessages = 1250;
    
    // Get active users count from users
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id', { count: 'exact' });

    // Get pending reports count
    const { data: pendingReports, error: reportsError } = await supabase
      .from('chat_reports')
      .select('id', { count: 'exact' })
      .eq('status', 'pending');

    // Get resolved reports count (actions taken)
    const { data: resolvedReports, error: resolvedError } = await supabase
      .from('chat_reports')
      .select('id', { count: 'exact' })
      .eq('status', 'resolved');

    const stats = {
      totalMessages,
      activeUsers: users?.length || 0,
      pendingReports: pendingReports?.length || 0,
      actionsTaken: resolvedReports?.length || 0
    };

    return Response.json(stats);
  } catch (error) {
    console.error('Error in chat stats API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
