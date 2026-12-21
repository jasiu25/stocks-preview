import { z } from "zod";

export const itemBase = z.object({
    name: z.string().min(0),
    quantity: z.number().int().min(0),
    lowThreshold: z.number().int().min(0),
    categoryId: z.number().int().positive(),
});

export const createItemSchema = itemBase.extend({
    lowThreshold: z.number().int().min(0).default(0),
});

export const updateItemSchema = createItemSchema.partial();

export type CreateItem = z.infer<typeof createItemSchema>;
export type UpdateItem = z.infer<typeof updateItemSchema>;