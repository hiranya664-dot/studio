// The directive tells the Next.js runtime that it needs to be executed on the server.
'use server';

/**
 * @fileOverview A watch design prompt generator AI agent.
 *
 * - generateWatchDesignPrompt - A function that generates a detailed watch design prompt based on user input.
 * - GenerateWatchDesignPromptInput - The input type for the generateWatchDesignPrompt function.
 * - GenerateWatchDesignPromptOutput - The return type for the generateWatchDesignPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWatchDesignPromptInputSchema = z.object({
  keywords: z
    .string()
    .describe("Keywords describing the desired watch design."),
});
export type GenerateWatchDesignPromptInput = z.infer<typeof GenerateWatchDesignPromptInputSchema>;

const GenerateWatchDesignPromptOutputSchema = z.object({
  prompt: z
    .string()
    .describe("A detailed prompt for generating an image of the desired watch design."),
});
export type GenerateWatchDesignPromptOutput = z.infer<typeof GenerateWatchDesignPromptOutputSchema>;

export async function generateWatchDesignPrompt(
  input: GenerateWatchDesignPromptInput
): Promise<GenerateWatchDesignPromptOutput> {
  return generateWatchDesignPromptFlow(input);
}

const refineWatchDesignPrompt = ai.defineTool({
  name: 'refineWatchDesignPrompt',
  description: 'Refines a watch design prompt by adding details about brands, materials, and complications based on the provided keywords.',
  inputSchema: z.object({
    keywords: z.string().describe('The keywords describing the desired watch design.'),
  }),
  outputSchema: z.string(),
},
async (input) => {
    // Placeholder implementation for the tool.  In a real application, this
    // would call an external service or perform a database lookup to refine
    // the prompt.
    return `Refined prompt based on keywords: ${input.keywords}`;
  }
);

const generateWatchDesignPromptPrompt = ai.definePrompt({
  name: 'generateWatchDesignPromptPrompt',
  tools: [refineWatchDesignPrompt],
  input: {schema: GenerateWatchDesignPromptInputSchema},
  output: {schema: GenerateWatchDesignPromptOutputSchema},
  prompt: `You are an expert in generating prompts for AI image generation tools, specifically for watch designs. Based on the keywords provided, create a detailed prompt that can be used to generate a high-quality image of the desired watch.

Consider the following aspects when generating the prompt:

- Watch style (e.g., dive watch, dress watch, chronograph)
- Materials (e.g., stainless steel, gold, titanium, ceramic)
- Complications (e.g., date, chronograph, moon phase, GMT)
- Brand references (if the keywords suggest a specific brand or style)
- Specific design elements (e.g., dial color, bezel style, bracelet type)
- Environment (e.g. Studio, wrist, on a table)

Use the refineWatchDesignPrompt tool to enrich the prompt with relevant details about brands, materials, and complications if the keywords provide sufficient context.

Keywords: {{{keywords}}}`,
});

const generateWatchDesignPromptFlow = ai.defineFlow(
  {
    name: 'generateWatchDesignPromptFlow',
    inputSchema: GenerateWatchDesignPromptInputSchema,
    outputSchema: GenerateWatchDesignPromptOutputSchema,
  },
  async input => {
    const {output} = await generateWatchDesignPromptPrompt(input);
    return output!;
  }
);
