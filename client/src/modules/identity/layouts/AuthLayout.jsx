import { Link, Outlet, useLocation } from "react-router-dom";
import Logo from "@/components/custom/Logo";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Text } from "@/components/ui/typography/Text";
import { MetaDataInsert, useIdentity } from "@/platform/index.js";
import { Container, Section } from "@/components/ui/custom/layouts/index.js";
import { FieldDescription } from "@/components/ui/field";

export default function AuthLayout() {
    const { isLoading } = useIdentity();

    const location = useLocation();

    const authPathName = location.pathname;

    let authCardData;

    switch (authPathName) {
        case "/register":
            authCardData = {
                title: "Create an account",
                desc: "Your dev resources, organized in one place.",
                affiliateVerb: "Already",
                affiliatePath: "/login",
                affiliateLabel: "Sign in",
                seo: {
                    title: "Create an account",
                    desc: "Create your free R4 Hub account and start organizing your developer resources today.",
                },
            };
            break;

        case "/login":
            authCardData = {
                title: "Welcome back",
                desc: "Sign in to access your dev resources.",
                affiliateVerb: "Don't",
                affiliatePath: "/register",
                affiliateLabel: "Create one",
                seo: {
                    title: "Sign In",
                    desc: "Sign in to your R4 Hub account and access all your organized developer resources.",
                },
            };
            break;

        default:
            break;
    }

    if (isLoading) {
        return (
            <>
                <MetaDataInsert title="Loading session..." />

                <Container>
                    {/* <Loader type="page" msg="Checking your session..." /> */}
                    <Text>Checking your session...</Text>
                </Container>
            </>
        );
    }

    return (
        <>
            <MetaDataInsert
                title={authCardData?.seo.title}
                description={authCardData?.seo.desc}
                noIndex={true}
            />

            <div className="relative flex min-h-svh flex-col overflow-x-clip items-center justify-center gap-6 p-6 md:p-10">
                <Section className="flex w-full max-w-sm flex-col gap-6">
                    <div
                        className="bg-grid pointer-events-none fixed inset-0 -z-10"
                        aria-hidden="true"
                    />
                    <div
                        className="bg-glow pointer-events-none fixed -top-50 left-1/2 -z-10 size-150 max-w-full -translate-x-1/2"
                        aria-hidden="true"
                    />

                    <header className="px-4 sm:px-6">
                        <div className="flex items-center justify-center">
                            <Link to="/">
                                <Logo size="md" />
                            </Link>
                        </div>
                    </header>

                    <main id="main-content">
                        <Card>
                            <CardHeader className="text-center">
                                <CardTitle className="text-xl">
                                    {authCardData?.title}
                                </CardTitle>
                                <CardDescription>
                                    {authCardData?.desc}
                                </CardDescription>
                            </CardHeader>

                            <CardContent>
                                <Outlet />
                            </CardContent>

                            <FieldDescription className="relative border-border border-t-2 pt-2 flex items-center justify-center text-wrap gap-2">
                                {`${authCardData.affiliateVerb} have an account?`}
                                <Link
                                    to={authCardData.affiliatePath}
                                    state={{ from: location.state?.from }}
                                    className="font-semibold text-foreground/70 underline-offset-4 transition-colors hover:text-primary hover:underline"
                                >
                                    {authCardData.affiliateLabel}
                                </Link>
                            </FieldDescription>
                        </Card>
                        <Text className="mt-7 text-center">
                            <span className="text-primary">&lt;/&gt;</span>{" "}
                            Built for developers, designed for productivity.
                        </Text>
                    </main>
                </Section>
            </div>
        </>
    );
}
