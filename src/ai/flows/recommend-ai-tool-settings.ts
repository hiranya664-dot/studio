'use server';
/**
 * @fileOverview Recommends appropriate settings and configurations for popular AI tools to maximize the quality of generated watch images.
 *
 * - recommendAIToolSettings - A function that recommends AI tool settings.
 * - RecommendAIToolSettingsInput - The input type for the recommendAIToolSettings function.
 * - RecommendAIToolSettingsOutput - The return type for the recommendAIToolSettings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendAIToolSettingsInputSchema = z.object({
  aiTool: z.string().describe('The name of the AI tool being used (e.g., Midjourney, DALL-E 3, Stable Diffusion).'),
  desiredStyle: z.string().describe('The desired style or aesthetic of the watch image (e.g., photorealistic, artistic, minimalist).'),
  prompt: z.string().describe('The AI prompt used to generate the watch image.'),
});
export type RecommendAIToolSettingsInput = z.infer<typeof RecommendAIToolSettingsInputSchema>;

const RecommendAIToolSettingsOutputSchema = z.object({
  recommendedSettings: z.string().describe('Recommended settings and configurations for the specified AI tool to maximize image quality.'),
  explanation: z.string().describe('Explanation of why these settings are recommended.'),
});
export type RecommendAIToolSettingsOutput = z.infer<typeof RecommendAIToolSettingsOutputSchema>;

export async function recommendAIToolSettings(input: RecommendAIToolSettingsInput): Promise<RecommendAIToolSettingsOutput> {
  return recommendAIToolSettingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendAIToolSettingsPrompt',
  input: {schema: RecommendAIToolSettingsInputSchema},
  output: {schema: RecommendAIToolSettingsOutputSchema},
  prompt: `You are an expert in AI image generation.  Given the AI tool, desired style, and prompt, recommend optimal settings for generating high-quality watch images.

AI Tool: {{{aiTool}}}
Desired Style: {{{desiredStyle}}}
Prompt: {{{prompt}}}

Respond with the settings in a way that is easily copy/pastable, and include an explanation of the settings.
`,
});

const recommendAIToolSettingsFlow = ai.defineFlow(
  {
    name: 'recommendAIToolSettingsFlow',
    inputSchema: RecommendAIToolSettingsInputSchema,
    outputSchema: RecommendAIToolSettingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
