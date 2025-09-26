'use client';

import { useState, useTransition } from 'react';
import type { z } from 'zod';
import {
  generatePromptAction,
  recommendSettingsAction,
  suggestStylesAction,
} from '@/app/actions';
import type {
  AiTool,
  LoadingState,
} from '@/app/definitions';
import type { PromptFormValues } from './prompt-form';
import { PromptForm } from './prompt-form';
import { OutputPanel } from './output-panel';
import { LogoIcon } from '../icons/logo';
import { useToast } from '@/hooks/use-toast';
import type { RecommendAIToolSettingsOutput } from '@/ai/flows/recommend-ai-tool-settings';
import type { SuggestAIImageStylesOutput } from '@/ai/flows/suggest-ai-image-styles';

export function WatchDesigner() {
  const [isPending, startTransition] = useTransition();
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [styleSuggestions, setStyleSuggestions] =
    useState<SuggestAIImageStylesOutput | null>(null);
  const [toolSettings, setToolSettings] =
    useState<RecommendAIToolSettingsOutput | null>(null);
  const [activeTool, setActiveTool] = useState<AiTool>('Midjourney');
  const [loading, setLoading] = useState<LoadingState>({
    prompt: false,
    styles: false,
    settings: false,
  });
  const { toast } = useToast();

  const handleGeneratePrompt = (values: PromptFormValues) => {
    setLoading((prev) => ({ ...prev, prompt: true }));
    setGeneratedPrompt('');
    setStyleSuggestions(null);
    setToolSettings(null);

    startTransition(async () => {
      const keywords = [values.keywords, ...values.styles].join(', ');
      const result = await generatePromptAction({ keywords });

      if (result.success && result.data) {
        setGeneratedPrompt(result.data.prompt);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
      setLoading((prev) => ({ ...prev, prompt: false }));
    });
  };

  const handleSuggestStyles = () => {
    if (!generatedPrompt) return;
    setLoading((prev) => ({ ...prev, styles: true }));
    setStyleSuggestions(null);
    startTransition(async () => {
      const result = await suggestStylesAction({
        watchDescription: generatedPrompt,
      });
      if (result.success && result.data) {
        setStyleSuggestions(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
      setLoading((prev) => ({ ...prev, styles: false }));
    });
  };

  const handleRecommendSettings = (aiTool: AiTool) => {
    if (!generatedPrompt) return;
    setActiveTool(aiTool);
    setLoading((prev) => ({ ...prev, settings: true }));
    setToolSettings(null);
    startTransition(async () => {
      const result = await recommendSettingsAction({
        aiTool,
        desiredStyle: 'photorealistic', // Placeholder, could be dynamic
        prompt: generatedPrompt,
      });
      if (result.success && result.data) {
        setToolSettings(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
      setLoading((prev) => ({ ...prev, settings: false }));
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 border-b bg-card">
        <div className="container mx-auto flex items-center gap-3">
          <LogoIcon className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            WatchWright AI
          </h1>
        </div>
      </header>
      <main className="flex-1 bg-background">
        <div className="container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <PromptForm
              onSubmit={handleGeneratePrompt}
              isLoading={loading.prompt}
            />
          </div>
          <div className="lg:col-span-3">
            <OutputPanel
              prompt={generatedPrompt}
              styleSuggestions={styleSuggestions}
              toolSettings={toolSettings}
              loading={loading}
              onSuggestStyles={handleSuggestStyles}
              onRecommendSettings={handleRecommendSettings}
              activeTool={activeTool}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
