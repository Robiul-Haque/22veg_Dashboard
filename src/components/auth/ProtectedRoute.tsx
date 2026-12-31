import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../redux/hook';
import { verifyToken } from '../../utils/verifyToken';

interface ProtectedRouteProps {
  allowedRole?: 'VENUE' | 'SUPPLIER' | ('VENUE' | 'SUPPLIER')[];
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRole, children }) => {
  const location = useLocation();
  const { isAuthenticated, accessToken, token, user, role: storedRole } = useAppSelector(
    (state) => state.auth
  );

  const effectiveToken = accessToken || token;
  // Wait for the one-time session restore before deciding to redirect.
  const isInitialized = useAppSelector((state) => state.auth.isInitialized);
  const isAuth = Boolean(isAuthenticated || effectiveToken);

  if (!isInitialized) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#013220] border-t-transparent animate-spin" />
      </div>
    );
  }

  // 1. If not authenticated, redirect to /login with return location
  if (!isAuth || !effectiveToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Determine user role from Redux state OR by decoding JWT payload synchronously
  let userRole = (user?.role?.toUpperCase() || (storedRole ? storedRole.toUpperCase() : '')) as | 'VENUE' | 'SUPPLIER' | '';

  if (!userRole && effectiveToken) {
    const decoded = verifyToken<{ role?: string }>(effectiveToken);
    if (decoded?.role) {
      userRole = decoded.role.toUpperCase() as 'VENUE' | 'SUPPLIER';
    }
  }

  // 3. Role authorization check
  if (allowedRole) {
    const allowed = Array.isArray(allowedRole) ? allowedRole : [allowedRole];

    if (!userRole) {
      // If role cannot be determined, safely redirect to login
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // If current role is not allowed for this route, redirect to the user's appropriate dashboard
    if (!allowed.includes(userRole)) {
      if (userRole === 'SUPPLIER') {
        return <Navigate to="/dashboard/supplier" replace />;
      }
      if (userRole === 'VENUE') {
        return <Navigate to="/dashboard/venue" replace />;
      }
      return <Navigate to="/login" replace />;
    }
  }

  return (
    <React.Suspense
      fallback={
        <div className="min-h-[400px] w-full flex items-center justify-center p-12">
          <div className="w-8 h-8 rounded-full border-2 border-[#013220] border-t-transparent animate-spin" />
        </div>
      }
    >
      {children ? <>{children}</> : <Outlet />}
    </React.Suspense>
  );
};

export default ProtectedRoute;