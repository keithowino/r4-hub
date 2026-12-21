import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { resourceService } from "@/modules/resources/index.js";
import { resourceKeys } from "./resourceKeys.js";

/**
 * Since every mutation response is the updated resource, nothing
 * needs a refetch. Merging only the fields a mutation owns keeps
 * concurrent actions from overwriting each other. For example, a
 * visit response can't revert a favorite that is still in flight.
 */

/** Applies `change` to the cached list. Does nothing if it isn't cached. */
const patchList = (queryClient, change) =>
  queryClient.setQueryData(resourceKeys.list(), (list) =>
    Array.isArray(list) ? change(list) : list,
  );

/** Cancels an in-flight list fetch first, since its older result would overwrite the change */
const patchListSafely = async (queryClient, change) => {
  await queryClient.cancelQueries({ queryKey: resourceKeys.list() });
  patchList(queryClient, change);
};

const mergeFields = (id, fields) => (list) =>
  list.map((resource) => (resource.id === id ? { ...resource, ...fields } : resource));

/**
 * Resource mutations. Every success patches the shared list in place, so the
 * grid, Quick Access, sidebar and stats update together without a refetch.
 *
 * - create / update return promises: the modal shows the error inline,
 *   so these do not toast on failure.
 * - delete / favorite / visit are fire-and-forget, with no unhandled
 *   rejections. Delete and favorite toast on failure. Visit stays silent,
 *   because the link still opens.
 */
const useResourceActions = () => {
  const queryClient = useQueryClient();

  /**
  |--------------------------------------------------
  | Mutations
  |--------------------------------------------------
  */

  /**
   * Create a Resource.
   */
  const create = useMutation({
    mutationFn: (resourceData) => resourceService.createResource(resourceData),

    onSuccess: async (created) => {
      await patchListSafely(queryClient, (list) => [created, ...list]);
      toast.success("Resource created successfully.");
    },
  });

  /**
   * Update a Resource.
   */
  const update = useMutation({
    mutationFn: ({ resourceId, resourceData }) =>
      resourceService.updateResource(resourceId, resourceData),

    onSuccess: async (updated) => {
      await patchListSafely(queryClient, (list) =>
        list.map((resource) => (resource.id === updated.id ? updated : resource)),
      );
      toast.success("Resource updated successfully.");
    },
  });

  /**
   * Delete a Resource.
   */
  const remove = useMutation({
    mutationFn: (resourceId) => resourceService.deleteResource(resourceId),

    onSuccess: async (_result, resourceId) => {
      await patchListSafely(queryClient, (list) =>
        list.filter((resource) => resource.id !== resourceId),
      );
      toast.success("Resource deleted successfully.");
    },

    onError: (error) => toast.error(error.message || "Failed to delete resource."),
  });

  /**
   * Toggle a Resource's favorite status.
   *
   * Optimistic: the star flips immediately, and rolls back only this item on failure
   */
  const favorite = useMutation({
    mutationFn: (resourceId) => resourceService.toggleFavorite(resourceId),

    onMutate: async (resourceId) => {
      await queryClient.cancelQueries({ queryKey: resourceKeys.list() });
      const current = queryClient
        .getQueryData(resourceKeys.list())
        ?.find((resource) => resource.id === resourceId);

      patchList(queryClient, mergeFields(resourceId, { favorite: !current?.favorite }));
      return { wasFavorite: Boolean(current?.favorite) };
    },

    onSuccess: (updated) =>
      patchList(
        queryClient,
        mergeFields(updated.id, { favorite: updated.favorite, updatedAt: updated.updatedAt }),
      ),

    onError: (error, resourceId, context) => {
      if (context) {
        patchList(queryClient, mergeFields(resourceId, { favorite: context.wasFavorite }));
      }
      toast.error(error.message || "Failed to update favorite status.");
    },
  });

  /**
   * Record a Resource visit.
   *
   * A failed visit ping is not worth interrupting the user for
   */
  const visit = useMutation({
    mutationFn: (resourceId) => resourceService.incrementVisit(resourceId),

    onSuccess: (updated) =>
      patchList(
        queryClient,
        mergeFields(updated.id, {
          visitCount: updated.visitCount,
          lastVisited: updated.lastVisited,
        }),
      ),
  });

  /**
   * Cloud remodeled this file and in it's version the update of 
   * the commented out function bellow and it itself were not 
   * present, partly could be because archive is deliberately not 
   * ported yet.
   * 
   * It's previous version had this comment:
   * 
   * This function was not in the previous state of this function
   * which means it's UI is not present either, let's not forget
   * to work on that part when it comes to it. Human is to error
   * indeed, because it's implementation was present in the backend
   * even before we begun the update but it seems i forgot to add
   * it here when i was scripting this file. I appreciate you GPT
   * for flagging that discrepancy.
   */
  // const archiveMutation = useMutation({
  //   mutationFn: resourceService.archiveResource,

  //   onSuccess: async () => {
  //     await invalidateResources();
  //     toast.success("Resource archived successfully.");
  //   },

  //   onError: (error) => {
  //     toast.error(error.message || "Failed to archive resource.");
  //   },
  // });

  return {
    createResource: create.mutateAsync,
    updateResource: update.mutateAsync,
    deleteResource: (resourceId) => remove.mutate(resourceId),
    toggleFavorite: (resourceId) => favorite.mutate(resourceId),
    incrementVisit: (resourceId) => visit.mutate(resourceId),
  };
};

export default useResourceActions;
