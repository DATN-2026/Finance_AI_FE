// File: src/routes/AppRoutes.jsx
import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AdminLayout from "../components/admin/layout/AdminLayout";
import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import AdminAiMonitoring from "../pages/admin/AdminAiMonitoring";
import AdminCategories from "../pages/admin/AdminCategories";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import Budget from "../pages/user/Budget";
import Categories from "../pages/user/Categories";
import CreateBudget from "../pages/user/CreateBudget";
import CreateCategory from "../pages/user/CreateCategory";
import CreateTransaction from "../pages/user/CreateTransaction";
import Dashboard from "../pages/user/Dashboard";
import Goals from "../pages/user/Goals";
import Reports from "../pages/user/Reports";
import Settings from "../pages/user/Settings";
import Transactions from "../pages/user/Transactions";

const AUTH_PATHS = ["/login", "/register", "/forgot-password"];

const AppRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    const isAuthRoute = AUTH_PATHS.includes(location.pathname);

    const previousHtmlOverflow = htmlElement.style.overflow;
    const previousBodyOverflow = bodyElement.style.overflow;
    const previousHtmlOverscroll = htmlElement.style.overscrollBehaviorY;
    const previousBodyOverscroll = bodyElement.style.overscrollBehaviorY;

    if (isAuthRoute) {
      htmlElement.style.overflow = "hidden";
      bodyElement.style.overflow = "hidden";
      htmlElement.style.overscrollBehaviorY = "none";
      bodyElement.style.overscrollBehaviorY = "none";
    } else {
      htmlElement.style.overflow = "";
      bodyElement.style.overflow = "";
      htmlElement.style.overscrollBehaviorY = "";
      bodyElement.style.overscrollBehaviorY = "";
    }

    return () => {
      htmlElement.style.overflow = previousHtmlOverflow;
      bodyElement.style.overflow = previousBodyOverflow;
      htmlElement.style.overscrollBehaviorY = previousHtmlOverscroll;
      bodyElement.style.overscrollBehaviorY = previousBodyOverscroll;
    };
  }, [location.pathname]);

  return (
    <Routes>
      <Route element={<Login />} path="/login" />
      <Route element={<Register />} path="/register" />
      <Route element={<ForgotPassword />} path="/forgot-password" />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />} path="/">
          <Route element={<Navigate replace to="/dashboard" />} index />
          <Route element={<Dashboard />} path="dashboard" />
          <Route element={<Transactions />} path="transactions" />
          <Route element={<CreateTransaction />} path="transactions/create" />
          <Route element={<CreateTransaction />} path="transactions/update/:id" />
          <Route element={<Budget />} path="budget" />
          <Route element={<CreateBudget />} path="budget/create" />
          <Route element={<CreateBudget />} path="budget/update/:id" />
          <Route element={<Categories />} path="categories" />
          <Route element={<CreateCategory />} path="categories/create" />
          <Route element={<Reports />} path="reports" />
          <Route element={<Goals />} path="goals" />
          <Route element={<Settings />} path="settings" />
        </Route>
      </Route>

      <Route element={<ProtectedRoute requireAdmin />}>
        <Route element={<AdminLayout />} path="/admin">
          <Route element={<Navigate replace to="/admin/dashboard" />} index />
          <Route element={<AdminDashboard />} path="dashboard" />
          <Route element={<AdminUsers />} path="users" />
          <Route element={<AdminCategories />} path="categories" />
          <Route element={<AdminAiMonitoring />} path="ai-monitoring" />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
