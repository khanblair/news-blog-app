import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    const { data: notifications, error } = await supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching notifications:', error);
      return Response.json({ error: 'Failed to fetch notifications' }, { status: 500 });
    }

    return Response.json(notifications || []);
  } catch (error) {
    console.error('Error in notifications API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, message, type, target_audience } = await request.json();

    if (!title || !message) {
      return Response.json({ error: 'Title and message are required' }, { status: 400 });
    }

    const { data: notification, error } = await supabase
      .from('notifications')
      .insert({
        title,
        message,
        type: type || 'info',
        target_audience: target_audience || 'all',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating notification:', error);
      return Response.json({ error: 'Failed to create notification' }, { status: 500 });
    }

    return Response.json({ success: true, notification });
  } catch (error) {
    console.error('Error in create notification API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
