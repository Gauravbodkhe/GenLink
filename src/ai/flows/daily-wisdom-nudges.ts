'use server';
/**
 * @fileOverview Generates personalized daily audio wisdom snippets from senior's experiences.
 *
 * - generateDailyWisdomNudge - A function that generates personalized daily audio wisdom snippets.
 * - GenerateDailyWisdomNudgeInput - The input type for the generateDailyWisdomNudge function.
 * - GenerateDailyWisdomNudgeOutput - The return type for the generateDailyWisdomNudge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateDailyWisdomNudgeInputSchema = z.object({
  seniorExperience: z
    .string()
    .describe('A description of the senior citizen\'s life experiences and wisdom.'),
  youthAspiration: z
    .string()
    .describe('A short description of what the youth aspires to achieve.'),
});
export type GenerateDailyWisdomNudgeInput = z.infer<typeof GenerateDailyWisdomNudgeInputSchema>;

const GenerateDailyWisdomNudgeOutputSchema = z.object({
  audioDataUri: z.string().describe('The audio data URI of the generated wisdom nudge.'),
});
export type GenerateDailyWisdomNudgeOutput = z.infer<typeof GenerateDailyWisdomNudgeOutputSchema>;

export async function generateDailyWisdomNudge(
  input: GenerateDailyWisdomNudgeInput
): Promise<GenerateDailyWisdomNudgeOutput> {
  return generateDailyWisdomNudgeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyWisdomNudgePrompt',
  input: {schema: GenerateDailyWisdomNudgeInputSchema},
  output: {schema: GenerateDailyWisdomNudgeOutputSchema},
  prompt: `You are a wisdom generator that provides short, daily audio snippets of wisdom.

  Given a senior citizen's life experiences and a youth's aspirations, generate a 30-second audio snippet of wisdom.

  Senior's Experience: {{{seniorExperience}}}
  Youth's Aspiration: {{{youthAspiration}}}

  The audio snippet should be in the format of a senior giving advice or sharing a relevant story to inspire the youth.
  The generated audio should start with "A word of wisdom: " followed by the wisdom.
  The persona is an old wise sage. Generate text for speech. Limit to 30 seconds. Use only the first person.
  `,
});

const generateDailyWisdomNudgeFlow = ai.defineFlow(
  {
    name: 'generateDailyWisdomNudgeFlow',
    inputSchema: GenerateDailyWisdomNudgeInputSchema,
    outputSchema: GenerateDailyWisdomNudgeOutputSchema,
  },
  async input => {
    const {text} = await prompt(input);

    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: text,
    });

    if (!media) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    return {
      audioDataUri: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

