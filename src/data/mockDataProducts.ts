// mockDataProducts.ts

const categories = [
  "Tomatoes",
  "Fruits",
  "Leafy",
  "Roots",
  "Onions & Potatoes",
  "Herbs",
  "Exotic",
  "Brassicas",
  "Mushrooms",
  "Peppers",
];

const products = [
  "Cherry Tomatoes",
  "Blueberries",
  "Strawberries",
  "Almonds",
  "Carrots",
  "Potatoes",
  "Onions",
  "Spinach",
  "Lettuce",
  "Cucumber",
  "Broccoli",
  "Cauliflower",
  "Cabbage",
  "Bell Pepper",
  "Green Chili",
  "Red Chili",
  "Garlic",
  "Ginger",
  "Parsley",
  "Coriander",
  "Mint",
  "Basil",
  "Thyme",
  "Rosemary",
  "Mushrooms",
  "Avocado",
  "Dragon Fruit",
  "Kiwi",
  "Apple",
  "Orange",
  "Banana",
  "Pineapple",
  "Mango",
  "Papaya",
  "Pear",
  "Watermelon",
  "Grapes",
  "Blackberries",
  "Raspberries",
  "Celery",
  "Radish",
  "Beetroot",
  "Sweet Potato",
  "Pumpkin",
  "Zucchini",
  "Eggplant",
  "Okra",
  "Green Beans",
  "Peas",
  "Corn",
];

const packs = [
  "6xBox",
  "12xBox",
  "24xBox",
  "5Kg Bag",
  "10Kg Bag",
  "Tray",
];

const units = ["Kg", "Box", "Pack", "Piece"];

export const mockDataProducts = products.map((name, index) => ({
  id: String(index + 1),
  name,
  category: categories[index % categories.length],
  type:
    categories[index % categories.length] === "Fruits"
      ? "Fruits"
      : "Vegetables",
  pack: packs[index % packs.length],
  unit: units[index % units.length],
  favourite: index % 4 === 0,
}));