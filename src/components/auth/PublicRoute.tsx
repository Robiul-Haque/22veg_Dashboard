import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../redux/hook';
import { verifyToken } from '../../utils/verifyToken';

interface PublicRouteProps {
  children?: React.ReactNode;
}

export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const { isAuthenticated, accessToken, token, user, role: storedRole } = useAppSelector(
    (state) => state.auth
  );

  const localToken = typeof window !== 'undefined' ? localStorage.getItem('veneta_access_token') : null;
  const effectiveToken = accessToken || token || localToken;
  const isAuth = Boolean(isAuthenticated || effectiveToken);

  // If authenticated, redirect directly to user's authorized dashboard
  if (isAuth && effectiveToken) {
    let userRole = (user?.role?.toUpperCase() || (storedRole ? storedRole.toUpperCase() : '')) as
      | 'VENUE'
      | 'SUPPLIER'
      | '';

    if (!userRole) {
      const decoded = verifyToken<{ role?: string }>(effectiveToken);
      if (decoded?.role) {
        userRole = decoded.role.toUpperCase() as 'VENUE' | 'SUPPLIER';
      }
    }

    if (userRole === 'SUPPLIER') {
      return <Navigate to="/dashboard/supplier" replace />;
    }
    return <Navigate to="/dashboard/venue" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default PublicRoute;
