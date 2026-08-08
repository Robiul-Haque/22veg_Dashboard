import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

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

        await new Promise((resolve) =>
          setTimeout(resolve, 300)
        );

        setProducts(
          mockDataProducts.filter(
            (item: any) => item.favourite
          )
        );

        setSuppliers(mockFavouriteSuppliers);

        setTemplates(mockFavouriteTemplates);

        setCurrentOrder(mockCurrentOrder);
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

  const filteredProducts = useMemo(() => {
    return products.filter((product: any) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier: any) =>
      supplier.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [suppliers, search]);

  const handleRemoveSupplier = (id: number | string) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
    toast.success("Supplier removed from favourites!");
  };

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

    suppliers: filteredSuppliers,
    allSuppliers: suppliers,
    handleRemoveSupplier,

    templates,

    currentOrder,

    search,
    setSearch,

    filteredProducts,

    handleIncrease,
    handleDecrease,
  };
};