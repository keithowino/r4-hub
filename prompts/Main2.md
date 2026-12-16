Okay now, here is the pipeline towards the resource card:

```text
~\client\src\hooks\useResources.js
```

```js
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
```

```text
~\client\src\modules\toolDashboard\pages\OverviewBoard.jsx
```

```jsx
import { useEffect, useRef, useState } from "react";
import useResources from "@/hooks/useResources";
import { MetaDataInsert, useIdentity } from "@/platform/index.js";
import { displayName } from "@/lib/utils";
import { trackSearch } from "@/lib/services/index.js";
import SearchBar from "@/components/ui/custom/SearchBar";
import { QuickAccess, ResourceFilters, ResourceGrid } from "../components/index.js";

/** Wait after the last keystroke before searching */
const SEARCH_DELAY = 300;
/** Extra wait for results to stay unchanged before tracking */
const TRACK_DELAY = 700;
const MIN_TRACKED_LENGTH = 3;

const matchesSearch = (resource, term) =>
  [resource.title, resource.url, resource.notes, resource.category, ...(resource.tags ?? [])].some(
    (value) => value?.toLowerCase().includes(term),
  );

const OverviewBoard = () => {
  const { user } = useIdentity();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("recent");
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  /** Remembers the last term sent to analytics */
  const lastTrackedTerm = useRef("");

  const {
    resources = [],
    isLoading,
    toggleFavorite,
    updateResource, // this was just added
    deleteResource,
    incrementVisit,
    refetch,
  } = useResources({ search: debouncedSearch });

  /** Debounce the API search */
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), SEARCH_DELAY);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  /** Track each settled search once, after its results have loaded */
  useEffect(() => {
    const term = debouncedSearch.trim().toLowerCase();

    if (term.length < MIN_TRACKED_LENGTH) {
      /** Lets the same term count again after the box is cleared */
      lastTrackedTerm.current = "";
      return;
    }

    /** Still typing, still loading, or already tracked */
    if (searchTerm !== debouncedSearch || isLoading || term === lastTrackedTerm.current) {
      return;
    }

    const timer = setTimeout(() => {
      const resultsCount = (Array.isArray(resources) ? resources : []).filter((resource) =>
        matchesSearch(resource, term),
      ).length;

      trackSearch(debouncedSearch.trim(), resultsCount);
      lastTrackedTerm.current = term;
    }, TRACK_DELAY);

    return () => clearTimeout(timer);
  }, [searchTerm, debouncedSearch, isLoading, resources]);

  /** Ensure resources is always an array before filtering */
  const safeResources = Array.isArray(resources) ? resources : [];

  /** Filter resources */
  const filteredResources = safeResources.filter((resource) => {
    if (selectedFilter === "All") return true;
    return resource.category === selectedFilter;
  });

  /** Sort resources */
  const sortedResources = [...filteredResources].sort((a, b) => {
    if (sortBy === "recent") {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }
    return (b.visitCount || 0) - (a.visitCount || 0);
  });

  return (
    <>
      <MetaDataInsert
        title="Dashboard"
        description={`Manage your developer resources, favorites, and categories. Welcome back${displayName(user, "Pioneer")}!`}
        noIndex={true} /** Dashboard is private */
      />

      <div className="max-w-full">
        {/* Search */}
        <div className="mb-8">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search resources, tools, docs..."
          />
        </div>

        {/* Quick Access */}
        <QuickAccess resources={sortedResources} onVisit={incrementVisit} />

        {/* Filters */}
        <ResourceFilters
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Resource Grid */}
        <ResourceGrid
          resources={sortedResources}
          onFavorite={toggleFavorite}
          onEdit={updateResource} // This was just added
          onDelete={deleteResource}
          onVisit={incrementVisit}
          viewMode={viewMode}
          isLoading={isLoading}
          isFiltered={Boolean(debouncedSearch) || selectedFilter !== "All"}
          onClearFilters={() => {
            setSearchTerm("");
            setDebouncedSearch("");
            setSelectedFilter("All");
          }}
        />
      </div>
    </>
  );
};

export default OverviewBoard;
```

```text
~\client\src\modules\toolDashboard\components\overview\ResourceGrid.jsx
```

```jsx
import React from "react";
import ResourceCard from "./ResourceCard";
import { SkeletonResourceCard } from "@/components/custom/layout";
import { FeatureGrid } from "@/components/ui/custom/layouts";
import { Button } from "@/components/ui/button";
import { useCommon } from "@/platform";
import { EmptyState } from "@/components/custom/layout/empty/EmptyState";
import { Bookmark, Plus, SearchX } from "lucide-react";

const ResourceGrid = ({
  resources = [],
  onFavorite,
  onEdit, // This was just added
  onDelete,
  onVisit,
  viewMode = "grid",
  isLoading = false,
  isFiltered = false,
  onClearFilters,
}) => {
  const { setIsAddResModalOpen } = useCommon();

  if (isLoading) {
    return (
      <FeatureGrid columns="autoFill" view={viewMode} aria-busy="true">
        {Array.from({ length: 6 }, (_, i) => (
          <SkeletonResourceCard key={`skeleton-${i}`} view={viewMode} />
        ))}
      </FeatureGrid>
    );
  }

  if (resources.length === 0) {
    const addButton = (
      <Button type="button" onClick={() => setIsAddResModalOpen(true)}>
        <Plus aria-hidden="true" />
        Add resource
      </Button>
    );

    return isFiltered ? (
      <EmptyState
        icon={SearchX}
        title="No matching resources"
        description="Try a different search term or category."
      >
        {onClearFilters && (
          <Button type="button" variant="outline" onClick={onClearFilters}>
            Clear filters
          </Button>
        )}
        {addButton}
      </EmptyState>
    ) : (
      <EmptyState
        icon={Bookmark}
        title="Your library is empty"
        description="Save your first tool, doc or link to see it here."
      >
        {addButton}
      </EmptyState>
    );
  }

  return (
    <FeatureGrid columns="autoFill" view={viewMode}>
      {resources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          onFavorite={onFavorite}
          onEdit={onEdit} // This was just added
          onDelete={onDelete}
          onVisit={onVisit}
          viewMode={viewMode}
        />
      ))}
    </FeatureGrid>
  );
};

export default ResourceGrid;
```

```text
~\client\src\modules\toolDashboard\components\overview\ResourceCard.jsx
```

```jsx
import { RIcon } from "@/components/custom/Icons";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import {
  trackFavoriteToggle,
  trackResourceDeleted,
  trackResourceVisit,
} from "@/lib/services/analyticsService.js";
import { motion, useReducedMotion } from "framer-motion";
import { Star, ExternalLink, Copy, Trash2, Eye, Edit2, Archive } from "lucide-react";
import { toast } from "react-toastify";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

/**
 * Category accents. Class names are written in full so Tailwind can find them.
 * chip: badges and tags. edge: card border on hover.
 */
const accent = {
  purple: {
    chip: "border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-300",
    edge: "hover:border-purple-500/50",
  },
  blue: {
    chip: "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    edge: "hover:border-blue-500/50",
  },
  pink: {
    chip: "border-pink-500/25 bg-pink-500/10 text-pink-700 dark:text-pink-300",
    edge: "hover:border-pink-500/50",
  },
  green: {
    chip: "border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-300",
    edge: "hover:border-green-500/50",
  },
  amber: {
    chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    edge: "hover:border-amber-500/50",
  },
  red: {
    chip: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300",
    edge: "hover:border-red-500/50",
  },
  teal: {
    chip: "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300",
    edge: "hover:border-teal-500/50",
  },
  indigo: {
    chip: "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    edge: "hover:border-indigo-500/50",
  },
  orange: {
    chip: "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300",
    edge: "hover:border-orange-500/50",
  },
  emerald: {
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    edge: "hover:border-emerald-500/50",
  },
  slate: {
    chip: "border-slate-500/25 bg-slate-500/10 text-slate-700 dark:text-slate-300",
    edge: "hover:border-slate-500/50",
  },
};

const CATEGORY_ACCENTS = {
  LLM: accent.purple,
  "AI Tools": accent.blue,
  "AI Agent": accent.pink,
  Backend: accent.green,
  Hosting: accent.blue,
  Frontend: accent.amber,
  Database: accent.red,
  Cloud: accent.teal,
  "Dev Platforms": accent.indigo,
  "Code Tools": accent.orange,
  Learning: accent.orange,
  Productivity: accent.emerald,
  Other: accent.slate,
};

const getAccent = (category) => CATEGORY_ACCENTS[category] ?? accent.slate;

const copyUrl = async (url) => {
  try {
    await navigator.clipboard.writeText(url);
    toast.success("URL copied!");
  } catch {
    toast.error("Couldn't copy the URL");
  }
};

const useResourceHandlers = ({ resource, onFavorite, onEdit, onDelete, onVisit }) => ({
  visit: () => {
    trackResourceVisit(resource.title, resource.category);
    onVisit?.(resource.id);
    window.open(resource.url, "_blank", "noopener,noreferrer");
  },
  favorite: () => {
    trackFavoriteToggle(resource.category, !resource.favorite);
    onFavorite?.(resource.id);
  },
  // Just added
  edit: () => {
    /**
     * GPT: Track this event as well and configure what else should 
     * be happen in this function.
     */
  },
  remove: () => {
    trackResourceDeleted(resource.category);
    onDelete?.(resource.id);
  },
});

const IconAction = ({ label, onClick, children, className }) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
        //   size="icon"
          aria-label={label}
          onClick={onClick}
          className={cn("text-muted-foreground", className)}
        >
          {children}
        </Button>
      }
    />
    <TooltipContent>
      <p>{label}</p>
    </TooltipContent>
  </Tooltip>
);

const FavoriteButton = ({ active, onClick }) => (
  <IconAction label={active ? "Remove from favorites" : "Add to favorites"} onClick={onClick}>
    <Star
      size={14}
      aria-hidden="true"
      className={
        active
          ? "fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400"
          : "fill-none"
      }
    />
  </IconAction>
);

/** First click arms the button, second click deletes */
const DeleteButton = ({ onConfirm }) => {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(timer);
  }, [armed]);

  if (armed) {
    return (
      <Button
        type="button"
        variant="destructive"
        size="sm"
        autoFocus
        onBlur={() => setArmed(false)}
        onClick={onConfirm}
      >
        Confirm
      </Button>
    );
  }

  return (
    <IconAction
      label="Delete"
      onClick={() => setArmed(true)}
      className="hover:bg-destructive/10 hover:text-destructive"
    >
      <Trash2 size={14} aria-hidden="true" />
    </IconAction>
  );
};

/**
 * Always visible on touch screens. With a mouse, revealed on hover or
 * keyboard focus.
 */
const revealOnHover =
  "transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100";

// const Actions = ({ resource, handlers, onEdit, onArchive, className }) => (
const Actions = ({ resource, handlers, onArchive, className }) => (
  <div className={cn("flex shrink-0 items-center justify-end gap-0.5", revealOnHover, className)}>
    <IconAction label="Open" onClick={handlers.visit}>
      <ExternalLink size={14} aria-hidden="true" />
    </IconAction>
    <IconAction label="Copy URL" onClick={() => copyUrl(resource.url)}>
      <Copy size={14} aria-hidden="true" />
    </IconAction>
    {/* {onEdit && (
      <IconAction label="Edit" onClick={() => onEdit(resource)}>
        <Edit2 size={14} aria-hidden="true" />
      </IconAction>
    )} */}
    <IconAction label="Edit" onClick={() => {
        /**
         * GPT: Now here is where your intervention is required.
         * What should happen once a user clicks on this button. 
         * 
         * I have a speculation but you can get the bigger picture 
         * and arrive at the most optimal approach. 
         */
    }}>
      <Edit2 size={14} aria-hidden="true" />
    </IconAction>
    {onArchive && (
      <IconAction label="Archive" onClick={() => onArchive(resource.id)}>
        <Archive size={14} aria-hidden="true" />
      </IconAction>
    )}
    <DeleteButton onConfirm={handlers.remove} />
  </div>
);

const Title = ({ title }) => (
  <Heading
    level={5}
    wrapText={false}
    className="my-0! min-w-0 truncate text-sm sm:text-base"
    title={title}
  >
    {title}
  </Heading>
);

const Chip = ({ className, children }) => (
  <span
    className={cn(
      "inline-block max-w-32 shrink-0 truncate rounded-full border px-2 py-0.5 text-[10px]",
      className,
    )}
  >
    {children}
  </span>
);

const Tags = ({ tags, chip, className }) => {
  if (!Array.isArray(tags) || tags.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {tags.slice(0, 3).map((tag) => (
        <Chip key={tag} className={cn("rounded-sm", chip)}>
          {tag}
        </Chip>
      ))}
    </div>
  );
};

const VisitCount = ({ count = 0, className }) => (
  <div className={cn("flex shrink-0 items-center gap-1 text-muted-foreground", className)}>
    <Eye size={12} aria-hidden="true" />
    <span className="text-[10px]">
      {count}
      <span className="sr-only"> visits</span>
    </span>
  </div>
);

const cardBase =
  "group w-full min-w-0 border border-border bg-card text-card-foreground shadow-sm transition-[border-color,box-shadow] hover:shadow-lg";

// const GridCard = ({ resource, handlers, onEdit, onArchive, motionProps }) => {
const GridCard = ({ resource, handlers, onArchive, motionProps }) => {
  const { chip, edge } = getAccent(resource.category);

  return (
    <motion.article
      {...motionProps}
      className={cn(cardBase, edge, "flex flex-col rounded-2xl p-4")}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <RIcon resource={resource} />
        <FavoriteButton active={resource.favorite} onClick={handlers.favorite} />
      </div>

      <Title title={resource.title} />
      <div className="mt-1.5 mb-3">
        <Chip className={chip}>{resource.category}</Chip>
      </div>

      {resource.notes && (
        <Text size="text-xs" className="mb-3 line-clamp-2">
          {resource.notes}
        </Text>
      )}

      <Tags tags={resource.tags} chip={chip} className="mb-3" />

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2">
        <VisitCount count={resource.visitCount} />
        {/* <Actions resource={resource} handlers={handlers} onEdit={onEdit} onArchive={onArchive} /> */}
        <Actions resource={resource} handlers={handlers} onArchive={onArchive} />
      </div>
    </motion.article>
  );
};

// const ListCard = ({ resource, handlers, onEdit, onArchive, motionProps }) => {
const ListCard = ({ resource, handlers, onArchive, motionProps }) => {
  const { chip, edge } = getAccent(resource.category);

  return (
    <motion.article
      {...motionProps}
      className={cn(
        cardBase,
        edge,
        "flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl px-4 py-3 sm:flex-nowrap",
      )}
    >
      <RIcon resource={resource} />

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-2">
          <Title title={resource.title} />
          <Chip className={chip}>{resource.category}</Chip>
        </div>
        <Text size="text-xs" className="truncate">
          {resource.url}
        </Text>
      </div>

      <Tags tags={resource.tags} chip={chip} className="hidden shrink-0 xl:flex" />
      <VisitCount count={resource.visitCount} className="hidden sm:flex" />

      {/* Wraps onto its own row on narrow screens */}
      <div className="flex w-full items-center justify-end gap-0.5 sm:w-auto">
        <FavoriteButton active={resource.favorite} onClick={handlers.favorite} />
        {/* <Actions resource={resource} handlers={handlers} onEdit={onEdit} onArchive={onArchive} /> */}
        <Actions resource={resource} handlers={handlers} onArchive={onArchive} />
      </div>
    </motion.article>
  );
};

const ResourceCard = ({
  resource,
  onFavorite,
  onDelete,
  onVisit,
  onEdit,
  onArchive,
  viewMode = "grid",
}) => {
  const reduceMotion = useReducedMotion();
  const handlers = useResourceHandlers({
    resource,
    onFavorite,
    onEdit, // This was just added
    onDelete,
    onVisit,
  });
  const isList = viewMode === "list";

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        whileHover: isList ? { x: 3 } : { y: -3 },
        transition: { duration: 0.15 },
      };

  const Card = isList ? ListCard : GridCard;

  return (
    <Card
      resource={resource}
      handlers={handlers}
    //   onEdit={onEdit} // This was just removed
      onArchive={onArchive}
      motionProps={motionProps}
    />
  );
};

export default ResourceCard;
```

as you can see, here we have the edit button:

```jsx
<IconAction label="Edit" onClick={() => {
}}>
    <Edit2 size={14} aria-hidden="true" />
</IconAction>
```

but it is not operation, Let's work on that.

As well here are the current state of the following:

```text
~\client\src\lib\services\analyticsService.js
```

```js
/**
 * Analytics Service - Google Analytics 4
 * Tracks user behavior, page views, and custom events
 */

// Check if GA is loaded
const isGALoaded = () => {
	return typeof window !== "undefined" && typeof window.gtag === "function";
};

/**
 * Track a page view
 * @param {string} url - The page URL
 * @param {string} title - The page title
 */
export const trackPageView = (url, title) => {
	if (!isGALoaded()) return;

	window.gtag("config", "G-M507DHQXRK", {
		page_path: url,
		page_title: title,
	});
};

/**
 * Track a custom event
 * @param {string} action - The event action (e.g., 'click', 'submit')
 * @param {string} category - The event category (e.g., 'resource', 'auth')
 * @param {string} label - The event label (e.g., 'add_resource', 'login')
 * @param {*} value - Optional numeric value
 */
export const trackEvent = (action, category, label, value) => {
	if (!isGALoaded()) return;

	window.gtag("event", action, {
		event_category: category,
		event_label: label,
		value: value,
	});
};

/**
 * Track user login
 */
export const trackLogin = (method = "email") => {
	trackEvent("login", "authentication", `login_${method}`);
};

/**
 * Track user registration
 */
export const trackRegistration = (method = "email") => {
	trackEvent("sign_up", "authentication", `register_${method}`);
};

/**
 * Track resource creation
 * @param {string} category - The resource category
 * @param {number} tagCount - Number of tags added
 */
export const trackResourceCreated = (category, tagCount = 0) => {
	trackEvent("create_resource", "resource", category, tagCount);
};

/**
 * Track resource deletion
 * @param {string} category - The resource category
 */
export const trackResourceDeleted = (category) => {
	trackEvent("delete_resource", "resource", category);
};

/**
 * Track resource favorite toggle
 * @param {string} category - The resource category
 * @param {boolean} isFavorite - Whether it was favorited or unfavorited
 */
export const trackFavoriteToggle = (category, isFavorite) => {
	const action = isFavorite ? "favorite_resource" : "unfavorite_resource";
	trackEvent(action, "resource", category);
};

/**
 * Track search query
 * @param {string} query - The search query
 * @param {number} results - Number of results found
 */
export const trackSearch = (query, results = 0) => {
	trackEvent("search", "search", query, results);
};

/**
 * Track resource visit
 * @param {string} title - The resource title
 * @param {string} category - The resource category
 */
export const trackResourceVisit = (title, category) => {
	trackEvent("visit_resource", "resource", `${category}: ${title}`);
};

/**
 * Track error
 * @param {string} errorType - Type of error
 * @param {string} errorMessage - Error message
 */
export const trackError = (errorType, errorMessage) => {
	trackEvent("error", "errors", errorType, errorMessage);
};

/**
 * Track performance metric
 * @param {string} metricName - Name of the metric
 * @param {number} value - Metric value in milliseconds
 */
export const trackPerformance = (metricName, value) => {
	trackEvent("performance", "performance", metricName, value);
};

/**
 * Initialize analytics with user ID (for user tracking)
 * @param {string} userId - The user's ID
 */
export const setUserId = (userId) => {
	if (!isGALoaded()) return;
	window.gtag("config", "G-M507DHQXRK", {
		user_id: userId,
	});
};
```

```text
~\client\src\modules\toolDashboard\layouts\ParentLayout.jsx
```

```jsx
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  AddResourceModal,
  ToolDashboardLeftPanel,
  ToolDashboardNavbar,
  ToolDashboardRightPanel,
  ToolDashboardRightPanelSheet,
} from "../components/index.js";
import useResources from "@/hooks/useResources.js";
import { useCommon } from "@/platform/index.js";

const ParentLayout = () => {
  const { isAddResModalOpen, setIsAddResModalOpen } = useCommon();
  // let isAddResModalOpen = true; // dummy variable
  const { createResource, resources = [], stats, updateResource } = useResources();

  /**
   * Only the right-panel sheet (< lg) needs local state; SidebarProvider
   * owns the left one
   */
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

  return (
    <SidebarProvider>
      <ToolDashboardLeftPanel resources={resources} />

      <SidebarInset>
        <ToolDashboardNavbar
          setIsSearchOpen={() => {}}
          onOpenRightPanel={() => setIsRightPanelOpen(true)}
        />
        <div className="flex flex-1 flex-col p-4 lg:p-6 xl:p-8">
          <Outlet />
        </div>
      </SidebarInset>

      <ToolDashboardRightPanel stats={stats} resources={resources} />
      <ToolDashboardRightPanelSheet
        open={isRightPanelOpen}
        onOpenChange={setIsRightPanelOpen}
        stats={stats}
        resources={resources}
      />

      <AddResourceModal
        isOpen={isAddResModalOpen}
        onClose={() => setIsAddResModalOpen(false)}
        onSave={createResource}
      />
    </SidebarProvider>
  );
};

export default ParentLayout;
```

```text
~\client\src\modules\toolDashboard\components\modals\AddResourceModal.jsx
```

```jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Link, Tag, FileText, Loader, Globe, FolderOpen, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { trackResourceCreated } from "@/lib/services";
import { useCommon } from "@/platform";
import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import { Button } from "@/components/ui/button";
import { useForm } from "@tanstack/react-form";
import { createResourceRequestSchema } from "../../validators/index.js";
import { cn, getErrorMessage } from "@/lib/utils.js";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field.jsx";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import ResourceTextField from "./ResourceTextField.jsx";
import { resourceService } from "@/modules/resources/index.js";
import ResourceEmojiPickerField from "./ResourceEmojiPickerField.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.jsx";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.jsx";
import { FeatureGrid } from "@/components/ui/custom/layouts/index.js";
import { Textarea } from "@/components/ui/textarea.jsx";
import FormError from "@/components/ui/custom/FormError.jsx";

/**
 * GPT's recommendation: Keep Cancel as onClick={onClose} for now. Once we implement 
 * proper form initialization and reset behavior for both creation and editing, we 
 * can decide whether calling form.reset() is necessary. I'll have to confirm what 
 * it meant by form initialization.
 * 
 * -------------------------------------------------------------
 * Next implementation step
 * -------------------------------------------------------------
 * The modal currently supports editingResource, but its TanStack 
 * Form initialization only defines empty defaults.
 * 
 * We should implement this carefully so that:
 *  - Creating a resource starts with the default values.
 *  - Editing a resource starts with its existing values.
 *  - Closing and reopening the modal does not retain stale form values.
 *  - Switching between different resources to edit loads the correct data
 */

const AddResourceModal = ({ isOpen, onClose, onSave, editingResource = null }) => {
  const { categories, categoryColors } = useCommon();
  const [isFetchingTitle, setIsFetchingTitle] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  /**
   * ----------------------------------------------------------
   * * Important consideration: concurrent requests
   * ----------------------------------------------------------
   *
   * There is one subtle issue worth addressing before we consider.
   *  - Your URL field uses:
   *
   * ```js
   * onChangeDebounceMs: 700,
   * ```
   *
   * Suppose the user enters URL A, then quickly changes it to URL B.
   * Both metadata requests could run concurrently. Your existing
   * URL comparison prevents the response for A from overwriting B's title.
   * However, there is a separate loading-state issue: request A might
   * finish while request B is still running, causing the loader to
   * disappear prematurely.
   *
   * We can address this with a request identifier in a subsequent
   * refinement if necessary. I would avoid adding unnecessary
   * complexity before verifying the basic integration.
   */

  /**
   * -----------------------------------------------------------
   * Auto-fetch title from URL
   * -----------------------------------------------------------
   *
   * Retrieves page metadata through our authenticated backend
   * instead of relying on an external browser-side CORS proxy.
   */
  const fetchPageTitle = async (url) => {
    try {
      const metadata = await resourceService.getResourceMetadata(url);

      if (metadata?.title?.trim()) {
        return metadata.title.trim();
      }

      /**
       * Fallback: derive a readable title from the URL hostname
       * when the backend cannot extract a page title.
       */
      const domain = new URL(url).hostname;

      return domain
        .replace(/^www\./, "")
        .split(".")[0]
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    } catch (error) {
      console.error("Failed to fetch page title:", error);
      return "";
    }
  };

  const handleUrlChange = async (url) => {
    if (!url.trim()) return;

    // Do not overwrite a title entered manually.
    if (form.getFieldValue("title").trim()) return;

    let parsedUrl;

    try {
      parsedUrl = new URL(url);
    } catch {
      return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) return;

    setIsFetchingTitle(true);

    try {
      const fetchedTitle = await fetchPageTitle(url);

      if (!fetchedTitle) return;

      /**
       * Ensure the response still belongs to the current URL.
       */
      if (form.getFieldValue("url") !== url) return;

      /**
       * Ensure the user has not manually entered a title
       * while the metadata request was running.
       */
      if (form.getFieldValue("title").trim()) return;

      form.setFieldValue("title", fetchedTitle);

      toast.success("Title auto-fetched! ✨");
    } catch (error) {
      console.error("Failed to fetch title:", error);
    } finally {
      setIsFetchingTitle(false);
    }
  };

  const form = useForm({
    defaultValues: {
      url: "",
      title: "",
      icon: "🔗",
      category: "Other",
      tags: "",
      notes: "",
    },

    validators: {
      onSubmit: createResourceRequestSchema,
      onChange: createResourceRequestSchema,
      onBlur: createResourceRequestSchema,
    },

    onSubmit: async ({ value }) => {
      setSubmitError(null);

      try {
        const tagsArray = value.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag);

        /**
         * Send emoji as icon
         * The backend will generate favicon URL from the domain
         */
        const resourceData = {
          title: value.title.trim(),
          url: value.url.trim(),
          category: value.category,
          tags: tagsArray,
          notes: value.notes.trim(),
          icon: value.icon || "🔗",
        };

        await onSave(resourceData);
        trackResourceCreated(resourceData.category, resourceData.tags.length);
        onClose();
      } catch (error) {
        console.error("Error saving resource:", error);
        setSubmitError(getErrorMessage(error));
        toast.error(error.message || "Failed to save resource");
      }
    },
  });

  // // Reset form when modal opens/closes
  // useEffect(() => {
  // 	if (isOpen && editingResource) {
  // 		setFormData({
  // 			title: editingResource.title || "",
  // 			url: editingResource.url || "",
  // 			category: editingResource.category || "AI Tools",
  // 			tags: editingResource.tags?.join(", ") || "",
  // 			notes: editingResource.notes || "",
  // 			icon: editingResource.icon || "🔗",
  // 		});
  // 	} else if (isOpen && !editingResource) {
  // 		setFormData({
  // 			title: "",
  // 			url: "",
  // 			category: "AI Tools",
  // 			tags: "",
  // 			notes: "",
  // 			icon: "🔗",
  // 		});
  // 	}
  // }, [isOpen, editingResource]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.3 }}
          //   className="relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden max-h-[90vh]"
          className="relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
        >
          <Card>
            <CardHeader className="flex items-center">
              <div className="p-2 rounded-lg bg-linear-to-br from-blue-500/20 to-purple-500/20">
                <Sparkles size={20} className="text-blue-400" />
              </div>
              <div className="ml-3">
                <CardTitle className="text-xl">
                  {editingResource ? "Edit Resource" : "Add New Resource"}
                </CardTitle>
                <CardDescription>
                  {editingResource
                    ? "Update your resource details"
                    : "Add a new resource to your collection"}
                </CardDescription>
              </div>
              <CardAction className="ml-auto">
                <Button onClick={onClose}>
                  <X size={20} />
                </Button>
              </CardAction>
            </CardHeader>

            <CardContent>
              <form
                id="create-resource-form"
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  form.handleSubmit();
                }}
              >
                <FieldGroup>
                  <ResourceTextField
                    fieldName="url"
                    form={form}
                    icon={Link}
                    label="URL"
                    placeholder="https://example.com"
                    required
                    description="💡 Title will be auto-fetched from the URL"
                    type="url"
                    listeners={{
                      onChangeDebounceMs: 700,

                      onChange: ({ value }) => {
                        handleUrlChange(value);
                      },
                    }}
                    loader={isFetchingTitle}
                  />

                  <ResourceTextField
                    fieldName="title"
                    form={form}
                    icon={FileText}
                    label="Title"
                    placeholder="e.g., ChatGPT, GitHub, MangoDB"
                    required
                    minLength={1}
                    maxLength={100}
                  />

                  <FeatureGrid columns={2}>
                    <ResourceEmojiPickerField form={form} />

                    <form.Field
                      name="category"
                      children={(field) => {
                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor="resource-category">
                              Category{" "}
                              <Tooltip>
                                <TooltipTrigger
                                  render={<span className="text-destructive">*</span>}
                                />
                                <TooltipContent>
                                  <p>Required input</p>
                                </TooltipContent>
                              </Tooltip>
                            </FieldLabel>

                            <Select
                              value={field.state.value}
                              /**
                               * `onValueChange` is deliberately used here rather
                               * than `onChange`.
                               *
                               * `ResourceTextField` uses a regular input component.
                               * Its `onChange` handler receives a DOM event, which is why
                               * the `eventOrValue` conversion is necessary there.
                               *
                               * A shadcn Select is different. Its `onValueChange` callback
                               * provides the selected value directly.
                               */
                              onValueChange={(value) => {
                                field.handleChange(value);
                              }}
                              onOpenChange={(open) => {
                                if (!open) {
                                  field.handleBlur();
                                }
                              }}
                            >
                              <SelectTrigger id="resource-category" aria-invalid={isInvalid}>
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>

                              <SelectContent>
                                <SelectGroup>
                                  {categories.map((item) => (
                                    <SelectItem key={item} value={item}>
                                      {item}
                                    </SelectItem>
                                  ))}
                                </SelectGroup>
                              </SelectContent>
                            </Select>

                            {isInvalid && (
                              <FieldError
                                id="resource-category-error"
                                errors={field.state.meta.errors}
                              />
                            )}
                          </Field>
                        );
                      }}
                    />
                  </FeatureGrid>

                  <ResourceTextField
                    fieldName="tags"
                    form={form}
                    icon={Tag}
                    label="Tags"
                    placeholder="AI, LLM, API, Database, Cloud"
                    required
                    description="Separate tags with commas"
                    minLength={1}
                  />

                  <ResourceTextField
                    as={Textarea}
                    fieldName="notes"
                    form={form}
                    label="Notes"
                    placeholder="Brief description of the resource..."
                    maxLength={500}
                  />

                  {submitError && <FormError clearError={setSubmitError}>{submitError}</FormError>}
                </FieldGroup>
              </form>
            </CardContent>
            <CardFooter>
              <Field orientation="horizontal">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>

                <form.Subscribe
                  selector={(state) => ({
                    isSubmitting: state.isSubmitting,
                    canSubmit: state.canSubmit,
                  })}
                >
                  {/** Subscription to isValid separately is not needed unless i intend to use it for another purpose. */}
                  {({ isSubmitting, canSubmit }) => (
                    <Button
                      type="submit"
                      /** associates the button with your the form, even though the button is outside the <form> element. */
                      form="create-resource-form"
                      disabled={isSubmitting || !canSubmit}
                    >
                      {isSubmitting
                        ? editingResource
                          ? "Updating..."
                          : "Saving..."
                        : editingResource
                          ? "Update Resource"
                          : "Save Resource"}
                    </Button>
                  )}
                </form.Subscribe>
              </Field>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddResourceModal;
```