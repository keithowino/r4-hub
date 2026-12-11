import { z } from "zod";

import {
    RESOURCE_CATEGORY_STATUS_VALUES,
    RESOURCE_STATUS_VALUES,
} from "../../../app/index.js";

const getResourcesQuerySchema = z
    .object({
        category: z.enum([...RESOURCE_CATEGORY_STATUS_VALUES]).optional(),

        favorite: z
            .enum(["true", "false"])
            .transform((value) => value === "true")
            .optional(),

        status: z.enum([...RESOURCE_STATUS_VALUES]).optional(),

        tag: z.string().trim().min(1, "Tag cannot be empty.").optional(),

        search: z
            .string()
            .trim()
            .min(1, "Search cannot be empty.")
            .max(100, "Search cannot exceed 100 characters.")
            .optional(),
    })
    .strict();

export default getResourcesQuerySchema;
