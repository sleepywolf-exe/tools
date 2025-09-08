import { z } from "zod";

export const conversionSchema = z.object({
  id: z.string(),
  category: z.string(),
  fromUnit: z.string(),
  toUnit: z.string(),
  fromValue: z.number(),
  toValue: z.number(),
  createdAt: z.date().default(() => new Date()),
});

export const converterCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  units: z.array(z.object({
    id: z.string(),
    name: z.string(),
    symbol: z.string(),
    factor: z.number().optional(),
    offset: z.number().optional(),
  })),
});

export type Conversion = z.infer<typeof conversionSchema>;
export type ConverterCategory = z.infer<typeof converterCategorySchema>;
