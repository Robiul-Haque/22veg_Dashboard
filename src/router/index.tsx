/* eslint-disable react-refresh/only-export-components */
import React, { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import LandingPage from '../pages/landingPage';
import { ProtectedRoute, PublicRoute } from '../components/auth/RouteGuards';

// Lazy-loaded Auth Routes (downloaded on demand)
const Login = lazy(() => import('../pages/auth/Login'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'));
const AccountType = lazy(() => import('../pages/auth/AccountType'));
const Pricing = lazy(() => import('../pages/auth/Pricing').then((m) => ({ default: m.Pricing })));
const ChoosePlan = lazy(() => import('../pages/auth/ChoosePlan'));
const VenueAuth = lazy(() => import('../pages/auth/VenueAuth'));
const SupplierAuth = lazy(() => import('../pages/auth/SupplierAuth'));

// Lazy-loaded Venue Dashboard
const VenueDashboardPage = lazy(() => import('../pages/venueDashboard'));
const Overview = lazy(() => import('../pages/venueDashboard/Overview'));
const OrdersPage = lazy(() => import('../pages/venueDashboard/OrdersPage').then((m) => ({ default: m.OrdersPage })));
const CreateOrderPage = lazy(() => import('../pages/venueDashboard/CreateOrderPage'));
const CompareSupplier = lazy(() => import('../pages/venueDashboard/CompareSupplier'));
const PreviousOrder = lazy(() => import('../pages/venueDashboard/PreviousOrder'));
const FavouritesPage = lazy(() => import('../pages/venueDashboard/FavouritesPage'));
const Confirm = lazy(() => import('../pages/venueDashboard/Confirm'));
const InvoicesPage = lazy(() => import('../pages/venueDashboard/InvoicesPage'));
const StatementsPage = lazy(() => import('../pages/venueDashboard/StatementsPage'));
const StartSearch = lazy(() => import('../pages/venueDashboard/StartSearch').then((m) => ({ default: m.StartSearch })));
const SettingsPage = lazy(() => import('../pages/venueDashboard/SettingsPage'));
const OrderTemplatesOverviewPage = lazy(() => import('../pages/venueDashboard/OrderTemplatesOverviewPage'));
const CreateTemplateOrderPage = lazy(() => import('../pages/venueDashboard/CreateTemplateOrderPage'));
const TemplateDetailsPage = lazy(() => import('../pages/venueDashboard/TemplateDetailsPage'));

// Venue Settings
const AccountOwner = lazy(() => import('../components/venueDashboard/Settings/AccountOwner/AccountOwner'));
const BillingSubscription = lazy(() => import('../components/venueDashboard/Settings/BillingSubscription/BillingSubscription'));
const CompanyDetails = lazy(() => import('../components/venueDashboard/Settings/CompanyDetails/CompanyDetails'));
const VenueDeliverySettings = lazy(() => import('../components/venueDashboard/Settings/VenueDeliverySettings'));
const HelpSupport = lazy(() => import('../components/venueDashboard/Settings/HelpSupport/HelpSupport'));
const Notifications = lazy(() => import('../components/venueDashboard/Settings/Notifications/Notifications'));
const PaymentDetails = lazy(() => import('../components/venueDashboard/Settings/PaymentDetails/PaymentDetails'));
const Security = lazy(() => import('../components/venueDashboard/Settings/Security/Security'));
const TeamMembers = lazy(() => import('../components/venueDashboard/Settings/TeamMembers/TeamMembers'));

// Lazy-loaded Supplier Dashboard
const SupplierDashboardPage = lazy(() => import('../pages/supplierDashboard'));
const SupplierOrdersPage = lazy(() => import('../pages/supplierDashboard/OrdersPage'));
const SupplierStatementsPage = lazy(() => import('../pages/supplierDashboard/StatementsPage'));
const SupplierCreditRequestsPage = lazy(() => import('../pages/supplierDashboard/CreditRequestsPage'));
const SupplierInvoicesPage = lazy(() => import('../pages/supplierDashboard/InvoicesPage'));
const SupplierManagePricePage = lazy(() => import('../pages/supplierDashboard/ManagePricePage'));
const SupplierReviewsPage = lazy(() => import('../pages/supplierDashboard/ReviewsPage'));
const SupplierSettingsPage = lazy(() => import('../pages/supplierDashboard/SettingsPage'));

// Supplier Settings
const SupplierAccountOwner = lazy(() => import('../components/supplierDashboard/Settings/AccountOwner'));
const SupplierBillingSubscription = lazy(() => import('../components/supplierDashboard/Settings/BillingSubscription'));
const SupplierCompanyDetails = lazy(() => import('../components/supplierDashboard/Settings/CompanyDetails'));
const SupplierDeliveryDetails = lazy(() => import('../components/supplierDashboard/Settings/DeliveryDetails'));
const SupplierNotifications = lazy(() => import('../components/supplierDashboard/Settings/Notifications'));
const SupplierPaymentDetails = lazy(() => import('../components/supplierDashboard/Settings/PaymentDetails'));
const SupplierSecurity = lazy(() => import('../components/supplierDashboard/Settings/Security'));
const SupplierTeamMembers = lazy(() => import('../components/supplierDashboard/Settings/TeamMembers'));

// 404 Pages
const NotFound = lazy(() => import('../pages/notFound'));
const DashboardNotFound = lazy(() => import('../components/dashboard/DashboardNotFound'));
const LegalPage = lazy(() => import('../pages/landingPage/LegalPage'));
const UserDocumentsPage = lazy(() => import('../pages/shared/UserDocumentsPage'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/terms',
    element: <LegalPage />,
  },
  {
    path: '/privacy',
    element: <LegalPage />,
  },
  {
    path: '/cookies',
    element: <LegalPage />,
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
          { path: 'documents', element: <UserDocumentsPage /> },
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
              { path: 'delivery', element: <VenueDeliverySettings /> },
              { path: 'owner', element: <AccountOwner /> },
              { path: 'payment', element: <PaymentDetails /> },
              { path: 'notifications', element: <Notifications /> },
              { path: 'team', element: <TeamMembers /> },
              { path: 'security', element: <Security /> },
              { path: 'billing', element: <BillingSubscription /> },
              { path: 'help', element: <HelpSupport /> },
            ],
          },
          { path: '*', element: <DashboardNotFound role="VENUE" /> },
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
          { path: 'documents', element: <UserDocumentsPage /> },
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
          { path: '*', element: <DashboardNotFound role="SUPPLIER" /> },
        ],
      },
    ],
  },
  {
    path: '*',
    element: (
      <React.Suspense fallback={<div className="min-h-screen bg-[#FAF9F5]" />}>
        <NotFound />
      </React.Suspense>
    ),
  },
]);

export default router;