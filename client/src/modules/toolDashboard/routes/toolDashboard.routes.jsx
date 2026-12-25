import { lazy } from "react";
import { ParentLayout } from "../layouts/index.js";

const OverviewBoard = lazy(() => import("../pages/OverviewBoard.jsx"));
const Favorites = lazy(() => import("../pages/Favorites.jsx"));
const Categories = lazy(() => import("../pages/Categories.jsx"));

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
        path: "favorites",
        element: <Favorites />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
    ],
  },
];
