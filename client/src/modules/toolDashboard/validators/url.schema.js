import { z } from "zod";

export const urlSchema = z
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
                return false;
            }
        },
        {
            message:
                "Please enter a valid URL starting with http:// or https://",
        },
    );
