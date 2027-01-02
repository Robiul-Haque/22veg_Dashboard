export interface RouteMeta {
  path: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
}

const BRAND = '22Veg';

const buildSeoTitle = (title: string) => `${title} | ${BRAND}`;

/**
 * Venue (user) dashboard route metadata.
 * Central source for page names, document titles and meta descriptions.
 */
export const VENUE_ROUTES: Record<string, RouteMeta> = {
  overview: {
    path: '/dashboard/venue',
    name: 'Overview',
    title: 'Dashboard Overview',
    seoTitle: buildSeoTitle('Dashboard Overview'),
    description: 'Overview of your orders, spending, pending credits and recent activity.',
  },
  orders: {
    path: '/dashboard/venue/orders',
    name: 'Orders',
    title: 'Orders',
    seoTitle: buildSeoTitle('Orders'),
    description: 'Track your produce orders, confirmations, invoices and credit notes.',
  },
  createOrder: {
    path: '/dashboard/venue/create-order',
    name: 'Create New Order',
    title: 'Create New Order',
    seoTitle: buildSeoTitle('Create New Order'),
    description: 'Start a new produce order from search, previous orders, favourites or a template.',
  },
  startSearch: {
    path: '/dashboard/venue/start-search',
    name: 'Start Search',
    title: 'Start Search',
    seoTitle: buildSeoTitle('Start Search'),
    description: 'Search fresh produce from verified suppliers and add items to your order.',
  },
  compareSuppliers: {
    path: '/dashboard/venue/compare-supplier',
    name: 'Compare Suppliers',
    title: 'Compare Suppliers',
    seoTitle: buildSeoTitle('Compare Suppliers'),
    description: 'Compare supplier prices for the items in your basket and choose the best offer.',
  },
  compareSuppliersAlt: {
    path: '/dashboard/venue/compare-suppliers',
    name: 'Compare Suppliers',
    title: 'Compare Suppliers',
    seoTitle: buildSeoTitle('Compare Suppliers'),
    description: 'Compare supplier prices for the items in your basket and choose the best offer.',
  },
  previousOrder: {
    path: '/dashboard/venue/previous-order',
    name: 'Previous Orders',
    title: 'Previous Orders',
    seoTitle: buildSeoTitle('Previous Orders'),
    description: 'Reorder items from your previous orders in a few clicks.',
  },
  favourites: {
    path: '/dashboard/venue/favourites',
    name: 'Favourites',
    title: 'Favourites',
    seoTitle: buildSeoTitle('Favourites'),
    description: 'View and manage your favourite products and suppliers.',
  },
  confirm: {
    path: '/dashboard/venue/confirm',
    name: 'Confirm Order',
    title: 'Confirm Order',
    seoTitle: buildSeoTitle('Confirm Order'),
    description: 'Review delivery details and confirm your produce order.',
  },
  invoices: {
    path: '/dashboard/venue/invoices',
    name: '22 Veg Invoices',
    title: '22 Veg Invoices',
    seoTitle: buildSeoTitle('22 Veg Invoices'),
    description: 'View subscription invoices and commission charges in one place.',
  },
  statements: {
    path: '/dashboard/venue/statements',
    name: 'Statements',
    title: 'Statements',
    seoTitle: buildSeoTitle('Statements'),
    description: 'View monthly account summaries, invoices, credit notes and transaction history.',
  },
  documents: {
    path: '/dashboard/venue/documents',
    name: 'Legal Documents',
    title: 'Legal Documents',
    seoTitle: buildSeoTitle('Legal Documents'),
    description: 'Review published agreements and confirm acceptance for your account.',
  },
  orderTemplates: {
    path: '/dashboard/venue/order-templates',
    name: 'Order Templates',
    title: 'Order Templates',
    seoTitle: buildSeoTitle('Order Templates'),
    description: 'Manage your saved order templates for faster repeat ordering.',
  },
  createOrderTemplate: {
    path: '/dashboard/venue/order-templates/create',
    name: 'Create Order Template',
    title: 'Create Order Template',
    seoTitle: buildSeoTitle('Create Order Template'),
    description: 'Build a new order template from your preferred produce items.',
  },
  editOrderTemplate: {
    path: '/dashboard/venue/order-templates/edit/:id',
    name: 'Edit Order Template',
    title: 'Edit Order Template',
    seoTitle: buildSeoTitle('Edit Order Template'),
    description: 'Update the items and quantities in your order template.',
  },
  orderTemplateDetails: {
    path: '/dashboard/venue/order-templates/:id',
    name: 'Order Template Details',
    title: 'Order Template Details',
    seoTitle: buildSeoTitle('Order Template Details'),
    description: 'View the items and quantities saved in an order template.',
  },
  settings: {
    path: '/dashboard/venue/settings',
    name: 'Account Settings',
    title: 'Account Settings',
    seoTitle: buildSeoTitle('Account Settings'),
    description: 'Manage your account preferences, security and notifications.',
  },
  settingsCompany: {
    path: '/dashboard/venue/settings/company',
    name: 'Company Details',
    title: 'Company Details',
    seoTitle: buildSeoTitle('Company Details'),
    description: 'Manage your company information, registration and trading details.',
  },
  settingsDelivery: {
    path: '/dashboard/venue/settings/delivery',
    name: 'Delivery Details',
    title: 'Delivery Details',
    seoTitle: buildSeoTitle('Delivery Details'),
    description: 'Manage delivery addresses, receiving windows and delivery preferences.',
  },
  settingsOwner: {
    path: '/dashboard/venue/settings/owner',
    name: 'Account Owner',
    title: 'Account Owner',
    seoTitle: buildSeoTitle('Account Owner'),
    description: 'Manage the account owner details and contact information.',
  },
  settingsPayment: {
    path: '/dashboard/venue/settings/payment',
    name: 'Payment Details',
    title: 'Payment Details',
    seoTitle: buildSeoTitle('Payment Details'),
    description: 'Manage payment methods, credit account and trade references.',
  },
  settingsNotifications: {
    path: '/dashboard/venue/settings/notifications',
    name: 'Notifications',
    title: 'Notifications',
    seoTitle: buildSeoTitle('Notifications'),
    description: 'Choose how and when you receive updates about orders and account activity.',
  },
  settingsTeam: {
    path: '/dashboard/venue/settings/team',
    name: 'Team Members',
    title: 'Team Members',
    seoTitle: buildSeoTitle('Team Members'),
    description: 'Manage staff access, permissions and roles for your team.',
  },
  settingsSecurity: {
    path: '/dashboard/venue/settings/security',
    name: 'Security',
    title: 'Security',
    seoTitle: buildSeoTitle('Security'),
    description: 'Update your password and manage your account security settings.',
  },
  settingsBilling: {
    path: '/dashboard/venue/settings/billing',
    name: 'Billing & Subscription',
    title: 'Billing & Subscription',
    seoTitle: buildSeoTitle('Billing & Subscription'),
    description: 'Manage your subscription, invoices, payment methods and billing preferences.',
  },
  settingsHelp: {
    path: '/dashboard/venue/settings/help',
    name: 'Help & Support',
    title: 'Help & Support',
    seoTitle: buildSeoTitle('Help & Support'),
    description: 'Get help from the 22Veg team and review your support tickets.',
  },
};

/**
 * Supplier dashboard route metadata.
 */
export const SUPPLIER_ROUTES: Record<string, RouteMeta> = {
  overview: {
    path: '/dashboard/supplier',
    name: 'Overview',
    title: 'Dashboard Overview',
    seoTitle: buildSeoTitle('Dashboard Overview'),
    description: 'Overview of pending orders, credit requests, sales and ratings.',
  },
  orders: {
    path: '/dashboard/supplier/orders',
    name: 'Orders',
    title: 'Orders',
    seoTitle: buildSeoTitle('Orders'),
    description: 'Manage and confirm orders placed by your venue clients.',
  },
  statements: {
    path: '/dashboard/supplier/statements',
    name: 'Statements',
    title: 'Statements',
    seoTitle: buildSeoTitle('Statements'),
    description: 'View monthly account summaries, invoices, credit notes and transaction history.',
  },
  creditRequests: {
    path: '/dashboard/supplier/credit-requests',
    name: 'Credit Requests',
    title: 'Credit Requests',
    seoTitle: buildSeoTitle('Credit Requests'),
    description: 'Review and respond to credit requests raised by your venue clients.',
  },
  invoices: {
    path: '/dashboard/supplier/invoices',
    name: '22 Veg Invoices',
    title: '22 Veg Invoices',
    seoTitle: buildSeoTitle('22 Veg Invoices'),
    description: 'View subscription invoices and commission charges in one place.',
  },
  documents: {
    path: '/dashboard/supplier/documents',
    name: 'Legal Documents',
    title: 'Legal Documents',
    seoTitle: buildSeoTitle('Legal Documents'),
    description: 'Review published agreements and confirm acceptance for your account.',
  },
  managePrice: {
    path: '/dashboard/supplier/manage-price',
    name: 'Manage Price',
    title: 'Manage Price List & Catalog',
    seoTitle: buildSeoTitle('Manage Price List & Catalog'),
    description: 'Upload price lists, update product availability and manage your live catalog.',
  },
  reviews: {
    path: '/dashboard/supplier/reviews',
    name: 'Reviews',
    title: 'Reviews',
    seoTitle: buildSeoTitle('Reviews'),
    description: 'View ratings and reviews from your venue clients.',
  },
  settings: {
    path: '/dashboard/supplier/settings',
    name: 'Account Settings',
    title: 'Account Settings',
    seoTitle: buildSeoTitle('Account Settings'),
    description: 'Manage your account preferences, security and notifications.',
  },
  settingsCompany: {
    path: '/dashboard/supplier/settings/company',
    name: 'Company Settings',
    title: 'Company Settings',
    seoTitle: buildSeoTitle('Company Settings'),
    description: 'Manage your company information, registration, trading and delivery details.',
  },
  settingsDelivery: {
    path: '/dashboard/supplier/settings/delivery',
    name: 'Delivery Details',
    title: 'Delivery Details',
    seoTitle: buildSeoTitle('Delivery Details'),
    description: 'Manage your delivery areas, days, times and minimum order values.',
  },
  settingsOwner: {
    path: '/dashboard/supplier/settings/owner',
    name: 'Account Owner Settings',
    title: 'Account Owner Settings',
    seoTitle: buildSeoTitle('Account Owner Settings'),
    description: 'Manage your account owner details, personal contact and role information.',
  },
  settingsPayment: {
    path: '/dashboard/supplier/settings/payment',
    name: 'Payment & Payout Settings',
    title: 'Payment & Payout Settings',
    seoTitle: buildSeoTitle('Payment & Payout Settings'),
    description: 'Manage your UK business bank account and direct Stripe payout connection.',
  },
  settingsNotifications: {
    path: '/dashboard/supplier/settings/notifications',
    name: 'Manage Notifications',
    title: 'Manage Notifications',
    seoTitle: buildSeoTitle('Manage Notifications'),
    description: 'Choose how and when you receive updates about orders, deliveries and payments.',
  },
  settingsTeam: {
    path: '/dashboard/supplier/settings/team',
    name: 'Team Members',
    title: 'Team Members',
    seoTitle: buildSeoTitle('Team Members'),
    description: 'Manage staff access, permissions and roles for your team.',
  },
  settingsSecurity: {
    path: '/dashboard/supplier/settings/security',
    name: 'Change Password',
    title: 'Change Password',
    seoTitle: buildSeoTitle('Change Password'),
    description: 'Update your account password and security preferences.',
  },
  settingsBilling: {
    path: '/dashboard/supplier/settings/billing',
    name: 'Billing & Subscription',
    title: 'Billing & Subscription',
    seoTitle: buildSeoTitle('Billing & Subscription'),
    description: 'Manage your subscription, invoices, payment methods and billing preferences.',
  },
  settingsHelp: {
    path: '/dashboard/supplier/settings/help',
    name: 'Help & Support',
    title: 'Help & Support',
    seoTitle: buildSeoTitle('Help & Support'),
    description: 'Get help from the 22Veg team and review your support tickets.',
  },
};

const ALL_ROUTES: RouteMeta[] = [...Object.values(VENUE_ROUTES), ...Object.values(SUPPLIER_ROUTES)];

const FALLBACK_META: RouteMeta = {
  path: '',
  name: 'Dashboard',
  title: 'Dashboard',
  seoTitle: buildSeoTitle('Dashboard'),
  description: 'Manage your orders, deliveries and account in one place.',
};

const matchesPattern = (pattern: string, pathname: string): boolean => {
  if (!pattern.includes(':')) return false;
  const patternParts = pattern.split('/');
  const pathParts = pathname.split('/');
  if (patternParts.length !== pathParts.length) return false;
  return patternParts.every((part, index) => part.startsWith(':') || part === pathParts[index]);
};

const normalizePath = (pathname: string): string => {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname;
};

/**
 * Resolve route metadata for the current pathname.
 * Order: exact match, dynamic pattern match, settings prefix match, fallback.
 */
export const getRouteMetaByPath = (rawPathname: string): RouteMeta => {
  const pathname = normalizePath(rawPathname);

  // Exact route match
  const exact = ALL_ROUTES.find((route) => route.path === pathname);
  if (exact) return exact;

  // Dynamic routes such as /order-templates/edit/:id
  const patternMatch = ALL_ROUTES.find((route) => matchesPattern(route.path, pathname));
  if (patternMatch) return patternMatch;

  // Settings parent path covers nested settings routes not listed above
  const settingsParent = ALL_ROUTES.find(
    (route) => route.path.endsWith('/settings') && pathname.startsWith(`${route.path}/`)
  );
  if (settingsParent) return settingsParent;

  return { ...FALLBACK_META, path: pathname };
};
