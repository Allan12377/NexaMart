export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  emoji: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "cmswyx1nh000118b5g4b6vxh6",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 120000,
    emoji: "🎧",
    description:
      "Enjoy clear sound and comfortable listening with these wireless headphones. Perfect for music, videos, online classes, and calls.",
  },
  {
    id: "cmswyx1o4000218b5mrk5b7kg",
    name: "Smart Watch",
    category: "Electronics",
    price: 180000,
    emoji: "⌚",
    description:
      "A modern smart watch for tracking your daily activities, staying connected, and managing your busy lifestyle.",
  },
  {
    id: "cmswyx1og000418b5il74wp9b",
    name: "Running Sneakers",
    category: "Fashion",
    price: 95000,
    emoji: "👟",
    description:
      "Comfortable running sneakers designed for everyday walking, exercise, and active lifestyles.",
  },
  {
    id: "cmswyx1oo000518b55h848gwa",
    name: "Laptop Backpack",
    category: "Fashion",
    price: 75000,
    emoji: "🎒",
    description:
      "A durable backpack with enough space for your laptop, books, accessories, and everyday essentials.",
  },
  {
    id: "cmswyx1ox000618b5kp97g6xo",
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 85000,
    emoji: "🔊",
    description:
      "Portable Bluetooth speaker with clear audio for enjoying music at home, school, or outdoors.",
  },
  {
    id: "cmswyx1p4000818b5uul2wqar",
    name: "Coffee Maker",
    category: "Home & Living",
    price: 210000,
    emoji: "☕",
    description:
      "A convenient coffee maker designed to help you prepare delicious coffee quickly and easily.",
  },
  {
    id: "cmswyx1pd000918b5ip1z5h5x",
    name: "LED Desk Lamp",
    category: "Home & Living",
    price: 55000,
    emoji: "💡",
    description:
      "A modern LED desk lamp providing comfortable lighting for studying, reading, and working.",
  },
  {
    id: "cmswyx1pl000b18b5po6v0szq",
    name: "Skincare Set",
    category: "Beauty",
    price: 65000,
    emoji: "🧴",
    description:
      "A simple skincare set designed for everyday personal care and a refreshing routine.",
  },
];