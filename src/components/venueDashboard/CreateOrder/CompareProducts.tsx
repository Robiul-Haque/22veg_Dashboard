// components/venueDashboard/createOrder/CompareProducts.tsx

import Card from "../../ui/Card";
import Button from "../../ui/Button";
import Badge from "../../ui/Badge";

export interface CompareFeature {
  label: string;
  value: string;
}

export interface CompareProduct {
  id: string;

  supplier: string;

  supplierTag?: string;

  total: number;

  currency: string;

  features: CompareFeature[];
}

interface Props {
  products: CompareProduct[];

  selectedId?: string;

  onSelect: (id: string) => void;
}

const CompareProducts = ({
  products,
  selectedId,
  onSelect,
}: Props) => {
  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => {
        const selected =
          selectedId === product.id;

        return (
          <Card
            key={product.id}
            className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
              selected
                ? "border-primary shadow-lg"
                : "border-[#E9E9E9] hover:border-primary/40 hover:shadow-md"
            }`}
          >
            {/* Header */}

            <div className="border-b border-[#ECECEC] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-[#363B54]">
                    {product.supplier}
                  </h3>

                  {product.supplierTag && (
                    <div className="mt-2">
                      <Badge variant="success">
                        {product.supplierTag}
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-xs text-[#94A3B8]">
                    Total
                  </p>

                  <h4 className="mt-1 text-xl font-bold text-primary">
                    {product.currency}
                    {product.total.toFixed(2)}
                  </h4>
                </div>
              </div>
            </div>

            {/* Features */}

            <div className="divide-y divide-[#F2F2F2]">
              {product.features.map(
                (feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center justify-between px-5 py-3"
                  >
                    <span className="text-sm text-[#64748B]">
                      {feature.label}
                    </span>

                    <span className="text-sm font-semibold text-[#363B54]">
                      {feature.value}
                    </span>
                  </div>
                )
              )}
            </div>

            {/* Footer */}

            <div className="border-t border-[#ECECEC] p-5">
              <Button
                variant={
                  selected
                    ? "primary"
                    : "secondary"
                }
                className="w-full"
                onClick={() =>
                  onSelect(product.id)
                }
              >
                {selected
                  ? "Selected"
                  : "Select Supplier"}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default CompareProducts;