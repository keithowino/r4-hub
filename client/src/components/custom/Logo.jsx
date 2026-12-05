import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const markVariants = cva(
    "grid shrink-0 select-none place-items-center rounded-lg bg-linear-to-br from-blue-500 to-purple-600 font-bold leading-none tracking-tight text-white",
    {
        variants: {
            size: {
                sm: "size-5 rounded-md text-[8px] sm:size-6 sm:text-[9px]",
                md: "size-7 text-[10px] sm:size-8 sm:text-xs",
                lg: "size-9 text-xs sm:size-10 sm:text-sm",
            },
        },
        defaultVariants: { size: "md" },
    },
);

const titleVariants = cva("whitespace-nowrap font-bold text-foreground", {
    variants: {
        size: {
            sm: "text-sm",
            md: "text-lg sm:text-xl",
            lg: "text-xl sm:text-2xl",
        },
    },
    defaultVariants: { size: "md" },
});

const gapVariants = cva("", {
    variants: {
        size: { sm: "gap-1.5", md: "gap-2", lg: "gap-2.5" },
    },
    defaultVariants: { size: "md" },
});

const Logo = ({
    size = "md",
    wrapperClassName,
    logoClassName,
    brandTitleWrapperClassName,
}) => {
    return (
        <div
            className={cn(
                "flex min-w-0 items-center",
                gapVariants({ size }),
                wrapperClassName,
            )}
        >
            <div className={cn(markVariants({ size }), logoClassName)}>R4</div>
            <span
                className={cn(
                    titleVariants({ size }),
                    brandTitleWrapperClassName,
                )}
            >
                R4{" "}
                <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                    Hub
                </span>
            </span>
        </div>
    );
};

export default Logo;
