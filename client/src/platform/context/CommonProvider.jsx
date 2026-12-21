import { useMemo, useState } from "react";
import CommonContext from "./CommonContext.jsx";

/** Mock data, to be replaced by a real status source (Stage 5) */
const SYSTEM_STATUS = [
  { name: "API", status: "operational" },
  { name: "Database", status: "operational" },
  { name: "Search", status: "operational" },
  { name: "Sync", status: "operational" },
];

export const CommonProvider = ({ children }) => {
  const [isAddResModalOpen, setIsAddResModalOpen] = useState(false);

  const value = useMemo(
    () => ({
      isAddResModalOpen,
      setIsAddResModalOpen,
      systemStatus: SYSTEM_STATUS,
    }),
    [isAddResModalOpen],
  );

  return <CommonContext.Provider value={value}>{children}</CommonContext.Provider>;
};
