import { Outlet } from "react-router-dom";
import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
    AddResourceModal,
    ToolDashboardLeftPanel,
    ToolDashboardNavbar,
    ToolDashboardRightPanel,
    ToolDashboardRightPanelSheet,
} from "../components/index.js";
import useResources from "@/hooks/useResources.js";
import { useCommon } from "@/platform/index.js";
import ModalRef from "../components/modals/ModalRef.jsx";

const ParentLayout = () => {
    const { isAddResModalOpen, setIsAddResModalOpen } = useCommon();
    const { createResource, resources = [], stats } = useResources();

    /**
     * Only the right-panel sheet (< lg) needs local state; SidebarProvider
     * owns the left one
     */
    const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

    return (
        <SidebarProvider>
            <ToolDashboardLeftPanel resources={resources} />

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

            <AddResourceModal
                isOpen={isAddResModalOpen}
                onClose={() => setIsAddResModalOpen(false)}
                onSave={createResource}
            />
            {/* <ModalRef
                isOpen={isAddResModalOpen}
                onClose={() => setIsAddResModalOpen(false)}
                onSave={createResource}
            /> */}
        </SidebarProvider>
    );
};

export default ParentLayout;
