import {
  // BrainIcon,
  // CloudIcon,
  CompassIcon,
  // FolderOpenIcon,
  LayoutDashboard,
  // Server,
  StarIcon,
  TagsIcon,
  // WrenchIcon,
} from "lucide-react";

/** `soon: true` renders a disabled item with a tooltip instead of a link */
export const mainNav = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/overview" },
  { label: "Favorites", icon: StarIcon, path: "/overview/favorites" },
  { label: "Categories", icon: TagsIcon, path: "/overview/categories" },
  { label: "Discover", icon: CompassIcon, path: "/overview/discover", soon: true },
];

// /** These were the top-navbar tabs */
// export const browseNav = [
//     { label: "AI Tools", icon: BrainIcon, path: "/overview/ai-tools" },
//     { label: "Platforms", icon: Server, path: "/overview/platforms" },
//     { label: "Cloud", icon: CloudIcon, path: "/overview/cloud" },
//     { label: "Dev Tools", icon: WrenchIcon, path: "/overview/dev-tools" },
//     { label: "Resources", icon: FolderOpenIcon, path: "/overview/resources" },
// ];

/** Categories page, pre-filtered. The page reads `?category=` from the URL. */
export const categoryPath = (name) => `/overview/categories?category=${encodeURIComponent(name)}`;

// export const getPageTitle = (pathname) =>
//     [...mainNav, ...browseNav].find((item) => item.path === pathname)?.label ??
//     "Overview";

export const getPageTitle = (pathname) =>
  mainNav.find((item) => item.path === pathname)?.label ?? "Overview";
