import CommonContext from "./CommonContext.jsx";

/** Mock data, to be replaced by a real status source (Stage 5) */
const SYSTEM_STATUS = [
  { name: "API", status: "operational" },
  { name: "Database", status: "operational" },
  { name: "Search", status: "operational" },
  { name: "Sync", status: "operational" },
];

/** Static for now, so one stable object and no state */
const COMMON_VALUE = { systemStatus: SYSTEM_STATUS };

export const CommonProvider = ({ children }) => {
  return <CommonContext.Provider value={COMMON_VALUE}>{children}</CommonContext.Provider>;
};
