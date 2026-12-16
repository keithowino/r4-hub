import { PageLoader } from "@/components/custom/layout/index.js";
import {
    authenticatedIdentityRoutes,
    gatewayRoutes,
    MarketingLayout,
    publicIdentityRoutes,
    toolDashboardRoutes,
} from "@/modules/index.js";
import { AuthenticatedRoute, PublicOnlyRoute } from "@/platform/index.js";
import { Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import { sandboxRoutes as labRoutes } from "@/modules/administration/index.js";

/**
 * Do not lazy-load every component indiscriminately.
 * Lazy loading is most useful for route-level pages and
 * substantial features. Small shared components, layouts,
 * providers, and frequently used UI primitives can remain
 * eagerly imported unless there is a measurable reason
 * to split them.
 *
 * Recommendation for using suspense is, only if (and when)
 * your route elements are lazy-loaded
 */

/**
 * React Query will manage asynchronous query states,
 * but it does not replace route-level error handling.
 *
 * When we implement the routes, React Router's errorElement
 * or equivalent route error-boundary mechanism can handle
 * unexpected route errors. Expected API failures should remain
 * within the relevant page so that users can retry without
 * losing their context.
 */

/**
|--------------------------------------------------
| #### Why are the import written this way?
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

// The remaining routes that have not yet been, that were loaded lazily in the previous build
// const Favorites = lazy(() => import("./pages/Favorites"));
// const Categories = lazy(() => import("./pages/Categories"));

function ApplicationRoutes() {
    return useRoutes([
        {
            element: <MarketingLayout />,
            children: [...gatewayRoutes],
        },
        {
            element: <PublicOnlyRoute />,
            children: publicIdentityRoutes,
        },
        {
            element: <AuthenticatedRoute />,
            children: [
                ...toolDashboardRoutes,
                ...authenticatedIdentityRoutes,

                /** Just a sandbox for testing implementations */
                ...labRoutes,
            ],
        },
        {
            path: "*",
            element: <Navigate to="/" replace />,
        },
    ]);
}

export default function RouterConfiguration() {
    return (
        /**
         * Suspense wraps it, and any lazy descendant
         * will trigger PageLoader.
         */
        <Suspense fallback={<PageLoader />}>
            <ApplicationRoutes />
        </Suspense>
    );
}
