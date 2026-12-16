## Security considerations

Because this endpoint fetches URLs supplied by users, SSRF protection is essential.

Our implementation should include:

1. HTTP/HTTPS protocol restrictions.
2. Blocking localhost, private, loopback, link-local and reserved IP addresses.
3. DNS resolution and IP validation before connecting.
4. Redirect validation, including rechecking every redirect destination.
5. Request timeouts.
6. Response-size limits.
7. HTML content-type validation

## Implementation sequence

I suggest we build this in small, independently testable steps.
Step Implementation Verification
1 Request validation schema Invalid URLs rejected
2 Metadata extraction service HTML title extraction
3 SSRF and network protections Unsafe destinations rejected
4 Resource service integration Metadata returned
5 Controller and route REST Client tests
6 Frontend integration Automatic title population

---

When it comes to it, i'll have to question myself, what are categories in terms of the resources.

---
