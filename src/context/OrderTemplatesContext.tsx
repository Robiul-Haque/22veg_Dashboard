import React, { createContext, useContext, useMemo, useCallback } from "react";
import type { OrderTemplate, TemplateProductItem } from "../types/orderTemplates";
import {
  useGetOrderTemplatesQuery,
  useCreateOrderTemplateMutation,
  useUpdateOrderTemplateMutation,
  useDeleteOrderTemplateMutation,
  type BackendOrderTemplate,
} from "../redux/features/template/templateApi";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";

interface OrderTemplatesContextType {
  templates: OrderTemplate[];
  isLoading: boolean;
  addTemplate: (name: string, items: TemplateProductItem[]) => Promise<OrderTemplate | null>;
  updateTemplate: (id: string, name: string, items: TemplateProductItem[]) => Promise<void>;
  deleteTemplate: (id: string) => Promise<void>;
  getTemplateById: (id: string) => OrderTemplate | undefined;
}

const OrderTemplatesContext = createContext<OrderTemplatesContextType | undefined>(undefined);

function mapBackendTemplate(t: BackendOrderTemplate): OrderTemplate {
  const productNames = (t.items || []).map(
    (i) => `${i.name} - ${i.pack || i.unit || "Unit"} - ${i.quantity}`
  );

  return {
    id: t.id,
    name: t.name || "Untitled Template",
    productCount: t.items?.length || t.itemsCount || 0,
    createdAt: new Date(t.createdAt).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    lastUsed: "Recently",
    products: productNames,
    items: (t.items || []).map((it, idx) => ({
      id: it.id || `item-${idx}`,
      name: it.name,
      category: it.category,
      pack: it.pack,
      unit: it.unit || "Unit",
      quantity: it.quantity,
    })),
  };
}

export const OrderTemplatesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: response, isLoading } = useGetOrderTemplatesQuery();
  const [createTemplateMutation] = useCreateOrderTemplateMutation();
  const [updateTemplateMutation] = useUpdateOrderTemplateMutation();
  const [deleteTemplateMutation] = useDeleteOrderTemplateMutation();

  const backendTemplates = response?.data || [];

  const templates: OrderTemplate[] = useMemo(() => {
    return backendTemplates.map(mapBackendTemplate);
  }, [backendTemplates]);

  const addTemplate = useCallback(
    async (name: string, items: TemplateProductItem[]): Promise<OrderTemplate | null> => {
      try {
        const payload = {
          name: name || "Untitled Template",
          items: items.map((i) => ({
            name: i.name,
            category: i.category,
            pack: i.pack,
            unit: i.unit || "Unit",
            quantity: i.quantity,
          })),
        };
        const res = await createTemplateMutation(payload).unwrap();
        toast.success("Order template created successfully!");
        return res?.data ? mapBackendTemplate(res.data) : null;
      } catch (err: any) {
        showErrorToast(err, "Failed to create order template");
        return null;
      }
    },
    [createTemplateMutation]
  );

  const updateTemplate = useCallback(
    async (id: string, name: string, items: TemplateProductItem[]) => {
      try {
        const payload = {
          name: name || "Untitled Template",
          items: items.map((i) => ({
            name: i.name,
            category: i.category,
            pack: i.pack,
            unit: i.unit || "Unit",
            quantity: i.quantity,
          })),
        };
        await updateTemplateMutation({ id, data: payload }).unwrap();
        toast.success("Order template updated successfully!");
      } catch (err: any) {
        showErrorToast(err, "Failed to update order template");
      }
    },
    [updateTemplateMutation]
  );

  const deleteTemplate = useCallback(
    async (id: string) => {
      try {
        await deleteTemplateMutation(id).unwrap();
        toast.success("Order template deleted successfully!");
      } catch (err: any) {
        showErrorToast(err, "Failed to delete order template");
      }
    },
    [deleteTemplateMutation]
  );

  const getTemplateById = useCallback(
    (id: string) => {
      return templates.find((tmpl) => tmpl.id === id);
    },
    [templates]
  );

  return (
    <OrderTemplatesContext.Provider
      value={{
        templates,
        isLoading,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        getTemplateById,
      }}
    >
      {children}
    </OrderTemplatesContext.Provider>
  );
};

export const useOrderTemplates = () => {
  const context = useContext(OrderTemplatesContext);
  if (!context) {
    throw new Error("useOrderTemplates must be used within an OrderTemplatesProvider");
  }
  return context;
};
