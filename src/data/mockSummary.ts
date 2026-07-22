// data/mockSummary.ts

import type { SummaryItem } from "../types/createOrder";

export const mockSummary: SummaryItem[] = [
  {
    id: "1",
    name: "Cherry Tomatoes",
    variant: "250g",
    quantity: 2,
    price: 2.5,
    total: 5,
  },
  {
    id: "2",
    name: "Mushroom",
    variant: "500g",
    quantity: 1,
    price: 5.8,
    total: 5.8,
  },
  {
    id: "3",
    name: "Avocado",
    variant: "Single",
    quantity: 4,
    price: 1.8,
    total: 7.2,
  },
];