import { z } from 'zod';
import { NarrativeItemType } from '../../NarrativeItem/types/NarrativeItem';

export const NewNarrativePropsSchema = z.object({
  type: NarrativeItemType,
  userInstruction: z.string(),
  parentId: z.string().optional(),
  rpgSystem: z.string().optional(),
});

export type NewNarrativeProps = z.infer<typeof NewNarrativePropsSchema>;
