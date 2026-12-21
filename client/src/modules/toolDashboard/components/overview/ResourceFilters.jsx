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
