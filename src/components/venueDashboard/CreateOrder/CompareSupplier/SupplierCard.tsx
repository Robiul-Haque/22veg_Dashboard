import { useState } from "react";
import Card from "../../../ui/Card";
import { getBadgeIcon } from "../../../ui/getBadgeIcon";
import { ChevronDown, Star, Heart } from "lucide-react";
import Button from "../../../ui/Button";
import { useNavigate } from "react-router-dom";
import { isPriceEligible } from "../../../../utils/priceHelpers";
import {
  useAddFavouriteMutation,
  useRemoveFavouriteMutation,
  useGetFavouritesQuery,
} from "../../../../redux/features/favourite/favouriteApi";
import { toast } from "sonner";
import { showErrorToast } from "../../../../utils/toastError";

export default function SupplierCard({ supplier }: any) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const navigate = useNavigate();

  const { data: favsRes } = useGetFavouritesQuery();
  const [addFavouriteMutation] = useAddFavouriteMutation();
  const [removeFavouriteMutation] = useRemoveFavouriteMutation();

  const isFav =
    favsRes?.data?.some((f: any) => String(f.supplierId) === String(supplier.id)) ||
    Boolean(supplier.isFavourite);

  const handleToggleFav = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (isFav) {
        await removeFavouriteMutation(String(supplier.id)).unwrap();
        toast.success(`${supplier.name} removed from favourites`);
      } else {
        const currentCount = favsRes?.data?.length ?? 0;
        if (currentCount >= 2) {
          toast.error("Each venue can have a maximum of 2 favourite suppliers. Please remove one first.");
          return;
        }
        await addFavouriteMutation(String(supplier.id)).unwrap();
        toast.success(`${supplier.name} added to favourites!`);
      }
    } catch (err: any) {
      showErrorToast(err, "Failed to update favourite supplier");
    }
  };

  // Exclude £0.00 / unpriced products from Compare Prices
  const eligibleProducts = (supplier.products || []).filter((item: any) => isPriceEligible(item.price));

  const visibleProducts = showBreakdown ? eligibleProducts : eligibleProducts.slice(0, 5);

  const getBadgeStyle = (color: string) => {
    switch (color) {
      case "green":
        return {
          bg: "bg-green-100",
          text: "text-green-700",
        };

      case "cyan":
        return {
          bg: "bg-cyan-100",
          text: "text-cyan-700",
        };

      case "yellow":
        return {
          bg: "bg-yellow-100",
          text: "text-yellow-700",
        };

      case "pink":
        return {
          bg: "bg-pink-100",
          text: "text-pink-700",
        };

      case "red":
        return {
          bg: "bg-red-50",
          text: "text-red-700",
        };

      default:
        return {
          bg: "bg-gray-100",
          text: "text-gray-700",
        };
    }
  };

  return (
    <Card className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-cormorant text-[28px] font-medium text-[#0A0A0A]">
            {supplier.name}
          </h3>

          <div className="mt-2 flex items-center gap-1">
            <Star
              size={16}
              className="fill-[#FACC15] text-[#FACC15]"
            />

            <span className="text-base text-[#4B5563]">
              {supplier.rating}
            </span>

            <span className="text-base text-[#9CA3AF]">
              ({supplier.reviews} Reviews)
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleFav}
          title={isFav ? "Remove from favourites" : "Add to favourites"}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 transition cursor-pointer shrink-0"
        >
          <Heart
            size={18}
            className={isFav ? "fill-primary text-primary" : "text-gray-400"}
          />
        </button>
      </div>

      {/* Badges */}

      <div className="pt-4">
        <div className="flex flex-wrap gap-2">
          {supplier.badges.map((badge: any) => {
            const style = getBadgeStyle(badge.color);
            const Icon = getBadgeIcon(badge.label);

            return (
              <div
                key={badge.label}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${style.bg}`}
              >
                <Icon
                  className={`size-4 ${style.text}`}
                  strokeWidth={1.8}
                />

                <span
                  className={`font-cormorant text-sm ${style.text}`}
                >
                  {badge.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Breakdown */}

      <div className="mt-6">
        <h4 className="font-cormorant text-lg font-medium">
          Product Breakdown
        </h4>

        <div className="mt-3 overflow-hidden rounded-xl border border-[#E5E7EB]">
          <table className="table-fixed w-full">
            <colgroup>
              <col className="w-[45%]" />
              <col className="w-[18%]" />
              <col className="w-[15%]" />
              <col className="w-[22%]" />
            </colgroup>
            <thead className="bg-[#F9FAFB]">
              <tr>
                <th className="px-3 py-3 text-left text-sm font-medium text-[#374151] whitespace-nowrap">
                  Product
                </th>

                <th className="px-3 py-3 text-left text-sm font-medium text-[#374151] whitespace-nowrap">
                  Unit
                </th>

                <th className="px-3 py-3 text-right text-sm font-medium text-[#374151] whitespace-nowrap">
                  Qty
                </th>

                <th className="px-3 py-3 text-right text-sm font-medium text-[#374151] whitespace-nowrap">
                  Unit Price
                </th>
              </tr>
            </thead>

            <tbody>
              {visibleProducts.map((item: any) => (
                <tr
                  key={item.id}
                  className="border-t border-[#F3F4F6]"
                >
                  <td className="px-3 py-3 text-sm font-medium text-[#111827] truncate" title={item.name}>
                    {item.name}
                  </td>

                  <td className="px-3 py-3 text-sm text-[#6B7280] whitespace-nowrap">
                    {item.unit}
                  </td>

                  <td className="px-3 py-3 text-right text-sm whitespace-nowrap font-medium text-[#111827]">
                    {item.quantityDisplay || (String(item.unit || "").toLowerCase().includes("kg") ? `${item.qty}kg` : `${item.qty} ${item.unit || "kg"}`)}
                  </td>

                  <td className="px-3 py-3 text-right text-sm whitespace-nowrap font-medium">
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* View Full Breakdown */}

        {eligibleProducts.length > 5 && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={() =>
                setShowBreakdown((prev) => !prev)
              }
              className="inline-flex items-center gap-2 text-green-600"
            >
              <ChevronDown
                className={`size-4 transition-transform duration-300 ${showBreakdown ? "rotate-180" : ""
                  }`}
              />

              <span className="font-cormorant text-sm font-medium">
                View Full Breakdown (
                {eligibleProducts.length} items)
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="mt-6 border-t border-[#E5E7EB] pt-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#6B7280]">
              Products Total
            </span>

            <span className="text-sm text-[#6B7280]">
              {supplier.summary?.productTotal || supplier.price || "£0.00"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-[#6B7280]">
              Delivery Fee
            </span>

            <span className="text-sm text-[#6B7280]">
              {supplier.summary?.deliveryFee || supplier.deliveryFee || "£0.00"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-[#6B7280]">
              VAT
            </span>

            <span className="text-sm text-[#6B7280]">
              {supplier.summary?.vat || "£0.00"}
            </span>
          </div>
        </div>

        <div className="my-4 h-px bg-[#E5E7EB]" />

        <div className="flex items-center justify-between">
          <span className="font-cormorant text-lg font-semibold text-[#0A0A0A]">
            Grand Total
          </span>

          <span className="font-cormorant text-[28px] font-semibold text-[#0A0A0A]">
            {supplier.summary?.grandTotal || supplier.price || "£0.00"}
          </span>
        </div>
      </div>

      {/* Button */}


      <Button
        className="w-full"
        onClick={() => {
          try {
            sessionStorage.setItem("venue_selected_supplier", JSON.stringify({
              id: supplier.id,
              supplierId: supplier.id,
              name: supplier.name,
              deliveryFee: supplier.deliveryFee || supplier.summary?.deliveryFee || "£5.00",
              rating: supplier.rating,
              products: supplier.products,
              summary: supplier.summary,
            }));

            // Synchronize active cart with this specific supplier's matched unit prices
            if (Array.isArray(supplier.products) && supplier.products.length > 0) {
              const updatedCart = supplier.products.map((p: any) => {
                const numericPrice = parseFloat(String(p.price || "0").replace(/[^0-9.]/g, "")) || 0;
                return {
                  id: p.id,
                  product: {
                    id: p.id,
                    name: p.name,
                    unit: p.unit,
                    price: numericPrice,
                  },
                  name: p.name,
                  unit: p.unit,
                  quantity: p.qty || 1,
                  unitPrice: numericPrice,
                };
              });
              sessionStorage.setItem("venue_active_cart", JSON.stringify(updatedCart));
            }
          } catch (_) {}
          navigate("/dashboard/venue/confirm");
        }}
      >
        Select Supplier
      </Button>
    </Card>
  );
}