import { Heart, Star } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  supplier?: any;
  onRemove?: (id: number | string) => void;
}

export default function FavouriteSupplierCard({ supplier, onRemove }: Props) {
  if (!supplier) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs hover:border-gray-300 transition-all duration-200">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-gray-100 shrink-0">
            <img
              src={
                supplier?.logo ||
                "https://placehold.co/80x80?text=Logo"
              }
              alt={supplier?.name || "Supplier"}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h3 className="font-cormorant text-xl font-bold text-neutral-900">
              {supplier?.name || "Unknown Supplier"}
            </h3>

            <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-600 font-cormorant">
              <Star
                size={16}
                className="fill-[#FACC15] text-[#FACC15]"
              />

              <span className="font-semibold text-gray-800">{supplier?.rating ?? "-"}</span>
              {supplier?.reviews && (
                <span className="text-gray-500">({supplier.reviews} Reviews)</span>
              )}
            </div>
          </div>
        </div>

        {/* Remove from Favourites Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onRemove?.(supplier.id)}
          title="Remove from favourites"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition cursor-pointer shrink-0"
          aria-label="Remove supplier from favourites"
        >
          <Heart
            size={18}
            className="fill-red-500 text-red-500"
          />
        </motion.button>
      </div>
    </div>
  );
}