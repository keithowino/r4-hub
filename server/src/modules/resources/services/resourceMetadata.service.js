import dns from "node:dns/promises";
import http from "node:http";
import https from "node:https";

import ipaddr from "ipaddr.js";

import { AppError, ErrorCodes, HTTP_STATUS } from "../../../app/index.js";

const REQUEST_TIMEOUT_MS = 10_000;
const MAX_RESPONSE_SIZE = 1_000_000; // 1 MB
const MAX_REDIRECTS = 5;

const REDIRECT_STATUS_CODES = new Set([301, 302, 303, 307, 308]);

const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

/**
 * Create a consistent error for rejected destinations.
 */
function destinationNotAllowedError(message = "This URL is not permitted.") {
    return new AppError(
        message,
        HTTP_STATUS.BAD_REQUEST,
        ErrorCodes.BAD_REQUEST,
    );
}

/**
 * Create a consistent error for upstream website failures.
 */
function upstreamError(message = "Unable to retrieve website metadata.") {
    return new AppError(
        message,
        HTTP_STATUS.BAD_GATEWAY,
        ErrorCodes.BAD_GATEWAY,
    );
}

/**
 * Check whether an IP address is globally routable.
 *
 * ipaddr.js classifies private, loopback, link-local,
 * multicast, reserved, and other special-purpose ranges
 * separately from globally routable unicast addresses.
 */
function isPublicIpAddress(address) {
    try {
        return ipaddr.parse(address).range() === "unicast";
    } catch {
        return false;
    }
}

/**
 * Validate the URL before making any network request.
 */
function validateDestination(url) {
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
        throw destinationNotAllowedError(
            "Only HTTP and HTTPS destinations are permitted.",
        );
    }

    if (url.username || url.password) {
        throw destinationNotAllowedError(
            "URLs containing credentials are not permitted.",
        );
    }

    // Restrict requests to standard web ports.
    if (url.port) {
        throw destinationNotAllowedError(
            "Only standard HTTP and HTTPS ports are permitted.",
        );
    }

    const hostname = url.hostname
        .toLowerCase()
        .replace(/^\[|\]$/g, "")
        .replace(/\.$/, "");

    if (
        !hostname ||
        hostname === "localhost" ||
        hostname.endsWith(".localhost") ||
        hostname.endsWith(".local") ||
        hostname.endsWith(".internal") ||
        hostname.endsWith(".home.arpa") ||
        (!hostname.includes(".") && !ipaddr.isValid(hostname))
    ) {
        throw destinationNotAllowedError(
            "Local and internal destinations are not permitted.",
        );
    }

    return hostname;
}

/**
 * Resolve a destination and select a validated public IP.
 *
 * Reject the hostname if any returned address is not
 * globally routable. This also prevents a hostname with
 * mixed public and private DNS records from being used.
 */
async function resolvePublicAddress(hostname) {
    if (ipaddr.isValid(hostname)) {
        if (!isPublicIpAddress(hostname)) {
            throw destinationNotAllowedError(
                "Private or reserved IP addresses are not permitted.",
            );
        }

        const parsed = ipaddr.parse(hostname);

        return {
            address: hostname,
            family: parsed.kind() === "ipv4" ? 4 : 6,
        };
    }

    let addresses;

    try {
        addresses = await dns.lookup(hostname, {
            all: true,
            verbatim: true,
        });
    } catch {
        throw upstreamError("The website hostname could not be resolved.");
    }

    if (
        !addresses.length ||
        addresses.some(({ address }) => !isPublicIpAddress(address))
    ) {
        throw destinationNotAllowedError(
            "The website resolves to a private or restricted IP address.",
        );
    }

    return addresses[0];
}

/**
 * Perform one HTTP(S) request using the previously
 * validated IP address.
 *
 * The custom lookup callback pins the connection to
 * that address instead of resolving the hostname again.
 */
function requestPage(url, resolvedAddress) {
    return new Promise((resolve, reject) => {
        const isHttps = url.protocol === "https:";
        const requestModule = isHttps ? https : http;

        const hostname = url.hostname.replace(/^\[|\]$/g, "");

        const options = {
            protocol: url.protocol,
            hostname: resolvedAddress.address,
            port: url.port || (isHttps ? 443 : 80),
            path: `${url.pathname}${url.search}`,
            method: "GET",
            agent: false,

            // Preserve the original hostname for HTTP virtual hosting.
            headers: {
                Host: url.host,
                "User-Agent": "R4-Hub-Metadata/1.0",
                Accept: "text/html,application/xhtml+xml",
                "Accept-Encoding": "identity",
            },

            // Pin DNS resolution to the validated address.
            lookup: (_hostname, _options, callback) => {
                callback(null, resolvedAddress.address, resolvedAddress.family);
            },
        };

        // Send the original hostname as TLS SNI for DNS hostnames.
        if (isHttps && !ipaddr.isValid(hostname)) {
            options.servername = hostname;
        }

        const request = requestModule.request(options, (response) => {
            const statusCode = response.statusCode ?? 0;

            if (REDIRECT_STATUS_CODES.has(statusCode)) {
                const location = response.headers.location;

                response.resume();

                response.on("end", () => {
                    resolve({
                        statusCode,
                        location,
                    });
                });

                return;
            }

            if (statusCode < 200 || statusCode >= 300) {
                response.resume();
                reject(
                    upstreamError(`The website returned HTTP ${statusCode}.`),
                );
                return;
            }

            const contentType = response.headers["content-type"] ?? "";

            if (
                !/^(text\/html|application\/xhtml\+xml)(?:;|$)/i.test(
                    contentType,
                )
            ) {
                response.resume();
                reject(
                    upstreamError(
                        "The website did not return an HTML document.",
                    ),
                );
                return;
            }

            const contentLength = Number(response.headers["content-length"]);

            if (
                Number.isFinite(contentLength) &&
                contentLength > MAX_RESPONSE_SIZE
            ) {
                response.resume();
                reject(
                    upstreamError(
                        "The website response exceeds the permitted size.",
                    ),
                );
                return;
            }

            const chunks = [];
            let totalSize = 0;

            response.on("data", (chunk) => {
                totalSize += chunk.length;

                if (totalSize > MAX_RESPONSE_SIZE) {
                    response.destroy(
                        new Error("Response size limit exceeded."),
                    );
                    return;
                }

                chunks.push(chunk);
            });

            response.on("end", () => {
                resolve({
                    statusCode,
                    html: Buffer.concat(chunks).toString("utf8"),
                });
            });

            response.on("error", reject);
        });

        request.setTimeout(REQUEST_TIMEOUT_MS, () => {
            const error = new Error("Upstream request timed out.");
            error.code = "UPSTREAM_TIMEOUT";
            request.destroy(error);
        });

        request.on("error", (error) => {
            if (error.code === "UPSTREAM_TIMEOUT") {
                reject(
                    new AppError(
                        "The website took too long to respond.",
                        HTTP_STATUS.GATEWAY_TIMEOUT,
                        ErrorCodes.GATEWAY_TIMEOUT,
                    ),
                );
                return;
            }

            reject(upstreamError());
        });

        request.end();
    });
}

/**
 * Decode common HTML entities in extracted metadata.
 */
function decodeHtmlEntities(value) {
    return value
        .replace(/&amp;/gi, "&")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/&nbsp;/gi, " ")
        .replace(/&#(\d+);/g, (_, code) => {
            const number = Number(code);

            return Number.isInteger(number) && number >= 0 && number <= 0x10ffff
                ? String.fromCodePoint(number)
                : "";
        })
        .replace(/&#x([0-9a-f]+);/gi, (_, code) => {
            const number = Number.parseInt(code, 16);

            return Number.isInteger(number) && number >= 0 && number <= 0x10ffff
                ? String.fromCodePoint(number)
                : "";
        });
}

/**
 * Extract a useful title from an HTML document.
 */
function extractPageTitle(html) {
    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i);

    if (titleMatch?.[1]) {
        return decodeHtmlEntities(titleMatch[1].replace(/<[^>]*>/g, " "))
            .replace(/\s+/g, " ")
            .trim();
    }

    const metadataTags = html.match(/<meta\b[^>]*>/gi) ?? [];

    for (const tag of metadataTags) {
        const property = tag
            .match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i)?.[1]
            ?.toLowerCase();

        if (property !== "og:title" && property !== "twitter:title") {
            continue;
        }

        const content = tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i)?.[1];

        if (content) {
            return decodeHtmlEntities(content).replace(/\s+/g, " ").trim();
        }
    }

    return null;
}

class ResourceMetadataService {
    /**
     * Retrieve a page title without creating a resource.
     */
    async getMetadata(sourceUrl) {
        let currentUrl;

        try {
            currentUrl = new URL(sourceUrl);
        } catch {
            throw destinationNotAllowedError(
                "Please provide a valid website URL.",
            );
        }

        const originalUrl = currentUrl.href;

        for (let redirectCount = 0; ; redirectCount += 1) {
            const hostname = validateDestination(currentUrl);
            const resolvedAddress = await resolvePublicAddress(hostname);

            const result = await requestPage(currentUrl, resolvedAddress);

            if (REDIRECT_STATUS_CODES.has(result.statusCode)) {
                if (!result.location) {
                    throw upstreamError(
                        "The website returned an invalid redirect.",
                    );
                }

                if (redirectCount >= MAX_REDIRECTS) {
                    throw upstreamError(
                        "The website exceeded the maximum number of redirects.",
                    );
                }

                try {
                    currentUrl = new URL(result.location, currentUrl);
                } catch {
                    throw upstreamError(
                        "The website returned an invalid redirect URL.",
                    );
                }

                continue;
            }

            return {
                title: extractPageTitle(result.html),
                url: originalUrl,
            };
        }
    }
}

export default new ResourceMetadataService();
