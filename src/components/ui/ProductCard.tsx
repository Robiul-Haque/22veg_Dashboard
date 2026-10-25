import { Heart, Minus, Plus } from "lucide-react";

import Card from "./Card";
import IconButton from "./IconButton";

interface Props {
  product: any;
  quantity?: number;
  onIncrease?: (quantity: number) => void;
  onDecrease?: (quantity: number) => void;
  onFavourite?: () => void;
}

export default function ProductCard({
  product,
  quantity = 0,
  onIncrease,
  onDecrease,
  onFavourite,
}: Props) {
  const handleIncrease = () => {
    onIncrease?.(quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity === 0) return;
    onDecrease?.(quantity - 1);
  };

  return (
    <Card className="relative flex flex-col gap-6 rounded-2xl border border-[#F0F0F0] p-4 font-cormorant">
      {/* Favourite */}
      <button
        type="button"
        onClick={onFavourite}
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F580] hover:bg-gray-100 transition cursor-pointer"
        title={product.favourite ? "Remove from favourites" : "Add to favourites"}
        aria-label={product.favourite ? "Remove from favourites" : "Add to favourites"}
      >
        <Heart
          size={18}
          className={
            product.favourite
              ? "fill-primary text-primary"
              : "text-gray-400 hover:text-gray-600"
          }
        />
      </button>

      {/* Product Info */}
      <div>
        <h3 className="font-cormorant text-2xl font-semibold text-[#0A0A0A]">
          {product.name}
        </h3>

        <p className="mt-1 text-sm text-[#666]">
          {product.type}
        </p>
      </div>

      {/* Pack / Unit */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="font-semibold">Pack: </span>
          <span className="text-gray-500">{product.pack}</span>
        </div>

        <div>
          <span className="font-semibold">Unit: </span>
          <span className="text-gray-500">{product.unit}</span>
        </div>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-2">
        <IconButton size="sm" onClick={handleDecrease} disabled={quantity === 0}>
          <Minus size={16} />
        </IconButton>

        <div className="flex-1 rounded-lg border border-gray-200 py-2 text-center font-semibold tabular-nums text-neutral-dark">
          {quantity}
        </div>

        <IconButton size="sm" onClick={handleIncrease}>
          <Plus size={16} />
        </IconButton>
      </div>
    </Card>
  );
}