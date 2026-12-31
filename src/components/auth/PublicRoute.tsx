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

  const effectiveToken = accessToken || token;
  const isInitialized = useAppSelector((state) => state.auth.isInitialized);
  const isAuth = Boolean(isAuthenticated || effectiveToken);

  if (!isInitialized) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#FAF9F5]">
        <div className="w-8 h-8 rounded-full border-2 border-[#013220] border-t-transparent animate-spin" />
      </div>
    );
  }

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

  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen w-full flex items-center justify-center bg-[#FAF9F5]">
          <div className="w-8 h-8 rounded-full border-2 border-[#013220] border-t-transparent animate-spin" />
        </div>
      }
    >
      {children ? <>{children}</> : <Outlet />}
    </React.Suspense>
  );
};

export default PublicRoute;
