import { Outlet } from "react-router-dom";
import { useMemo, useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  AddResourceModal,
  ToolDashboardLeftPanel,
  ToolDashboardNavbar,
  ToolDashboardRightPanel,
  ToolDashboardRightPanelSheet,
} from "../components/index.js";
import { useCommon } from "@/platform/index.js";
import { selectStats, useResourceActions, useResourceList } from "@/hooks/resources/index.js";

const ParentLayout = () => {
  const { isAddResModalOpen, setIsAddResModalOpen } = useCommon();
  const { resources } = useResourceList();
  const stats = useMemo(() => selectStats(resources), [resources]);
  const { createResource, updateResource } = useResourceActions();

  const [editingResource, setEditingResource] = useState(null);

  const handleEditResource = (resource) => {
    setIsAddResModalOpen(false);
    setEditingResource(resource);
  };

  const handleCloseResourceModal = () => {
    setEditingResource(null);
    setIsAddResModalOpen(false);
  };

  const handleSaveResource = async (resourceData) => {
    if (editingResource) {
      await updateResource({
        resourceId: editingResource.id,
        resourceData,
      });
    } else {
      await createResource(resourceData);
    }
  };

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
          <Outlet context={{ onEditResource: handleEditResource }} />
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
        isOpen={isAddResModalOpen || Boolean(editingResource)}
        onClose={handleCloseResourceModal}
        onSave={handleSaveResource}
        editingResource={editingResource}
      />
    </SidebarProvider>
  );
};

export default ParentLayout;
