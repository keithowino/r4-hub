import React from "react";
import ResourceCard from "./ResourceCard";
import { SkeletonResourceCard } from "@/components/custom/layout";
import { FeatureGrid } from "@/components/ui/custom/layouts";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/custom/layout/empty/EmptyState";
import { Bookmark, Plus, SearchX, Tags, TriangleAlert } from "lucide-react";
import { useResourceEditor } from "../../editor/index.js";
import { useResourceActions } from "@/hooks/resources/index.js";

/**
 * @typedef {object} EmptyStateConfig
 * @property {React.ElementType} icon
 * @property {string} title
 * @property {string} description
 * @property {boolean} [offerAdd]  Show an "Add resource" button
 */

/** @type {EmptyStateConfig} */
const LIBRARY_EMPTY = {
  icon: Bookmark,
  title: "Your library is empty",
  description: "Save your first tool, doc or link to see it here.",
  offerAdd: true,
};

const ResourceGrid = ({
  resources = [],
  viewMode = "grid",
  isLoading = false,
  isError = false,
  onRetry,
  isFiltered = false,
  onClearFilters,
  emptyState = LIBRARY_EMPTY,
}) => {
  const { toggleFavorite, deleteResource, incrementVisit } = useResourceActions();
  const { openCreate, openEdit } = useResourceEditor();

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
    const addButton = emptyState.offerAdd && (
      <Button type="button" onClick={() => openCreate()}>
        <Plus aria-hidden="true" />
        Add resource
      </Button>
    );

    if (isFiltered) {
      return (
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
      );
    }

    return (
      <EmptyState
        icon={emptyState.icon}
        title={emptyState.title}
        description={emptyState.description}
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
          onFavorite={toggleFavorite}
          onEdit={openEdit}
          onDelete={deleteResource}
          onVisit={incrementVisit}
          viewMode={viewMode}
        />
      ))}
    </FeatureGrid>
  );
};

export default ResourceGrid;
