const mockSupplierData = [
  {
    id: 1,
    name: "Kent Veg Box",
    rating: 4.9,
    reviews: 125,

    badges: [
      {
        label: "Best Value",
        color: "green",
      },
      {
        label: "Favourite",
        color: "pink",
      },
    ],

    products: [
      {
        id: 1,
        name: "Cherry Tomatoes",
        unit: "1 Kg",
        qty: 4,
        price: "£3.50",
      },
      {
        id: 2,
        name: "Potatoes",
        unit: "5 Kg",
        qty: 2,
        price: "£8.00",
      },
      {
        id: 3,
        name: "Spinach",
        unit: "1 Box",
        qty: 3,
        price: "£4.00",
      },
      {
        id: 4,
        name: "Kale",
        unit: "2 Kg",
        qty: 4,
        price: "£2.50",
      },
      {
        id: 5,
        name: "Red Onions",
        unit: "1 Kg",
        qty: 2,
        price: "£2.20",
      },
      {
        id: 6,
        name: "Broccoli",
        unit: "1 Head",
        qty: 3,
        price: "£3.10",
      },
      {
        id: 7,
        name: "Carrots",
        unit: "2 Kg",
        qty: 5,
        price: "£2.80",
      },
      {
        id: 8,
        name: "Cucumber",
        unit: "1 Kg",
        qty: 4,
        price: "£2.60",
      },
      {
        id: 9,
        name: "Bell Peppers",
        unit: "500 g",
        qty: 3,
        price: "£4.20",
      },
      {
        id: 10,
        name: "Lettuce",
        unit: "1 Pc",
        qty: 2,
        price: "£1.80",
      },
      {
        id: 11,
        name: "Seasonal Squash (Unpriced)",
        unit: "1 Beg",
        qty: 1,
        price: "£0.00",
      },
    ],
    summary: {
      productTotal: "£54.85",
      deliveryFee: "£15.00",
      vat: "£13.97",
      grandTotal: "£78.82",
    },
  },

  {
    id: 2,
    name: "Fresh Farm",
    rating: 4.8,
    reviews: 98,

    badges: [
      {
        label: "Second Best Value",
        color: "cyan",
      },
      {
        label: "Favourite",
        color: "pink",
      },
    ],

    products: [
      {
        id: 1,
        name: "Cherry Tomatoes",
        unit: "1 Kg",
        qty: 4,
        price: "£3.50",
      },
      {
        id: 2,
        name: "Potatoes",
        unit: "5 Kg",
        qty: 2,
        price: "£8.00",
      },
      {
        id: 3,
        name: "Spinach",
        unit: "1 Box",
        qty: 3,
        price: "£4.00",
      },
      {
        id: 4,
        name: "Kale",
        unit: "2 Kg",
        qty: 4,
        price: "£2.50",
      },
      {
        id: 5,
        name: "Red Onions",
        unit: "1 Kg",
        qty: 2,
        price: "£2.20",
      },
      {
        id: 6,
        name: "Broccoli",
        unit: "1 Head",
        qty: 3,
        price: "£3.10",
      },
      {
        id: 7,
        name: "Carrots",
        unit: "2 Kg",
        qty: 5,
        price: "£2.80",
      }
    ],
    summary: {
      productTotal: "£54.85",
      deliveryFee: "£15.00",
      vat: "£13.97",
      grandTotal: "£82.15",
    },
  },

  {
    id: 3,
    name: "Green Market",
    rating: 5,
    reviews: 310,

    badges: [
      {
        label: "Highest Rated",
        color: "yellow",
      },
    ],

    products: [
      {
        id: 1,
        name: "Cherry Tomatoes",
        unit: "1 Kg",
        qty: 4,
        price: "£3.50",
      },
      {
        id: 2,
        name: "Potatoes",
        unit: "5 Kg",
        qty: 2,
        price: "£8.00",
      },
      {
        id: 3,
        name: "Spinach",
        unit: "1 Box",
        qty: 3,
        price: "£4.00",
      },
      {
        id: 4,
        name: "Kale",
        unit: "2 Kg",
        qty: 4,
        price: "£2.50",
      },
      {
        id: 5,
        name: "Red Onions",
        unit: "1 Kg",
        qty: 2,
        price: "£2.20",
      },
    ],

    summary: {
      productTotal: "£54.85",
      deliveryFee: "£15.00",
      vat: "£13.97",
      grandTotal: "£80.65",
    },
  },
];

export default mockSupplierData;