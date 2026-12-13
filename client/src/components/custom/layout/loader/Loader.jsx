import { Text } from "@/components/ui/typography/Text";
import { Loader2 } from "lucide-react";
import Logo from "@/components/custom/Logo";
import { MetaDataInsert } from "@/platform/index.js";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const DEFAULT_MESSAGE = "Loading...";
const bone = "bg-foreground/10 motion-reduce:animate-none";

export const PageLoader = ({ msg, size = "md", addSEO }) => {
    return (
        <>
            {addSEO && (
                <MetaDataInsert title={addSEO.title || DEFAULT_MESSAGE} />
            )}

            <div className="relative isolate flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-background px-4">
                <div
                    aria-hidden="true"
                    className="bg-grid absolute inset-0 -z-10"
                />
                <div
                    aria-hidden="true"
                    className="bg-glow absolute top-1/2 left-1/2 -z-10 size-128 -translate-x-1/2 -translate-y-1/2"
                />

                <Logo size={size} />

                <div
                    role="status"
                    className="glass flex items-center gap-2 rounded-full px-4 py-2"
                >
                    <Loader2
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 animate-spin text-primary"
                    />
                    <Text className="my-0! text-muted-foreground">
                        {msg || DEFAULT_MESSAGE}
                    </Text>
                </div>
            </div>
        </>
    );
};

export const SkeletonResourceCard = ({ view = "grid" }) => {
    const isList = view === "list";

    return (
        <div
            aria-hidden="true"
            className={cn(
                "glass flex w-full gap-4 rounded-xl p-4",
                isList ? "flex-row items-center" : "flex-col",
            )}
        >
            <Skeleton className={cn(bone, "size-10 shrink-0 rounded-none")} />

            {/* flex-1 gives the percentage-width bars a width to measure against */}
            <div
                className={cn(
                    "flex min-w-0 flex-col gap-2",
                    isList ? "flex-1" : "w-full",
                )}
            >
                <Skeleton className={cn(bone, "h-4 w-2/3")} />
                <Skeleton className={cn(bone, "h-4 w-1/2")} />
            </div>
        </div>
    );
};
