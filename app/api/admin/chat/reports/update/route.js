import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function PATCH(request) {
  try {
    const { reportId, status, action } = await request.json();

    if (!reportId || !status) {
      return Response.json({ error: 'Report ID and status are required' }, { status: 400 });
    }

    const validStatuses = ['pending', 'resolved', 'dismissed'];
    if (!validStatuses.includes(status)) {
      return Response.json({ error: 'Invalid status' }, { status: 400 });
    }

    const updateData = {
      status,
      updated_at: new Date().toISOString()
    };

    if (action) {
      updateData.admin_action = action;
    }

    const { data: report, error } = await supabase
      .from('chat_reports')
      .update(updateData)
      .eq('id', reportId)
      .select()
      .single();

    if (error) {
      console.error('Error updating chat report:', error);
      return Response.json({ error: 'Failed to update chat report' }, { status: 500 });
    }

    return Response.json({ success: true, report });
  } catch (error) {
    console.error('Error in update chat report API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
