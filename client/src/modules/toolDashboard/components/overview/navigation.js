import {
    BrainIcon,
    CloudIcon,
    FolderOpenIcon,
    LayoutDashboard,
    Server,
    StarIcon,
    TagsIcon,
    WrenchIcon,
} from "lucide-react";

export const mainNav = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/overview" },
    { label: "Favorites", icon: StarIcon, path: "/overview/favorites" },
    { label: "Categories", icon: TagsIcon, path: "/overview/categories" },
];

/** These were the top-navbar tabs */
export const browseNav = [
    { label: "AI Tools", icon: BrainIcon, path: "/overview/ai-tools" },
    { label: "Platforms", icon: Server, path: "/overview/platforms" },
    { label: "Cloud", icon: CloudIcon, path: "/overview/cloud" },
    { label: "Dev Tools", icon: WrenchIcon, path: "/overview/dev-tools" },
    { label: "Resources", icon: FolderOpenIcon, path: "/overview/resources" },
];

export const getPageTitle = (pathname) =>
    [...mainNav, ...browseNav].find((item) => item.path === pathname)?.label ??
    "Overview";
