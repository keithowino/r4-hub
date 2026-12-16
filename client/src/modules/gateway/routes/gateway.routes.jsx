import { lazy } from "react";

const LandingPage = lazy(() => import("../pages/LandingPage.jsx"));

const gatewayRoutes = [
    {
        path: "/",
        element: <LandingPage />,
    },
];

export default gatewayRoutes;
