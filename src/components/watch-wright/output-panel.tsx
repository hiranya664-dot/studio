'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Copy,
  Check,
  Lightbulb,
  Settings,
  WandSparkles,
  Loader2,
} from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type {
  AiTool,
  LoadingState,
} from '@/app/definitions';
import type { RecommendAIToolSettingsOutput } from '@/ai/flows/recommend-ai-tool-settings';
import type { SuggestAIImageStylesOutput } from '@/ai/flows/suggest-ai-image-styles';

interface OutputPanelProps {
  prompt: string;
  styleSuggestions: SuggestAIImageStylesOutput | null;
  toolSettings: RecommendAIToolSettingsOutput | null;
  loading: LoadingState;
  onSuggestStyles: () => void;
  onRecommendSettings: (tool: AiTool) => void;
  activeTool: AiTool;
}

export function OutputPanel({
  prompt,
  styleSuggestions,
  toolSettings,
  loading,
  onSuggestStyles,
  onRecommendSettings,
  activeTool
}: OutputPanelProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    if (!prompt) return;
    navigator.clipboard.writeText(prompt);
    setIsCopied(true);
    toast({ title: 'Prompt copied to clipboard!' });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const renderPromptContent = () => {
    if (loading.prompt) {
      return (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-8 w-32" />
        </div>
      );
    }
    if (!prompt) {
      return (
        <div className="text-center py-10">
          <WandSparkles className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">
            Your generated prompt will appear here.
          </p>
        </div>
      );
    }
    return (
      <div className="space-y-4">
        <Textarea
          readOnly
          value={prompt}
          className="h-48 text-base bg-background"
        />
        <Button onClick={handleCopy} disabled={isCopied}>
          {isCopied ? <Check /> : <Copy />}
          {isCopied ? 'Copied!' : 'Copy Prompt'}
        </Button>
      </div>
    );
  };

  const renderSuggestionsContent = () => {
    if (!prompt && !loading.styles) {
      return (
        <div className="text-center py-10">
          <p className="text-muted-foreground">
            Generate a prompt first to get style suggestions.
          </p>
        </div>
      );
    }

    if (loading.styles) {
      return (
        <div className="flex flex-wrap gap-2">
          {[...Array(12)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>
      );
    }

    if (!styleSuggestions) {
      return (
        <div className="text-center py-10">
          <Button onClick={onSuggestStyles} disabled={loading.styles}>
            <Lightbulb />
            Suggest Styles
          </Button>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap gap-2">
        {styleSuggestions.styles.map((style, i) => (
          <Badge key={i} variant="secondary" className="text-sm bg-accent/20 text-accent-foreground/80 border-accent/30">{style}</Badge>
        ))}
      </div>
    );
  };
  
  const renderSettingsContent = () => {
     if (!prompt && !loading.settings) {
      return (
        <div className="text-center py-10">
          <p className="text-muted-foreground">
            Generate a prompt first to get tool settings.
          </p>
        </div>
      );
    }

    if (loading.settings) {
      return (
         <div className="space-y-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-32 w-full" />
        </div>
      )
    }

    if (!toolSettings) {
      return (
        <div className="text-center py-10 flex flex-col items-center gap-4">
           <Select defaultValue="Midjourney" onValueChange={(value: AiTool) => onRecommendSettings(value)}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select an AI tool" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Midjourney">Midjourney</SelectItem>
              <SelectItem value="DALL-E 3">DALL-E 3</SelectItem>
              <SelectItem value="Stable Diffusion">Stable Diffusion</SelectItem>
            </SelectContent>
          </Select>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <h3 className="font-headline font-semibold text-lg">{activeTool} Settings</h3>
        <p className="text-sm text-muted-foreground">{toolSettings.explanation}</p>
        <pre className="bg-secondary p-4 rounded-md overflow-x-auto">
          <code className="font-code text-sm">{toolSettings.recommendedSettings}</code>
        </pre>
         <Button onClick={() => onRecommendSettings(activeTool)} variant="outline">Regenerate for {activeTool}</Button>
      </div>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl">AI Output</CardTitle>
        <CardDescription>
          Review, refine, and use your generated assets.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="prompt">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="prompt">
              <WandSparkles className="mr-2" />
              Prompt
            </TabsTrigger>
            <TabsTrigger value="styles">
              <Lightbulb className="mr-2" />
              Styles
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="prompt" className="pt-6">
            {renderPromptContent()}
          </TabsContent>
          <TabsContent value="styles" className="pt-6">
            {renderSuggestionsContent()}
          </TabsContent>
          <TabsContent value="settings" className="pt-6">
            {renderSettingsContent()}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
