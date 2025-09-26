import { z } from "zod";

export const segmentCriteriaSchema = z.object({
  VIP: z.object({
    minAOV: z.number().min(0),
    minFrequency: z.number().min(0),
  }),
  Promissor: z.object({
    minAOV: z.number().min(0),
    minFrequency: z.number().min(0),
  }),
  Esporadico: z.object({
    minFrequency: z.number().min(0),
    maxFrequency: z.number().min(0),
  }),
});

export type SegmentCriteria = z.infer<typeof segmentCriteriaSchema>;
