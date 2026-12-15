import { z } from "zod";

import { urlSchema } from "../../../app/index.js";

/**
 * One distinction: this schema validates URL structure, not 
 * whether the destination is safe to fetch. SSRF protection 
 * belongs in the metadata-fetching service.
 */
const getResourceMetadataRequestSchema = z
    .object({
        url: urlSchema,
    })
    .strict();

export default getResourceMetadataRequestSchema;
