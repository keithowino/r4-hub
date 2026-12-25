During this update process with vite@latest now at v8.4.0:

```bash
npm create vite@latest ./ -- --template react
```

i accepted to add Vite DevTools. Look this up.

---

Test files:

```text
~\client\src\platform\config\categories.test.js
~\client\src\hooks\resources\resourceSelectors.test.js
~\client\src\hooks\resources\filterParams.test.js
~\client\src\hooks\resources\useSearchTracking.test.js
```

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

When Claude suggested because the project had no test runner yet, i added this in the client:

```bash
npm i -D vitest jsdom @testing-library/react
```

and added this to `~\client\package.json` scripts object:

```text
"test": "vitest run",
"test:watch": "vitest",
```

---
