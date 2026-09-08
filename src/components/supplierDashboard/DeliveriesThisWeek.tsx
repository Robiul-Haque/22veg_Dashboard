import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export interface DeliveryItem {
  id: string;
  time: string;
}

export interface DayGroup {
  day: string;
  deliveries: DeliveryItem[];
}

const defaultDeliveryData: DayGroup[] = [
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

interface DeliveriesThisWeekProps {
  groups?: DayGroup[];
}

export const DeliveriesThisWeek: React.FC<DeliveriesThisWeekProps> = ({ groups }) => {
  const displayData = groups && groups.length > 0 ? groups : defaultDeliveryData;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6 font-cormorant">
      <h3 className="font-cormorant text-[24px] font-medium leading-9 text-[#0A0A0A] sm:text-[28px] md:text-[32px] md:leading-10">
        Deliveries This Week
      </h3>

      <div className="flex flex-col gap-6">
        {displayData.map((group, groupIdx) => (
          <div key={group.day} className="flex flex-col gap-3 text-left">
            {/* Day Title */}
            <span className="font-cormorant text-lg font-normal leading-6 text-[#363B54] px-1">
              {group.day}
            </span>

            {/* Delivery Items Container (gray background) */}
            <div className="bg-[#FAFAFA] p-2 md:p-3 lg:p-6 rounded-2xl border border-[#F4F4F4] flex flex-col gap-3">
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
                  className="flex items-center gap-4 p-6 rounded-xl border border-[#F4F4F4] bg-white"
                >
                  {/* Green Shopping Cart Icon Circle */}
                  <div className="w-12 h-12 rounded-full bg-forest-green flex items-center justify-center text-white shrink-0">
                    <ShoppingCart className="w-5 h-5" />
                  </div>

                  {/* Delivery Details */}
                  <div className="flex flex-col gap-1 text-left">
                    <span className="truncate font-cormorant text-[24px] font-medium leading-9 text-[#363B54]">
                      {delivery.id}
                    </span>
                    <span className="font-cormorant text-sm font-normal leading-5 text-[#363B54]">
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
