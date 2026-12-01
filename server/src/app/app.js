import express from "express";
import cookieParser from "cookie-parser";
import { cors, env } from "./config/index.js";
import routes from "./routes/api.js";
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

/**
|--------------------------------------------------
|
| #### app.use(express.urlencoded({ extended: true }))
|
| It is a body parser for HTML form submissions (application/x-www-form-urlencoded).
| It's the parser that handles the payload your browser sends when you submit a plain
| <form> with method="POST" and no enctype (or enctype="application/x-www-form-urlencoded").
|
| Without it, req.body is undefined for form posts — you'd have to read the raw stream
| and parse it yourself.
|
| Reads the raw request body for Content-Type: application/x-www-form-urlencoded
| - Parses a=1&b=2&c=hello+world into req.body = { a: "1", b: "2", c: "hello world" }
| - extended: true uses the qs library, which supports nested objects and arrays:
| - user[name]=Jane&user[age]=30 → { user: { name: "Jane", age: 30 } }
| - tags[]=a&tags[]=b → { tags: ["a", "b"] }
| - extended: false uses Node's built-in querystring module — flat key/value only, no nesting.
|
| It's order is correct: it comes after cors and before cookieParser, requestMetadata,
| and routes — so any route that needs form-encoded bodies will see req.body populated.
| It doesn't interfere with express.json() because each parser only acts on its own
| Content-Type
| 
|--------------------------------------------------
|
| #### The caveat
|
| - You're adding a parser for a content type your API probably doesn't actually receive.
| - React + Vite frontends sending JSON → express.json() is what you need, and it's already there.
| - File uploads → you'd want multer (you have an uploadErrorHandler, so this is likely in play).
|
| - HTML <form> POSTs, OAuth callbacks, some payment webhooks (Stripe, PayPal's classic IPN, etc.), 
|   and legacy integrations → this is where express.urlencoded earns its keep.
| - So the honest answer: keep it if any of those apply, or if you want defensive coverage for 
|   third-party callbacks. Drop it if your API is strictly JSON + multipart, because it's dead 
|  middleware on every request — a small cost, not a bug.
|
|--------------------------------------------------
|
| If you keep it, mirror the limit for consistency: 
|
| app.use(express.urlencoded({ extended: true, limit: env.requestBodyLimit }));
|
|--------------------------------------------------
*/

app.use(cookieParser());

app.use(requestMetadata);

app.use("/api/v1", routes);

app.use(notFound);

app.use(uploadErrorHandler);

app.use(errorHandler);

export default app;
