import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

interface DeliveryItem {
  id: string;
  time: string;
}

interface DayGroup {
  day: string;
  deliveries: DeliveryItem[];
}

const deliveryData: DayGroup[] = [
  {
    day: 'Monday',
    deliveries: [
      { id: '#72648253', time: '16 Feb, 2025 · 10:15pm' },
      { id: '#72648254', time: '15 Feb, 2025 · 1:15pm' },
      { id: '#72648255', time: '16 Feb, 2025 · 3:15pm' },
    ],
  },
  {
    day: 'Tuesday',
    deliveries: [
      { id: '#72648256', time: '15 Feb, 2025 · 10:15am' },
      { id: '#72648257', time: '16 Feb, 2025 · 2:15pm' },
      { id: '#72648258', time: '17 Feb, 2025 · 4:15pm' },
    ],
  },
];

export const DeliveriesThisWeek: React.FC = () => {
  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col gap-6">
      <h3 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight text-left">
        Deliveries This Week
      </h3>

      <div className="flex flex-col gap-6">
        {deliveryData.map((group, groupIdx) => (
          <div key={group.day} className="flex flex-col gap-3 text-left">
            {/* Day Title */}
            <span className="text-xs font-semibold text-neutral-gray tracking-wider uppercase px-1">
              {group.day}
            </span>

            {/* Delivery Items Container (gray background) */}
            <div className="bg-[#FAFAFA] p-4 rounded-[16px] border border-[#F4F4F4] flex flex-col gap-3">
              {group.deliveries.map((delivery, idx) => (
                <motion.div
                  key={delivery.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 400, 
                    damping: 25,
                    delay: (groupIdx * 3 + idx) * 0.05 
                  }}
                  whileHover={{ y: -1, boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}
                  className="flex items-center gap-4 p-4 rounded-[12px] border border-[#F4F4F4] bg-white"
                >
                  {/* Green Shopping Cart Icon Circle */}
                  <div className="w-12 h-12 rounded-full bg-forest-green flex items-center justify-center text-white shrink-0">
                    <ShoppingCart className="w-5 h-5" />
                  </div>

                  {/* Delivery Details */}
                  <div className="flex flex-col gap-1 text-left">
                    <span className="text-base font-bold text-neutral-dark font-sans tracking-tight">
                      {delivery.id}
                    </span>
                    <span className="text-xs font-medium text-neutral-gray font-sans">
                      {delivery.time}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
