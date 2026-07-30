import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import { AccountType } from '../pages/auth/AccountType';
import { Pricing } from '../pages/auth/Pricing';
import ChoosePlan from '../pages/auth/ChoosePlan';
import { VenueAuth } from '../pages/auth/VenueAuth';
import { SupplierAuth } from '../pages/auth/SupplierAuth';
import { RoleGuard, PricingGuard } from '../components/auth/RouteGuards';
import { VenueDashboardPage } from '../pages/venueDashboard';
import { OrdersPage as VenueOrdersPage } from "../pages/venueDashboard/OrdersPage";
import { CreateOrderPage } from '../pages/venueDashboard/CreateOrderPage';
import { InvoicesPage as VenueInvoicesPage } from '../pages/venueDashboard/InvoicesPage';
import { FavouritesPage } from '../pages/venueDashboard/FavouritesPage';
import { SettingsPage as VenueSettingsPage } from '../pages/venueDashboard/SettingsPage';
import { SupplierDashboardPage } from '../pages/supplierDashboard';
import { ManagePricePage } from '../pages/supplierDashboard/ManagePricePage';
import { OrdersPage } from '../pages/supplierDashboard/OrdersPage';
import { ReviewsPage } from '../pages/supplierDashboard/ReviewsPage';
import { InvoicesPage } from '../pages/supplierDashboard/InvoicesPage';
import { CreditRequestsPage } from '../pages/supplierDashboard/CreditRequestsPage';
import { SettingsPage } from '../pages/supplierDashboard/SettingsPage';
import SupplierCompanyDetails from '../components/supplierDashboard/Settings/CompanyDetails';
import SupplierAccountOwner from '../components/supplierDashboard/Settings/AccountOwner';
import SupplierPaymentDetails from '../components/supplierDashboard/Settings/PaymentDetails';
import SupplierDeliveryDetails from '../components/supplierDashboard/Settings/DeliveryDetails';
import SupplierTeamMembers from '../components/supplierDashboard/Settings/TeamMembers';
import SupplierNotifications from '../components/supplierDashboard/Settings/Notifications';
import SupplierSecurity from '../components/supplierDashboard/Settings/Security';
import SupplierBillingSubscription from '../components/supplierDashboard/Settings/BillingSubscription';
import { StartSearch } from '../pages/venueDashboard/StartSearch';
import CompareSupplier from '../pages/venueDashboard/CompareSupplier';
import { Overview } from '../pages/venueDashboard/Overview';
import { Confirm } from '../pages/venueDashboard/Confirm';
import { PreviousOrder } from '../pages/venueDashboard/PreviousOrder';
import StatementsPage from '../pages/venueDashboard/StatementsPage';
import CompanyDetails from '../components/venueDashboard/Settings/CompanyDetails/CompanyDetails';
import AccountOwner from '../components/venueDashboard/Settings/AccountOwner/AccountOwner';
import PaymentDetails from '../components/venueDashboard/Settings/PaymentDetails/PaymentDetails';
import TeamMembers from '../components/venueDashboard/Settings/TeamMembers/TeamMembers';
import Notifications from '../components/venueDashboard/Settings/Notifications/Notifications';
import Security from '../components/venueDashboard/Settings/Security/Security';
import BillingSubscription from '../components/venueDashboard/Settings/BillingSubscription/BillingSubscription';
import HelpSupport from '../components/venueDashboard/Settings/HelpSupport/HelpSupport';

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
    children: [
      {
        path: 'orders',
        element: <VenueOrdersPage />,
      },
      {
        path: 'create-order',
        element: <CreateOrderPage />,
      },
      {
        path: 'start-search',
        element: <StartSearch />,
      },
      {
        path: 'compare-suppliers',
        element: <CompareSupplier />,
      },
      {
        path: 'overview',
        element: <Overview />,
      },
      {
        path: 'confirm',
        element: <Confirm />,
      },
      {
        path: 'previous-order',
        element: <PreviousOrder />,
      },
      {
        path: 'statements',
        element: <StatementsPage />,
      },
      {
        path: 'invoices',
        element: <VenueInvoicesPage />,
      },
      {
        path: 'favourites',
        element: <FavouritesPage />,
      },
      {
        path: 'settings',
        element: <VenueSettingsPage />,
        children: [
          {
            index: true,
            element: <Navigate to="company-datails" replace />,
          },
          {
            path: 'company-datails',
            element: <CompanyDetails />,
          },
          {
            path: 'account-owner',
            element: <AccountOwner />,
          },
          {
            path: 'payment-datails',
            element: <PaymentDetails />,
          },
          {
            path: 'team-members',
            element: <TeamMembers />,
          },
          {
            path: 'notifications',
            element: <Notifications />,
          },
          {
            path: 'security',
            element: <Security />,
          },
          {
            path: 'billing-subscriptions',
            element: <BillingSubscription />,
          },
          {
            path: 'help-support',
            element: <HelpSupport />,
          },
        ]
      },
    ],
  },
  {
    path: '/dashboard/supplier',
    element: <SupplierDashboardPage />,
    children: [
      {
        path: 'manage-price',
        element: <ManagePricePage />,
      },
      {
        path: 'orders',
        element: <OrdersPage />,
      },
      {
        path: 'reviews',
        element: <ReviewsPage />,
      },
      {
        path: 'invoices',
        element: <InvoicesPage />,
      },
      {
        path: 'credit-requests',
        element: <CreditRequestsPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
        children: [
          {
            index: true,
            element: <Navigate to="company-details" replace />,
          },
          {
            path: 'company-details',
            element: <SupplierCompanyDetails />,
          },
          {
            path: 'account-owner',
            element: <SupplierAccountOwner />,
          },
          {
            path: 'payment-details',
            element: <SupplierPaymentDetails />,
          },
          {
            path: 'delivery-details',
            element: <SupplierDeliveryDetails />,
          },
          {
            path: 'team-members',
            element: <SupplierTeamMembers />,
          },
          {
            path: 'notifications',
            element: <SupplierNotifications />,
          },
          {
            path: 'security',
            element: <SupplierSecurity />,
          },
          {
            path: 'billing-subscription',
            element: <SupplierBillingSubscription />,
          },
        ],
      },
    ],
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
