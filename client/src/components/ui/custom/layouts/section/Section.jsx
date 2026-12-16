import { cn } from "@/lib/utils";
import { forwardRef } from "react";

// relative z-1 mx-auto flex max-w-3xl flex-col items-center px-4 pb-14 pt-12 text-center sm:px-6 sm:pt-20
// relative z-1 mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20
// relative z-1 px-4 pb-14 text-center sm:px-6 sm:pb-20
// relative z-1 mx-auto max-w-2xl px-4 pb-14 sm:px-6 sm:pb-20

// relative

const Section = forwardRef(function Section({ children, className = "" }, ref) {
    return (
      <section ref={ref} className={cn("relative space-y-5 items-center text-center", className)}>
        {children}
      </section>
    );
});

export default Section;
