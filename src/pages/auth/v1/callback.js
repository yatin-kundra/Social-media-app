import { getSupabaseClient } from '@supabase/supabase-js';

export default async function callback(req, res) {
  const supabase = getSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const { data, error } = await supabase.auth.v1.callback({
    postBody: req.body,
    redirectTo: '/', // Redirect to profile page after successful login
  });

  if (error) {
    console.error('Error during callback:', error);
    res.status(500).json({ error: 'Failed to login' });
  } else {
    res.status(200).json({ data });
  }
}
