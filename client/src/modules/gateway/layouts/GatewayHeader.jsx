import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Monitor } from "lucide-react";
import Logo from "@/components/custom/Logo.jsx";
import { platformData, useIdentity, useTheme } from "@/platform/index.js";
import { RedirectToDashboard } from "@/components/common/Buttons";

const THEME_CYCLE = ["light", "dark", "system"];
const ICONS = { light: Sun, dark: Moon, system: Monitor };
const NEXT_LABEL = {
    light: "Switch to dark theme",
    dark: "Switch to system theme",
    system: "Switch to light theme",
};

// Shared link styles (replace styles.btnGhost / styles.btnPrimary)
const ghostLink =
    "rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground";
const primaryLink =
    "rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";

const ThemeToggle = ({ className = "" }) => {
    const { theme, setTheme } = useTheme();
    const Icon = ICONS[theme] ?? Monitor;

    const cycleTheme = () => {
        const next =
            THEME_CYCLE[(THEME_CYCLE.indexOf(theme) + 1) % THEME_CYCLE.length];
        setTheme(next);
    };

    return (
        <button
            type="button"
            onClick={cycleTheme}
            aria-label={NEXT_LABEL[theme]}
            title={NEXT_LABEL[theme]}
            className={`grid size-10 place-items-center rounded-full border border-border bg-muted/60 text-foreground transition-colors hover:bg-muted ${className}`}
        >
            <Icon className="size-4" />
        </button>
    );
};

const GatewayHeader = () => {
    const { isAuthenticated } = useIdentity();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { metadata } = platformData;

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    // Close on Escape + lock page scroll while the drawer is open
    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const onKey = (e) => e.key === "Escape" && setIsMobileMenuOpen(false);
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <nav className="relative z-10 flex w-full items-center justify-between border-b border-border px-4 py-4 sm:px-6 md:px-10 md:py-5">
                {/* <Logo
                    logoClassName="w-8 h-8 text-xs"
                    wrapperClassName="gap-2"
                    brandTitleWrapperClassName="text-xl"
                /> */}
                <Logo />

                {/* Desktop navigation */}
                <div className="hidden items-center gap-3 md:flex">
                    {isAuthenticated ? (
                        <RedirectToDashboard />
                    ) : (
                        <>
                            <Link to="/login" className={ghostLink}>
                                Sign in
                            </Link>
                            <Link to="/register" className={primaryLink}>
                                Get started
                            </Link>
                        </>
                    )}
                    <ThemeToggle />
                </div>

                {/* Mobile: theme toggle + hamburger (toggle was unreachable on mobile before) */}
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen((o) => !o)}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile menu: slide in from right */}
            {isMobileMenuOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                        onClick={closeMobileMenu}
                        aria-hidden="true"
                    />

                    <aside className="fixed right-0 top-0 z-50 h-full w-72 max-w-[85vw] animate-slide-in border-l border-border bg-background p-6 md:hidden">
                        <div className="mb-8 flex items-center justify-between">
                            <Logo
                                logoClassName="w-8 h-8 text-xs"
                                wrapperClassName="gap-2"
                                brandTitleWrapperClassName="text-xl"
                            />
                            <button
                                type="button"
                                onClick={closeMobileMenu}
                                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                aria-label="Close menu"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to="/overview"
                                        onClick={closeMobileMenu}
                                        className="w-full rounded-lg bg-primary px-4 py-3 text-center font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                    >
                                        Dashboard →
                                    </Link>
                                    {/* TODO: wire to your real logout (useIdentity) */}
                                    <button
                                        type="button"
                                        onClick={closeMobileMenu}
                                        className="w-full rounded-lg border border-border px-4 py-3 text-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                    >
                                        Sign Out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={closeMobileMenu}
                                        className="w-full rounded-lg border border-border px-4 py-3 text-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/register"
                                        onClick={closeMobileMenu}
                                        className="w-full rounded-lg bg-primary px-4 py-3 text-center font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>

                        <div className="absolute inset-x-6 bottom-6 border-t border-border pt-4">
                            <p className="text-center text-xs text-muted-foreground">
                                © {new Date().getFullYear()} {metadata.name}
                            </p>
                        </div>
                    </aside>
                </>
            )}
        </>
    );
};

export default GatewayHeader;
