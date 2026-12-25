import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useIdentity } from "../identity/index.js";
import { PageLoader } from "@/components/custom/layout/index.js";
import NoIndexContext from "../NoIndexContext.js";

const loadMsg = "Loading your workspace...";

const AuthenticatedRoute = () => {
	const { isAuthenticated, isLoading } = useIdentity();

	const location = useLocation();

	if (isLoading) return <PageLoader msg={loadMsg} addSEO={{ title: loadMsg }} />;

	if (!isAuthenticated) {
		return <Navigate to="/login" state={{ from: location }} replace />;
	}

	return (
    <NoIndexContext.Provider value>
      <Outlet />
    </NoIndexContext.Provider>
  );
};

export const PublicOnlyRoute = () => {
	const { isAuthenticated, isLoading } = useIdentity();

	const location = useLocation();

	if (isLoading) return <PageLoader msg={loadMsg} />;

	if (isAuthenticated) {
				const from = location.state?.from;

				const isInternal = typeof from?.pathname === "string" && /^\/(?!\/)/.test(from.pathname);

				const destination = isInternal ? `${from.pathname}${from.search ?? ""}` : "/overview";

				return <Navigate to={destination} replace />;
    }

	return <Outlet />;
};

export default AuthenticatedRoute;
