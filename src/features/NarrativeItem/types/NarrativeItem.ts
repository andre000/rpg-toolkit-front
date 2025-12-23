import { z } from 'zod';

export const CardType = z.enum([
  'LOCATION',
  'NPC',
  'ITEM',
  'PLOT_HOOK',
])

export const SuggestionSchema = z.object({
  name: z.string(),
  type: CardType,
  description: z.string(),
});

export const NarrativeItemPropertiesSchema = z.object({
  name: z.string(),
  tags: z.array(z.string()),
  suggestions: z.array(SuggestionSchema),
  visual_description: z.string(),
  element_description: z.string(),
});

export const NarrativeItemSchema = z.object({
  createdAt: z.string(),
  id: z.string().uuid(),
  parentId: z.string().uuid().nullable(),
  childrenCount: z.number().int(),
  name: z.string(),
  imageUrl: z.string().url(),
  type: CardType,
  tags: z.array(z.string()).nullable(),
  properties: NarrativeItemPropertiesSchema,
});

export type CardType = z.infer<typeof CardType>;
export type Suggestion = z.infer<typeof SuggestionSchema>;
export type NarrativeItemProperties = z.infer<typeof NarrativeItemPropertiesSchema>;
export type NarrativeItem = z.infer<typeof NarrativeItemSchema>;
