import type { RecommendAIToolSettingsOutput } from "@/ai/flows/recommend-ai-tool-settings";
import type { SuggestAIImageStylesOutput } from "@/ai/flows/suggest-ai-image-styles";

export type AiTool = 'Midjourney' | 'DALL-E 3' | 'Stable Diffusion';

export type GeneratedPromptState = {
  prompt: string;
  styles: string[];
  toolSettings: Record<AiTool, RecommendAIToolSettingsOutput | null>;
};

export type LoadingState = {
  prompt: boolean;
  styles: boolean;
  settings: boolean;
};

export const stylePaletteItems = [
  "Minimalist",
  "Vintage",
  "Futuristic",
  "Luxury",
  "Rugged",
  "Photorealistic",
  "Artistic",
  "Monochromatic",
  "Vibrant Colors",
  "Studio Lighting",
  "Natural Light",
  "On Wrist",
] as const;

export type StylePaletteItem = typeof stylePaletteItems[number];
