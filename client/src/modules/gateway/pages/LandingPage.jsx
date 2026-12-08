import { Link } from "react-router-dom";
import { MetaDataInsert, platformData, useIdentity } from "@/platform/index.js";
import { Text } from "@/components/ui/typography/Text.jsx";
import Heading from "@/components/ui/typography/Heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { DashboardRedirect } from "@/components/ui/custom/DashboardRedirect";

const features = [
    {
        icon: "⚡",
        title: "Quick Access",
        desc: "Favorite your most-used tools and reach them in one click from the top of your dashboard.",
    },
    {
        icon: "🗂️",
        title: "Organized by Category",
        desc: "LLMs, databases, hosting, dev tools — every resource lives where you'd expect it.",
    },
    {
        icon: "🔍",
        title: "Search Everything",
        desc: "Filter by title, URL, tag, or category across your entire library instantly.",
    },
    {
        icon: "📌",
        title: "Tag & Annotate",
        desc: "Add tags and notes to resources so you remember why you saved them.",
    },
];

// Shared CTA styles (replace styles.btnPrimaryLg / styles.btnGhostLg)
const primaryLg =
    "inline-block rounded-[10px] bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";
const ghostLg =
    "inline-block rounded-[10px] border border-border px-7 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground";

const LandingPage = () => {
    const { isAuthenticated } = useIdentity();
    const { metadata, stack } = platformData;

    return (
        <>
            <MetaDataInsert
                title={metadata.name}
                description="The ultimate developer resource management platform. Organize, save, and quickly access all your developer tools, AI platforms, documentation, and learning resources in one centralized hub."
                keywords="developer tools, resource management, AI tools, dev resources, bookmark manager, developer dashboard"
                url="https://r4-hub.vercel.app"
                type="website"
            />

            <div className="relative overflow-x-clip">
                {/* Decorative background (theme-aware, see index.css utilities) */}
                <div
                    className="bg-grid pointer-events-none fixed inset-0 -z-10"
                    aria-hidden="true"
                />
                <div
                    className="bg-glow pointer-events-none fixed -top-50 left-1/2 -z-10 size-150 max-w-full -translate-x-1/2"
                    aria-hidden="true"
                />

                <div className="container mx-auto">
                    {/* Hero */}
                    <section className="relative z-1 mx-auto flex max-w-3xl flex-col items-center px-4 pb-14 pt-12 text-center sm:px-6 sm:pt-20">
                        <Badge
                            variant="ghost"
                            className="mb-6 text-xs text-primary border border-primary"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-start" />
                            Developer Resource Manager
                        </Badge>

                        <Heading
                            level={1}
                            className="mb-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.1] text-foreground"
                        >
                            All your dev tools.
                            <br />
                            <span className="bg-linear-to-r from-primary to-chart-1 bg-clip-text text-transparent">
                                One place.
                            </span>
                        </Heading>

                        <Text className="mb-9 max-w-xl" size="text-lg">
                            Stop hunting through browser tabs and bookmarks. R4
                            Hub keeps every API, LLM, platform, and tool
                            organized, searchable, and a single click away.
                        </Text>

                        <div className="mb-12 flex flex-wrap justify-center gap-3">
                            {isAuthenticated ? (
                                <DashboardRedirect />
                            ) : (
                                <>
                                    <Link to="/register" className={primaryLg}>
                                        Start for free →
                                    </Link>
                                    <Link to="/login" className={ghostLg}>
                                        Sign in
                                    </Link>
                                </>
                            )}
                        </div>

                        {/*
                         * Terminal block. Intentionally dark in BOTH themes, so every
                         * colour inside is explicit. Previously the Card used bg-card
                         * (white in light mode) with near-white text, which is why it
                         * appeared to disappear.
                         */}
                        <Card className="w-full gap-0 overflow-hidden border-zinc-800 bg-zinc-950 py-0 text-left text-zinc-100">
                            <CardHeader className="border-b border-zinc-800 bg-zinc-900 px-4 py-3">
                                <div className="flex items-center gap-1.5">
                                    {[
                                        "bg-red-500",
                                        "bg-amber-500",
                                        "bg-green-500",
                                    ].map((color) => (
                                        <span
                                            key={color}
                                            className={cn(
                                                "inline-block size-2.5 rounded-full",
                                                color,
                                            )}
                                        />
                                    ))}
                                    <span className="ml-2 font-mono text-[11px] text-zinc-500">
                                        r4-hub ~ dashboard
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="overflow-x-auto px-4 py-4 font-mono text-xs leading-[1.8] sm:px-5 sm:text-[13px]">
                                <div className="flex items-center whitespace-nowrap">
                                    <span className="text-indigo-400">$</span>
                                    <span className="text-zinc-100">
                                        {" "}
                                        r4 --list favorites
                                    </span>
                                </div>
                                {[
                                    "GitHub",
                                    "ChatGPT",
                                    "Supabase",
                                    "Vercel",
                                    "MongoDB Atlas",
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center"
                                    >
                                        <span className="text-green-500">
                                            ›
                                        </span>
                                        <span className="text-indigo-300">
                                            {" "}
                                            {item}
                                        </span>
                                    </div>
                                ))}
                                <div className="flex items-center whitespace-nowrap">
                                    <span className="text-indigo-400">$</span>
                                    <span className="text-zinc-100">
                                        {" "}
                                        r4 --search "llm"
                                    </span>
                                </div>
                                <div className="flex items-center whitespace-nowrap">
                                    <span className="text-zinc-500">
                                        Found 6 resources tagged{" "}
                                    </span>
                                    <span className="text-indigo-400">
                                        #llm
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </section>

                    {/* Features */}
                    <section className="relative z-1 mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20">
                        <Text className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                            What {metadata.name} does
                        </Text>
                        <Heading level={2} className="mb-10 sm:mb-12">
                            Built around how developers actually work
                        </Heading>
                        <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((f) => (
                                <Card key={f.title}>
                                    <CardContent>
                                        <div className="mb-3 text-2xl">
                                            {f.icon}
                                        </div>
                                        <Heading
                                            level={3}
                                            className="mb-2 text-sm font-bold"
                                        >
                                            {f.title}
                                        </Heading>
                                        <Text className="text-xs">
                                            {f.desc}
                                        </Text>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* Stack */}
                    <section className="relative z-1 px-4 pb-14 text-center sm:px-6 sm:pb-20">
                        <p className="mb-4 text-[11px] uppercase tracking-widest text-muted-foreground">
                            Built with
                        </p>
                        <div className="flex flex-wrap justify-center gap-2.5">
                            {stack.map((s) => (
                                <div
                                    key={s}
                                    className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground"
                                >
                                    {s}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Final CTA */}
                    <section className="relative z-1 mx-auto max-w-2xl px-4 pb-14 sm:px-6 sm:pb-20">
                        <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-10 text-center sm:px-10 sm:py-13">
                            <div
                                className="bg-glow pointer-events-none absolute -top-15 left-1/2 h-50 w-75 max-w-full -translate-x-1/2"
                                aria-hidden="true"
                            />
                            <h2 className="relative mb-3 text-[clamp(1.375rem,4vw,2rem)] font-bold text-foreground">
                                Ready to organize your stack?
                            </h2>
                            <p className="relative mb-7 text-sm text-muted-foreground">
                                Create a free account and start adding resources
                                in under a minute.
                            </p>
                            <div className="relative">
                                {isAuthenticated ? (
                                    <DashboardRedirect />
                                ) : (
                                    <Link to="/register" className={primaryLg}>
                                        Create your hub →
                                    </Link>
                                )}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default LandingPage;
