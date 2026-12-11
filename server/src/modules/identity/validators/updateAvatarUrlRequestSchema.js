import { z } from "zod";
import { urlSchema } from "../../../app/index.js";

const updateAvatarUrlRequestSchema = z
    .object({
        url: urlSchema,
    })
    .strict();

export default updateAvatarUrlRequestSchema;
