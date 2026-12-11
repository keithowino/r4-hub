I have this file:

```js
const urlSchema = z
    .string()
    .trim()
    .pipe(z.url("Please provide a valid source URL."))
    .refine(
        (value) => {
            try {
                const parsedUrl = new URL(value);

                return (
                    parsedUrl.protocol === "https:" &&
                    !parsedUrl.username &&
                    !parsedUrl.password
                );
            } catch {
                /**
                 * new URL() can throw for malformed input. We should catch
                 * that exception inside the refinement so malformed URLs
                 * remain ordinary validation failures rather than becoming
                 * server error
                 */
                return false;
            }
        },
        {
            message:
                "Source URL must use HTTPS and must not contain credentials.",
        },
    );
```

Edit it to accept http protocols as well.

I was speculating of doing this:

```js
return (
    parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:" &&
    !parsedUrl.username &&
    !parsedUrl.password
);
```

but i have a memory of the past that tels me this is not right.