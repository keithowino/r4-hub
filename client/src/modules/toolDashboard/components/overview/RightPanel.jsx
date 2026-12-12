import { ActivityIcon, CheckCircleIcon } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
} from "@/components/ui/sidebar";
import { useCommon } from "@/platform";

const StatCard = ({ value, label, valueClassName = "" }) => (
    <div className="rounded-xl border border-border bg-muted/50 p-4 text-center">
        <div className={`text-2xl font-bold ${valueClassName}`}>{value}</div>
        <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
);

const PanelBody = ({ stats, resources }) => {
    const { systemStatus, getCatColor } = useCommon();
    const mostVisited = [...resources]
        .sort((a, b) => (b.visitCount || 0) - (a.visitCount || 0))
        .slice(0, 5);

    return (
        <>
            <SidebarGroup>
                <SidebarGroupLabel>Summary</SidebarGroupLabel>
                <div className="grid grid-cols-2 gap-3 px-2">
                    <StatCard value={stats.total} label="Resources" />
                    <StatCard
                        value={stats.favorites}
                        label="Favorites"
                        valueClassName="text-amber-500"
                    />
                    {/**
                     * After the `~\client\src\hooks\useResources.js` update, the commented
                     * out <StatCard /> element below is producing an error. GPT, when we
                     * arrive at reviewing or updating the <RightPanel /> component, this
                     * should be addressed. Previously the <StatCard /> element was expecting
                     * a number from stats.categories now it returns an object like {"LLM": 2}. 
                     * You will have to share your reasoning behind that update approach.
                     */}
                    {/* <StatCard value={stats.categories} label="Categories" /> */}
                    <StatCard value={stats.tags} label="Tags" />
                </div>
            </SidebarGroup>

            {mostVisited.length > 0 && (
                <SidebarGroup>
                    <SidebarGroupLabel>Most Visited</SidebarGroupLabel>
                    <div className="px-2">
                        {mostVisited.map((resource, i) => (
                            <div
                                key={resource.id ?? i}
                                className="flex items-center gap-3 border-b border-border py-3 last:border-none"
                            >
                                <div
                                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br text-xs font-bold text-white ${getCatColor(resource.category)}`}
                                >
                                    {resource.title?.slice(0, 2).toUpperCase()}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm">
                                        {resource.title}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {resource.url}
                                    </p>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {resource.visitCount || 0}
                                </div>
                            </div>
                        ))}
                    </div>
                </SidebarGroup>
            )}

            <SidebarGroup>
                <SidebarGroupLabel className="gap-2">
                    <ActivityIcon className="text-green-500" />
                    System Status
                </SidebarGroupLabel>
                <div className="space-y-2 px-2">
                    {systemStatus.map((item) => (
                        <div
                            key={item.name}
                            className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3"
                        >
                            <span className="text-sm">{item.name}</span>
                            <div className="flex items-center gap-1.5 text-sm text-green-500">
                                {item.status}
                                <CheckCircleIcon size={16} />
                            </div>
                        </div>
                    ))}
                </div>
            </SidebarGroup>
        </>
    );
};

/** Desktop (lg+): sticky, non-collapsible right sidebar (sidebar-15 pattern) */
const RightPanel = ({ stats, resources, ...props }) => (
    <Sidebar
        collapsible="none"
        className="sticky top-0 hidden h-svh border-l lg:flex"
        {...props}
    >
        <SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-4">
            <h2 className="text-sm font-semibold">Overview</h2>
        </SidebarHeader>
        <SidebarContent>
            <PanelBody stats={stats} resources={resources} />
        </SidebarContent>
    </Sidebar>
);

/** Below lg: same content in a sheet */
export const RightPanelSheet = ({ open, onOpenChange, stats, resources }) => (
    <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-80 overflow-y-auto p-0">
            <SheetHeader className="border-b">
                <SheetTitle>Overview</SheetTitle>
                <SheetDescription className="sr-only">
                    Summary, most visited resources and system status.
                </SheetDescription>
            </SheetHeader>
            <PanelBody stats={stats} resources={resources} />
        </SheetContent>
    </Sheet>
);

export default RightPanel;
