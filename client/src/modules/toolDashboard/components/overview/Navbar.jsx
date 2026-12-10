import { useLocation } from "react-router-dom";
import { BellIcon, PanelRight, SearchIcon } from "lucide-react";
import ProfileDropdown from "@/components/custom/identity/ProfileDropdown";
import { Button } from "@/components/ui/button";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useCommon } from "@/platform/index.js";
import { getPageTitle } from "./navigation.js";
import ThemeToggler from "@/components/custom/ThemeToggler.jsx";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip.jsx";

const Navbar = ({ setIsSearchOpen, onOpenRightPanel }) => {
    const { setIsAddResModalOpen } = useCommon();
    const { pathname } = useLocation();

    return (
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background">
            <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
                <SidebarTrigger />
                <Separator
                    orientation="vertical"
                    className="mr-2 data-[orientation=vertical]:h-4"
                />
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbPage className="line-clamp-1">
                                {getPageTitle(pathname)}
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            <div className="flex items-center gap-2 px-3">
                <Tooltip>
                    <TooltipTrigger
                        render={
                            <span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        setIsSearchOpen((prev) => !prev)
                                    }
                                >
                                    <SearchIcon />
                                    <span className="hidden sm:inline">
                                        Search
                                    </span>
                                </Button>
                            </span>
                        }
                    />
                    <TooltipContent>
                        <p>This feature is currently unavailable</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger
                        render={
                            <span>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="relative size-8"
                                    aria-label="Notifications"
                                >
                                    <BellIcon />
                                    <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-red-500" />
                                </Button>
                            </span>
                        }
                    />
                    <TooltipContent>
                        <p>This feature is currently unavailable</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger
                        render={
                            <span>
                                <Button
                                    size="sm"
                                    className="hidden md:inline-flex"
                                    onClick={() => setIsAddResModalOpen(true)}
                                    disabled
                                >
                                    + Add
                                </Button>
                            </span>
                        }
                    />
                    <TooltipContent>
                        <p>This feature is currently unavailable</p>
                    </TooltipContent>
                </Tooltip>

                {/* Right panel is a sticky sidebar on lg+, a sheet below that */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 lg:hidden"
                    onClick={onOpenRightPanel}
                    aria-label="Open overview panel"
                >
                    <PanelRight />
                </Button>

                <ThemeToggler />

                <ProfileDropdown />
            </div>
        </header>
    );
};

export default Navbar;
