import { useEffect, useMemo, useState } from "react";

import { mockDataProducts } from "../data/mockDataProducts";
import { mockCurrentOrder } from "../data/mockCurrentOrder";
import mockFavouriteSuppliers from "../data/mockFavouriteSuppliers";
import mockFavouriteTemplates from "../data/mockFavouriteTemplates";

export const useFavourites = () => {
  const [activeTab, setActiveTab] = useState("products");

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
  ];
  useEffect(() => {
    const fetchFavouriteData = async () => {
      try {
        setProductsLoading(true);

        // ==========================================
        // TODO: Replace with API
        // ==========================================

        await new Promise((resolve) =>
          setTimeout(resolve, 800)
        );

        setProducts(
          mockDataProducts.filter(
            (item: any) => item.favourite
          )
        );

        setSuppliers(mockFavouriteSuppliers);

        setTemplates(mockFavouriteTemplates);

        setCurrentOrder(mockCurrentOrder);

        // ==========================================
        // API Example
        // ==========================================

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
        setProductsLoading(false);
      }
    };

    fetchFavouriteData();
  }, []);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        products.map((item: any) => item.category)
      ),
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
      prev.map((item: any) =>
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
        .map((item: any) =>
          item.product.id === id
            ? {
              ...item,
              quantity: item.quantity - 1,
            }
            : item
        )
        .filter((item: any) => item.quantity > 0)
    );
  };

  return {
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
  };
};