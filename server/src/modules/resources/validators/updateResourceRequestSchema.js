import { z } from "zod";

import { RESOURCE_CATEGORY_STATUS_VALUES } from "../../../app/index.js";

const updateResourceRequestSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(1, "Title cannot be empty.")
            .max(100, "Title cannot exceed 100 characters.")
            .optional(),

        url: z
            .string()
            .trim()
            .url("Please provide a valid resource URL.")
            .refine(
                (value) => {
                    const protocol = new URL(value).protocol;

                    return protocol === "http:" || protocol === "https:";
                },
                {
                    message: "Resource URL must use HTTP or HTTPS.",
                },
            )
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

        icon: z.string().max(2, "Icon must be a single emoji.").optional(),
    })
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one resource field must be provided.",
    });

export default updateResourceRequestSchema;
