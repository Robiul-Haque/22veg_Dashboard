import { Heart, Star } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  supplier?: any;
  onRemove?: (id: number | string) => void;
  onToggleFavourite?: (id: number | string, currentStatus?: boolean) => void;
}

export default function FavouriteSupplierCard({ supplier, onRemove, onToggleFavourite }: Props) {
  if (!supplier) return null;

  const isFav = supplier.isFavourite !== false;

  const handleClick = () => {
    if (onToggleFavourite) {
      onToggleFavourite(supplier.id, isFav);
    } else if (onRemove) {
      onRemove(supplier.id);
    }
  };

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

        {/* Favourite Button (Toggleable) */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          title={isFav ? "Remove from favourites" : "Add to favourites"}
          className={`flex h-9 w-9 items-center justify-center rounded-xl transition cursor-pointer shrink-0 ${
            isFav
              ? "bg-red-50 text-red-500 hover:bg-red-100"
              : "bg-gray-100 text-gray-400 hover:text-red-500 hover:bg-red-50"
          }`}
          aria-label={isFav ? "Remove supplier from favourites" : "Add supplier to favourites"}
        >
          <Heart
            size={18}
            className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </motion.button>
      </div>
    </div>
  );
}