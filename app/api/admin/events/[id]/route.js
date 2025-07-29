import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    // First delete related registrations
    await supabase
      .from('event_registrations')
      .delete()
      .eq('event_id', id);

    // Then delete the event
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting event:', error);
      return Response.json({ error: 'Failed to delete event' }, { status: 500 });
    }

    return Response.json({ success: true, message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error in delete event API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
