import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // Get events with registration count
    const { data: events, error } = await supabase
      .from('events')
      .select(`
        *,
        registrations:event_registrations(count)
      `)
      .order('event_date', { ascending: true });

    if (error) {
      console.error('Error fetching events:', error);
      return Response.json({ error: 'Failed to fetch events' }, { status: 500 });
    }

    // Add registered count to each event
    const eventsWithCount = events?.map(event => ({
      ...event,
      registered_count: event.registrations?.[0]?.count || 0
    })) || [];

    return Response.json(eventsWithCount);
  } catch (error) {
    console.error('Error in events API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, description, location, event_date, max_attendees, registration_deadline } = await request.json();

    if (!title || !event_date) {
      return Response.json({ error: 'Title and event date are required' }, { status: 400 });
    }

    const { data: event, error } = await supabase
      .from('events')
      .insert({
        title,
        description,
        location,
        event_date,
        max_attendees: parseInt(max_attendees) || null,
        registration_deadline,
        status: 'upcoming',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating event:', error);
      return Response.json({ error: 'Failed to create event' }, { status: 500 });
    }

    return Response.json({ success: true, event });
  } catch (error) {
    console.error('Error in create event API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
