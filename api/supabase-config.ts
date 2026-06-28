import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(_req: VercelRequest, res: VercelResponse) {
  const projectUrl = String(process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '').trim();
  const anonKey = String(
    process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY ||
      '',
  ).trim();

  if (!projectUrl || !anonKey) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({});
  }

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({ projectUrl, anonKey });
}