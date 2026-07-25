import { useNavigate } from "react-router-dom";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";

import FavouriteSuppliers from "../../components/venueDashboard/CreateOrder/FavouritesPage/FavouriteSuppliers";
import FavouriteTemplates from "../../components/venueDashboard/CreateOrder/FavouritesPage/FavouriteTemplates";

import { useFavourites } from "../../hooks/useFavourites";
import Button from "../../components/ui/Button";
import Tabs from "../../components/ui/Tabs";

export const FavouritesPage = () => {
  const navigate = useNavigate();

  const {
    tabs,
    activeTab,
    setActiveTab,

    productsLoading,

    suppliers,
    templates,

    currentOrder,

    search,
    setSearch,

    category,
    setCategory,

    categories,
    filteredProducts,

    handleIncrease,
    handleDecrease,

  } = useFavourites();



  return (
    <div className="space-y-8 font-cormorant">
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => { }}
        onNotification={() => { }}
      />

      <PageSectionHeader
        title="Create New Order"
        current={`Favourite - ${activeTab}`}
        onBack={() => navigate(-1)}
      />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <div className="min-w-0">
        {activeTab === "products" && (
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)]">
            <div className="min-w-0">
              <ProductSection
                loading={productsLoading}
                products={filteredProducts}
                categories={categories}
                search={search}
                onSearchChange={setSearch}
                category={category}
                onCategoryChange={setCategory}
              />
            </div>

            <div className="xl:sticky xl:top-6">
              <CurrentOrder
                items={currentOrder}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onCompare={() =>
                  navigate(
                    "/dashboard/venue/compare-suppliers"
                  )
                }
              />
            </div>
          </div>
        )}

        {activeTab === "suppliers" && (
          <FavouriteSuppliers
            suppliers={suppliers}
          />
        )}

        {activeTab === "templates" && (
          <FavouriteTemplates
            templates={templates}
          />
        )}
      </div>
    </div>
  );
};

export default FavouritesPage;