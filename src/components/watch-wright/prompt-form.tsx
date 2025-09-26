'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { StylePalette } from './style-palette';
import { stylePaletteItems, type StylePaletteItem } from '@/app/definitions';
import { z as zod } from 'zod';

const formSchema = zod.object({
  keywords: zod.string().min(3, {
    message: 'Please describe your watch concept (min. 3 characters).',
  }),
  styles: zod.array(zod.string()),
});

export type PromptFormValues = z.infer<typeof formSchema>;

interface PromptFormProps {
  onSubmit: (values: PromptFormValues) => void;
  isLoading: boolean;
}

export function PromptForm({ onSubmit, isLoading }: PromptFormProps) {
  const form = useForm<PromptFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keywords: '',
      styles: [],
    },
  });

  return (
    <Card className="sticky top-8 shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Design Your Watch</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>1. Describe your concept</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., minimalist watch with a black leather strap"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="styles"
              render={() => (
                <FormItem>
                  <FormLabel>2. Select styles</FormLabel>
                   <StylePalette control={form.control} />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Sparkles />
              )}
              Generate Prompt
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
