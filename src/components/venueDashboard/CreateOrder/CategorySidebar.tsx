// components/venueDashboard/createOrder/CategorySidebar.tsx

import { cn } from "../../../lib/cn";
import Card from "../../ui/Card";

export interface CategoryItem {
  id: string;
  label: string;
  count: number;
}

interface Props {
  categories: CategoryItem[];

  selected: string;

  onChange: (id: string) => void;
}

const CategorySidebar = ({
  categories,
  selected,
  onChange,
}: Props) => {
  return (
    <Card className="w-full rounded-3xl p-5 lg:w-[260px]">
      <div>
        <h3 className="text-lg font-semibold text-[#363B54]">
          Categories
        </h3>

        <p className="mt-1 text-sm text-[#94A3B8]">
          Browse products
        </p>
      </div>

      <div className="mt-6 space-y-2">
        {categories.map((category) => {
          const active =
            selected === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() =>
                onChange(category.id)
              }
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all duration-200",
                active
                  ? "bg-primary text-white shadow-sm"
                  : "hover:bg-[#F8F9FA]"
              )}
            >
              <span
                className={cn(
                  "text-sm font-medium",
                  active
                    ? "text-white"
                    : "text-[#363B54]"
                )}
              >
                {category.label}
              </span>

              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold",
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[#EEF2F6] text-[#64748B]"
                )}
              >
                {category.count}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export default CategorySidebar;