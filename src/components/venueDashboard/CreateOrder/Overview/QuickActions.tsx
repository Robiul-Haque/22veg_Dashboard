import { useNavigate } from "react-router-dom";
import QuickActionCard from "./QuickActionCard";
import {
  ClipboardList,
  PackageSearch,
  Star,
  LayoutTemplate,
} from "lucide-react";
const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-4">
      <QuickActionCard
        icon={PackageSearch}
        title="Search Products"
        description="Browse the catalogue to choose products."
        buttonText="Start Search"
        onClick={() => navigate("/dashboard/venue/start-search")}
      />

      <QuickActionCard
        icon={ClipboardList}
        title="Previous Orders"
        description="Repeat a past order. We'll recalculate today's best prices."
        buttonText="View History"
        onClick={() => navigate("/dashboard/venue/previous-order")}
      />

      <QuickActionCard
        icon={Star}
        title="Favourites"
        description="Quickly select items from your saved favourites."
        buttonText="Go to Favourites"
        onClick={() => navigate("/dashboard/venue/favourites")}
      />

      <QuickActionCard
        icon={LayoutTemplate}
        title="Order Templates"
        description="Quickly select items from your saved favourites list."
        buttonText="Create Order Templates"
        onClick={() => navigate("/dashboard/venue/favourites?tab=templates")}
      />
    </div>
  );
};

export default QuickActions;