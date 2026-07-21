import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { 
  Clock, 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Bell, 
  Plus 
} from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/venueDashboard/StatCard';
import { RecentOrders } from '../../components/venueDashboard/RecentOrders';
import type { Order } from '../../components/venueDashboard/OrderRow';
import { motion } from 'framer-motion';
import { OrderDetailView } from '../../components/venueDashboard/OrderDetailView';

const initialOrders: Order[] = [
  { id: '#72648252', date: '05 Feb, 2025', itemsCount: 12, supplierName: 'David Johnson', price: 22.00, status: 'confirm' },
  { id: '#72648254', date: '07 Feb, 2025', itemsCount: 20, supplierName: 'Michael Smith', price: 45.00, status: 'pending' },
  { id: '#72648255', date: '08 Feb, 2025', itemsCount: 50, supplierName: 'Sarah Brown', price: 75.00, status: 'confirmed' },
  // Duplicate rows matching mockup (using distinct IDs for React key purposes, but formatted display)
  { id: '#72648254-2', date: '07 Feb, 2025', itemsCount: 20, supplierName: 'Michael Smith', price: 45.00, status: 'pending' },
  { id: '#72648255-2', date: '08 Feb, 2025', itemsCount: 50, supplierName: 'Sarah Brown', price: 75.00, status: 'confirmed' },
];

// Map from URL path to sidebar tab id for active highlighting
const pathToTab: Record<string, string> = {
  '/dashboard/venue': 'dashboard',
  '/dashboard/venue/orders': 'orders',
  '/dashboard/venue/create-order': 'create-order',
  '/dashboard/venue/statements': 'statements',
  '/dashboard/venue/invoices': 'invoices',
  '/dashboard/venue/favourites': 'favourites',
  '/dashboard/venue/settings': 'settings',
};

export const VenueDashboardPage: React.FC = () => {
  const location = useLocation();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  
  // Derive activeTab from current path for sidebar highlighting
  const activeTab = pathToTab[location.pathname] || 'dashboard';

  // Dashboard stats state
  const [stats, setStats] = useState({
    activeOrders: 18,
    monthlySpent: 210,
    pendingCredits: 65,
    totalOrders: 234,
  });

  const handleConfirmOrder = (orderId: string) => {
    // Find the order price to add to monthly spent
    const targetOrder = orders.find(o => o.id === orderId || o.id.replace(/-2$/, '') === orderId);
    if (!targetOrder) return;

    // Update order status
    setOrders(prevOrders => 
      prevOrders.map(order => 
        (order.id === orderId || order.id.replace(/-2$/, '') === orderId) 
          ? { ...order, status: 'confirmed' } 
          : order
      )
    );

    // Update stats
    setStats(prevStats => ({
      ...prevStats,
      activeOrders: Math.max(prevStats.activeOrders - 1, 0),
      monthlySpent: prevStats.monthlySpent + targetOrder.price,
    }));
  };

  const handleCreateOrder = () => {
    // Add a new random order for interactivity
    const newId = `#72648${Math.floor(100 + Math.random() * 900)}`;
    const newOrder: Order = {
      id: newId,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      itemsCount: Math.floor(5 + Math.random() * 45),
      supplierName: ['David Johnson', 'Michael Smith', 'Sarah Brown', 'Emma Watson'][Math.floor(Math.random() * 4)],
      price: Math.floor(15 + Math.random() * 120),
      status: 'confirm',
    };

    setOrders(prev => [newOrder, ...prev]);
    setStats(prev => ({
      ...prev,
      activeOrders: prev.activeOrders + 1,
      totalOrders: prev.totalOrders + 1,
    }));
  };

  // Helper to strip the "-2" suffix from duplicate ID strings for display
  const displayOrders = orders.map(o => ({
    ...o,
    id: o.id.replace(/-2$/, ''),
  }));

  const selectedOrder = displayOrders.find(o => o.id === selectedOrderId);

  // Determine if we're on the index route to show dashboard overview
  const isIndexRoute = location.pathname === '/dashboard/venue';

  return (
    <DashboardLayout
      role="venue"
      title="Venue Dashboard | Veneta"
      activeTab={activeTab}
      setActiveTab={() => {}} // Sidebar handles navigation via URL routing
    >
      {isIndexRoute ? (
        selectedOrder ? (
          <OrderDetailView 
            order={selectedOrder}
            onBack={() => setSelectedOrderId(null)}
            onConfirm={handleConfirmOrder}
          />
        ) : (
          <>
            {/* Welcome greeting & Stats unified card container */}
            <div className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col gap-6 text-left">
              {/* Header Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="text-left">
                  <h1 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
                    Welcome back, Sarah!
                  </h1>
                  <p className="text-[#64748B] text-[16px] font-normal leading-[24px] font-cormorant mt-1.5">
                    Here's what's happening with your orders today.
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end md:self-auto">
                  {/* Create New Order Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    onClick={handleCreateOrder}
                    className="bg-forest-green hover:bg-forest-green-hover text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>Create New Order</span>
                  </motion.button>

                  {/* Notification Bell */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-neutral-dark hover:border-gray-300 transition shadow-sm cursor-pointer"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
                  </motion.button>
                </div>
              </div>

              {/* Stats Section */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  icon={<Clock className="w-6 h-6" />}
                  title="Active Orders"
                  value={stats.activeOrders}
                  trendValue="+4%"
                  trendText="from last month"
                />
                <StatCard
                  icon={<TrendingUp className="w-6 h-6" />}
                  title="Monthly spent"
                  value={`£${stats.monthlySpent}`}
                  trendText="from last month"
                />
                <StatCard
                  icon={<Package className="w-6 h-6" />}
                  title="Pending Credits"
                  value={`£${stats.pendingCredits}`}
                  trendText="1 request under review"
                />
                <StatCard
                  icon={<ShoppingCart className="w-6 h-6" />}
                  title="Total Orders"
                  value={stats.totalOrders}
                  trendValue="+12%"
                  trendText="from last month"
                />
              </section>
            </div>

            {/* Recent Orders Section */}
            <section>
              <RecentOrders 
                orders={displayOrders} 
                onConfirmOrder={handleConfirmOrder} 
                onOrderClick={setSelectedOrderId}
              />
            </section>
          </>
        )
      ) : (
        <Outlet />
      )}
    </DashboardLayout>
  );
};

export default VenueDashboardPage;
