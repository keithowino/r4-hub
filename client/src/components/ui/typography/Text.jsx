import { cn } from "@/lib/utils";

export function Text({
	children,
	className = "",
	size = "text-sm sm:text-base",
	...props
}) {
	return (
        <p
            className={cn(
                size,
                "text-muted-foreground leading-relaxed",
                className,
            )}
            {...props}
        >
            {children}
        </p>
    );
}
