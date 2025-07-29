import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET() {
  try {
    // TODO: Implement chat reports functionality when chat_reports table is created
    // For now, return empty array as the table doesn't exist in the current schema
    return Response.json([]);
  } catch (error) {
    console.error('Error in chat reports API:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
