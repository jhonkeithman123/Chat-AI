import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string().uuid(),
  supabase_user_id: z.string().optional(),
  email: z.string().email().optional(),
  username: z.string().optional(),
  metadata: z.record(z.any()).optional(),
  created_at: z.string().optional()
});

export type User = z.infer<typeof UserSchema>;
