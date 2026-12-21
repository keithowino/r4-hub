During this update process with vite@latest now at v8.4.0:

```bash
npm create vite@latest ./ -- --template react
```

i accepted to add Vite DevTools. Look this up.

---

## Important consideration: concurrent requests

The URL field in the <AddressResourceModal /> uses:

```js
onChangeDebounceMs: 700,
```

Suppose the user enters URL A, then quickly changes it to URL B. Both metadata requests could run concurrently. The existing URL comparison prevents the response for A from overwriting B's title.
However, there is a separate loading-state issue: request A might finish while request B is still running, causing the loader to disappear prematurely. We can address this with a request identifier in a subsequent
refinement if necessary.

---
