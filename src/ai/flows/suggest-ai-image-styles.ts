'use server';
/**
 * @fileOverview AI agent for suggesting styles and keywords for watch image generation.
 *
 * - suggestAIImageStyles - A function that suggests styles and keywords for AI image generation, specific to watches.
 * - SuggestAIImageStylesInput - The input type for the suggestAIImageStyles function.
 * - SuggestAIImageStylesOutput - The return type for the suggestAIImageStyles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAIImageStylesInputSchema = z.object({
  watchDescription: z
    .string()
    .describe('A description of the watch for which to generate image styles.'),
});
export type SuggestAIImageStylesInput = z.infer<typeof SuggestAIImageStylesInputSchema>;

const SuggestAIImageStylesOutputSchema = z.object({
  styles: z
    .array(z.string())
    .describe('An array of suggested styles and keywords for AI image generation.'),
});
export type SuggestAIImageStylesOutput = z.infer<typeof SuggestAIImageStylesOutputSchema>;

export async function suggestAIImageStyles(
  input: SuggestAIImageStylesInput
): Promise<SuggestAIImageStylesOutput> {
  return suggestAIImageStylesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAIImageStylesPrompt',
  input: {schema: SuggestAIImageStylesInputSchema},
  output: {schema: SuggestAIImageStylesOutputSchema},
  prompt: `You are an expert in watch photography and AI image generation.

  Based on the description of the watch provided, suggest a list of styles and keywords that would be suitable for generating images of the watch using AI image generation tools.

  Consider the following aspects when generating the styles and keywords:
  - Angle of the shot
  - Camera type
  - Resolution
  - Lighting
  - Composition
  - Design Principles

  Description: {{{watchDescription}}}
  `,
});

const suggestAIImageStylesFlow = ai.defineFlow(
  {
    name: 'suggestAIImageStylesFlow',
    inputSchema: SuggestAIImageStylesInputSchema,
    outputSchema: SuggestAIImageStylesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
