"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Plus, X } from "lucide-react";

export type ProductStatus = "Active" | "Unlisted";

export type NewProduct = {
  name: string;
  uniqueId: string;
  category: string;
  unitPrice: string;
  unit: string;
  availabilityStatus: ProductStatus;
};

export type Product = {
  name: string;
  category: string;
  updated: string;
  unit: string;
  price: string;
  status: ProductStatus;
};

type FormErrors = Record<number, Record<string, string>>;

const emptyProduct: NewProduct = {
  name: "",
  uniqueId: "",
  category: "",
  unitPrice: "",
  unit: "Kg",
  availabilityStatus: "Active",
};

// --------------- Validation Helpers ---------------

const VALID_UNIQUE_ID_PATTERN = /^[A-Za-z0-9-_]{3,30}$/;

function validateName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Product name is required";
  if (trimmed.length < 2) return "Product name must be at least 2 characters";
  if (trimmed.length > 100) return "Product name must be under 100 characters";
  return null;
}

function validateUniqueId(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Unique ID is required";
  if (!VALID_UNIQUE_ID_PATTERN.test(trimmed))
    return "Unique ID must be 3–30 alphanumeric characters (hyphens & underscores allowed)";
  return null;
}

function validateCategory(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Category is required";
  if (trimmed.length > 60) return "Category must be under 60 characters";
  return null;
}

function validateUnitPrice(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Unit price is required";

  const priceNum = parseFloat(trimmed);

  if (Number.isNaN(priceNum)) return "Price must be a valid number";
  if (priceNum <= 0) return "Price must be greater than 0";
  if (priceNum > 999999.99) return "Price seems too high";

  // Allow at most 2 decimal places
  const decimalParts = trimmed.split(".");
  if (decimalParts.length > 2) return "Invalid price format";
  if (decimalParts.length === 2 && decimalParts[1].length > 2)
    return "Maximum 2 decimal places allowed";

  return null;
}

function validateProduct(product: NewProduct): Record<string, string> {
  return {
    name: validateName(product.name) ?? "",
    uniqueId: validateUniqueId(product.uniqueId) ?? "",
    category: validateCategory(product.category) ?? "",
    unitPrice: validateUnitPrice(product.unitPrice) ?? "",
    unit: "",
    availabilityStatus: "",
  };
}

// --------------- Component ---------------

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProducts: (products: Product[]) => void;
}

export default function AddProductModal({
  isOpen,
  onClose,
  onAddProducts,
}: AddProductModalProps) {
  const [newProducts, setNewProducts] = useState<NewProduct[]>([
    { ...emptyProduct },
  ]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<number, Record<string, boolean>>>(
    {}
  );

  // --------------- Field Helpers ---------------

  const getFieldError = useCallback(
    (index: number, field: string): string | undefined => {
      return errors[index]?.[field];
    },
    [errors]
  );

  const isFieldTouched = useCallback(
    (index: number, field: string): boolean => {
      return touched[index]?.[field] ?? false;
    },
    [touched]
  );

  // --------------- Change Handler ---------------

  const handleNewProductChange = (
    index: number,
    field: keyof NewProduct,
    value: string
  ) => {
    setNewProducts((prev) =>
      prev.map((product, productIndex) =>
        productIndex === index ? { ...product, [field]: value } : product
      )
    );

    // Clear error for this field when user starts typing
    setErrors((prev) => {
      if (!prev[index]?.[field]) return prev;
      return {
        ...prev,
        [index]: { ...prev[index], [field]: "" },
      };
    });
  };

  // --------------- Blur Handler (validate on blur) ---------------

  const handleFieldBlur = (
    index: number,
    field: keyof NewProduct
  ) => {
    setTouched((prev) => ({
      ...prev,
      [index]: { ...prev[index], [field]: true },
    }));

    const product = newProducts[index];
    if (!product) return;

    let error: string | null = "";

    switch (field) {
      case "name":
        error = validateName(product.name);
        break;
      case "uniqueId":
        error = validateUniqueId(product.uniqueId);
        break;
      case "category":
        error = validateCategory(product.category);
        break;
      case "unitPrice":
        error = validateUnitPrice(product.unitPrice);
        break;
      default:
        return;
    }

    setErrors((prev) => ({
      ...prev,
      [index]: { ...prev[index], [field]: error ?? "" },
    }));
  };

  // --------------- Add Another Product ---------------

  const handleAddAnotherProduct = () => {
    setNewProducts((prev) => [...prev, { ...emptyProduct }]);
  };

  // --------------- Remove Product ---------------

  const handleRemoveProduct = (index: number) => {
    setNewProducts((prev) => prev.filter((_, i) => i !== index));

    // Re-index errors & touched to stay aligned with the new products array
    setErrors((prev) => {
      const next: FormErrors = {};
      for (const [key, val] of Object.entries(prev)) {
        const numericKey = Number(key);
        if (numericKey < index) next[numericKey] = val;
        else if (numericKey > index) next[numericKey - 1] = val;
      }
      return next;
    });

    setTouched((prev) => {
      const next: Record<number, Record<string, boolean>> = {};
      for (const [key, val] of Object.entries(prev)) {
        const numericKey = Number(key);
        if (numericKey < index) next[numericKey] = val;
        else if (numericKey > index) next[numericKey - 1] = val;
      }
      return next;
    });
  };

  // --------------- Submit ---------------

  const handleAddProducts = () => {
    // Validate all products, mark all as touched
    const newErrors: FormErrors = {};
    const newTouched: Record<number, Record<string, boolean>> = {};

    newProducts.forEach((product, index) => {
      newErrors[index] = validateProduct(product);
      newTouched[index] = {
        name: true,
        uniqueId: true,
        category: true,
        unitPrice: true,
        unit: true,
        availabilityStatus: true,
      };
    });

    setErrors(newErrors);
    setTouched(newTouched);

    // Check if any errors exist
    const hasErrors = Object.values(newErrors).some((fieldErrors) =>
      Object.values(fieldErrors).some((msg) => msg.length > 0)
    );

    if (hasErrors) return;

    const formattedProducts: Product[] = newProducts.map((product) => ({
      name: product.name.trim(),
      category: product.category.trim(),
      updated: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      unit: product.unit,
      price: `£${parseFloat(product.unitPrice).toFixed(2)}`,
      status: product.availabilityStatus,
    }));

    onAddProducts(formattedProducts);
    setNewProducts([{ ...emptyProduct }]);
    setErrors({});
    setTouched({});
    onClose();
  };

  // --------------- Close ---------------

  const handleClose = () => {
    setNewProducts([{ ...emptyProduct }]);
    setErrors({});
    setTouched({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[5px] sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{
              duration: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative max-h-[90vh] w-full max-w-190 overflow-y-auto rounded-xl bg-white p-5 shadow-2xl sm:p-6"
          >
            {/* Modal Header */}
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="add-product-title"
                  className="font-cormorant text-xl font-medium leading-6 text-[#0A0A0A]"
                >
                  Add New Product
                </h2>

                <p className="mt-1 font-cormorant text-sm leading-5 text-[#64748B]">
                  Please enter your product details to add it to your price
                  list.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#64748B] transition hover:bg-[#F4F4F4] hover:text-[#013220]"
              >
                <X size={17} strokeWidth={1.7} />
              </button>
            </div>

            {/* Add Another Product */}
            <div className="mb-5 flex justify-end">
              <button
                type="button"
                onClick={handleAddAnotherProduct}
                className="flex h-9 items-center gap-2 rounded-md border border-forest-green bg-white px-3 font-cormorant text-sm text-forest-green transition hover:bg-[#F2F7F4]"
              >
                <Plus size={14} strokeWidth={1.8} />
                Add Another Product
              </button>
            </div>

            {/* Product Forms */}
            <div className="space-y-5">
              {newProducts.map((product, index) => (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  className="relative border-b border-[#F0F0F0] pb-5 last:border-b-0 last:pb-0"
                >
                  {newProducts.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveProduct(index)}
                      aria-label={`Remove product ${index + 1}`}
                      className="absolute right-0 top-0 flex size-7 items-center justify-center rounded-full text-[#94A3B8] transition hover:bg-red-50 hover:text-red-500"
                    >
                      <X size={14} />
                    </button>
                  )}

                  <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                    {/* Product Name */}
                    <div>
                      <label className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]">
                        Product Name
                      </label>

                      <input
                        type="text"
                        value={product.name}
                        onBlur={() => handleFieldBlur(index, "name")}
                        onChange={(e) =>
                          handleNewProductChange(index, "name", e.target.value)
                        }
                        placeholder="Cherry Tomatoes"
                        className={`h-10 w-full rounded-md border bg-white px-3 font-cormorant text-sm text-[#363B54] outline-none transition placeholder:text-[#A1A1AA] ${
                          isFieldTouched(index, "name") &&
                          getFieldError(index, "name")
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#E5E7EB] focus:border-forest-green"
                        }`}
                      />

                      {isFieldTouched(index, "name") &&
                        getFieldError(index, "name") && (
                          <p className="mt-1 flex items-center gap-1 font-cormorant text-xs leading-4 text-red-500">
                            <AlertCircle size={12} strokeWidth={1.8} />
                            {getFieldError(index, "name")}
                          </p>
                        )}
                    </div>

                    {/* Unique ID */}
                    <div>
                      <label className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]">
                        Unique ID
                      </label>

                      <input
                        type="text"
                        value={product.uniqueId}
                        onBlur={() => handleFieldBlur(index, "uniqueId")}
                        onChange={(e) =>
                          handleNewProductChange(
                            index,
                            "uniqueId",
                            e.target.value
                          )
                        }
                        placeholder="44770"
                        className={`h-10 w-full rounded-md border bg-white px-3 font-cormorant text-sm text-[#363B54] outline-none transition placeholder:text-[#A1A1AA] ${
                          isFieldTouched(index, "uniqueId") &&
                          getFieldError(index, "uniqueId")
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#E5E7EB] focus:border-forest-green"
                        }`}
                      />

                      {isFieldTouched(index, "uniqueId") &&
                        getFieldError(index, "uniqueId") && (
                          <p className="mt-1 flex items-center gap-1 font-cormorant text-xs leading-4 text-red-500">
                            <AlertCircle size={12} strokeWidth={1.8} />
                            {getFieldError(index, "uniqueId")}
                          </p>
                        )}
                    </div>

                    {/* Category */}
                    <div>
                      <label className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]">
                        Category
                      </label>

                      <input
                        type="text"
                        value={product.category}
                        onBlur={() => handleFieldBlur(index, "category")}
                        onChange={(e) =>
                          handleNewProductChange(
                            index,
                            "category",
                            e.target.value
                          )
                        }
                        placeholder="Vegetables"
                        className={`h-10 w-full rounded-md border bg-white px-3 font-cormorant text-sm text-[#363B54] outline-none transition placeholder:text-[#A1A1AA] ${
                          isFieldTouched(index, "category") &&
                          getFieldError(index, "category")
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#E5E7EB] focus:border-forest-green"
                        }`}
                      />

                      {isFieldTouched(index, "category") &&
                        getFieldError(index, "category") && (
                          <p className="mt-1 flex items-center gap-1 font-cormorant text-xs leading-4 text-red-500">
                            <AlertCircle size={12} strokeWidth={1.8} />
                            {getFieldError(index, "category")}
                          </p>
                        )}
                    </div>

                    {/* Unit Price */}
                    <div>
                      <label className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]">
                        Unit Price
                      </label>

                      <div className="relative">
                        <span
                          className={`absolute left-3 top-1/2 -translate-y-1/2 font-cormorant text-sm ${
                            isFieldTouched(index, "unitPrice") &&
                            getFieldError(index, "unitPrice")
                              ? "text-red-400"
                              : "text-[#64748B]"
                          }`}
                        >
                          £
                        </span>

                        <input
                          type="text"
                          value={product.unitPrice}
                          onBlur={() => handleFieldBlur(index, "unitPrice")}
                          onChange={(e) =>
                            handleNewProductChange(
                              index,
                              "unitPrice",
                              e.target.value
                            )
                          }
                          placeholder="3.99"
                          className={`h-10 w-full rounded-md border bg-white pl-7 pr-3 font-cormorant text-sm text-[#363B54] outline-none transition placeholder:text-[#A1A1AA] ${
                            isFieldTouched(index, "unitPrice") &&
                            getFieldError(index, "unitPrice")
                              ? "border-red-400 focus:border-red-500"
                              : "border-[#E5E7EB] focus:border-forest-green"
                          }`}
                        />
                      </div>

                      {isFieldTouched(index, "unitPrice") &&
                        getFieldError(index, "unitPrice") && (
                          <p className="mt-1 flex items-center gap-1 font-cormorant text-xs leading-4 text-red-500">
                            <AlertCircle size={12} strokeWidth={1.8} />
                            {getFieldError(index, "unitPrice")}
                          </p>
                        )}
                    </div>

                    {/* Unit */}
                    <div>
                      <label className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]">
                        Unit
                      </label>

                      <select
                        value={product.unit}
                        onChange={(e) =>
                          handleNewProductChange(index, "unit", e.target.value)
                        }
                        className="h-10 w-full rounded-md border border-[#E5E7EB] bg-white px-3 font-cormorant text-sm text-[#363B54] outline-none transition focus:border-forest-green"
                      >
                        <option value="Kg">Kg</option>
                        <option value="Beg">Beg</option>
                        <option value="Bag">Bag</option>
                        <option value="Unit">Unit</option>
                      </select>
                    </div>

                    {/* Availability Status */}
                    <div>
                      <label className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]">
                        Availability Status
                      </label>

                      <select
                        value={product.availabilityStatus}
                        onChange={(e) =>
                          handleNewProductChange(
                            index,
                            "availabilityStatus",
                            e.target.value
                          )
                        }
                        className="h-10 w-full rounded-md border border-[#E5E7EB] bg-white px-3 font-cormorant text-sm text-[#363B54] outline-none transition focus:border-forest-green"
                      >
                        <option value="Active">In Stock</option>
                        <option value="Unlisted">Out of Stock</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="h-10 rounded-md border border-[#E5E7EB] bg-white px-5 font-cormorant text-sm text-[#363B54] transition hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAddProducts}
                className="h-10 rounded-md bg-forest-green px-5 font-cormorant text-sm font-medium text-white transition hover:opacity-90"
              >
                Add Product
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
