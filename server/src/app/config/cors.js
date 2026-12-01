import cors from "cors";
import { env } from "./env.js";

export default cors({
	origin: env.clientUrl || "http://localhost:3000",
	credentials: true,
});
