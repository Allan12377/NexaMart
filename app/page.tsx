"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | string;
  image: string | null;
  stock: number;
  category: {
    name: string;
  };
};

export default function Home() {
  const { cart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const featuredProducts = products.slice(0, 4);

  const categories = [
    {
      name: "Electronics",
      emoji: "💻",
    },
    {
      name: "Fashion",
      emoji: "👟",
    },
    {
      name: "Home & Living",
      emoji: "🏠",
    },
    {
      name: "Beauty",
      emoji: "💄",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-green-700"
          >
            NexaMart
          </Link>

          <nav className="hidden gap-6 md:flex">
            <Link
              href="/"
              className="hover:text-green-700"
            >
              Home
            </Link>

            <Link
              href="/products"
              className="hover:text-green-700"
            >
              Products
            </Link>

            <a
              href="#categories"
              className="hover:text-green-700"
            >
              Categories
            </a>

            <a
              href="#about"
              className="hover:text-green-700"
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-lg border px-4 py-2 hover:bg-gray-50"
            >
              Login
            </button>

            <Link
              href="/cart"
              className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
            >
              🛒 Cart ({totalItems})
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-green-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="mb-3 font-semibold text-green-700">
              Welcome to NexaMart
            </p>

            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Shop smarter.
              <br />
              Live better.
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Discover quality products at affordable prices.
              NexaMart makes online shopping simple, convenient,
              and secure.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/products"
                className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
              >
                Shop Now
              </Link>

              <a
                href="#categories"
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold hover:bg-white"
              >
                Explore Categories
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <h2 className="text-3xl font-bold">
          Shop by Category
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="/products"
              className="cursor-pointer rounded-xl border p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">
                {category.emoji}
              </div>

              <h3 className="font-semibold">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section
        id="products"
        className="bg-gray-50"
      >
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">
              Featured Products
            </h2>

            <Link
              href="/products"
              className="font-semibold text-green-700 hover:underline"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 rounded-xl bg-white p-10 text-center">
              <p className="text-gray-500">
                Loading products...
              </p>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="mt-8 rounded-xl bg-white p-10 text-center">
              <p className="text-gray-500">
                No products available.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Link href={`/products/${product.id}`}>
                    <div className="flex h-48 cursor-pointer items-center justify-center bg-gray-100">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-6xl">
                          📦
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="p-5">
                    <p className="text-sm text-green-700">
                      {product.category.name}
                    </p>

                    <Link
                      href={`/products/${product.id}`}
                      className="mt-1 block text-lg font-semibold hover:text-green-700"
                    >
                      {product.name}
                    </Link>

                    <p className="mt-2 text-lg font-bold text-green-700">
                      UGX{" "}
                      {Number(product.price).toLocaleString()}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {product.stock > 0
                        ? `${product.stock} in stock`
                        : "Out of stock"}
                    </p>

                    <Link
                      href={`/products/${product.id}`}
                      className="mt-4 block w-full rounded-lg bg-green-700 py-2 text-center font-semibold text-white hover:bg-green-800"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <h2 className="text-3xl font-bold">
          About NexaMart
        </h2>

        <p className="mt-4 max-w-2xl text-gray-600">
          NexaMart is an online marketplace designed to make
          shopping simple, convenient, and secure.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center">
          <p className="font-bold text-green-700">
            NexaMart
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Your trusted online marketplace.
          </p>

          <p className="mt-4 text-sm text-gray-400">
            © 2026 NexaMart. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}