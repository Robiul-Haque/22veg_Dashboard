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

  const orderQuantities = useMemo(() => {
    const map = new Map<string, number>();
    currentOrder.forEach((item) => {
      if (item.product?.id) {
        map.set(String(item.product.id), item.quantity);
      }
      if (item.product?.name) {
        map.set(item.product.name.toLowerCase(), item.quantity);
      }
    });
    return map;
  }, [currentOrder]);

  const handleProductIncrease = (product: any) => {
    setCurrentOrder((prev: any[]) => {
      const existingIndex = prev.findIndex(
        (item: any) =>
          String(item.product?.id) === String(product.id) ||
          item.product?.name?.toLowerCase() === product.name?.toLowerCase()
      );

      if (existingIndex > -1) {
        return prev.map((item: any, idx: number) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prev,
          {
            product: {
              id: String(product.id),
              name: product.name,
              category: product.category || "General",
              type: product.type || "Produce",
              pack: product.pack || "1 Box",
              unit: product.unit || "Unit",
              favourite: Boolean(product.favourite),
              price: product.price ?? 10,
              status: "ACTIVE",
            },
            quantity: 1,
          },
        ];
      }
    });
  };

  const handleProductDecrease = (product: any) => {
    setCurrentOrder((prev: any[]) => {
      const existingIndex = prev.findIndex(
        (item: any) =>
          String(item.product?.id) === String(product.id) ||
          item.product?.name?.toLowerCase() === product.name?.toLowerCase()
      );

      if (existingIndex === -1) return prev;

      const currentQty = prev[existingIndex].quantity;
      if (currentQty <= 1) {
        return prev.filter((_, idx) => idx !== existingIndex);
      }

      return prev.map((item: any, idx: number) =>
        idx === existingIndex
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const handleIncrease = (id: string) => {
    setCurrentOrder((prev: any[]) =>
      prev.map((item: any) =>
        String(item.product?.id) === String(id)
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
          String(item.product?.id) === String(id)
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item: any) => item.quantity > 0)
    );
  };

  const handleFavourite = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        String(p.id) === String(productId)
          ? { ...p, favourite: !p.favourite }
          : p
      )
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
    orderQuantities,

    search,
    setSearch,

    filteredProducts,

    handleIncrease,
    handleDecrease,
    handleProductIncrease,
    handleProductDecrease,
    handleFavourite,
  };
};