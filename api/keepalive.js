// Daily keep-alive: Vercel Cron calls this once a day so the free Supabase
// project sees activity and is never paused for inactivity.
// It only reads one row id from a public table with the publishable key.

const SUPABASE_URL = 'https://eqqllaiswgkoxrivgmig.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_1XGHwy5hcnaUqX0cjpp0vA_ux0Ue6aX';

export default async function handler(req, res) {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/social_posts?select=id&limit=1`, {
      headers: { apikey: PUBLISHABLE_KEY },
    });
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, supabase: r.status, at: new Date().toISOString() });
  } catch (err) {
    res.status(502).json({ ok: false, error: String(err) });
  }
}
