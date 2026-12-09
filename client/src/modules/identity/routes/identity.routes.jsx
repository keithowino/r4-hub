import { lazy } from "react";
import { AuthLayout } from "../layouts/index";
import { Navigate } from "react-router-dom";

const RegisterPage = lazy(() => import("../pages/RegisterPage.jsx"));
const LoginPage = lazy(() => import("../pages/LoginPage.jsx"));
const AccountPage = lazy(() => import("../pages/AccountPage.jsx"));

export const publicIdentityRoutes = [
    {
        element: <AuthLayout />,
        children: [
            {
                path: "/login",
                element: <LoginPage />,
            },
            {
                path: "/register",
                element: <RegisterPage />,
            },
        ],
    },
];

// export const authenticatedIdentityRoutes = [
//     {
//         path: "/account",
//         element: <AccountLayout />,
//         children: [
//             {
//                 index: true,
//                 element: <Navigate to="/account/profile" replace />,
//             },
//             {
//                 path: "profile",
//                 element: <AccountPage />,
//             },
//             // {
//             //     path: "settings",
//             //     element: <AccountSettingsSection />,
//             // },
//             // {
//             //     path: "settings/security",
//             //     element: <SessionsMngSection />,
//             // },
//         ],
//     },
// ];

export const authenticatedIdentityRoutes = [
    {
        path: "/account/profile",
        element: <AccountPage />,
    },
];
