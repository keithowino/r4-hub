import { lazy } from "react";

/**
|--------------------------------------------------
| #### Why is the import written this way?
|
| The familiar page import that i usually implement 
| uses a named export:
|
| import { LandingPage } from "../pages/index.js";
|
| However, React.lazy() expects the dynamically 
| imported module to provide a default export.
|
| This adaptation:
|
| ```jsx
| .then((module) => ({default: module.LandingPage}))
| ```
|--------------------------------------------------
|
| If i am to using a page barrel such as:
|
| ```js
| export { LandingPage } from "./LandingPage.jsx";
| ```
|
| I was recommended to use this syntax:
|
| ```jsx
| const LandingPage = lazy(() =>
|     import("../pages/index.js").then((module) => ({
|         default: module.LandingPage,
|     })),
| );
| ```
|
| But if the actual page file contains the intended 
| default export, the it can be imported directly as 
| we have done.
|--------------------------------------------------
*/

const LandingPage = lazy(() => import("../pages/LandingPage.jsx"));

const gatewayRoutes = [
    {
        path: "/",
        element: <LandingPage />,
    },
];

export default gatewayRoutes;
