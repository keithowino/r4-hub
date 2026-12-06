import { BrowserRouter, useLocation } from "react-router-dom";
import RouterConfiguration from "./RouteConfiguration.jsx";
import { trackPageView } from "@/lib/services/index.js";
import { useEffect } from "react";
import { ScrollToTop } from "@/components/custom/layout/index.js";

const PageTracker = () => {
    const location = useLocation();

    useEffect(() => {
        // Track page view on route change
        trackPageView(location.pathname, document.title);
    }, [location]);

    return null;
};

export function AppRouter() {
	return (
        <BrowserRouter>
            <PageTracker />
            <ScrollToTop />
            <RouterConfiguration />
        </BrowserRouter>
    );
}
