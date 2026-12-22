import { useMemo, useState } from "react";
import { useResourceActions } from "@/hooks/resources/index.js";
/** Direct path on purpose: importing the components barrel here would create a cycle */
import AddResourceModal from "../components/modals/AddResourceModal.jsx";
import { ResourceEditorContext } from "./useResourceEditor.js";

/**
 * #### Provider Cloud placement: 
 * 
 * The provider lives inside the dashboard module (toolDashboard/editor/). It 
 * depends on useResourceActions and on the modal, both of which are dashboard 
 * concerns.
 */

const CLOSED = { mode: "closed", resource: null };

/**
 * One source of truth for the add/edit drawer. Replaces `isAddResModalOpen`
 * (global provider), `editingResource` (layout) and the Outlet context.
 */
export function ResourceEditorProvider({ children }) {
  const [editor, setEditor] = useState(CLOSED);
  const { createResource, updateResource } = useResourceActions();

  const actions = useMemo(
    () => ({
      openCreate: () => setEditor({ mode: "create", resource: null }),
      openEdit: (resource) => setEditor({ mode: "edit", resource }),
      close: () => setEditor(CLOSED),
    }),
    [],
  );

  /** Rejections propagate: the drawer shows them inline */
  const handleSave = (resourceData) =>
    editor.mode === "edit"
      ? updateResource({ resourceId: editor.resource.id, resourceData })
      : createResource(resourceData);

  return (
    <ResourceEditorContext.Provider value={actions}>
      {children}
      <AddResourceModal
        isOpen={editor.mode !== "closed"}
        editingResource={editor.resource}
        onClose={actions.close}
        onSave={handleSave}
      />
    </ResourceEditorContext.Provider>
  );
}
