'use server';

import {
  generateDailyWisdomNudge,
  GenerateDailyWisdomNudgeInput,
} from '@/ai/flows/daily-wisdom-nudges';
import { z } from 'zod';

const schema = z.object({
  seniorExperience: z.string().min(10, {
    message: 'Please provide more details about the experience.',
  }),
  youthAspiration: z.string().min(10, {
    message: 'Please provide more details about the aspiration.',
  }),
});

export async function generateWisdomNudgeAction(
  input: GenerateDailyWisdomNudgeInput
) {
  const validatedFields = schema.safeParse(input);

  if (!validatedFields.success) {
    return {
      error: 'Invalid input.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateDailyWisdomNudge(validatedFields.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
