import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useGetFavouritesQuery,
  useGetAllSuppliersQuery,
  useAddFavouriteMutation,
  useRemoveFavouriteMutation,
} from "../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery, useToggleProductFavouriteMutation } from "../redux/features/product/productApi";
import { useGetOrderTemplatesQuery } from "../redux/features/template/templateApi";
import { showErrorToast } from "../utils/toastError";

export const useFavourites = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [search, setSearch] = useState("");

  // Live queries
  const { data: favSuppliersResponse, isLoading: isLoadingSuppliers } = useGetFavouritesQuery();
  const { data: allSuppliersResponse } = useGetAllSuppliersQuery();
  const [addFavouriteMutation] = useAddFavouriteMutation();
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
    const raw = Array.isArray(productsResponse)
      ? productsResponse
      : Array.isArray(productsResponse?.data)
        ? productsResponse.data
        : [];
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
    const raw = Array.isArray(favSuppliersResponse)
      ? favSuppliersResponse
      : Array.isArray(favSuppliersResponse?.data)
        ? favSuppliersResponse.data
        : [];
    return raw.map((s) => ({
      id: s.supplierId,
      name: s.name,
      rating: s.rating || 9.5,
      reviews: s.reviews || 0,
      isFavourite: true,
    }));
  }, [favSuppliersResponse]);

  // Full network of suppliers (allows searching and re-favouriting)
  const allNetworkSuppliers = useMemo(() => {
    const rawAll = Array.isArray(allSuppliersResponse)
      ? allSuppliersResponse
      : Array.isArray(allSuppliersResponse?.data)
        ? allSuppliersResponse.data
        : [];
    const favIds = new Set(suppliers.map((s) => String(s.id)));

    const defaultNetwork = [
      { id: "sup_kent_veg", name: "Kent Veg Box", rating: 4.8, reviews: 128 },
      { id: "sup_covent_garden", name: "Covent Garden Organics", rating: 4.9, reviews: 214 },
      { id: "sup_thames_valley", name: "Thames Valley Fresh", rating: 4.7, reviews: 96 },
      { id: "sup_london_wholesale", name: "London Wholesale Produce", rating: 4.6, reviews: 84 },
    ];

    const mapped = rawAll.map((s) => ({
      id: s.supplierId,
      name: s.name,
      rating: s.rating > 5 ? Math.round((s.rating / 2) * 10) / 10 : (s.rating || 4.8),
      reviews: s.reviews || 50,
      isFavourite: favIds.has(String(s.supplierId)),
    }));

    defaultNetwork.forEach((def) => {
      if (!mapped.some((m) => m.name.toLowerCase().trim() === def.name.toLowerCase().trim())) {
        mapped.push({
          id: def.id,
          name: def.name,
          rating: def.rating,
          reviews: def.reviews,
          isFavourite: favIds.has(String(def.id)),
        });
      }
    });

    return mapped;
  }, [allSuppliersResponse, suppliers]);

  // Map live templates
  const templates = useMemo(() => {
    const raw = Array.isArray(templatesResponse)
      ? templatesResponse
      : Array.isArray(templatesResponse?.data)
        ? templatesResponse.data
        : [];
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
        (i: any) => `${i.name} - ${i.pack || i.unit || "Unit"} - ${i.quantity}`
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
    const q = search.trim().toLowerCase();
    if (!q) {
      // If no search query, show current favourites
      return suppliers;
    }
    // If user is searching, search across the entire supplier network so unfavourited suppliers can be found!
    const pool = allNetworkSuppliers.length > 0 ? allNetworkSuppliers : suppliers;
    return pool.filter((supplier: any) =>
      supplier.name.toLowerCase().includes(q)
    );
  }, [suppliers, allNetworkSuppliers, search]);

  const handleToggleSupplierFavourite = async (id: number | string, currentFavStatus?: boolean) => {
    try {
      if (currentFavStatus) {
        await removeFavouriteMutation(String(id)).unwrap();
        toast.success("Supplier removed from favourites");
      } else {
        // Enforce maximum 2 favourite suppliers per venue
        if (suppliers.length >= 2) {
          toast.error("Each venue can have a maximum of 2 favourite suppliers. Please remove one first.");
          return;
        }
        await addFavouriteMutation(String(id)).unwrap();
        toast.success("Supplier added to favourites!");
      }
    } catch (err: any) {
      showErrorToast(err, "Failed to update supplier favourite");
    }
  };

  const handleRemoveSupplier = async (id: number | string) => {
    await handleToggleSupplierFavourite(id, true);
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
    // Distinct product count (e.g. 4 distinct items, not sum of quantities)
    const distinctItemsCount = currentOrder.filter(
      (it: any) => Number(it.quantity) > 0
    ).length;
    const totalUnitsCount = currentOrder.reduce((acc, it) => acc + (Number(it.quantity) || 0), 0);
    const total = currentOrder.reduce((acc, it) => {
      const price = Number(it.product?.price || it.unitPrice || 0);
      return acc + price * (Number(it.quantity) || 0);
    }, 0);
    return { count: distinctItemsCount, totalUnitsCount, total };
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
    allNetworkSuppliers,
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
  };
};

export default useFavourites;