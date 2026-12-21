import React from "react";
import ResourceCard from "./ResourceCard";
import { SkeletonResourceCard } from "@/components/custom/layout";
import { FeatureGrid } from "@/components/ui/custom/layouts";
import { Button } from "@/components/ui/button";
import { useCommon } from "@/platform";
import { EmptyState } from "@/components/custom/layout/empty/EmptyState";
import { Bookmark, Heart, Plus, SearchX, Tags, TriangleAlert } from "lucide-react";

const ResourceGrid = ({
  caller,
  resources = [],
  onFavorite,
  onEdit,
  onDelete,
  onVisit,
  viewMode = "grid",
  isLoading = false,
  isError = false,
  onRetry,
  isFiltered = false,
  onClearFilters,
}) => {
  const { setIsAddResModalOpen } = useCommon();

  let emptyStateContents;

  switch (caller) {
    case "MY_FAVORITES":
      emptyStateContents = {
        icon: Heart,
        title: "No favorites yet",
        description: "Star resources to add them to your favorites.",
      };
      break;

    case "AVAILABLE_CATEGORIES":
      emptyStateContents = {
        icon: Tags,
        title: "No resources in this category",
        description: "Add resources to this category to see them here.",
      };
      break;

    default:
      emptyStateContents = {
        icon: Bookmark,
        title: "Your library is empty",
        description: "Save your first tool, doc or link to see it here.",
      };
      break;
  }

  if (isLoading) {
    return (
      <FeatureGrid columns="autoFill" view={viewMode} aria-busy="true">
        {Array.from({ length: 6 }, (_, i) => (
          <SkeletonResourceCard key={`skeleton-${i}`} view={viewMode} />
        ))}
      </FeatureGrid>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="Couldn't load your resources"
        description="Check your connection and try again."
      >
        {onRetry && (
          <Button type="button" variant="outline" onClick={() => onRetry()}>
            Try again
          </Button>
        )}
      </EmptyState>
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
        icon={emptyStateContents.icon}
        title={emptyStateContents.title}
        description={emptyStateContents.description}
      >
        {/* For now */}
        {!caller && addButton}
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
          onEdit={onEdit}
          onDelete={onDelete}
          onVisit={onVisit}
          viewMode={viewMode}
        />
      ))}
    </FeatureGrid>
  );
};

export default ResourceGrid;
