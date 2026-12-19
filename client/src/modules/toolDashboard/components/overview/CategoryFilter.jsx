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

/**
 * One component replaces both pill implementations. collapse shows pinned pills 
 * plus a "More" menu (Overview). Without it, every category shows (Categories page). 
 * value={null} means "All", which fixes the "All" string vs. null mismatch between 
 * the two pages.
 */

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
              <DropdownMenuItem key={category.name} onClick={() => onChange(category.name)}>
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
