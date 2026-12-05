import Logo from "@/components/custom/Logo.jsx";
import { platformData } from "@/platform/index.js";

const GatewayFooter = () => {
    const { metadata } = platformData;

    return (
        <footer className="relative z-10 w-full border-t border-border px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 md:px-10">
            {/* One layout: stacked + centered on mobile, a single row from md up */}
            <div className="flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
                <Logo size="sm" />

                <p className="text-xs text-muted-foreground">
                    © {new Date().getFullYear()} {metadata.name}.
                    <br className="sm:hidden" /> All rights reserved.
                </p>

                <p className="text-xs text-muted-foreground">
                    Powered by{" "}
                    <a
                        href={metadata.parentCompany.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground/70 underline-offset-4 transition-colors hover:text-primary hover:underline"
                    >
                        {metadata.parentCompany.name}
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default GatewayFooter;
