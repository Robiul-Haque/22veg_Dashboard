import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

export const RoleGuard: React.FC = () => {
  const role = useAppSelector((state) => state.auth?.role);

  if (!role) {
    return <Navigate to="/account-type" replace />;
  }

  return <Outlet />;
};

export const PricingGuard: React.FC = () => {
  const pricingTier = useAppSelector((state) => state.auth?.pricingTier);

  if (!pricingTier) {
    return <Navigate to="/pricing" replace />;
  }

  return <Outlet />;
};
