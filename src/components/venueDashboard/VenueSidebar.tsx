import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Plus, 
  FileText, 
  Receipt, 
  Heart, 
  Settings 
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface VenueSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const sidebarItems: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'create-order', label: 'Create New Order', icon: Plus },
  { id: 'statements', label: 'Statements', icon: FileText },
  { id: 'invoices', label: '22 veg invoices', icon: Receipt },
  { id: 'favourites', label: 'Favourites', icon: Heart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const VenueSidebar: React.FC<VenueSidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-[280px] min-h-[calc(100vh-2rem)] bg-white rounded-[32px] p-6 border border-border-light flex flex-col gap-6 shadow-sm">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 px-2 py-1">
        <svg 
          className="w-9 h-9 text-primary-green shrink-0" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M2 22C2 22 8 20 12 16C16 12 22 4 22 4C22 4 14 4 10 8C6 12 2 22 2 22Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M2 22C4.5 16.5 8.5 12.5 14 9.5" />
          <path d="M8 16C9.5 15 11 14 12 13" />
          <path d="M5 19C6.5 18 8 17 9 16" />
          <path d="M11 13C13 12 14.5 11 16 9" />
        </svg>
        <span 
          className="text-2xl font-semibold text-neutral-dark tracking-tight font-cormorant"
        >
          22 Veg
        </span>
      </div>

      {/* Menu List */}
      <nav className="flex flex-col gap-3.5">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-primary-green text-white shadow-sm shadow-primary-green/20'
                  : 'bg-white text-[#4B5563] border border-gray-100 hover:border-gray-300 hover:bg-gray-50/50'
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
