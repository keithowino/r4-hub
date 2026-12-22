/**
 * ! Important:
 *
 * Other files don't just depend on this variable, thus if need be
 * edit it in moderation.
 *
 * The following files strictly depend on it's current configuration:
 *
 * - ~\client\src\platform\SEO.jsx
 */
const metadata = {
  name: "R4 Hub",
  slug: "Developer Resource Management Platform",
  description:
    "Organize, save, search, and quickly access all your developer tools, AI platforms, documentation, and learning resources in one centralized hub.",
  keywords:
    "developer tools, resource management, AI tools, dev resources, bookmark manager, developer dashboard, coding tools, tech stack, developer productivity",
  liveLink: "https://r4-hub.vercel.app/",
  image:
    "https://raw.githubusercontent.com/keithowino/r4-hub/refs/heads/main/client/public/screenshot-desktop.jpeg",
  author: "Pickaxe & Shovel team",
  parentCompany: {
    name: "Pickaxe & Shovel",
    liveLink: "https://pickaxe-and-shovel.vercel.app/",
  },
};

const social = {
  twitterHandle: "@r4hub",
  facebook: "r4hub",
  instagram: "r4.hub",
};

const stack = ["MongoDB", "Express", "React", "Node.js", "Vercel", "Cloudinary"];

const THEME_OPTIONS = [
  {
    value: "system",
    label: "System",
    description: "Follow your device's appearance preference.",
  },
  {
    value: "light",
    label: "Light",
    description: "Always use the light appearance.",
  },
  {
    value: "dark",
    label: "Dark",
    description: "Always use the dark appearance.",
  },
];

export default {
  metadata,
  social,
  stack,
  THEME_OPTIONS,
};
