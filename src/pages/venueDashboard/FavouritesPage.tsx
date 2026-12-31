import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";
import MobileBasketBar from "../../components/venueDashboard/CreateOrder/SearchProduct/MobileBasketBar";
import MobileBasketDrawer from "../../components/venueDashboard/CreateOrder/SearchProduct/MobileBasketDrawer";

import FavouriteSuppliers from "../../components/venueDashboard/CreateOrder/FavouritesPage/FavouriteSuppliers";
import FavouriteTemplates from "../../components/venueDashboard/CreateOrder/FavouritesPage/FavouriteTemplates";

import { useFavourites } from "../../hooks/useFavourites";
import Tabs from "../../components/ui/Tabs";

import { useAppSelector } from "../../redux/hook";

export const FavouritesPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  const navigate = useNavigate();

  const {
    tabs,
    activeTab,
    setActiveTab,
    productsLoading,
    suppliers,
    handleRemoveSupplier,
    handleToggleSupplierFavourite,
    templates,
    currentOrder,
    orderQuantities,
    search,
    setSearch,
    filteredProducts,
    handleIncrease,
    handleDecrease,
    handleProductIncrease,
    handleProductDecrease,
    handleClearCart,
    handleRemoveItem,
    cartTotals,
    handleFavourite,
  } = useFavourites();

  const [isBasketDrawerOpen, setIsBasketDrawerOpen] = useState(false);

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      <WelcomeHeader
        userName={userFirstName}
      />

      <PageSectionHeader
        title="Create New Order"
        current={`Favourite - ${activeTab}`}
        onBack={() => navigate(-1)}
      />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(tab) => {
          setActiveTab(tab);
          setSearch("");
        }}
      />

      <div className="min-w-0">
        {activeTab === "products" && (
          <>
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)]">
              <div className="min-w-0">
                <ProductSection
                  loading={productsLoading}
                  products={filteredProducts}
                  search={search}
                  onSearchChange={setSearch}
                  orderQuantities={orderQuantities}
                  onIncrease={handleProductIncrease}
                  onDecrease={handleProductDecrease}
                  onFavourite={handleFavourite}
                  showCategories={false}
                />
              </div>

              {/* Tablet & Desktop Sidebar Order (hidden on mobile) */}
              <div className="hidden md:block md:sticky md:top-6">
                <CurrentOrder
                  items={currentOrder}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
                  onClear={handleClearCart}
                  onCompare={() =>
                    navigate(
                      "/dashboard/venue/compare-supplier"
                    )
                  }
                />
              </div>
            </div>

            {/* Mobile Fixed Basket Bar */}
            <MobileBasketBar
              totalCount={cartTotals?.count || 0}
              totalPrice={cartTotals?.total || 0}
              onOpenBasket={() => setIsBasketDrawerOpen(true)}
            />

            {/* Mobile Slide-up Basket Drawer */}
            <MobileBasketDrawer
              isOpen={isBasketDrawerOpen}
              onClose={() => setIsBasketDrawerOpen(false)}
              items={currentOrder}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemoveItem={handleRemoveItem}
              onCompare={() =>
                navigate(
                  "/dashboard/venue/compare-supplier"
                )
              }
              totalCount={cartTotals?.count || 0}
              totalPrice={cartTotals?.total || 0}
            />
          </>
        )}

        {activeTab === "suppliers" && (
          <div className="space-y-4">
            {/* Search Bar for Suppliers */}
            <div className="relative max-w-md">
              <Search
                size={16}
                strokeWidth={1.7}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search favourite suppliers by name..."
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 font-cormorant text-base text-[#363B54] outline-none transition placeholder:text-[#9CA3AF] focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <FavouriteSuppliers
              suppliers={suppliers ?? []}
              onRemoveSupplier={handleRemoveSupplier}
              onToggleSupplier={handleToggleSupplierFavourite}
            />
          </div>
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