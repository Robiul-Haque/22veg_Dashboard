import React, { createContext, useContext, useState } from "react";
import type { OrderTemplate, TemplateProductItem } from "../types/orderTemplates";
import { initialOrderTemplates } from "../data/mockOrderTemplates";

interface OrderTemplatesContextType {
  templates: OrderTemplate[];
  addTemplate: (name: string, items: TemplateProductItem[]) => OrderTemplate;
  updateTemplate: (id: string, name: string, items: TemplateProductItem[]) => void;
  deleteTemplate: (id: string) => void;
  getTemplateById: (id: string) => OrderTemplate | undefined;
}

const OrderTemplatesContext = createContext<OrderTemplatesContextType | undefined>(undefined);

export const OrderTemplatesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [templates, setTemplates] = useState<OrderTemplate[]>(initialOrderTemplates);

  const addTemplate = (name: string, items: TemplateProductItem[]): OrderTemplate => {
    const newId = (Date.now() % 100000).toString();
    const productNames = items.map((i) => i.name);
    const newTemplate: OrderTemplate = {
      id: newId,
      name: name || "Untitled Template",
      productCount: items.length,
      createdAt: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
      lastUsed: "Just now",
      products: productNames,
      items: items,
    };
    setTemplates((prev) => [newTemplate, ...prev]);
    return newTemplate;
  };

  const updateTemplate = (id: string, name: string, items: TemplateProductItem[]) => {
    const productNames = items.map((i) => i.name);
    setTemplates((prev) =>
      prev.map((tmpl) =>
        tmpl.id === id
          ? {
              ...tmpl,
              name: name || tmpl.name,
              productCount: items.length,
              products: productNames,
              items: items,
            }
          : tmpl
      )
    );
  };

  const deleteTemplate = (id: string) => {
    setTemplates((prev) => prev.filter((tmpl) => tmpl.id !== id));
  };

  const getTemplateById = (id: string) => {
    return templates.find((tmpl) => tmpl.id === id);
  };

  return (
    <OrderTemplatesContext.Provider
      value={{
        templates,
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
