import { cn } from "@/lib/utils";

export default function FeatureGrid({ children, columns = 3, view = "grid", className, ...props }) {
  const columnLayouts = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",

    /** Fits as many columns as the container allows, so sidebars are accounted for */
    autoFill: "grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))]",

    autoFit: "grid-cols-[repeat(auto-fit,minmax(200px,1fr))]",

    autoStart: "grid-cols-[auto_1fr] items-start",
  };

  const gridCols = columnLayouts[columns] ?? columnLayouts[3];

  return (
    <div
      className={cn(
        view === "list"
          ? "flex flex-col gap-2"
          : ["grid gap-3 md:gap-5", columnLayouts[columns] ?? columnLayouts[3]],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
