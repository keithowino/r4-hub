import { z } from "zod";
import { urlSchema } from "./url.schema.js";

export const createResourceRequestSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Title is required.")
        .max(100, "Title cannot exceed 100 characters."),

    url: urlSchema,

    tags: z.string().trim().min(1, "Tags cannot be empty."),

    notes: z
        .string()
        .trim()
        .max(500, "Notes cannot exceed 500 characters.")
        .optional(),
});
