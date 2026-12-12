import { lazy } from "react";
import { ParentLayout } from "../layouts/index.js";

const OverviewBoard = lazy(() => import("../pages/OverviewBoard.jsx"));
// const Favorites = lazy(() => import("./pages/Favorites"));
// const Categories = lazy(() => import("./pages/Categories"));

{
    /* 
        <Route path="/overview" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="categories" element={<Categories />} />
            <Route path="ai-tools" element={<Dashboard />} />
            <Route path="platforms" element={<Dashboard />} />
            <Route path="cloud" element={<Dashboard />} />
            <Route path="dev-tools" element={<Dashboard />} />
            <Route path="resources" element={<Dashboard />} />
        </Route>; 
    */
}

export const toolDashboardRoutes = [
    {
        path: "/overview",
        element: <ParentLayout />,
        children: [
            {
                index: true,
                element: <OverviewBoard />,
            },
            {
                path: "second-tester",
                element: <h1>Second Testing</h1>,
            },
        ],
    },
];
