import { createContext, useContext } from "react";

export const ResourceEditorContext = createContext(null);

/**
 * Actions only: `openCreate()`, `openEdit(resource)`, `close()`.
 * The object is stable, so consumers never re-render when the drawer toggles.
 */
export const useResourceEditor = () => {
  const context = useContext(ResourceEditorContext);
  if (!context) {
    throw new Error("useResourceEditor must be used inside <ResourceEditorProvider>.");
  }
  return context;
};
