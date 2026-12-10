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

//  // The routes that were loaded lazily in the previous build
// const Home = lazy(() => import("./pages/Home"));
// const Dashboard = lazy(() => import("./pages/Dashboard"));
// const Favorites = lazy(() => import("./pages/Favorites"));
// const Categories = lazy(() => import("./pages/Categories"));
// const Login = lazy(() => import("./pages/auth/Login"));
// const Register = lazy(() => import("./pages/auth/Register"));
// const Profile = lazy(() => import("./pages/Profile"));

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
