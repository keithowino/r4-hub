import { BrowserRouter, useLocation } from "react-router-dom";
import RouterConfiguration from "./RouteConfiguration.jsx";
import { trackPageView } from "@/lib/services/index.js";
import { useEffect } from "react";
import { ScrollToTop } from "@/components/custom/layout/index.js";
import { ToastContainer } from "react-toastify";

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
            <ToastContainer
                position="bottom-right"
                autoClose={4000}
                hideProgressBar
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="dark"
                toastStyle={{
                    background: "#1e2330",
                    border: "1px solid #2a3044",
                    color: "#e8eaf0",
                    fontSize: "13px",
                    borderRadius: "10px",
                }}
            />
        </BrowserRouter>
    );
}
