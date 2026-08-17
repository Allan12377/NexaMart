import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

const products = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 120000,
    description:
      "Enjoy clear sound and comfortable listening with these wireless headphones. Perfect for music, videos, online classes, and calls.",
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 180000,
    description:
      "A modern smart watch for tracking your daily activities, staying connected, and managing your busy lifestyle.",
  },
  {
    name: "Running Sneakers",
    category: "Fashion",
    price: 95000,
    description:
      "Comfortable running sneakers designed for everyday walking, exercise, and active lifestyles.",
  },
  {
    name: "Laptop Backpack",
    category: "Fashion",
    price: 75000,
    description:
      "A durable backpack with enough space for your laptop, books, accessories, and everyday essentials.",
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 85000,
    description:
      "Portable Bluetooth speaker with clear audio for enjoying music at home, school, or outdoors.",
  },
  {
    name: "Coffee Maker",
    category: "Home & Living",
    price: 210000,
    description:
      "A convenient coffee maker designed to help you prepare delicious coffee quickly and easily.",
  },
  {
    name: "LED Desk Lamp",
    category: "Home & Living",
    price: 55000,
    description:
      "A modern LED desk lamp providing comfortable lighting for studying, reading, and working.",
  },
  {
    name: "Skincare Set",
    category: "Beauty",
    price: 65000,
    description:
      "A simple skincare set designed for everyday personal care and a refreshing routine.",
  },
];

async function main() {
  console.log("🌱 Starting NexaMart database seed...");

  for (const product of products) {
    const category = await prisma.category.upsert({
      where: {
        slug: product.category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      },
      update: {},
      create: {
        name: product.category,
        slug: product.category
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-"),
      },
    });

    const slug = product.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    await prisma.product.upsert({
      where: {
        slug,
      },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        categoryId: category.id,
      },
      create: {
        name: product.name,
        slug,
        description: product.description,
        price: product.price,
        stock: 10,
        categoryId: category.id,
      },
    });
  }

  console.log("✅ NexaMart products seeded successfully!");
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });