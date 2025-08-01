import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AddProduct from "./Pages/AddProduct";
import ViewProduct from "./Pages/ViewProduct";
import OrderDetail from "./Pages/OrderDetail";
import ChangePassword from "./Pages/ChangePassword";
import UserDetail from "./Pages/User";
import Dashboard from "./Pages/Dashboard";
import ContextApi from "./context/ContexApi";
import Category from "./Pages/Category";
import ViewCategory from "./Pages/ViewCategory";
import Login from "./Pages/Login";
import PrivateRoutes from "./utils/PrivateRoutes";
import ProtectedRoutes from "./utils/ProtectedRoutes";
import AdminDashboard from "./Component/AdminDashboard";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextApi>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/admin-dashboard" />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/admin-dashboard"
            element={
              <PrivateRoutes>
                <ProtectedRoutes>
                  <AdminDashboard />
                </ProtectedRoutes>
              </PrivateRoutes>
            }
          >
            <Route index element={<Dashboard />} />

            <Route
              path="/admin-dashboard/add-product/:id?"
              element={<AddProduct />}
            />
            <Route
              path="/admin-dashboard/view-product"
              element={<ViewProduct />}
            />
            <Route path="/admin-dashboard/category" element={<Category />} />
            <Route path="/admin-dashboard/category/:id" element={<Category />} />
            <Route
              path="/admin-dashboard/view-category"
              element={<ViewCategory />}
            />
            <Route
              path="/admin-dashboard/order-page"
              element={<OrderDetail />}
            />
            <Route
              path="/admin-dashboard/change-password"
              element={<ChangePassword />}
            />
            <Route
              path="/admin-dashboard/user-detail"
              element={<UserDetail />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ContextApi>
  </StrictMode>
);
