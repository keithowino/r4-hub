import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useIdentity } from "../identity/index.js";
import { PageLoader } from "@/components/custom/layout/index.js";

const loadMsg = "Loading your workspace...";

const AuthenticatedRoute = () => {
	const { isAuthenticated, isLoading } = useIdentity();

	const location = useLocation();

	if (isLoading) return <PageLoader msg={loadMsg} addSEO={{ title: loadMsg }} />;

	if (!isAuthenticated) {
		return <Navigate to="/login" state={{ from: location }} replace />;
	}

	return <Outlet />;
};

export const PublicOnlyRoute = () => {
	const { isAuthenticated, isLoading } = useIdentity();

	if (isLoading) return <PageLoader msg={loadMsg} />;

	if (isAuthenticated) {
        const state = location.state;

        const destination =
            typeof state?.from?.pathname === "string"
                ? state.from.pathname
                : "/overview";

        return <Navigate to={destination} replace />;
    }

	return <Outlet />;
};

export default AuthenticatedRoute;
