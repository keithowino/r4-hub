import { Link, Outlet } from "react-router-dom";
import { platformData } from "@/platform/index.js";

export default function AuthLayout() {
    const { metadata } = platformData;

    return (
        <div className="relative flex min-h-svh flex-col overflow-x-clip">
            <div
                className="bg-grid pointer-events-none fixed inset-0 -z-10"
                aria-hidden="true"
            />
            <div
                className="bg-glow pointer-events-none fixed -top-50 left-1/2 -z-10 size-150 max-w-full -translate-x-1/2"
                aria-hidden="true"
            />

            <header className="px-4 py-5 sm:px-6">
                <Link
                    to="/"
                    className="font-heading text-sm font-semibold text-foreground"
                >
                    {metadata.name}
                </Link>
            </header>

            <main
                id="main-content"
                className="flex flex-1 items-center justify-center px-4 pb-16 sm:px-6"
            >
                <div className="relative z-1 w-full max-w-md">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
