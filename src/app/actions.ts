'use server';

import {
  generateWatchDesignPrompt,
  type GenerateWatchDesignPromptInput,
} from '@/ai/flows/generate-watch-design-prompt';
import {
  recommendAIToolSettings,
  type RecommendAIToolSettingsInput,
} from '@/ai/flows/recommend-ai-tool-settings';
import {
  suggestAIImageStyles,
  type SuggestAIImageStylesInput,
} from '@/ai/flows/suggest-ai-image-styles';

export async function generatePromptAction(
  input: GenerateWatchDesignPromptInput
) {
  try {
    const result = await generateWatchDesignPrompt(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate prompt.' };
  }
}

export async function suggestStylesAction(input: SuggestAIImageStylesInput) {
  try {
    const result = await suggestAIImageStyles(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to suggest styles.' };
  }
}

export async function recommendSettingsAction(
  input: RecommendAIToolSettingsInput
) {
  try {
    const result = await recommendAIToolSettings(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to recommend settings.' };
  }
}
