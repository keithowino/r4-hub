import { Outlet } from "react-router-dom";
import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
    ToolDashboardLeftPanel,
    ToolDashboardNavbar,
    ToolDashboardRightPanel,
    ToolDashboardRightPanelSheet,
} from "../components/index.js";
// import AddResourceModal from "./common/modals/AddResourceModal";
// import { useCommon } from "../lib/context/CommonContext";
// import { useResources } from "../hooks/useResources";

// Cleanup. You can delete the demo files the CLI generated: sidebar-left, sidebar-right, nav-*, team-switcher, calendars, date-picker and nav-user. Keep ui/sidebar, ui/breadcrumb, ui/separator and ui/sheet, which we now use.
// Dark mode. I used theme tokens (bg-muted/50, text-muted-foreground, border-border) in place of hardcoded #1e2330, text-gray-* and text-white. The light theme now works in these panels, and the sidebar picks up your --sidebar-* variables.
// Dropped or fixed in passing:
// The folder expand/collapse state is gone, since it never rendered anything.
// The unused activeFilter and setSearch are removed.
// getCatColor returns Tailwind gradient classes, not colors, so the old style={{ background: c }} never worked. It's now bg-linear-to-br ${c}.
// The right panel's stat grid now renders all four stats; the original had a "…other stat cards" placeholder.
// Mobile. Mobile navigation tabs are replaced by the sidebar sheet. The SidebarTrigger also handles desktop collapse and Ctrl/Cmd+B.
// API check. I assumed the base-mira style uses the render prop, which matches your ProfileDropdown. If SidebarMenuButton complains, check the generated ui/sidebar.jsx for whether it expects render or asChild.

const ParentLayout = () => {
    // const { isAddResModalOpen, setIsAddResModalOpen } = useCommon();
    // const { resources = [], createResource } = useResources();
    const resources = [{ category: "Frontend" }, { category: "LLM" }]; // dummy

    /**
     * Only the right-panel sheet (< lg) needs local state; SidebarProvider 
     * owns the left one
     */
    const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

    const favorites = resources.filter((r) => r.favorite);
    const uniqueCategories = [...new Set(resources.map((r) => r.category))];
    const allTags = [...new Set(resources.flatMap((r) => r.tags || []))];

    const stats = {
        total: resources.length,
        favorites: favorites.length,
        categories: uniqueCategories.length,
        tags: allTags.length,
    };

    return (
        <SidebarProvider>
            <ToolDashboardLeftPanel
                resources={resources}
                uniqueCategories={uniqueCategories}
            />

            <SidebarInset>
                <ToolDashboardNavbar
                    setIsSearchOpen={() => {}}
                    onOpenRightPanel={() => setIsRightPanelOpen(true)}
                />
                <div className="flex flex-1 flex-col p-4 lg:p-6 xl:p-8">
                    <Outlet />
                </div>
            </SidebarInset>

            <ToolDashboardRightPanel stats={stats} resources={resources} />
            <ToolDashboardRightPanelSheet
                open={isRightPanelOpen}
                onOpenChange={setIsRightPanelOpen}
                stats={stats}
                resources={resources}
            />

            {/* <AddResourceModal ... /> */}
        </SidebarProvider>
    );
};

export default ParentLayout;
