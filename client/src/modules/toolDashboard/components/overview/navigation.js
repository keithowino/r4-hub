import { CompassIcon, LayoutDashboard, StarIcon, TagsIcon } from "lucide-react";

/** `soon: true` renders a disabled item with a tooltip instead of a link */
export const mainNav = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/overview" },
  { label: "Favorites", icon: StarIcon, path: "/overview/favorites" },
  { label: "Categories", icon: TagsIcon, path: "/overview/categories" },
  { label: "Discover", icon: CompassIcon, path: "/overview/discover", soon: true },
];

/** Categories page, pre-filtered. The page reads `?category=` from the URL. */
export const categoryPath = (name) => `/overview/categories?category=${encodeURIComponent(name)}`;

export const getPageTitle = (pathname) =>
  mainNav.find((item) => item.path === pathname)?.label ?? "Overview";
