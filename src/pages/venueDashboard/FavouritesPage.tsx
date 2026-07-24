import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
// import axios from "axios";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";
import FavouriteSuppliers from "../../components/venueDashboard/CreateOrder/FavouritesPage/FavouriteSuppliers";

import { mockDataProducts } from "../../data/mockDataProducts";
import { mockCurrentOrder } from "../../data/mockCurrentOrder";
import mockFavouriteSuppliers from "../../data/mockFavouriteSuppliers";
import mockFavouriteTemplates from "../../data/mockFavouriteTemplates";
import FavouriteTemplates from "../../components/venueDashboard/CreateOrder/FavouritesPage/FavouriteTemplates";

export const FavouritesPage: React.FC = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(
    new URLSearchParams(window.location.search).get("tab") || "products"
  );
  const tabs = [
    {
      id: "products",
      label: "Products",
    },
    {
      id: "suppliers",
      label: "Suppliers",
    },
    {
      id: "templates",
      label: "Templates",
    },
  ]
  // Products
  const [products, setProducts] = useState<any[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);

  // Favourite Suppliers
  const [suppliers, setSuppliers] = useState<any[]>([]);

  // Favourite Templates
  const [templates, setTemplates] = useState<any[]>([]);

  // Current Order
  const [currentOrder, setCurrentOrder] = useState<any[]>([]);

  // Filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");


  useEffect(() => {
    const fetchFavouriteData = async () => {
      try {
        setProductsLoading(true);

        // ===================================================
        // TODO: Replace with API
        // ===================================================

        setProducts(
          mockDataProducts.filter(
            (item: any) => item.favourite
          )
        );

        setSuppliers(mockFavouriteSuppliers);

        setTemplates(mockFavouriteTemplates);

        setCurrentOrder(mockCurrentOrder);

        // ===================================================
        // API Example
        // ===================================================

        /*
        const [
            favouriteProductsRes,
            favouriteSuppliersRes,
            favouriteTemplatesRes,
            currentOrderRes,
        ] = await Promise.all([
            axios.get("/venue/favourites/products"),
            axios.get("/venue/favourites/suppliers"),
            axios.get("/venue/favourites/templates"),
            axios.get("/venue/current-order"),
        ]);

        setProducts(
            favouriteProductsRes.data.data ?? []
        );

        setSuppliers(
            favouriteSuppliersRes.data.data ?? []
        );

        setTemplates(
            favouriteTemplatesRes.data.data ?? []
        );

        setCurrentOrder(
            currentOrderRes.data.data ?? []
        );
        */
      } catch (error) {
        console.error(error);

        setProducts([]);
        setSuppliers([]);
        setTemplates([]);
        setCurrentOrder([]);
      } finally {
        setProductsLoading(true);
      }
    };

    fetchFavouriteData();
  }, []);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(products.map((item: any) => item.category)),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product: any) => {
      const matchCategory =
        category === "All" ||
        product.category === category;

      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [products, search, category]);

  const handleIncrease = (id: string) => {
    setCurrentOrder((prev: any[]) =>
      prev.map((item) =>
        item.product.id === id
          ? {
            ...item,
            quantity: item.quantity + 1,
          }
          : item
      )
    );
  };

  const handleDecrease = (id: string) => {
    setCurrentOrder((prev: any[]) =>
      prev
        .map((item) =>
          item.product.id === id
            ? {
              ...item,
              quantity: item.quantity - 1,
            }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <div className="space-y-8">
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

      {/* Tabs */}
      <div className="inline-flex items-center gap-3 rounded-xl border border-zinc-100 bg-white p-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() =>
                setActiveTab(tab.id)
              }
              className={`rounded-xl px-5 py-2.5 transition-all ${active
                ? "bg-primary font-semibold text-white"
                : "text-neutral-600 hover:bg-neutral-50"
                }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>


      <div className="min-w-0">
        {activeTab === "products" && (<div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)]">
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