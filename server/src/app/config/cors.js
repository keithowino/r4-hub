import cors from "cors";
import { env } from "./env.js";

export default cors({
	origin:
		env.clientUrl || "http://localhost:3000" || "http://192.168.1.106:3000",
	credentials: true,
});
