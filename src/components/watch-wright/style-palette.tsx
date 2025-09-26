'use client';
import { FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { stylePaletteItems, type StylePaletteItem } from '@/app/definitions';
import type { Control } from 'react-hook-form';
import type { PromptFormValues } from './prompt-form';

interface StylePaletteProps {
  control: Control<PromptFormValues>;
}

export function StylePalette({ control }: StylePaletteProps) {
  return (
    <div className="p-4 rounded-md border bg-secondary/50 grid grid-cols-2 md:grid-cols-3 gap-4">
      {stylePaletteItems.map((item) => (
        <FormField
          key={item}
          control={control}
          name="styles"
          render={({ field }) => {
            return (
              <FormItem
                key={item}
                className="flex flex-row items-start space-x-3 space-y-0"
              >
                <FormControl>
                  <Checkbox
                    checked={field.value?.includes(item)}
                    onCheckedChange={(checked) => {
                      return checked
                        ? field.onChange([...field.value, item])
                        : field.onChange(
                            field.value?.filter(
                              (value) => value !== item
                            )
                          );
                    }}
                  />
                </FormControl>
                <FormLabel className="font-normal text-sm">{item}</FormLabel>
              </FormItem>
            );
          }}
        />
      ))}
    </div>
  );
}
