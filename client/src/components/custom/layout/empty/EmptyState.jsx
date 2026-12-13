import { Inbox } from "lucide-react";
import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import { cn } from "@/lib/utils";

/**
 * App-wide empty state.
 *
 * icon        - any lucide icon component
 * title       - short statement of what is empty
 * description - what the user can do next
 * children    - action buttons
 */
export const EmptyState = ({
    icon: Icon = Inbox,
    title,
    description,
    children,
    className,
}) => {
    return (
        <div
            role="status"
            className={cn(
                "flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-foreground/10 px-6 py-12 text-center",
                className,
            )}
        >
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-chart-1">
                <Icon size={24} aria-hidden="true" />
            </div>

            <Heading level={3} className="my-0! text-foreground">
                {title}
            </Heading>

            {description && (
                <Text className="max-w-sm">
                    {description}
                </Text>
            )}

            {children && (
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {children}
                </div>
            )}
        </div>
    );
};
