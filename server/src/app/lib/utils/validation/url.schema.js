import { z } from "zod";

/**
 * -------------------------------------------------------
 * One security note, since this is a source-URL validator
 * -------------------------------------------------------
 *
 * Accepting http: is fine if you're just validating a link
 * a user is storing (e.g. a resource URL they'll click).
 *  But if that URL is ever fetched server-side (link
 * preview, thumbnail scrape, SSRF-prone operations), then:
 *
 * - http: widens your SSRF surface (redirects to 169.254.169.254,
 * internal 10.x, 127.0.0.1, etc. — note your new URL check
 * already rejects credentials but not private IP ranges),
 * - and the !username && !password guard, while good, doesn't
 * stop http://localhost:8080/admin.
 *
 * If the URL is only ever rendered as an <a href> on the client,
 * you're fine — http: is a legitimate thing for users to paste,
 * and browsers/your rel="noopener noreferrer" handle the rest.
 * If it's fetched server-side, you want a separate
 * allowlist/denylist layer (block localhost, link-local,
 * private CIDRs, and preferably require https: for anything
 * you actually request). Worth a quick sanity check on how
 * source is consumed downstream before you loosen the protocol.
 */
const urlSchema = z
    .string()
    .trim()
    .pipe(z.url("Please provide a valid source URL."))
    .refine(
        (value) => {
            try {
                const parsedUrl = new URL(value);
                const allowedProtocols = new Set(["https:", "http:"]);

                return (
                    allowedProtocols.has(parsedUrl.protocol) &&
                    !parsedUrl.username &&
                    !parsedUrl.password
                );
            } catch {
                /**
                 * new URL() can throw for malformed input. Catch it here so
                 * malformed URLs stay validation failures, not server errors.
                 */
                return false;
            }
        },
        {
            message:
                "Source URL must use HTTP or HTTPS and must not contain credentials.",
        },
    );

export default urlSchema;
