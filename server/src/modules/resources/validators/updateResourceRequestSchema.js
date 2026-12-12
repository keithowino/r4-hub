import { z } from "zod";

import { RESOURCE_CATEGORY_STATUS_VALUES, urlSchema } from "../../../app/index.js";

const updateResourceRequestSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(1, "Title cannot be empty.")
            .max(100, "Title cannot exceed 100 characters.")
            .optional(),

        url: urlSchema.optional(),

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

        icon: z.string().max(2, "Icon must be a single emoji.").optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one resource field must be provided.",
    });

export default updateResourceRequestSchema;
