import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useGetFavouritesQuery, useRemoveFavouriteMutation } from "../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery, useToggleProductFavouriteMutation } from "../redux/features/product/productApi";
import { useGetOrderTemplatesQuery } from "../redux/features/template/templateApi";
import { showErrorToast } from "../utils/toastError";

export const useFavourites = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [search, setSearch] = useState("");

  // Live queries
  const { data: favSuppliersResponse, isLoading: isLoadingSuppliers } = useGetFavouritesQuery();
  const [removeFavouriteMutation] = useRemoveFavouriteMutation();
  const [toggleProductFavouriteMutation] = useToggleProductFavouriteMutation();

  const { data: productsResponse, isLoading: isLoadingProducts } = useGetVenueProductsQuery();
  const { data: templatesResponse } = useGetOrderTemplatesQuery();

  // Helper to persist cart state
  const saveCartToStorage = (updated: any[]) => {
    try {
      sessionStorage.setItem("venue_active_cart", JSON.stringify(updated));
    } catch (_) {}
  };

  // Current Order in cart - sanitized
  const [currentOrder, setCurrentOrder] = useState<any[]>(() => {
    try {
      const saved = sessionStorage.getItem("venue_active_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed
            .filter((it: any) => {
              if (!it || typeof it !== "object") return false;
              const hasName =
                (typeof it.product === "object" && it.product?.name) ||
                (typeof it.product === "string" && it.product.trim()) ||
                it.name;
              return Boolean(hasName) && Number(it.quantity) > 0;
            })
            .map((it: any, idx: number) => {
              const name =
                (typeof it.product === "object" && it.product?.name) ||
                (typeof it.product === "string" ? it.product : "") ||
                it.name ||
                "Produce Item";
              const unit =
                (typeof it.product === "object" && (it.product?.unit || it.product?.pack)) ||
                it.unit ||
                it.pack ||
                "1 Box";
              const price = Number(
                (typeof it.product === "object" && it.product?.price) ||
                  it.price ||
                  it.unitPrice ||
                  4.5
              );
              const id = String(it.product?.id || it.id || idx);

              return {
                id,
                product: {
                  id,
                  name,
                  category: it.product?.category || it.category || "General",
                  type: "Produce",
                  pack: it.product?.pack || it.pack || "1 Box",
                  unit,
                  price,
                  favourite: true,
                  status: "ACTIVE",
                },
                quantity: Number(it.quantity || 1),
              };
            });
        }
      }
    } catch (_) {}
    return [];
  });

  const tabs = [
    { id: "products", label: "Products" },
    { id: "suppliers", label: "Suppliers" },
    { id: "templates", label: "Templates" },
  ];

  // Map live products - strictly only favourited products
  const products = useMemo(() => {
    const raw = productsResponse?.data || [];
    return raw
      .filter((p) => Boolean(p.favourite))
      .map((p) => ({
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
      items: (t.items || []).map((it: any, idx: number) => ({
        id: it.id || `item-${idx}`,
        name: it.name,
        category: it.category,
        pack: it.pack,
        unit: it.unit || "Unit",
        quantity: it.quantity,
      })),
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

      let next: any[];
      if (existingIndex > -1) {
        next = prev.map((item: any, idx: number) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        next = [
          ...prev,
          {
            id: String(product.id),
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
      saveCartToStorage(next);
      return next;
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
      let next: any[];
      if (currentQty <= 1) {
        next = prev.filter((_, idx) => idx !== existingIndex);
      } else {
        next = prev.map((item: any, idx: number) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      saveCartToStorage(next);
      return next;
    });
  };

  const handleIncrease = (id: string) => {
    setCurrentOrder((prev: any[]) => {
      const next = prev.map((item: any) =>
        String(item.product?.id || item.id) === String(id)
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
      saveCartToStorage(next);
      return next;
    });
  };

  const handleDecrease = (id: string) => {
    setCurrentOrder((prev: any[]) => {
      const next = prev
        .map((item: any) =>
          String(item.product?.id || item.id) === String(id)
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item: any) => item.quantity > 0);
      saveCartToStorage(next);
      return next;
    });
  };

  const handleRemoveItem = (id: string) => {
    setCurrentOrder((prev: any[]) => {
      const next = prev.filter(
        (item: any) => String(item.product?.id || item.id) !== String(id)
      );
      saveCartToStorage(next);
      return next;
    });
  };

  const handleClearCart = () => {
    setCurrentOrder([]);
    try {
      sessionStorage.removeItem("venue_active_cart");
    } catch (_) {}
    toast.success("Cart cleared");
  };

  const cartTotals = useMemo(() => {
    const count = currentOrder.reduce((acc, it) => acc + (Number(it.quantity) || 0), 0);
    const total = currentOrder.reduce((acc, it) => {
      const price = Number(it.product?.price || it.unitPrice || 0);
      return acc + price * (Number(it.quantity) || 0);
    }, 0);
    return { count, total };
  }, [currentOrder]);

  const handleFavourite = async (productId: string) => {
    try {
      const res = await toggleProductFavouriteMutation(productId).unwrap();
      toast.success(res.message || "Favourites updated");
    } catch (err: any) {
      showErrorToast(err, "Failed to update favourite");
    }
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
    handleClearCart,
    handleRemoveItem,
    cartTotals,
    handleFavourite,
  };
};

export default useFavourites;