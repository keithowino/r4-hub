## **Stage 2 — Update&#x20;**`useResources.js`

We will retain the existing hook location:

```
client/src/hooks/useResources.js
```

The hook will now use the new `resource.service.js` and TanStack Query v5 to manage server state.

The responsibilities are:

1. Retrieve resources from the backend.
2. Derive resource statistics from the actual query results.
3. Implement create, update, delete, favorite, visit and archive mutations.
4. Invalidate the Resource query cache after successful mutations.
5. Expose loading, error and mutation-pending states to components.

We will also remove the former hardcoded dummy resource data.

### **1. Replace&#x20;**`useResources.js`

**Target path:**

`client/src/hooks/useResources.js`

```

import { useMemo } from "react";
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";

import resourceService from "@/modules/resources/services/resource.service";

// Shared query key for Resource queries.
const RESOURCE_QUERY_KEY = ["resources"];

// Default query configuration.
const RESOURCE_QUERY_OPTIONS = {
    staleTime: 5 * 60 * 1000,
    retry: 1,
};

/**
 * React hook for managing Resource server state.
 *
 * Handles:
 * - Resource queries
 * - Resource mutations
 * - Query cache invalidation
 * - Resource statistics
 */
const useResources = (filters = {}) => {
    const queryClient = useQueryClient();

    // --------------------------------------------------
    // Queries
    // --------------------------------------------------

    /**
     * Retrieve resources using the supplied filters.
     */
    const {
        data: resources = [],
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: [...RESOURCE_QUERY_KEY, filters],
        queryFn: () => resourceService.getResources(filters),
        ...RESOURCE_QUERY_OPTIONS,
    });

    // --------------------------------------------------
    // Cache invalidation
    // --------------------------------------------------

    /**
     * Invalidate all Resource queries.
     *
     * This includes filtered Resource queries because
     * they share the RESOURCE_QUERY_KEY prefix.
     */
    const invalidateResources = async () => {
        await queryClient.invalidateQueries({
            queryKey: RESOURCE_QUERY_KEY,
        });
    };

    // --------------------------------------------------
    // Mutations
    // --------------------------------------------------

    /**
     * Create a Resource.
     */
    const createMutation = useMutation({
        mutationFn: resourceService.createResource,

        onSuccess: async () => {
            await invalidateResources();
            toast.success("Resource created successfully.");
        },

        onError: (error) => {
            toast.error(error.message || "Failed to create resource.");
        },
    });

    /**
     * Update a Resource.
     */
    const updateMutation = useMutation({
        mutationFn: ({ resourceId, resourceData }) =>
            resourceService.updateResource(resourceId, resourceData),

        onSuccess: async () => {
            await invalidateResources();
            toast.success("Resource updated successfully.");
        },

        onError: (error) => {
            toast.error(error.message || "Failed to update resource.");
        },
    });

    /**
     * Delete a Resource.
     */
    const deleteMutation = useMutation({
        mutationFn: resourceService.deleteResource,

        onSuccess: async () => {
            await invalidateResources();
            toast.success("Resource deleted successfully.");
        },

        onError: (error) => {
            toast.error(error.message || "Failed to delete resource.");
        },
    });

    /**
     * Toggle a Resource's favorite status.
     */
    const favoriteMutation = useMutation({
        mutationFn: resourceService.toggleFavorite,

        onSuccess: async () => {
            await invalidateResources();
            toast.success("Resource favorite status updated.");
        },

        onError: (error) => {
            toast.error(error.message || "Failed to update favorite status.");
        },
    });

    /**
     * Record a Resource visit.
     */
    const visitMutation = useMutation({
        mutationFn: resourceService.incrementVisit,

        onSuccess: async () => {
            await invalidateResources();
        },

        onError: (error) => {
            toast.error(error.message || "Failed to record resource visit.");
        },
    });

    /**
     * Archive a Resource.
     */
    const archiveMutation = useMutation({
        mutationFn: resourceService.archiveResource,

        onSuccess: async () => {
            await invalidateResources();
            toast.success("Resource archived successfully.");
        },

        onError: (error) => {
            toast.error(error.message || "Failed to archive resource.");
        },
    });

    // --------------------------------------------------
    // Resource statistics
    // --------------------------------------------------

    /**
     * Derive statistics from the resources returned
     * by the active query.
     */
    const stats = useMemo(() => {
        const categories = resources.reduce((result, resource) => {
            const category = resource.category || "Other";

            result[category] = (result[category] || 0) + 1;

            return result;
        }, {});

        const tags = new Set(
            resources.flatMap((resource) => resource.tags || [])
        );

        return {
            total: resources.length,

            favorites: resources.filter(
                (resource) => resource.favorite
            ).length,

            categories,

            tags: tags.size,

            totalVisits: resources.reduce(
                (total, resource) => total + (resource.visitCount || 0),
                0
            ),
        };
    }, [resources]);

    // --------------------------------------------------
    // Hook interface
    // --------------------------------------------------

    return {
        // Query data
        resources,
        stats,

        // Query states
        isLoading,
        isFetching,
        isError,
        error,
        refetch,

        // Mutation operations
        createResource: createMutation.mutateAsync,
        updateResource: updateMutation.mutateAsync,
        deleteResource: deleteMutation.mutateAsync,
        toggleFavorite: favoriteMutation.mutateAsync,
        incrementVisit: visitMutation.mutateAsync,
        archiveResource: archiveMutation.mutateAsync,

        // Mutation states
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        isTogglingFavorite: favoriteMutation.isPending,
        isRecordingVisit: visitMutation.isPending,
        isArchiving: archiveMutation.isPending,

        // Combined mutation state
        isMutating:
            createMutation.isPending ||
            updateMutation.isPending ||
            deleteMutation.isPending ||
            favoriteMutation.isPending ||
            visitMutation.isPending ||
            archiveMutation.isPending,
    };
};

export default useResources;

```

### **2. Understand the query implementation**

The collection query is:

```
useQuery({
    queryKey: [...RESOURCE_QUERY_KEY, filters],
    queryFn: () => resourceService.getResources(filters),
    ...RESOURCE_QUERY_OPTIONS,
});
```

The query key identifies both the Resource collection and its filters.

For example:

| Hook invocation                         | Query key                                |
| --------------------------------------- | ---------------------------------------- |
| `useResources()`                        | `["resources", {}]`                      |
| `useResources({ category: "Backend" })` | `["resources", { category: "Backend" }]` |
| `useResources({ favorite: true })`      | `["resources", { favorite: true }]`      |

This allows TanStack Query to maintain separate cached results for different filter combinations.

The query returns the actual resources from the backend. There is no longer a separate dummy array overriding the query result.

### **3. Understand cache invalidation**

After a successful mutation, we call:

```
await queryClient.invalidateQueries({
    queryKey: RESOURCE_QUERY_KEY,
});
```

Because `RESOURCE_QUERY_KEY` is `["resources"]`, this invalidates all queries whose keys begin with that prefix, including filtered queries.

For example, after updating a Resource:

1. The backend persists the update.
2. The mutation succeeds.
3. Resource queries are invalidated.
4. Active matching queries are refetched.
5. Components receive the updated query data.

We are deliberately using invalidation rather than optimistic updates at this stage. It keeps synchronization straightforward while the new API integration is being established.

### **4. Statistics**

The hook retains the former statistics interface:

```
const {
    total,
    favorites,
    categories,
    tags,
    totalVisits,
} = stats;
```

Their meanings are:

| Property      | Calculation                                     |
| ------------- | ----------------------------------------------- |
| `total`       | Number of resources in the current query result |
| `favorites`   | Number of favorited resources                   |
| `categories`  | Resource counts grouped by category             |
| `tags`        | Number of distinct tags                         |
| `totalVisits` | Sum of resource visit counts                    |

**Important:** These statistics reflect the resources returned by the current query. If you apply filters, the statistics will reflect that filtered collection, not necessarily every Resource belonging to the user.

### **5. Using the hook**

A component can consume the hook like this:

```
const {
    resources,
    stats,
    isLoading,
    error,
    createResource,
    updateResource,
    deleteResource,
    toggleFavorite,
    incrementVisit,
    archiveResource,
} = useResources();
```

For example, creating a Resource:

```
await createResource({
    title: "React Documentation",
    url: "https://react.dev",
    category: "Frontend",
    tags: ["React", "Documentation"],
    notes: "Official React documentation.",
    icon: "⚛️",
});
```

Updating a Resource:

```
await updateResource({
    resourceId: "RESOURCE_ID",
    resourceData: {
        title: "Updated Resource Title",
    },
});
```

Notice that update mutations accept an object containing both `resourceId` and `resourceData`. This makes the mutation arguments explicit and avoids positional-argument ambiguity.

## **6. Important verification before moving on**

There are two things I want to verify against your actual application before we consider this stage complete.

**First: the Resource presenter.** The hook expects the backend to return fields named `id`, `favorite`, `category`, `tags` and `visitCount`, consistent with the Resource model and presenter design.

**Second: the existing component contract.** The hook preserves the statistics and main operation names described by the former implementation, but I have not yet verified every property consumed by your Resource pages and components.

Please run the frontend and check that it compiles. Then share your current:

```
client/src/hooks/useResources.js
```

if it differs from the former implementation we discussed, along with the Resource page or component that consumes it.

That will let us verify compatibility before removing `client/src/lib/services/resourceService.js` or changing any existing component imports.