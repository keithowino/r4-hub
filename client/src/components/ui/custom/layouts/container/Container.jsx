import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const Container = forwardRef(function Container({ children, className = "" }, ref) {
    return (
      <div ref={ref} className={cn("container mx-auto space-y-5", "px-6", "lg:px-10", className)}>
        {children}
      </div>
    );
});

export default Container;
