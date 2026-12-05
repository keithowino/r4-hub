```text
~\client\src\app\router\RouteConfiguration.jsx
```

```jsx
import { gatewayRoutes, MarketingLayout, publicIdentityRoutes } from "@/modules/index.js";
import { PublicOnlyRoute } from "@/platform/index.js";
import { Navigate, useRoutes } from "react-router-dom";
// import {
// 	authenticatedIdentityRoutes,
// } from "../../modules/index.js";
// import { AuthenticatedRoute } from "../../platform/index.js";
// import { labRoutes } from "@/modules/administration/index.js";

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

function ApplicationRoutes() {
	return useRoutes([
		{
			element: <MarketingLayout />,
			children: [
				...gatewayRoutes,
				{
					element: <PublicOnlyRoute />,
					children: publicIdentityRoutes,
				},
			],
		},
		// {
		// 	element: <AuthenticatedRoute />,
		// 	children: []
		{
			path: "*",
			element: <Navigate to="/" replace />,
		},
	]);
}

export default function RouterConfiguration() {
	return <ApplicationRoutes />;
}
```

Do you recommend this approach, by this i mean having this part:

```jsx
{
    element: <PublicOnlyRoute />,
    children: publicIdentityRoutes,
},
```

as a child of <MarketingLayout />. Because to me something feels off with the outcome.

A part of me if i was the user attempting to register, i would maybe be expecting probably just the register form card or something else. Curse the feeling, it does not explain it well.

What's your take?