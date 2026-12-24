import { Outlet } from "react-router-dom";
import { Suspense, useMemo, useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  LeftSidebar as ToolDashboardLeftPanel,
  ToolDashboardNavbar,
  ToolDashboardRightPanel,
  ToolDashboardRightPanelSheet,
} from "../components/index.js";
import { selectStats, useResourceList } from "@/hooks/resources/index.js";
import { ResourceEditorProvider } from "../editor/index.js";
import RouteFallback from "./RouteFallback.jsx";

const ParentLayout = () => {
  const { resources } = useResourceList();
  const stats = useMemo(() => selectStats(resources), [resources]);

  /**
   * Only the right-panel sheet (< lg) needs local state; SidebarProvider
   * owns the left one
   */
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

  return (
    <ResourceEditorProvider>
      <SidebarProvider>
        {/* <ToolDashboardLeftPanel resources={resources} /> */}
        <ToolDashboardLeftPanel categoryCounts={stats.byCategory} />

        <SidebarInset>
          <ToolDashboardNavbar
            setIsSearchOpen={() => {}}
            onOpenRightPanel={() => setIsRightPanelOpen(true)}
          />
          <div className="flex flex-1 flex-col p-4 lg:p-6 xl:p-8">
            {/* The sidebar and navbar stay mounted while a page chunk loads */}
            <Suspense fallback={<RouteFallback />}>
              <Outlet />
            </Suspense>
          </div>
        </SidebarInset>

        <ToolDashboardRightPanel stats={stats} resources={resources} />
        <ToolDashboardRightPanelSheet
          open={isRightPanelOpen}
          onOpenChange={setIsRightPanelOpen}
          stats={stats}
          resources={resources}
        />
      </SidebarProvider>
    </ResourceEditorProvider>
  );
};

export default ParentLayout;
