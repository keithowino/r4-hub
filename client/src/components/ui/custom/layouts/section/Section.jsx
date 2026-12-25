import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const Section = forwardRef(function Section({ children, className = "" }, ref) {
    return (
      <section ref={ref} className={cn("relative space-y-5 items-center text-center", className)}>
        {children}
      </section>
    );
});

export default Section;
