// overview/LeftSidebar.jsx
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { CrownIcon } from "lucide-react";
import Logo from "@/components/custom/Logo";
import ComingSoon from "@/components/custom/ComingSoon.jsx";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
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
import { CATEGORIES } from "@/platform/index.js";
import { categoryPath, mainNav } from "./navigation.js";
import { Text } from "@/components/ui/typography/Text.jsx";

const CATEGORIES_PATH = "/overview/categories";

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
              {item.soon ? (
                <ComingSoon>
                  <SidebarMenuButton disabled>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </ComingSoon>
              ) : (
                <SidebarMenuButton
                  isActive={pathname === item.path}
                  render={<Link to={item.path} onClick={() => setOpenMobile(false)} />}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

/** Only categories that have resources, in the config's display order */
const CategoryNav = ({ counts }) => {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const { setOpenMobile } = useSidebar();

  const used = CATEGORIES.filter((category) => counts[category.name]);
  if (used.length === 0) return null;

  const active = pathname === CATEGORIES_PATH ? params.get("category") : null;

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Categories</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {used.map(({ name, gradient }) => (
            <SidebarMenuItem key={name}>
              <SidebarMenuButton
                isActive={active === name}
                render={<Link to={categoryPath(name)} onClick={() => setOpenMobile(false)} />}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full bg-linear-to-br ${gradient}`}
                />
                <span>{name}</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>{counts[name]}</SidebarMenuBadge>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

const LeftSidebar = ({ categoryCounts = {}, ...props }) => (
  <Sidebar className="border-r-0" {...props}>
    <SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-4">
      <Link to="/" aria-label="R4 Hub home">
        <Logo />
      </Link>
    </SidebarHeader>

    <SidebarContent>
      <NavGroup items={mainNav} />
      <CategoryNav counts={categoryCounts} />
    </SidebarContent>

    <SidebarFooter>
      <div className="rounded-2xl border border-border bg-linear-to-br from-blue-500/10 to-purple-500/10 p-4">
        <div className="mb-2 flex items-center gap-2">
          <CrownIcon size={18} className="text-yellow-400" />
          <span className="text-sm font-semibold">Upgrade to Pro</span>
        </div>
        <Text size="text-xs" className="mb-3">Unlock custom themes, analytics & more.</Text>
        <ComingSoon>
          <Button
            className="w-full rounded-xl bg-linear-to-r from-blue-500 to-purple-500 text-sm font-medium text-white"
            disabled
          >
            Upgrade Now
          </Button>
        </ComingSoon>
      </div>
    </SidebarFooter>

    <SidebarRail />
  </Sidebar>
);

export default LeftSidebar;
