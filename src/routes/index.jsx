import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { AuthLayout } from "../layouts/AuthLayout";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { Dashboard } from "../pages/Dashboard";
import LoginForm from "../pages/auth/Login";
import AdminList from "../pages/admin/AdminList";
//Home page file path import
import HomePage from "../pages/Home2/indexHome";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginForm />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/*" element={<MainLayout />}>
          {/* <Route path="" element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} /> */}
          <Route path="" element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="admin-list" element={<AdminList />} />
        </Route>
      </Route>
    </Routes>
  );
}
