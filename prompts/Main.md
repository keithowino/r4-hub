# Stage 1: Categories, single source of truth

I haven't seen `AddResourceModal`, `ResourceGrid`/`ResourceCard`, `RIcon` or the `platform` barrel. They probably consume `categories`, `categoryColors` or `getCatColor` from `useCommon`, so section 6 has a grep and a replacement map for them.

## Files touched

| File | Action |
|---|---|
| `platform/config/categories.js` | **New** |
| `platform/index.js` | Add one export line |
| `toolDashboard/components/overview/CategoryFilter.jsx` | **New** (plus an export in the components `index.js`) |
| `toolDashboard/components/overview/ResourceFilters.jsx` | Slimmed down |
| `toolDashboard/pages/Categories.jsx` | Rewritten |
| `toolDashboard/pages/OverviewBoard.jsx` | Small diff |
| `platform/context/CommonProvider.jsx` | Category state removed |
| `toolDashboard/components/overview/Sidebar.jsx` | Small diff |

## 1. The config

```js
// platform/config/categories.js

/**
 * Single source of truth for resource categories.
 *
 * - Array order is display order (pinned entries come first).
 * - `pinned` entries render as pills; the rest go under "More".
 * - Gradients are full literal class strings so Tailwind can detect them.
 *   Never build them dynamically (`from-${x}-500`).
 * - `hex` is for inline styles only (tinted pill backgrounds, SVG fills).
 */
export const CATEGORIES = [
  { name: "AI Tools",      gradient: "from-purple-500 to-pink-500",    hex: "#8B5CF6", pinned: true },
  { name: "Dev Platforms", gradient: "from-blue-500 to-purple-500",    hex: "#3B82F6", pinned: true },
  { name: "Database",      gradient: "from-red-500 to-orange-500",     hex: "#EF4444", pinned: true },
  { name: "Cloud",         gradient: "from-sky-500 to-indigo-500",     hex: "#38BDF8", pinned: true },
  { name: "Code Tools",    gradient: "from-orange-500 to-red-500",     hex: "#F59E0B", pinned: true },
  { name: "LLM",           gradient: "from-violet-500 to-purple-500",  hex: "#7C3AED" },
  { name: "Backend",       gradient: "from-green-500 to-emerald-500",  hex: "#22C55E" },
  { name: "Hosting",       gradient: "from-blue-500 to-cyan-500",      hex: "#06B6D4" },
  { name: "Frontend",      gradient: "from-yellow-500 to-orange-500",  hex: "#EAB308" },
  { name: "Learning",      gradient: "from-teal-500 to-cyan-500",      hex: "#14B8A6" },
  { name: "Productivity",  gradient: "from-emerald-500 to-teal-500",   hex: "#10B981" },
  { name: "Other",         gradient: "from-gray-500 to-gray-600",      hex: "#6B7280" },
];

const FALLBACK = "Other";
const byName = new Map(CATEGORIES.map((category) => [category.name, category]));

/** Unknown or legacy category names resolve to "Other" instead of crashing */
export const getCategory = (name) => byName.get(name) ?? byName.get(FALLBACK);

export const CATEGORY_NAMES = CATEGORIES.map((category) => category.name);
export const PINNED = CATEGORIES.filter((category) => category.pinned);
export const OVERFLOW = CATEGORIES.filter((category) => !category.pinned);
```

Add to the `platform` barrel so imports stay consistent with the rest of the codebase:

```js
// platform/index.js
export * from "./config/categories.js";
```

**Decisions baked into the values:**

- **Hex values:** every hex matches its gradient family. The old `Categories.jsx` hexes disagreed with the gradients, for example `Learning` was purple while its dot was teal.
- **Database color:** `"Databases"` (the typo) is now `"Database"`, so it finally gets a color.
- **`AI Agent`:** it had a color in `categoryColors` but wasn't in `categories`, so users could never select it. I dropped it. If existing records contain it, add one line to the array. Otherwise it falls back to "Other" for color.
- **Order:** pinned categories now come first, so any dropdown that iterates `CATEGORY_NAMES` (such as the modal's select) will show them in that order.

## 2. `CategoryFilter`

One component replaces both pill implementations. `collapse` shows pinned pills plus a "More" menu (Overview). Without it, every category shows (Categories page). `value={null}` means "All", which fixes the `"All"` string vs. `null` mismatch between the two pages.

```jsx
// modules/toolDashboard/components/overview/CategoryFilter.jsx
import { MoreHorizontal } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CATEGORIES, OVERFLOW, PINNED, getCategory } from "@/platform/index.js";
import { cn } from "@/lib/utils";

const pillBase = "border border-transparent";
const pillIdle = "text-muted-foreground hover:text-foreground";
const pillAllActive =
    "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary dark:text-chart-1 dark:hover:bg-primary/20 dark:hover:text-chart-1";

const Dot = ({ gradient }) => (
    <span
        aria-hidden="true"
        className={cn("size-2 shrink-0 rounded-full bg-linear-to-br", gradient)}
    />
);

/** Tint comes from the category's hex, so it reads well in light and dark mode */
const activeStyle = ({ hex }) => ({
    backgroundColor: `${hex}22`,
    borderColor: `${hex}66`,
});

const CategoryPill = ({ category, selected, onSelect }) => (
    <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-pressed={selected}
        onClick={() => onSelect(category.name)}
        className={cn(pillBase, selected ? "text-foreground" : pillIdle)}
        style={selected ? activeStyle(category) : undefined}
    >
        <Dot gradient={category.gradient} />
        {category.name}
    </Button>
);

/**
 * @param {string | null} value   Selected category name, or null for "All"
 * @param {(name: string | null) => void} onChange
 * @param {boolean} collapse      Pinned pills + "More" menu instead of every pill
 */
const CategoryFilter = ({
    value = null,
    onChange,
    collapse = false,
    allLabel = "All",
    className,
}) => {
    const pills = collapse ? PINNED : CATEGORIES;
    const overflow = collapse ? OVERFLOW : [];
    const selectedOverflow = overflow.find((category) => category.name === value);

    return (
        <div
            role="group"
            aria-label="Filter by category"
            className={cn("flex flex-wrap gap-1", className)}
        >
            <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-pressed={value === null}
                onClick={() => onChange(null)}
                className={cn(pillBase, value === null ? pillAllActive : pillIdle)}
            >
                {allLabel}
            </Button>

            {pills.map((category) => (
                <CategoryPill
                    key={category.name}
                    category={category}
                    selected={value === category.name}
                    onSelect={onChange}
                />
            ))}

            {overflow.length > 0 && (
                <DropdownMenu>
                    <DropdownMenuTrigger
                        className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                            pillBase,
                            selectedOverflow ? "text-foreground" : pillIdle,
                        )}
                        style={selectedOverflow ? activeStyle(selectedOverflow) : undefined}
                    >
                        {selectedOverflow && <Dot gradient={selectedOverflow.gradient} />}
                        {selectedOverflow ? selectedOverflow.name : "More"}
                        <MoreHorizontal size={14} aria-hidden="true" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="min-w-40">
                        {overflow.map((category) => (
                            <DropdownMenuItem
                                key={category.name}
                                onClick={() => onChange(category.name)}
                            >
                                <Dot gradient={category.gradient} />
                                {category.name}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </div>
    );
};

export default CategoryFilter;
```

Export it from `components/index.js`:

```js
export { default as CategoryFilter } from "./overview/CategoryFilter.jsx";
```

(Match whatever style that barrel already uses.)

## 3. `ResourceFilters`

It no longer knows anything about categories. It only owns sort and layout, and delegates the pills.

```jsx
// modules/toolDashboard/components/overview/ResourceFilters.jsx
import { Clock, LayoutGrid, List, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import CategoryFilter from "./CategoryFilter.jsx";

const viewOptions = [
    { value: "grid", label: "Grid view", Icon: LayoutGrid },
    { value: "list", label: "List view", Icon: List },
];

const ResourceFilters = ({
    category,
    onCategoryChange,
    viewMode,
    onViewModeChange,
    sortBy,
    onSortChange,
}) => {
    const isRecent = sortBy === "recent";
    const SortIcon = isRecent ? Clock : TrendingUp;

    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <CategoryFilter collapse value={category} onChange={onCategoryChange} />

            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onSortChange(isRecent ? "popular" : "recent")}
                    className="text-muted-foreground hover:text-foreground"
                >
                    <SortIcon size={16} aria-hidden="true" />
                    {isRecent ? "Recent" : "Popular"}
                </Button>

                <div
                    role="group"
                    aria-label="Layout"
                    className="flex items-center gap-1 rounded-lg bg-muted p-1"
                >
                    {viewOptions.map(({ value, label, Icon }) => (
                        <Button
                            key={value}
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label={label}
                            aria-pressed={viewMode === value}
                            onClick={() => onViewModeChange(value)}
                            className={cn(
                                viewMode === value
                                    ? "bg-background text-foreground shadow-sm hover:bg-background dark:hover:bg-background"
                                    : "text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <Icon size={16} aria-hidden="true" />
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ResourceFilters;
```

## 4. `Categories.jsx`

About 100 lines become about 40. The ternary chains and hardcoded dark-only colors are gone. I also dropped the dead "New" button, since it had no handler. Creating categories will come back as server state when we get there.

I added `onEdit` here too. It was missing, so editing silently did nothing on this page. It's one line, so I didn't hold it for Stage 4.

```jsx
// modules/toolDashboard/pages/Categories.jsx
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Tags } from "lucide-react";
import useResources from "@/hooks/useResources";
import { MetaDataInsert } from "@/platform/index.js";
import { CategoryFilter, PageHeader, ResourceGrid } from "../components";

const Categories = () => {
  const { onEditResource } = useOutletContext();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { resources, isLoading, toggleFavorite, deleteResource, incrementVisit } = useResources({
    category: selectedCategory,
  });

  return (
    <>
      <MetaDataInsert
        title="Categories"
        description="Browse and organize your developer resources by category. From AI Tools to Databases, find what you need instantly."
        noIndex={true}
      />

      <div className="max-w-full">
        <PageHeader
          icon={Tags}
          theme="purple"
          label="Categories"
          description="Browse resources by category"
        />

        <CategoryFilter
          className="mb-6 gap-2"
          value={selectedCategory}
          onChange={setSelectedCategory}
        />

        <ResourceGrid
          caller="AVAILABLE_CATEGORIES"
          resources={resources}
          onFavorite={toggleFavorite}
          onEdit={onEditResource}
          onDelete={deleteResource}
          onVisit={incrementVisit}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default Categories;
```

## 5. Remaining edits

**`OverviewBoard.jsx`**: `"All"` becomes `null`, matching the filter's contract.

```diff
-  const [selectedFilter, setSelectedFilter] = useState("All");
+  const [category, setCategory] = useState(null);
```
```diff
   const filteredResources = safeResources.filter((resource) => {
-    if (selectedFilter === "All") return true;
-    return resource.category === selectedFilter;
+    return !category || resource.category === category;
   });
```
```diff
         <ResourceFilters
-          selectedFilter={selectedFilter}
-          onFilterChange={setSelectedFilter}
+          category={category}
+          onCategoryChange={setCategory}
           viewMode={viewMode}
```
```diff
-          isFiltered={Boolean(debouncedSearch) || selectedFilter !== "All"}
+          isFiltered={Boolean(debouncedSearch) || category !== null}
           onClearFilters={() => {
             setSearchTerm("");
             setDebouncedSearch("");
-            setSelectedFilter("All");
+            setCategory(null);
           }}
```

**`CommonProvider.jsx`**: all category state is deleted. `systemStatus` becomes a module constant and the context value is memoized, which also takes care of the re-render churn from item H.

```jsx
import { useMemo, useState } from "react";
import CommonContext from "./CommonContext.jsx";

/** Mock data, to be replaced by a real status source (Stage 5) */
const SYSTEM_STATUS = [
  { name: "API", status: "operational" },
  { name: "Database", status: "operational" },
  { name: "Search", status: "operational" },
  { name: "Sync", status: "operational" },
];

export const CommonProvider = ({ children }) => {
  const [isAddResModalOpen, setIsAddResModalOpen] = useState(false);

  const value = useMemo(
    () => ({
      isAddResModalOpen,
      setIsAddResModalOpen,
      systemStatus: SYSTEM_STATUS,
    }),
    [isAddResModalOpen],
  );

  return <CommonContext.Provider value={value}>{children}</CommonContext.Provider>;
};
```

**`Sidebar.jsx`**: color comes from the config. Since I'm in that block, I also replaced the per-category `.filter().length` (O(categories × resources)) with one counting pass.

```diff
-import { useCommon } from "@/platform";
+import { getCategory } from "@/platform/index.js";
+import { useMemo } from "react";
```
```diff
 const LeftSidebar = ({ resources, ...props }) => {
-    const { getCatColor } = useCommon();
-
-    const uniqueCategories = [...new Set(resources.map((resource) => resource.category))];
+    const categoryCounts = useMemo(() => {
+        const counts = new Map();
+        for (const { category } of resources) {
+            counts.set(category, (counts.get(category) ?? 0) + 1);
+        }
+        return counts;
+    }, [resources]);
+    const uniqueCategories = [...categoryCounts.keys()];
```
```diff
-                                                                className={`size-2 rounded-full bg-linear-to-br ${getCatColor(cat)}`}
+                                                                className={`size-2 rounded-full bg-linear-to-br ${getCategory(cat).gradient}`}
```
```diff
                                                         <SidebarMenuBadge>
-                                                            {
-                                                                resources.filter(
-                                                                    (r) =>
-                                                                        r.category ===
-                                                                        cat,
-                                                                ).length
-                                                            }
+                                                            {categoryCounts.get(cat)}
                                                         </SidebarMenuBadge>
```

If `LeftSidebar` can render before resources load, make sure `resources` defaults to `[]`. `ParentLayout` already does that.

## 6. Consumers I can't see

Search the project for:

```
categories | categoryColors | getCatColor | addCategory | resourceFilters | setResourcefilters
```

Replace as follows:

| Old (from `useCommon`) | New |
|---|---|
| `categories` (names array) | `CATEGORY_NAMES` |
| `categoryColors[c]` / `getCatColor(c)` | `getCategory(c).gradient` |
| `resourceFilters` | `PINNED` (or just use `<CategoryFilter collapse />`) |
| `addCategory`, `setResourcefilters` | Remove. Nothing in the files I've seen calls them, but check the modal. |

If `AddResourceModal` has an "add new category" input, tell me. That's a product question (static list vs. user-created categories), and I'd rather settle it than silently drop the feature.

## 7. Done-when checklist

- `git grep -nE "#[0-9a-fA-F]{6}"` in `modules/` and `components/` shows no category hexes. The one known exception is the fake `folders` array in `Sidebar.jsx`, which is deleted in Stage 5.
- `git grep -n "getCatColor\|categoryColors\|resourceFilters"` returns nothing.
- A Database resource shows the red/orange dot in the Sidebar, grid and filter.
- The Categories page is readable in light mode, and the selected pill tints with the category's color.
- Selecting a category from "More" on Overview shows its name and dot on the trigger. Clicking "All" clears it, and "Clear filters" in the empty state resets category and search.
- Editing a resource works from the Categories page.

One behavior change you'll notice: pills on Overview now carry the colored dot they never had, for consistency with the Categories page.

Once these are in, send me anything the grep turns up (especially `AddResourceModal` and `ResourceCard`). Then we move to Stage 2, the search hook, which doesn't depend on any of this and is the biggest copy-paste win left.