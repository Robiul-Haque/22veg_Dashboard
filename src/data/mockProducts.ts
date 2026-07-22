// data/mockProducts.ts

import type { Product } from "../types/createOrder";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Cherry Tomatoes",
    category: "Vegetables",
    image: "/images/products/tomato.png",

    variants: [
      {
        id: "1",
        name: "250g",
        price: 2.5,
        stock: 42,
      },
      {
        id: "2",
        name: "500g",
        price: 4.5,
        stock: 18,
      },
    ],
  },

  {
    id: "2",
    name: "Mushroom",
    category: "Vegetables",
    image: "/images/products/mushroom.png",

    badge: "Popular",

    variants: [
      {
        id: "3",
        name: "250g",
        price: 3.2,
        stock: 28,
      },
      {
        id: "4",
        name: "500g",
        price: 5.8,
        stock: 12,
      },
    ],
  },

  {
    id: "3",
    name: "Avocado",
    category: "Fruits",
    image: "/images/products/avocado.png",

    variants: [
      {
        id: "5",
        name: "Single",
        price: 1.8,
        stock: 35,
      },
    ],
  },
];