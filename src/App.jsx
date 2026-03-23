// ─────────────────────────────────────────────────────────────────
//  src/App.jsx
// ─────────────────────────────────────────────────────────────────

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/layout/Layout";
import Loader from "@/components/Shared/Loader";

// ── Lazy-loaded pages ─────────────────────────────────────────────
const DashboardPage    = lazy(() => import("@/Pages/DashBoardPage"));
const POSPage          = lazy(() => import("@/Pages/POSPage"));
const ProductsPage     = lazy(() => import("@/Pages/ProductPage"));
const InventoryPage    = lazy(() => import("@/Pages/InventoryPage"));
const SalesPage        = lazy(() => import("@/Pages/SalesPage"));
const CustomersPage    = lazy(() => import("@/Pages/CustomersPage"));
const ReportsPage      = lazy(() => import("@/Pages/ReportsPage"));
const UsersPage        = lazy(() => import("@/Pages/UsersPage"));
const SettingsPage     = lazy(() => import("@/Pages/SettingsPage"));
const NotificationPage = lazy(() => import("@/Pages/NotificationPage"));
const AuthPage         = lazy(() => import("@/Pages/Auth/Authpage"));
const NotFoundPage     = lazy(() => import("@/Pages/NofFoundPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          {/* Public route — no sidebar */}
          <Route path="/login" element={<AuthPage />} />

          {/* Protected routes — all wrapped in Layout (sidebar + header) */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard"     element={<DashboardPage />} />
            <Route path="pos"           element={<POSPage />} />
            <Route path="products"      element={<ProductsPage />} />
            <Route path="inventory"     element={<InventoryPage />} />
            <Route path="sales"         element={<SalesPage />} />
            <Route path="customers"     element={<CustomersPage />} />
            <Route path="reports"       element={<ReportsPage />} />
            <Route path="users"         element={<UsersPage />} />
            <Route path="settings"      element={<SettingsPage />} />
            <Route path="notifications" element={<NotificationPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
