'use server';

import { chat } from '@/ai/flows/chat';
import type { ChatInput } from '@/ai/flows/chat-types';
import { z } from 'zod';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const schema = z.object({
  history: z.array(MessageSchema),
  message: z.string().min(1),
});

export async function chatAction(input: ChatInput) {
  const validatedFields = schema.safeParse(input);

  if (!validatedFields.success) {
    return {
      error: 'Invalid input.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await chat(validatedFields.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
