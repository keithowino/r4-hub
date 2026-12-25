import { createContext } from "react";

/** True inside the signed-in area. `SEO` uses it as the default for robots. */
const NoIndexContext = createContext(false);

export default NoIndexContext;
