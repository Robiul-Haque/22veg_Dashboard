import { 
  LayoutDashboard, 
  ShoppingBag, 
  Plus, 
  FileText, 
  Receipt, 
  Heart, 
  Settings,
  Tag,
  Star,
  ShieldCheck,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarProps {
  role: 'venue' | 'supplier';
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onClose?: () => void;
}

const venueSidebarItems: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'create-order', label: 'Create New Order', icon: Plus },
  { id: 'statements', label: 'Statements', icon: FileText },
  { id: 'invoices', label: '22 veg invoices', icon: Receipt },
  { id: 'favourites', label: 'Favourites', icon: Heart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const supplierSidebarItems: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'manage-prices', label: 'Manage prices', icon: Tag },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'invoices', label: '22 veg invoices', icon: Receipt },
  { id: 'credits', label: 'Credit Requests', icon: ShieldCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

// Route maps for URL-based navigation
const routeMaps: Record<string, Record<string, string>> = {
  venue: {
    'dashboard': '/dashboard/venue',
    'orders': '/dashboard/venue/orders',
    'create-order': '/dashboard/venue/create-order',
    'statements': '/dashboard/venue/statements',
    'invoices': '/dashboard/venue/invoices',
    'favourites': '/dashboard/venue/favourites',
    'settings': '/dashboard/venue/settings',
  },
  supplier: {
    'dashboard': '/dashboard/supplier',
    'manage-prices': '/dashboard/supplier/manage-price',
    'orders': '/dashboard/supplier/orders',
    'reviews': '/dashboard/supplier/reviews',
    'invoices': '/dashboard/supplier/invoices',
    'credits': '/dashboard/supplier/credit-requests',
    'settings': '/dashboard/supplier/settings',
  },
};

export const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const sidebarItems = role === 'venue' ? venueSidebarItems : supplierSidebarItems;
  const routeMap = routeMaps[role];

  return (
    <div className="w-[280px] h-auto lg:h-[calc(100vh-4rem)] bg-white rounded-[24px] p-6 flex flex-col gap-8 overflow-y-auto shrink-0">
      {/* Brand Logo & Close button */}
      <div className={`flex items-center px-2 py-1 shrink-0 ${onClose ? 'justify-between' : 'justify-center'}`}>
        <img
          src="/Icon/Logo.png"
          alt="Logo"
          className="w-[140px] h-auto object-contain"
        />
        {onClose && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-neutral-gray hover:text-neutral-dark cursor-pointer ml-2"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      {/* Menu List */}
      <nav className="flex flex-col gap-3.5">
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          // Derive active state from current pathname using role-specific route map
          const isActive = location.pathname === routeMap[item.id];

          return (
            <motion.button
              key={item.id}
              onClick={() => {
                navigate(routeMap[item.id]);
                onClose?.();
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 text-sm font-medium rounded-[12px] border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-forest-green text-white border-forest-green shadow-sm shadow-forest-green/20'
                  : 'bg-white text-[#4B5563] border-[#F4F4F4] hover:border-gray-200 hover:bg-gray-50/50'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-[#6B7280]'}`} />
              <span className="truncate">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
};
