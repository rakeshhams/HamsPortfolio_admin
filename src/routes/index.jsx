import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { AuthLayout } from "../layouts/AuthLayout";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { Dashboard } from "../pages/Dashboard";
import LoginForm from "../pages/auth/Login";
import AdminList from "../pages/admin/AdminList";
//Home page file path import
import HomePage from "../pages/Home2/indexHome";
import AboutUs from "../pages/AboutUs/AboutUsIndex";
import OurBusiness from "../pages/OurBusiness/indexOurBusiness";
import ProductService from "../pages/ProductService/indexProductService";
import GoingGreen from "../pages/GoingGreen/indexGoingGreen";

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

          <Route path="about-us" element={<AboutUs />} />
          <Route path="our-business" element={<OurBusiness />} />
          <Route path="product-service" element={<ProductService />} />
          <Route path="going-green" element={<GoingGreen />} />
        </Route>
      </Route>
    </Routes>
  );
}
