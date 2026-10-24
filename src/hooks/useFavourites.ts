import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useGetFavouritesQuery, useRemoveFavouriteMutation } from "../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery } from "../redux/features/product/productApi";
import { useGetOrderTemplatesQuery } from "../redux/features/template/templateApi";
import { showErrorToast } from "../utils/toastError";

export const useFavourites = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [search, setSearch] = useState("");

  // Live queries
  const { data: favSuppliersResponse, isLoading: isLoadingSuppliers } = useGetFavouritesQuery();
  const [removeFavouriteMutation] = useRemoveFavouriteMutation();

  const { data: productsResponse, isLoading: isLoadingProducts } = useGetVenueProductsQuery();
  const { data: templatesResponse } = useGetOrderTemplatesQuery();

  // Current Order in cart
  const [currentOrder, setCurrentOrder] = useState<any[]>(() => {
    try {
      const saved = sessionStorage.getItem("venue_active_cart");
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return [];
  });

  const tabs = [
    { id: "products", label: "Products" },
    { id: "suppliers", label: "Suppliers" },
    { id: "templates", label: "Templates" },
  ];

  // Map live products
  const products = useMemo(() => {
    const raw = productsResponse?.data || [];
    return raw.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category?.label || "General",
      type: "Produce",
      pack: p.pack || "1 Box",
      unit: p.unit || "Kg",
      price: Number(p.price || 0),
      favourite: true,
      status: p.status || "ACTIVE",
    }));
  }, [productsResponse]);

  // Map live favourite suppliers
  const suppliers = useMemo(() => {
    const raw = favSuppliersResponse?.data || [];
    return raw.map((s) => ({
      id: s.supplierId,
      name: s.name,
      rating: s.rating || 9.5,
      reviews: s.reviews || 0,
    }));
  }, [favSuppliersResponse]);

  // Map live templates
  const templates = useMemo(() => {
    const raw = templatesResponse?.data || [];
    return raw.map((t) => ({
      id: t.id,
      name: t.name,
      productCount: t.items?.length || t.itemsCount || 0,
      createdAt: new Date(t.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      lastUsed: "Recently",
      products: (t.items || []).map(
        (i) => `${i.name} - ${i.pack || i.unit || "Unit"} - ${i.quantity}`
      ),
    }));
  }, [templatesResponse]);

  const filteredProducts = useMemo(() => {
    return products.filter((product: any) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier: any) =>
      supplier.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [suppliers, search]);

  const handleRemoveSupplier = async (id: number | string) => {
    try {
      await removeFavouriteMutation(String(id)).unwrap();
      toast.success("Supplier removed from favourites!");
    } catch (err: any) {
      showErrorToast(err, "Failed to remove supplier from favourites");
    }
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

  const handleFavourite = (_productId: string) => {
    // Local toggle indicator
  };

  return {
    tabs,
    activeTab,
    setActiveTab,
    productsLoading: isLoadingProducts || isLoadingSuppliers,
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

export default useFavourites;