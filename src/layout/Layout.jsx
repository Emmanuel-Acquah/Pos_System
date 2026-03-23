

import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import AppSidebar from "@/components/Shared/SideBar";
import { currentUser } from "@/components/Shared/Mockdata";
import Header from "@/components/Shared/Header";

const PAGE_TITLES = {
  dashboard: "Dashboard",
  pos: "POS Terminal",
  products: "Products",
  inventory: "Inventory",
  sales: "Sales History",
  customers: "Customers",
  reports: "Reports & Analytics",
  users: "Users & Roles",
  settings: "Settings",
};

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Derive the active page key from the current URL
  // e.g. "/products" → "products"
  const activePage = location.pathname.replace("/", "") || "dashboard";

  const pageTitle = PAGE_TITLES[activePage] ?? "SwiftPOS";

  return (
    <SidebarProvider>
      {/* Sidebar — gets the active page from the URL */}
      <AppSidebar
        role={currentUser.role}
        activePage={activePage}
        onNavigate={(page) => navigate(`/${page}`)}
        onLogout={() => navigate("/login")}
      />

      {/* Main area */}
      <SidebarInset className="flex flex-col min-h-svh bg-background">
        {/* Top header */}
      <Header
      pageTitle={pageTitle}
      />        

        {/* Page content — React Router renders the matched page here */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
