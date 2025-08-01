import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AdminContext } from '../context/ContexApi';

export default function PrivateRoutes({children}) {
  const { adminLogin, loading } = useContext(AdminContext);

  if (loading) return <div>Loading...</div>;

  return adminLogin ? children : <Navigate to="/login" />;
}
2