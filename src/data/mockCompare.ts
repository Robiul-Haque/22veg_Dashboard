// data/mockCompare.ts

import type { CompareProduct } from "../types/createOrder";

export const mockCompare: CompareProduct[] = [
  {
    id: "1",

    supplier: "Fresh Farm",

    supplierTag: "Best Price",

    currency: "£",

    total: 124.5,

    features: [
      {
        label: "Delivery",
        value: "Tomorrow",
      },
      {
        label: "Items",
        value: "18",
      },
      {
        label: "Shipping",
        value: "Free",
      },
      {
        label: "Rating",
        value: "4.9",
      },
    ],
  },

  {
    id: "2",

    supplier: "Green Market",

    currency: "£",

    total: 131.8,

    features: [
      {
        label: "Delivery",
        value: "2 Days",
      },
      {
        label: "Items",
        value: "18",
      },
      {
        label: "Shipping",
        value: "£8",
      },
      {
        label: "Rating",
        value: "4.7",
      },
    ],
  },

  {
    id: "3",

    supplier: "Organic Foods",

    supplierTag: "Top Rated",

    currency: "£",

    total: 136.4,

    features: [
      {
        label: "Delivery",
        value: "Tomorrow",
      },
      {
        label: "Items",
        value: "18",
      },
      {
        label: "Shipping",
        value: "£5",
      },
      {
        label: "Rating",
        value: "5.0",
      },
    ],
  },
];