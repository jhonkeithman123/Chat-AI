import { z } from "zod";

export const MessageSchema = z.object({
  id: z.string().uuid(),
  conversation_id: z.string().uuid(),
  role: z.enum(["user", "assistant", "system"]),
  content: z.string(),
  token_count: z.number().int().optional(),
  created_at: z.string().optional(),
});

export type Message = z.infer<typeof MessageSchema>;
