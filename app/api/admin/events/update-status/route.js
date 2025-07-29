import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { eventId, status } = await request.json();

    if (!eventId || !status) {
      return Response.json({ error: 'Event ID and status are required' }, { status: 400 });
    }

    // Validate status
    const validStatuses = ['upcoming', 'ongoing', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return Response.json({ error: 'Invalid status' }, { status: 400 });
    }

    const { data: event, error } = await supabase
      .from('events')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', eventId)
      .select()
      .single();

    if (error) {
      console.error('Error updating event status:', error);
      return Response.json({ error: 'Failed to update event status' }, { status: 500 });
    }

    return Response.json({ success: true, event });
  } catch (error) {
    console.error('Error in update event status API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
