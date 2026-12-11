import { z } from "zod";
import { objectIdSchema } from "../../../app/index.js";

const resourceIdParamsSchema = z.object({
    id: objectIdSchema,
});

export default resourceIdParamsSchema;
