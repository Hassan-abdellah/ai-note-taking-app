import * as z from "zod";

export const usersMessagesSchema = z.object({
  id: z.string().min(1).max(100),
  role: z.literal("user"),
  parts: z
    .array(
      z.object({
        type: z.literal("text"),
        text: z.string().trim().min(1).max(10_000),
      }),
    )
    .min(1)
    .max(100),
});
export const chatRequestSchema = z.object({
  id: z.uuid(),
  messages: usersMessagesSchema,
});
