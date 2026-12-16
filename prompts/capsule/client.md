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

## What comes next?

After Step 1, we'll proceed in this order:

2.  ResourceGrid.jsx – ensure onEdit reaches every ResourceCard.
3.  OverviewBoard.jsx – remove the unused direct editing mutation prop and connect the edit callback to shared modal state.
4.  ParentLayout.jsx – manage editingResource and pass it into AddResourceModal.
5.  AddResourceModal.jsx – implement proper TanStack Form initialization, reset behavior and update submission.
6.  Test the complete editing workflow, including switching between resources and reopening the modal after cancellation.

---
