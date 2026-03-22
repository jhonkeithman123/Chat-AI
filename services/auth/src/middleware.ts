import { Request, Response, NextFunction } from 'express';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Missing authorization header' });

  const token = authHeader.replace(/^Bearer\s+/i, '');
  try {
    // Try to verify the session token via Supabase
    // Note: API may vary by supabase-js version; this is a best-effort stub.
    const { data, error } = await supabase.auth.getUser(token as string as any);
    if (error || !data) return res.status(401).json({ error: 'Invalid token' });
    (req as any).user = data.user ?? data;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Auth validation failed' });
  }
};
