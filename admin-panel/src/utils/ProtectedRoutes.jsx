import React, { useContext } from 'react';
import { AdminContext } from '../context/ContexApi';
import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoutes({ children }) {
  const { adminLogin } = useContext(AdminContext);

  if (!adminLogin) {
    return <Navigate to="/login" />;
  }

  // If children are passed, render them, else render <Outlet /> for nested routes
  return children ? children : <Outlet />;
}
