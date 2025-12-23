import { z } from 'zod';

export const NarrativeItemType = z.enum([
  'LOCATION',
  'NPC',
  'ITEM',
  'PLOT_HOOK',
])

export const SuggestionSchema = z.object({
  name: z.string(),
  type: NarrativeItemType,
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
  type: NarrativeItemType,
  tags: z.array(z.string()).nullable(),
  properties: NarrativeItemPropertiesSchema,
});

export type NarrativeItemType = z.infer<typeof NarrativeItemType>;
export type Suggestion = z.infer<typeof SuggestionSchema>;
export type NarrativeItemProperties = z.infer<typeof NarrativeItemPropertiesSchema>;
export type NarrativeItem = z.infer<typeof NarrativeItemSchema>;
