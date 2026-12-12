import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { resourceService } from "@/modules/index.js";

/** Shared query key for Resource queries. */
const RESOURCE_QUERY_KEY = ["resources"];

/** Default query configuration. */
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

    /**
    |--------------------------------------------------
    | Queries
    |--------------------------------------------------
    */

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

    /**
    |--------------------------------------------------
    | Cache invalidation
    |--------------------------------------------------
    */

    /**
     * Invalidate all Resource queries.
     *
     * This includes filtered Resource queries because
     * they share the RESOURCE_QUERY_KEY prefix.
     *
     * --------------------------------------------------
     * Explanation
     * --------------------------------------------------
     * After a successful mutation, we call it Because 
     * `RESOURCE_QUERY_KEY` is `["resources"]`, this 
     * invalidates all queries whose keys begin with that 
     * prefix, including filtered queries.
     * 
     * For example, after updating a Resource:
     * 
     * 1. The backend persists the update.
     * 2. The mutation succeeds.
     * 3. Resource queries are invalidated.
     * 4. Active matching queries are refetched.
     * 5. Components receive the updated query data.
     * 
     * We are deliberately using invalidation rather than 
     * optimistic updates at this stage. It keeps synchronization 
     * straightforward while the new API integration is being 
     * established.
     */
    const invalidateResources = async () => {
        await queryClient.invalidateQueries({
            queryKey: RESOURCE_QUERY_KEY,
        });
    };

    /**
    |--------------------------------------------------
    | Mutations
    |--------------------------------------------------
    */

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
     *
     * This function was not in the previous state of this function
     * which means it's UI is not present either, let's not forget
     * to work on that part when it comes to it. Human is to error
     * indeed, because it's implementation was present in the backend
     * even before we begun the update but it seems i forgot to add
     * it here when i was scripting this file. I appreciate you GPT
     * for flagging that discrepancy.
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

    /**
    |--------------------------------------------------
    | Resource statistics
    |--------------------------------------------------
    */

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
            resources.flatMap((resource) => resource.tags || []),
        );

        return {
            total: resources.length,

            favorites: resources.filter((resource) => resource.favorite).length,

            categories,

            tags: tags.size,

            totalVisits: resources.reduce(
                (total, resource) => total + (resource.visitCount || 0),
                0,
            ),
        };
    }, [resources]);

    /**
    |--------------------------------------------------
    | Hook interface
    |--------------------------------------------------
    */

    return {
        /** Query data */
        resources,
        stats,

        /** Query states */
        isLoading,
        isFetching,
        isError,
        error,
        refetch,

        /** Mutation operations */
        createResource: createMutation.mutateAsync,
        updateResource: updateMutation.mutateAsync,
        deleteResource: deleteMutation.mutateAsync,
        toggleFavorite: favoriteMutation.mutateAsync,
        incrementVisit: visitMutation.mutateAsync,
        archiveResource: archiveMutation.mutateAsync,

        /** Mutation states */
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        isTogglingFavorite: favoriteMutation.isPending,
        isRecordingVisit: visitMutation.isPending,
        isArchiving: archiveMutation.isPending,

        /** Combined mutation state */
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
