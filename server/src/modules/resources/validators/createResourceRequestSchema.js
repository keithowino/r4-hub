import { z } from "zod";

import {
    RESOURCE_CATEGORY_STATUS,
    RESOURCE_CATEGORY_STATUS_VALUES,
    urlSchema,
} from "../../../app/index.js";

const createResourceRequestSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(1, "Title is required.")
            .max(100, "Title cannot exceed 100 characters."),

        url: urlSchema,

        category: z
            .enum([...RESOURCE_CATEGORY_STATUS_VALUES])
            .default(RESOURCE_CATEGORY_STATUS.OTHER),

        subcategory: z.string().trim().default(""),

        tags: z
            .array(z.string().trim().min(1, "Tags cannot be empty."))
            .default([]),

        notes: z
            .string()
            .trim()
            .max(500, "Notes cannot exceed 500 characters.")
            .default(""),

        icon: z.string().max(2, "Icon must be a single emoji.").default("🔗"),
    })
    .strict();

export default createResourceRequestSchema;
