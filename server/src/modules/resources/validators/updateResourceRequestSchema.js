import { z } from "zod";

import { isSingleEmoji, RESOURCE_CATEGORY_STATUS_VALUES, urlSchema } from "../../../app/index.js";

const updateResourceRequestSchema = z
    .object({
        url: urlSchema.optional(),

        title: z
            .string()
            .trim()
            .min(1, "Title cannot be empty.")
            .max(100, "Title cannot exceed 100 characters.")
            .optional(),

        icon: z
            .string()
            .refine(isSingleEmoji, "Icon must be a single emoji.")
            .optional(),

        category: z.enum([...RESOURCE_CATEGORY_STATUS_VALUES]).optional(),

        subcategory: z.string().trim().optional(),

        tags: z
            .array(z.string().trim().min(1, "Tags cannot be empty."))
            .optional(),

        notes: z
            .string()
            .trim()
            .max(500, "Notes cannot exceed 500 characters.")
            .optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one resource field must be provided.",
    });

export default updateResourceRequestSchema;
