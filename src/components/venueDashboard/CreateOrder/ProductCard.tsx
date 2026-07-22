import {
  Heart,
  Minus,
  Plus,
} from "lucide-react";

import type { Product } from "../../../types/createOrder";

import Card from "../../ui/Card";
import { ui } from "../../../constants/ui";
import { cn } from "../../../lib/cn";
import IconButton from "../../ui/IconButton";

interface Props {
  product: Product;

  quantity: number;

  favourite?: boolean;

  onIncrease: () => void;

  onDecrease: () => void;

  onFavourite?: () => void;
}

const ProductCard = ({
  product,
  quantity,
  favourite = false,
  onIncrease,
  onDecrease,
  onFavourite,
}: Props) => {
  const variant = product.variants[0];

  return (
    <Card className="relative rounded-2xl border border-border p-4">
      {/* Favourite */}

      <IconButton
        size="sm"
        variant="primary"
        onClick={onFavourite}
        className="absolute right-4 top-4 h-9 w-9 rounded-lg bg-white/70 backdrop-blur-md"
      >
        <Heart
          size={18}
          className={cn(
            favourite
              ? "fill-primary text-primary"
              : "text-neutral-500"
          )}
        />
      </IconButton>

      {/* Content */}

      <div className="space-y-6">
        <div className="space-y-1">
          <h3 className={ui.heading}>
            {product.name}
          </h3>

          <p className={ui.bodySmall}>
            {product.category}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="text-sm font-semibold text-text-primary">
              Pack :
            </span>

            <span className="ml-1 text-sm text-text-secondary">
              {/* {variant.pack} */}
            </span>
          </div>

          <div>
            <span className="text-sm font-semibold text-text-primary">
              Unit :
            </span>

            <span className="ml-1 text-sm text-text-secondary">
              {/* {variant.unit} */}
            </span>
          </div>
        </div>

        {/* Stepper */}

        <div className="flex items-center gap-2">
          <IconButton
            variant="primary"
            size="md"
            onClick={onDecrease}
          >
            <Minus size={16} />
          </IconButton>

          <div className="flex h-11 flex-1 items-center justify-center rounded-lg border border-border bg-white">
            <span className="text-xl font-bold text-text-primary">
              {quantity}
            </span>
          </div>

          <IconButton
            variant="primary"
            size="md"
            onClick={onIncrease}
          >
            <Plus size={16} />
          </IconButton>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;