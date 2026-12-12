import { Link, useLocation } from "react-router-dom";
import { CrownIcon, FolderIcon, PlusIcon } from "lucide-react";
import Logo from "@/components/custom/Logo";
import { Button } from "@/components/ui/button";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar";
import { useCommon } from "@/platform";
import { browseNav, mainNav } from "./navigation.js";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip.jsx";

const folders = [
    { name: "AI Tools", count: 12, color: "#e64799" },
    { name: "Dev Platforms", count: 8, color: "#12acdb" },
    { name: "Cloud Services", count: 6, color: "#2197eb" },
    { name: "Code Tools", count: 10, color: "#f24d3a" },
];

const NavGroup = ({ label, items }) => {
    const { pathname } = useLocation();
    const { setOpenMobile } = useSidebar();

    return (
        <SidebarGroup>
            {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.path}>
                            <SidebarMenuButton
                                isActive={pathname === item.path}
                                render={
                                    <Link
                                        to={item.path}
                                        onClick={() => setOpenMobile(false)}
                                    />
                                }
                            >
                                <item.icon />
                                <span>{item.label}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
};

/**
 * #### Previous state
 *
 * const Sidebar = ({
 *  setSearch,
 *  resources,
 *  favorites,
 *  uniqueCategories,
 *  allTags,
 *  isOpen,
 *  onClose,
 * }) => {}
 *
 */
const LeftSidebar = ({ resources, ...props }) => {
    const { getCatColor } = useCommon();

    const uniqueCategories = [...new Set(resources.map((resource) => resource.category))];

    return (
        <Sidebar className="border-r-0" {...props}>
            <SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-4">
                <Link to="/" aria-label="R4 Hub home">
                    <Logo />
                </Link>
            </SidebarHeader>

            <SidebarContent>
                <NavGroup items={mainNav} />
                <Tooltip>
                    <TooltipTrigger
                        render={
                            <span>
                                <NavGroup label="Browse" items={browseNav} />
                            </span>
                        }
                    />
                    <TooltipContent side="right">
                        <p>This features are currently unavailable</p>
                    </TooltipContent>
                </Tooltip>

                {/* Folders */}
                <SidebarGroup>
                    <SidebarGroupLabel>Folders</SidebarGroupLabel>
                    <SidebarGroupAction title="Add folder">
                        <PlusIcon />
                        <span className="sr-only">Add folder</span>
                    </SidebarGroupAction>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <Tooltip>
                                <TooltipTrigger
                                    render={
                                        <span>
                                            {folders.map((folder) => (
                                                <SidebarMenuItem
                                                    key={folder.name}
                                                >
                                                    <SidebarMenuButton>
                                                        <FolderIcon
                                                            fill={folder.color}
                                                        />
                                                        <span>
                                                            {folder.name}
                                                        </span>
                                                    </SidebarMenuButton>
                                                    <SidebarMenuBadge>
                                                        {folder.count}
                                                    </SidebarMenuBadge>
                                                </SidebarMenuItem>
                                            ))}
                                        </span>
                                    }
                                />
                                <TooltipContent side="right">
                                    <p>
                                        This features are currently unavailable
                                    </p>
                                </TooltipContent>
                            </Tooltip>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* Categories */}
                {uniqueCategories.length > 0 && (
                    <SidebarGroup>
                        <SidebarGroupLabel>Categories</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <Tooltip>
                                    <TooltipTrigger
                                        render={
                                            <span>
                                                {uniqueCategories.map((cat) => (
                                                    <SidebarMenuItem key={cat}>
                                                        <SidebarMenuButton>
                                                            <span
                                                                className={`size-2 rounded-full bg-linear-to-br ${getCatColor(cat)}`}
                                                            />
                                                            <span>{cat}</span>
                                                        </SidebarMenuButton>
                                                        <SidebarMenuBadge>
                                                            {
                                                                resources.filter(
                                                                    (r) =>
                                                                        r.category ===
                                                                        cat,
                                                                ).length
                                                            }
                                                        </SidebarMenuBadge>
                                                    </SidebarMenuItem>
                                                ))}
                                            </span>
                                        }
                                    />
                                    <TooltipContent side="right">
                                        <p>
                                            This features are currently
                                            unavailable
                                        </p>
                                    </TooltipContent>
                                </Tooltip>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                )}
            </SidebarContent>

            {/* Upgrade card */}
            <SidebarFooter>
                <div className="rounded-2xl border border-border bg-linear-to-br from-blue-500/10 to-purple-500/10 p-4">
                    <div className="mb-2 flex items-center gap-2">
                        <CrownIcon size={18} className="text-yellow-400" />
                        <span className="text-sm font-semibold">
                            Upgrade to Pro
                        </span>
                    </div>
                    <p className="mb-3 text-xs text-muted-foreground">
                        Unlock custom themes, analytics & more.
                    </p>
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <span>
                                    <Button
                                        className="w-full rounded-xl bg-linear-to-r from-blue-500 to-purple-500 text-sm font-medium text-white"
                                        disabled
                                    >
                                        Upgrade Now
                                    </Button>
                                </span>
                            }
                        />
                        <TooltipContent>
                            <p>This feature is currently unavailable</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
};

export default LeftSidebar;
