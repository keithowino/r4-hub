import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import logoMark from "@/assets/logo-mark.png";

/**
 * Dark mode. The icon's background is near-black, so on a very 
 * dark page it could blend in. The thin blue ring in the artwork 
 * helps, but if it looks lost, add ring-1 ring-border via logoClassName.
 * 
 * A light variant (optional). If you want a theme-specific mark, export 
 * a light version as PNG or SVG and swap with dark:hidden and hidden 
 * dark:block. Don't use the 32px .ico for this.
 */

const markVariants = cva("shrink-0 select-none rounded-full", {
    variants: {
        size: {
            sm: "size-5 sm:size-6",
            md: "size-7 sm:size-8",
            lg: "size-9 sm:size-10",
        },
    },
    defaultVariants: { size: "md" },
});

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
    showTitle = true,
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
            <img
                src={logoMark}
                alt={showTitle ? "" : "R4 Hub"}
                width={96}
                height={96}
                draggable={false}
                className={cn(markVariants({ size }), logoClassName)}
            />
            {showTitle && (
                <span
                    className={cn(
                        titleVariants({ size }),
                        brandTitleWrapperClassName,
                    )}
                >
                    R4{" "}
                    <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                        Hub
                    </span>
                </span>
            )}
        </div>
    );
};

export default Logo;
