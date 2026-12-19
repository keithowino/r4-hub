import { Clock, LayoutGrid, List, MoreHorizontal, TrendingUp } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCommon } from "@/platform";
import { cn } from "@/lib/utils";
import CategoryFilter from "./CategoryFilter.jsx";

// // rm
// /** Selected / unselected looks for the category pills */
// const pillActive =
//   "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary dark:text-chart-1 dark:hover:bg-primary/20 dark:hover:text-chart-1";
// const pillIdle = "text-muted-foreground hover:text-foreground";

const viewOptions = [
  { value: "grid", label: "Grid view", Icon: LayoutGrid },
  { value: "list", label: "List view", Icon: List },
];

// // rm
// const ResourceFilters = ({
//     selectedFilter,
//     onFilterChange,
//     viewMode,
//     onViewModeChange,
//     sortBy,
//     onSortChange,
// }) => {

const ResourceFilters = ({
  category,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
}) => {
  // // rm
  // const { resourceFilters = [], categories = [] } = useCommon();

  // // rm
  // /** "More" is a menu trigger, not a category */
  // const pills = resourceFilters.filter((filter) => filter !== "More");
  // const overflow = categories.filter((category) => !pills.includes(category));
  // const isOverflowSelected = overflow.includes(selectedFilter);
  const isRecent = sortBy === "recent";
  const SortIcon = isRecent ? Clock : TrendingUp;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <CategoryFilter collapse value={category} onChange={onCategoryChange} />
      {/* rm */}
      {/* <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1">
        {pills.map((filter) => (
          <Button
            key={filter}
            type="button"
            variant="ghost"
            size="sm"
            aria-pressed={selectedFilter === filter}
            onClick={() => onFilterChange(filter)}
            className={selectedFilter === filter ? pillActive : pillIdle}
          >
            {filter}
          </Button>
        ))}

        {overflow.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  size: "sm",
                }),
                isOverflowSelected ? pillActive : pillIdle,
              )}
            >
              {isOverflowSelected ? selectedFilter : "More"}
              <MoreHorizontal size={14} aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-40">
              {overflow.map((category) => (
                <DropdownMenuItem key={category} onClick={() => onFilterChange(category)}>
                  {category}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div> */}

      {/* rm */}
      {/* <div className="flex items-center gap-2">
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
      </div> */}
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
