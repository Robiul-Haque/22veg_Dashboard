import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import { AccountType } from '../pages/auth/AccountType';
import { Pricing } from '../pages/auth/Pricing';
import ChoosePlan from '../pages/auth/ChoosePlan';
import { VenueAuth } from '../pages/auth/VenueAuth';
import { SupplierAuth } from '../pages/auth/SupplierAuth';
import { RoleGuard, PricingGuard } from '../components/auth/RouteGuards';
import { VenueDashboardPage } from '../pages/venueDashboard';
import { SupplierDashboardPage } from '../pages/supplierDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/account-type',
    element: <AccountType />,
  },
  {
    path: '/dashboard/venue',
    element: <VenueDashboardPage />,
  },
  {
    path: '/dashboard/supplier',
    element: <SupplierDashboardPage />,
  },
  {
    element: <RoleGuard />,
    children: [
      {
        path: '/pricing',
        element: <Pricing />,
      },
      {
        path: '/choose-plan',
        element: <ChoosePlan />,
      },
      {
        element: <PricingGuard />,
        children: [
          {
            path: '/auth/venue',
            element: <VenueAuth />,
          },
          {
            path: '/auth/supplier',
            element: <SupplierAuth />,
          },
        ],
      },
    ],
  },
  {
    path: '*', 
    element: <Navigate to="/" replace />,
  },
]);
