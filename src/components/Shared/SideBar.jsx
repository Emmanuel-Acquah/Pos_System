// ─────────────────────────────────────────────────────────────────
//  src/components/AppSidebar.jsx
// ─────────────────────────────────────────────────────────────────

import { NavLink, useNavigate } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Warehouse,
  Receipt,
  Users,
  UserCircle,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Store,
  ChevronRight,
} from "lucide-react";

import { currentUser } from "./Mockdata";

// ── Nav items ─────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    group: "main",
  },
  { key: "pos", label: "POS Terminal", icon: ShoppingCart, group: "main" },
  { key: "products", label: "Products", icon: Package, group: "management" },
  {
    key: "inventory",
    label: "Inventory",
    icon: Warehouse,
    group: "management",
  },
  { key: "sales", label: "Sales History", icon: Receipt, group: "management" },
  {
    key: "customers",
    label: "Customers",
    icon: UserCircle,
    group: "management",
  },
  { key: "reports", label: "Reports", icon: BarChart3, group: "analytics" },
  { key: "users", label: "Users & Roles", icon: Users, group: "system" },
  { key: "settings", label: "Settings", icon: Settings, group: "system" },
];

const GROUPS = {
  main: { label: "Main" },
  management: { label: "Management" },
  analytics: { label: "Analytics" },
  system: { label: "System" },
};

// ── Component ─────────────────────────────────────────────────────
export default function AppSidebar() {
  const navigate = useNavigate();

  // Group nav items by their group key
  const grouped = Object.keys(GROUPS).reduce((acc, groupKey) => {
    acc[groupKey] = NAV_ITEMS.filter((item) => item.group === groupKey);
    return acc;
  }, {});

  return (
    <Sidebar collapsible="icon">
      {/* ── HEADER ───────────────────────────────────────── */}
      <SidebarHeader className="px-4 py-4 border-b border-sidebar-border group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-3">
        <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary shadow-sm">
            <Store className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="flex flex-1 items-center justify-between min-w-0 group-data-[collapsible=icon]:hidden">
            <div className="min-w-0">
              <p className="text-sm font-bold text-sidebar-foreground leading-none truncate">
                SwiftPOS
              </p>
              <p className="text-[11px] text-sidebar-foreground/50 mt-0.5 truncate">
                {currentUser.store}
              </p>
            </div>
            <SidebarTrigger className="ml-1 h-7 w-7 shrink-0" />
          </div>
        </div>
      </SidebarHeader>

      {/* ── CONTENT ──────────────────────────────────────── */}
      <SidebarContent className="px-2 py-2 gap-0">
        {Object.entries(grouped).map(([groupKey, items], groupIdx) => (
          <SidebarGroup key={groupKey} className="px-0 py-0 mb-1">
            <SidebarGroupLabel className="px-3 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/35 h-7">
              {GROUPS[groupKey].label}
            </SidebarGroupLabel>

            <SidebarMenu>
              {items.map((item) => {
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.key}>
                    <NavLink to={`/${item.key}`} className="w-full">
                      {({ isActive }) => (
                        <div
                          className={[
                            "group relative flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 cursor-pointer overflow-hidden group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0",
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
                          ].join(" ")}
                        >
                          {/* Active left accent stripe */}
                          {isActive && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary group-data-[collapsible=icon]:hidden" />
                          )}

                          <Icon
                            className={[
                              "h-4 w-4 shrink-0 transition-colors",
                              isActive
                                ? "text-primary"
                                : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground",
                            ].join(" ")}
                          />

                          <span className="flex-1 truncate group-data-[collapsible=icon]:hidden">{item.label}</span>

                          {!isActive && (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-transparent group-hover:text-sidebar-foreground/30 transition-colors group-data-[collapsible=icon]:hidden" />
                          )}
                        </div>
                      )}
                    </NavLink>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>

            {/* Divider between groups except the last one */}
            {groupIdx < Object.keys(grouped).length - 1 && (
              <SidebarSeparator className="mt-2 mb-0 bg-sidebar-border/50" />
            )}
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <SidebarFooter className="px-2 py-3 border-t border-sidebar-border">
        <SidebarMenu>
          {/* Notifications */}
          <SidebarMenuItem>
            <NavLink to="/notifications" className="w-full">
              {({ isActive }) => (
                <div className={[
                  "group flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent",
                ].join(" ")}>
                  <Bell className={["h-4 w-4 shrink-0", isActive ? "text-primary" : "text-sidebar-foreground/40"].join(" ")} />
                  <span className="flex-1 group-data-[collapsible=icon]:hidden">Notifications</span>
                  <span className="h-2 w-2 rounded-full bg-red-500 shrink-0 group-data-[collapsible=icon]:hidden" />
                </div>
              )}
            </NavLink>
          </SidebarMenuItem>

          {/* User card */}
          <SidebarMenuItem>
            <div className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-sidebar-accent transition-all cursor-pointer group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
              <Avatar className="h-7 w-7 shrink-0 rounded-lg">
                <AvatarFallback className="rounded-lg bg-primary/20 text-primary text-[11px] font-bold">
                  {currentUser.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-1 flex-col items-start min-w-0 group-data-[collapsible=icon]:hidden">
                <span className="text-[13px] font-semibold text-sidebar-foreground truncate w-full leading-none">
                  {currentUser.name}
                </span>
                <span className="mt-1 text-[11px] text-sidebar-foreground/50">
                  {currentUser.email}
                </span>
              </div>
            </div>
          </SidebarMenuItem>

          {/* Logout */}
          <SidebarMenuItem>
            <button
              onClick={() => navigate("/login")}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all cursor-pointer group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span className="group-data-[collapsible=icon]:hidden">Sign Out</span>
            </button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
