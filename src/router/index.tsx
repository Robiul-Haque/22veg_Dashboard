import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';
import AccountType from '../pages/auth/AccountType';
import { Pricing } from '../pages/auth/Pricing';
import ChoosePlan from '../pages/auth/ChoosePlan';
import VenueAuth from '../pages/auth/VenueAuth';
import SupplierAuth from '../pages/auth/SupplierAuth';
import VenueDashboardPage from '../pages/venueDashboard';
import SupplierDashboardPage from '../pages/supplierDashboard';
import { ProtectedRoute, PublicRoute } from '../components/auth/RouteGuards';

// Venue Dashboard Subpages
import Overview from '../pages/venueDashboard/Overview';
import { OrdersPage } from '../pages/venueDashboard/OrdersPage';
import CreateOrderPage from '../pages/venueDashboard/CreateOrderPage';
import CompareSupplier from '../pages/venueDashboard/CompareSupplier';
import PreviousOrder from '../pages/venueDashboard/PreviousOrder';
import FavouritesPage from '../pages/venueDashboard/FavouritesPage';
import Confirm from '../pages/venueDashboard/Confirm';
import InvoicesPage from '../pages/venueDashboard/InvoicesPage';
import StatementsPage from '../pages/venueDashboard/StatementsPage';
import SupplierStatementsPage from '../pages/supplierDashboard/StatementsPage';
import { StartSearch } from '../pages/venueDashboard/StartSearch';
import SettingsPage from '../pages/venueDashboard/SettingsPage';
import OrderTemplatesOverviewPage from '../pages/venueDashboard/OrderTemplatesOverviewPage';
import CreateTemplateOrderPage from '../pages/venueDashboard/CreateTemplateOrderPage';
import TemplateDetailsPage from '../pages/venueDashboard/TemplateDetailsPage';

// Venue Settings Subcomponents
import AccountOwner from '../components/venueDashboard/Settings/AccountOwner/AccountOwner';
import BillingSubscription from '../components/venueDashboard/Settings/BillingSubscription/BillingSubscription';
import CompanyDetails from '../components/venueDashboard/Settings/CompanyDetails/CompanyDetails';
import HelpSupport from '../components/venueDashboard/Settings/HelpSupport/HelpSupport';
import Notifications from '../components/venueDashboard/Settings/Notifications/Notifications';
import PaymentDetails from '../components/venueDashboard/Settings/PaymentDetails/PaymentDetails';
import Security from '../components/venueDashboard/Settings/Security/Security';
import TeamMembers from '../components/venueDashboard/Settings/TeamMembers/TeamMembers';

// Supplier Dashboard Subpages
import SupplierOrdersPage from '../pages/supplierDashboard/OrdersPage';
import SupplierCreditRequestsPage from '../pages/supplierDashboard/CreditRequestsPage';
import SupplierInvoicesPage from '../pages/supplierDashboard/InvoicesPage';
import SupplierManagePricePage from '../pages/supplierDashboard/ManagePricePage';
import SupplierReviewsPage from '../pages/supplierDashboard/ReviewsPage';
import SupplierSettingsPage from '../pages/supplierDashboard/SettingsPage';

// Supplier Settings Subcomponents
import SupplierAccountOwner from '../components/supplierDashboard/Settings/AccountOwner';
import SupplierBillingSubscription from '../components/supplierDashboard/Settings/BillingSubscription';
import SupplierCompanyDetails from '../components/supplierDashboard/Settings/CompanyDetails';
import SupplierDeliveryDetails from '../components/supplierDashboard/Settings/DeliveryDetails';
import SupplierNotifications from '../components/supplierDashboard/Settings/Notifications';
import SupplierPaymentDetails from '../components/supplierDashboard/Settings/PaymentDetails';
import SupplierSecurity from '../components/supplierDashboard/Settings/Security';
import SupplierTeamMembers from '../components/supplierDashboard/Settings/TeamMembers';

// landing page
import LandingPage from '../pages/landingPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  // Public/Guest-only Auth Routes (redirects to dashboard if already authenticated)
  {
    element: <PublicRoute />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: '/reset-password',
        element: <ResetPassword />,
      },
      {
        path: '/account-type',
        element: <AccountType />,
      },
      {
        path: '/pricing',
        element: <Pricing />,
      },
      {
        path: '/choose-plan',
        element: <ChoosePlan />,
      },
      {
        path: '/signup/venue',
        element: <VenueAuth />,
      },
      {
        path: '/signup/supplier',
        element: <SupplierAuth />,
      },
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
  // Protected Venue Dashboard Routes (Requires Authentication & VENUE role)
  {
    element: <ProtectedRoute allowedRole="VENUE" />,
    children: [
      {
        path: '/dashboard/venue',
        element: <VenueDashboardPage />,
        children: [
          { index: true, element: <Overview /> },
          { path: 'overview', element: <Overview /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'create-order', element: <CreateOrderPage /> },
          { path: 'start-search', element: <StartSearch /> },
          { path: 'compare-supplier', element: <CompareSupplier /> },
          { path: 'compare-suppliers', element: <CompareSupplier /> },
          { path: 'previous-order', element: <PreviousOrder /> },
          { path: 'favourites', element: <FavouritesPage /> },
          { path: 'confirm', element: <Confirm /> },
          { path: 'invoices', element: <InvoicesPage /> },
          { path: 'statements', element: <StatementsPage /> },
          { path: 'order-templates', element: <OrderTemplatesOverviewPage /> },
          { path: 'order-templates/create', element: <CreateTemplateOrderPage /> },
          { path: 'order-templates/edit/:id', element: <CreateTemplateOrderPage /> },
          { path: 'order-templates/:id', element: <TemplateDetailsPage /> },
          {
            path: 'settings',
            element: <SettingsPage />,
            children: [
              { index: true, element: <Navigate to="company" replace /> },
              { path: 'company', element: <CompanyDetails /> },
              { path: 'owner', element: <AccountOwner /> },
              { path: 'payment', element: <PaymentDetails /> },
              { path: 'notifications', element: <Notifications /> },
              { path: 'team', element: <TeamMembers /> },
              { path: 'security', element: <Security /> },
              { path: 'billing', element: <BillingSubscription /> },
              { path: 'help', element: <HelpSupport /> },
            ],
          },
        ],
      },
    ],
  },
  // Protected Supplier Dashboard Routes (Requires Authentication & SUPPLIER role)
  {
    element: <ProtectedRoute allowedRole="SUPPLIER" />,
    children: [
      {
        path: '/dashboard/supplier',
        element: <SupplierDashboardPage />,
        children: [
          { index: true, element: <SupplierOrdersPage /> },
          { path: 'orders', element: <SupplierOrdersPage /> },
          { path: 'statements', element: <SupplierStatementsPage /> },
          { path: 'credit-requests', element: <SupplierCreditRequestsPage /> },
          { path: 'invoices', element: <SupplierInvoicesPage /> },
          { path: 'manage-price', element: <SupplierManagePricePage /> },
          { path: 'reviews', element: <SupplierReviewsPage /> },
          {
            path: 'settings',
            element: <SupplierSettingsPage />,
            children: [
              { index: true, element: <Navigate to="company" replace /> },
              { path: 'company', element: <SupplierCompanyDetails /> },
              { path: 'delivery', element: <SupplierDeliveryDetails /> },
              { path: 'owner', element: <SupplierAccountOwner /> },
              { path: 'payment', element: <SupplierPaymentDetails /> },
              { path: 'notifications', element: <SupplierNotifications /> },
              { path: 'team', element: <SupplierTeamMembers /> },
              { path: 'security', element: <SupplierSecurity /> },
              { path: 'billing', element: <SupplierBillingSubscription /> },
              { path: 'help', element: <HelpSupport /> },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);

export default router;