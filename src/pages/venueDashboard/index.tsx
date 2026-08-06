import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { DashboardHero } from '../../components/venueDashboard/DashboardHero';
import { RecentOrders } from '../../components/venueDashboard/RecentOrders';
import type { Order } from '../../components/venueDashboard/OrderRow';
import { Clock, TrendingUp, Package, ShoppingCart, Plus } from 'lucide-react';
import { OrderDetailView } from '../../components/venueDashboard/OrderDetailView';

const initialOrders: Order[] = [
  { id: '#72648252', date: '05 Feb, 2025', itemsCount: 12, supplierName: 'David Johnson', price: 22.00, status: 'confirm' },
  { id: '#72648254', date: '07 Feb, 2025', itemsCount: 20, supplierName: 'Michael Smith', price: 45.00, status: 'pending' },
  { id: '#72648255', date: '08 Feb, 2025', itemsCount: 50, supplierName: 'Sarah Brown', price: 75.00, status: 'confirmed' },
  // Duplicate rows matching mockup (using distinct IDs for React key purposes, but formatted display)
  { id: '#72648254-2', date: '07 Feb, 2025', itemsCount: 20, supplierName: 'Michael Smith', price: 45.00, status: 'pending' },
  { id: '#72648255-2', date: '08 Feb, 2025', itemsCount: 50, supplierName: 'Sarah Brown', price: 75.00, status: 'confirmed' },
];

import { OrderTemplatesProvider } from '../../context/OrderTemplatesContext';

export const VenueDashboardPage: React.FC = () => {
  const location = useLocation();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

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
      prevOrders.map(order => (order.id === orderId || order.id.replace(/-2$/, '') === orderId) ? { ...order, status: 'confirmed' } : order)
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
    <OrderTemplatesProvider>
      <DashboardLayout
        role="venue"
        title="Venue Dashboard | Veneta"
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
              {/* Welcome + Stats section */}
              <DashboardHero
                title="Welcome back, Sarah!"
                subtitle="Here's what's happening with your orders today."
                actionButton={{
                  label: "Create New Order",
                  icon: <Plus className="w-4.5 h-4.5" />,
                  onClick: handleCreateOrder,
                }}
                stats={[
                  {
                    icon: <Clock className="w-6 h-6" />,
                    title: "Active Orders",
                    value: stats.activeOrders,
                    trendValue: "+4%",
                    trendText: "from last month",
                  },
                  {
                    icon: <TrendingUp className="w-6 h-6" />,
                    title: "Monthly spent",
                    value: `£${stats.monthlySpent}`,
                    trendText: "from last month",
                  },
                  {
                    icon: <Package className="w-6 h-6" />,
                    title: "Pending Credits",
                    value: `£${stats.pendingCredits}`,
                    trendText: "1 request under review",
                  },
                  {
                    icon: <ShoppingCart className="w-6 h-6" />,
                    title: "Total Orders",
                    value: stats.totalOrders,
                    trendValue: "+12%",
                    trendText: "from last month",
                  },
                ]}
                onNotification={() => {}}
              />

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
    </OrderTemplatesProvider>
  );
};

export default VenueDashboardPage;