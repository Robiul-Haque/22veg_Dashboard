import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../redux/hook';

export const RoleGuard: React.FC = () => {
  const role = useAppSelector((state) => state.auth?.role);

  if (!role) {
    return <Navigate to="/account-type" replace />;
  }

  return <Outlet />;
};

export { ProtectedRoute } from './ProtectedRoute';
export { PublicRoute } from './PublicRoute';

