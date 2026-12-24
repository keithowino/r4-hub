# Pipeline review: duplication, proposed fixes, and roadmap

( _provided on stage 2_ ) I haven't seen `useResources`, `ResourceGrid`, `navigation.js` or `AddResourceModal`, so anything about the data layer below is inferred from how they're called.

## 1. What I found

| #   | Duplication or smell                                                                                                                                                                                                                                                                                    | Where                                                | Proposed fix                                                                           | Stage |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------- | ----- |
| A   | ( _covered_ ) Category knowledge lives in 5+ places. `categories`, `categoryColors` and `resourceFilters` (with a fake `"More"` entry) are in `CommonProvider`. Hex-color ternaries appear twice inside `Categories.jsx`. The Sidebar has its own `folders` list and derives its categories separately. | CommonProvider, Categories, ResourceFilters, Sidebar | One static `CATEGORIES` config. Pinned vs. overflow becomes a flag, not a second list. | 1     |
| B   | ( _covered_ ) Two category-pill implementations. `ResourceFilters` uses theme tokens and a "More" dropdown. `Categories.jsx` uses hardcoded `white/gray` and `text-blue-400`, which won't respect light mode.                                                                                           | ResourceFilters, Categories                          | One `CategoryFilter` component.                                                        | 1     |
| C   | ( _covered_ ) The debounce, analytics-tracking and `matchesSearch` block is copy-pasted, including all three constants and both effects.                                                                                                                                                                | OverviewBoard, Favorites                             | `useDebouncedValue` plus `useResourceSearch`.                                          | 2     |
| D   | ( _covered_ ) Every page re-wires `useResources` actions (`toggleFavorite`, `deleteResource`, `incrementVisit`) into the same `ResourceGrid` props, and repeats the same `MetaDataInsert noIndex` and `max-w-full` wrapper.                                                                             | All 3 pages                                          | `useResourceActions` plus a `ResourcePage` shell.                                      | 3–4   |
| E   | ( _covered_ ) Modal state has two sources of truth: `isAddResModalOpen` (in the global provider) and `editingResource` (in the layout). `isOpen` is derived by OR-ing them. The edit callback travels through `Outlet context`, which is fragile.                                                       | CommonProvider, ParentLayout, QuickAccess            | A single `{mode, resource}` state exposed via a small provider and hook.               | 4     |
| F   | The "feature unavailable" tooltip is repeated 4×, with the same typo ("This features").                                                                                                                                                                                                                 | Sidebar                                              | `<ComingSoon>` wrapper.                                                                | 5     |
| G   | Server-side filtering (`search`, `favorite` and `category` params) is mixed with client-side filtering (Overview's category filter and sort).                                                                                                                                                           | Overview vs. Categories                              | Pick one strategy (see Stage 3).                                                       | 3     |
| H   | `CommonProvider` mixes UI state, static config and mock data (`systemStatus`). Its context value is rebuilt on every render, so every consumer re-renders.                                                                                                                                              | CommonProvider                                       | Split it up; static data becomes plain modules.                                        | 1 / 4 |

## 2. Bugs hiding inside the duplication

- ( _covered_ ) **Category mismatch:** `Categories.jsx` checks `"Databases"`, but the category is `"Database"`. That branch never matches, so Database never gets its color.
- **Purged Tailwind classes:** `PageHeader` builds `` `bg-${theme}-500/10` `` dynamically. Tailwind can't see those at build time, so they're only generated if safelisted. Use a lookup map.
- ( _covered_ ) **Missing edit handler:** `Categories` doesn't pass `onEdit` to `ResourceGrid`, so editing silently doesn't work on that page.
- ( _covered_ ) **Quick Access shrinks with filters:** `QuickAccess` receives `sortedResources`, which has already been narrowed by search and category. Selecting "Database" changes your quick-access tiles. It should be independent of the grid filters.
- ( _covered_ ) **Modal toggle:** The "Add New" tile calls `setIsAddResModalOpen(prev => !prev)`. An open action should be `open`, not a toggle.
- ( _covered_ ) **Unstable effect dependency:** `resources = []` in the Overview destructure creates a new array each render while `resources` is undefined, which re-runs the tracking effect. Depending on a count number fixes this.
- ( _covered_ ) **Redundant client-side match:** The tracking effect re-filters with `matchesSearch`, but the server already filtered by search. That's a second, possibly different, definition of "match". `resources.length` is the real result count.
- ( _covered_ ) **Page tracking and URL state:** `PageTracker` depends on `[location]`. Once search or filters move into URL params (Stage 3), it would fire a page view per keystroke. Depend on `location.pathname`.
- **Layout vanishes during chunk load:** The single top-level `Suspense` means the whole layout (sidebar included) is replaced by `PageLoader` while a lazy page loads. Put a `Suspense` around `<Outlet />` in `ParentLayout`.
- **Dead affordances:** The `⌘k` hint has no handler, and `setIsSearchOpen={() => {}}` is a no-op.

## 3. Key proposals in code

**Single category source (Stage 1)**

```js
// platform/config/categories.js
export const CATEGORIES = [
  { name: "AI Tools", gradient: "from-purple-500 to-pink-500", hex: "#8B5CF6", pinned: true },
  { name: "Dev Platforms", gradient: "from-blue-500 to-purple-500", hex: "#3B82F6", pinned: true },
  { name: "Database", gradient: "from-red-500 to-orange-500", hex: "#EF4444", pinned: true },
  { name: "Cloud", gradient: "from-sky-500 to-indigo-500", hex: "#38BDF8", pinned: true },
  { name: "Code Tools", gradient: "from-orange-500 to-red-500", hex: "#F59E0B", pinned: true },
  { name: "LLM", gradient: "from-violet-500 to-purple-500", hex: "#8B5CF6" },
  // ...rest
  { name: "Other", gradient: "from-gray-500 to-gray-600", hex: "#6B7280" },
];

const byName = new Map(CATEGORIES.map((c) => [c.name, c]));
export const getCategory = (name) => byName.get(name) ?? byName.get("Other");
export const PINNED = CATEGORIES.filter((c) => c.pinned);
export const OVERFLOW = CATEGORIES.filter((c) => !c.pinned);
```

This is static data, so it needs no `useState` and no context. If users will later create their own categories, that becomes server state (a query), not provider state.

**Search hook (Stage 2)**

```js
export function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function useResourceSearch(baseFilters = {}) {
  const [searchTerm, setSearchTerm] = useState("");
  const debounced = useDebouncedValue(searchTerm, SEARCH_DELAY);
  const query = useResources({ ...baseFilters, search: debounced });
  const lastTracked = useRef("");
  const count = query.resources?.length ?? 0;

  useEffect(() => {
    const term = debounced.trim().toLowerCase();
    if (term.length < MIN_TRACKED_LENGTH) {
      lastTracked.current = "";
      return;
    }
    if (searchTerm !== debounced || query.isLoading || term === lastTracked.current) return;

    const t = setTimeout(() => {
      trackSearch(debounced.trim(), count);
      lastTracked.current = term;
    }, TRACK_DELAY);
    return () => clearTimeout(t);
  }, [searchTerm, debounced, query.isLoading, count]);

  return { searchTerm, setSearchTerm, debouncedSearch: debounced, ...query };
}
```

`OverviewBoard` and `Favorites` each lose about 40 lines. The debounce also becomes reusable for any future search box.

**Editor state (Stage 4)**

```jsx
// one state, no OR-ing, no Outlet context
const [editor, setEditor] = useState({ mode: "closed", resource: null });
const value = useMemo(
  () => ({
    openCreate: () => setEditor({ mode: "create", resource: null }),
    openEdit: (resource) => setEditor({ mode: "edit", resource }),
    close: () => setEditor({ mode: "closed", resource: null }),
    editor,
  }),
  [editor],
);
```

`QuickAccess`, every page and the modal read it through `useResourceEditor()`.

**ComingSoon (Stage 5)**

```jsx
const ComingSoon = ({ children, side = "right" }) => (
  <Tooltip>
    <TooltipTrigger render={<span>{children}</span>} />
    <TooltipContent side={side}>This feature is currently unavailable</TooltipContent>
  </Tooltip>
);
```

## 4. Layout and logic changes I'd make

- ( _covered_ ) **Filters in URL params** (`?q=&category=&sort=&view=`) via `useSearchParams`. Filters survive navigation and refresh and become shareable. The `onClearFilters` hack that manually resets two states disappears.
- ( _covered_ ) **Merge Overview's pills and the Categories page.** They are the same concept. Either keep `/categories` as a categories overview (cards with counts that link to `/overview?category=X`), or drop it. The Sidebar's Categories group should link there too, instead of being inert buttons.
- ( _covered_ ) **One data strategy (decision for Stage 3).**
  - _Option 1 (my recommendation for a personal collection):_ fetch the full list once. Derive favorites, category, search and sidebar counts with selectors. This means one cache, instant filters, trivial optimistic updates, and consistent counts everywhere.
  - _Option 2:_ keep server-side filtering. Add a query-key factory (`resourceKeys.list(filters)`) and invalidate the `["resources"]` prefix on every mutation, so toggling a favorite refreshes every variant.
- ( _covered_ ) **Quick Access** gets its own source: top favorites by `visitCount`, independent of grid filters.
- **Remove or implement the fakes:** the hardcoded Sidebar `folders` with counts and the `systemStatus` list.

## 5. Roadmap

Each stage ships independently and leaves the app working.

| Stage                                 | Goal                        | Work                                                                                                                                                                                                     | Done when                                                                                                           |
| ------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **1. Categories** ( _covered_ )       | Single source of truth      | Create `categories.js`; build `CategoryFilter`; replace the `Categories.jsx` pills and `ResourceFilters`; delete the category state from `CommonProvider`                                                | No category string or hex appears outside the config; Database color works; the Categories page respects light mode |
| **2. Search hook** ( _covered_ )      | Kill the biggest copy-paste | `useDebouncedValue`, `useResourceSearch`; refactor Overview and Favorites; drop `matchesSearch`                                                                                                          | Both pages are about 40 lines shorter; tracking behavior is unchanged                                               |
| **3. Data layer** ( _covered_ )       | Predictable fetching        | Decide Option 1 or 2; add `resourceKeys`; extract `useResourceActions`; move filters to URL params; make Quick Access independent; fix `PageTracker` deps                                                | Toggling a favorite updates the grid, Quick Access, Sidebar and stats at once; filters survive refresh              |
| **4. Shell and editor** ( _covered_ ) | Remove page boilerplate     | `ResourceEditorProvider`; `ResourcePage` (meta, header, search, grid); default `noIndex` on authenticated routes; `PageHeader` lookup map; nested `Suspense` around `Outlet`; pass `onEdit` on all pages | Adding a new resource page takes under 20 lines; edit works everywhere; layout stays visible while pages load       |
| **5. Sidebar**                        | Clean and honest            | `ComingSoon`; remove fake folders; real category links with counts from a single `countBy`; rename `Sidebar.jsx` to match its export                                                                     | One tooltip implementation; no dead buttons                                                                         |
| **6. Polish**                         | Close the loose ends        | Real `⌘K` focus handler (or remove the hint); proper `aria-label` on the search input; make the toast theme follow `ThemeProvider`; tests for `useResourceSearch` and the category helpers               | No no-op props or dead UI left                                                                                      |

## 6. Where to start

I'd begin with Stage 1, since it removes the most duplication, fixes two real bugs, and the rest of the stages depend on it. To do Stage 3 properly I'll need `useResources.js`, `ResourceGrid.jsx` and `navigation.js`. Share those whenever we get there, or earlier if you want me to look at them first.

Which data strategy do you prefer for Stage 3: fetch everything once and derive on the client, or keep server-side filtering? It doesn't block Stage 1, but it shapes everything after.

---

## Additional modifications

| Finding                                                                                                                                                                                                                                                                        | Where                            | Stage                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------- | ------------------------------------------------ |
| ( _covered_ ) A failed fetch shows "Your library is empty" with an Add button. useResources exposes isError and refetch, but no page or ResourceGrid reads them.                                                                                                               | ResourceGrid, pages              | 3 / 4                                            |
| ( _covered_ ) The per-query retry: 1 overrides the global "don't retry 4xx" policy. A 404 or 403 on resources is retried once, contradicting the comment in AppProviders.                                                                                                      | useResources                     | 3                                                |
| ( _covered_ ) mutateAsync goes straight to click handlers, so a failure is an unhandled promise rejection as well as a toast. The worst case is incrementVisit: a failed visit ping shows an error toast while the link opens fine. Fire-and-forget actions should use mutate. | useResources, QuickAccess, cards | 3                                                |
| ( _covered_ ) Every useResources() call builds all six mutations and the stats. The layout plus each page means two copies.                                                                                                                                                    | useResources                     | 3 (useResourceActions)                           |
| ( _covered_ ) useResources imports resourceService from @/modules/index.js, a barrel that includes the pages that import useResources. That's a circular import that only works by luck. The modal already imports from @/modules/resources/index.js.                          | useResources                     | 3                                                |
| ( _covered_ ) Errors show twice on save. The hook toasts on failure and the modal also shows an inline FormError.                                                                                                                                                              | useResources, modal              | 4                                                |
| ( _covered_ ) + Add is hidden md:inline-flex. Below md, the only way to add is Overview's "Add New" tile, so Favorites and Categories can't add on mobile.                                                                                                                     | Navbar                           | 4                                                |
| Invalid markup in the Sidebar. The tooltip wrapper puts a \<span \> directly inside \<ul\> with \<li\>s inside it. Also category can be undefined there, while stats uses "Other". getCategory(c).name fixes both.                                                             | Sidebar                          | 5                                                |
| The Navbar "Search" button does nothing. ParentLayout passes () => {}, and it duplicates the on-page SearchBar.                                                                                                                                                                | Navbar, ParentLayout             | 6                                                |
| ( _covered_ ) ResourceGrid selects its empty state by magic strings ("MY_FAVORITES"), plus a {!caller && addButton} hack. An emptyState prop is cleaner.                                                                                                                       | ResourceGrid                     | 4                                                |
| The Browse links point to routes that don't exist. /overview/ai-tools etc. fall through to path: "\*", which redirects to /. Clicking "AI Tools" sends a signed-in user to the marketing home page, even though the tooltip says it's unavailable.                             | navigation.js, Sidebar           | 5 (ComingSoon renders disabled items, not links) |

## After update

Notes for later

- Route-level noindex: I haven't seen AuthenticatedRoute. A single <MetaDataInsert noIndex /> there would cover every future authenticated page, including authenticatedIdentityRoutes and the lab routes. ResourcePage covers the dashboard until then.
- SEO.jsx (Stage 6): canonicalUrl resolves to the site root on every page (url || metadata.liveLink). The breadcrumb path logic derives from that same root, so it never produces page segments. It's harmless on noindex pages but wrong for marketing pages.
- Stage 5 (Sidebar): I have everything I need from your earlier upload. The dashboard Sidebar will use ComingSoon and real category links, which now work because categories are URL-backed (/overview/categories?category=LLM).
