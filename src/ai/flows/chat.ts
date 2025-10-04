'use server';
/**
 * @fileOverview A chatbot flow that responds to user messages.
 *
 * - chat - A function that handles the chat process.
 */

import {ai} from '@/ai/genkit';
import type {ChatInput, ChatOutput} from './chat-types';
import {ChatInputSchema, ChatOutputSchema} from './chat-types';

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async input => {
    const {history, message} = input;

    const systemPrompt = `You are a helpful assistant in the Generations Connect app. Your goal is to facilitate connection and understanding between different generations. You can answer questions, provide information about the app's features, and encourage positive interactions.

App Features:
- Wisdom Nudges: Get daily AI-powered wisdom from seniors.
- Articles & Stories: Explore topics and stories from different perspectives.
- Connect & Chat: Message matches and build connections.
- Schedule Meetups: Arrange virtual or in-person meetings.
- Learn New Skills: Explore tutorials and share knowledge.
- Collaboration Projects: Work together on projects like family trees or shared stories.
`;

    const {text} = await ai.generate({
      prompt: [
        ...history.map(msg => ({
          role: msg.role,
          content: [{text: msg.content}],
        })),
        {role: 'user', content: [{text: message}]},
      ],
      system: systemPrompt,
      model: 'googleai/gemini-2.5-flash',
    });

    return {message: text};
  }
);
