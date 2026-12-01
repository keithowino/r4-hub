This file in a React + Vite + Express file looks like so:

```text
\server\src\app\app.js
```

```js
import express from "express";
import cookieParser from "cookie-parser";
import { cors, env } from "./config/index.js";
// import routes from "./routes/api.js";
import {
	errorHandler,
	notFound,
	requestMetadata,
	uploadErrorHandler,
} from "./lib/index.js";

const app = express();

/**
 * #### Express Setup
 * - Middleware order must be as follows
 * - Any other order leads to subtle bugs
 * #### The Thought is:
 * - (cors)Cross-origin validation
 * - (JSON Parser)Parse request body
 * - (Cookie Parser)Parse refresh/access cookies
 * - (Request Metadata)Build request context - (IP, User-Agent, etc.)
 * - (Routes)Controllers, Services, Audit Logging,..
 * - 404 Handler
 * - Global Error Handler(The global error handler must be last.)
 */

app.use(cors);

// ✅ Static file caching (for production)
// This tells browsers to cache static files for 1 year
// Files with different names (hash in filename) will be downloaded fresh
// app.use(
// 	express.static("public", {
// 		maxAge: "1y",
// 		immutable: true,
// 	}),
// );

// app.use(express.json());
/**
 * The JSON parser will now reject oversized payloads
 * before the routes execute.
 */
app.use(
	express.json({
		limit: env.requestBodyLimit,
	}),
);

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(requestMetadata);

app.use("/api/v1", routes);

app.use(notFound);

app.use(uploadErrorHandler);

app.use(errorHandler);

export default app;
```

I am just from adding this file because i am in the process of updating the backend. the previous structure was like so:

```text
~\server\src\server.js
```

```js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import compression from "compression";
import path from "path";
import resourceRoutes from "./routes/resourceRoutes.js";
import authRoutes from "./routes/authRoutes.js";

/*
// recommended for use only during development.
import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
*/

const envFile =
	process.env.NODE_ENV === "production"
		? ".env.production"
		: ".env.development";
dotenv.config({ path: envFile });

const requiredEnvVars = [
	"MONGODB_URI",
	"JWT_SECRET",
	"PORT",
	"NODE_ENV",
	"JWT_EXPIRES_IN",
	"CLIENT_URL",
];
const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);

if (missingEnvVars.length > 0) {
	console.error("❌ Missing required environment variables:");
	missingEnvVars.forEach((envVar) => console.error(`   - ${envVar}`));
	console.error("\nPlease check your .env file");
	process.exit(1);
}

console.log(`Loading environment from: ${envFile}`);

const app = express();

// Middleware
// // ✅ Add compression middleware (BEFORE routes)
// app.use(compression());
app.use(
	cors({
		origin:
			process.env.CLIENT_URL ||
			"http://localhost:3000" ||
			"http://192.168.1.106:3000",
		credentials: true,
	}),
);
// ✅ Static file caching (for production)
// This tells browsers to cache static files for 1 year
// Files with different names (hash in filename) will be downloaded fresh
// app.use(
// 	express.static("public", {
// 		maxAge: "1y",
// 		immutable: true,
// 	}),
// );
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// // ✅ API response caching (optional)
// // Cache resource list for 5 minutes
// app.use("/api/resources", (req, res, next) => {
// 	// Only cache GET requests
// 	if (req.method === "GET") {
// 		res.set("Cache-Control", "public, max-age=300"); // 5 minutes
// 	}
// 	next();
// });

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);

// Health check
app.get("/api/health", (req, res) => {
	res.json({ status: "OK", message: "Server is running" });
});

// Error handling middleware
app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(err.status || 500).json({
		message: err.message || "Something went wrong!",
		error: process.env.NODE_ENV === "development" ? err : {},
	});
});

// Connect to MongoDB
mongoose
	.connect(process.env.MONGODB_URI)
	.then(() => {
		console.log("✅ Connected to MongoDB");
		const PORT = process.env.PORT || 5000;
		app.listen(PORT, () => {
			console.log(`🚀 Server running on port ${PORT}`);
		});
	})
	.catch((error) => {
		console.error("❌ MongoDB connection error:", error);
		process.exit(1);
	});
```

now:

```text
~\server\src\app\server.js
```

```js
import app from "./app.js";
import { env } from "./config/index.js";
import { database } from "./bootstrap/index.js";
/**
 * recommended for use only during development.
 * import dns from "dns";
 * dns.setServers(["8.8.8.8", "1.1.1.1"]);
 */

let server;

/**
 * Start the application.
 */
async function start() {
	try {
		await database.connectDatabase();

		server = app.listen(env.port, () => {
			console.log(
				`🚀 Server listening on port ${env.port} (${env.nodeEnv})`,
			);
		});
	} catch (error) {
		console.error("❌ Server startup failed:", error);

		await database.disconnectDatabase();

		process.exit(1);
	}
}

/**
 * Gracefully shut down the application.
 */
async function shutdown(signal) {
	console.log(`\n🛑 ${signal} received. Shutting down...`);

	try {
		if (server) {
			await new Promise((resolve, reject) => {
				server.close((error) => {
					if (error) {
						reject(error);
						return;
					}

					resolve();
				});
			});

			console.log("✅ HTTP server closed");
		}

		await database.disconnectDatabase();

		console.log("👋 Shutdown complete");

		process.exit(0);
	} catch (error) {
		console.error("❌ Error during shutdown:", error);

		process.exit(1);
	}
}
/**
 * #### process.on(event, callback):
 * - Tells Node.js to listen for a specific event on the running process.
 *
 * #### SIGINT:
 * This signal is sent when you press Ctrl+C in the terminal. It’s a way to interrupt the process.
 *
 * SIGTERM:
 * This signal is sent when the system or another process asks your app to terminate
 */
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

start();
```

As you can see `app.use(express.urlencoded({ extended: true }));` was in the previous build and i am just form adding it to the latest. Is it okay that i added it and can you remind me what it's purpose is or was?
