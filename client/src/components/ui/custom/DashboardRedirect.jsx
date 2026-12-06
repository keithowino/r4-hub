import { Link } from "react-router-dom";

export const DashboardRedirect = () => {
    return (
        <Link
            to="/overview"
            style={{ textDecoration: "none" }}
            className="py-2 px-4.5 bg-linear-to-br from-blue-500 to-purple-600 text-white text-sm font-semibold border-none rounded-lg"
        >
            Go to Dashboard →
        </Link>
    );
};
