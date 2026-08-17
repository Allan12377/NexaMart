"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCartControl from "@/components/ProductCartControl";
import type { CartProduct } from "@/components/CartProvider";

type ApiProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  image: string | null;
  stock: number;
  category: {
    id: string;
    name: string;
    slug: string;
  };
};

export default function ProductsPage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);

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
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-green-700"
          >
            NexaMart
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              href="/"
              className="text-gray-600 hover:text-green-700"
            >
              Home
            </Link>

            <Link
              href="/cart"
              className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
            >
              🛒 Cart
            </Link>
          </nav>
        </div>
      </header>

      {/* Page heading */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div>
          <p className="font-semibold text-green-700">
            NexaMart
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            All Products
          </h1>

          <p className="mt-3 text-gray-600">
            Discover quality products at affordable prices.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <p className="text-gray-500">
              Loading products...
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading && products.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-500">
              No products available.
            </p>
          </div>
        )}

        {/* Products */}
        {!loading && products.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const cartProduct: CartProduct = {
                id: product.id,
                name: product.name,
                slug: product.slug,
                description: product.description ?? "",
                price: product.price,
                image: product.image,
                stock: product.stock,
                category: product.category,
              };

              return (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product image */}
                  <Link href={`/products/${product.id}`}>
                    <div className="flex h-52 cursor-pointer items-center justify-center bg-gray-100">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-7xl font-bold text-green-700">
                          {product.name.charAt(0)}
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Product information */}
                  <div className="p-5">
                    <p className="text-sm font-medium text-green-700">
                      {product.category.name}
                    </p>

                    <Link
                      href={`/products/${product.id}`}
                      className="mt-1 block text-lg font-semibold hover:text-green-700"
                    >
                      {product.name}
                    </Link>

                    <p className="mt-2 text-xl font-bold text-green-700">
                      UGX{" "}
                      {Number(product.price).toLocaleString()}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      {product.stock > 0
                        ? `${product.stock} available`
                        : "Out of stock"}
                    </p>

                    {/* Jumia-style cart control */}
                    {product.stock > 0 && (
                      <div className="mt-5">
                        <ProductCartControl
                          product={cartProduct}
                        />
                      </div>
                    )}

                    {product.stock === 0 && (
                      <button
                        disabled
                        className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-600"
                      >
                        Out of Stock
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8 text-center">
        <p className="font-bold text-green-700">
          NexaMart
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Your trusted online marketplace.
        </p>

        <p className="mt-4 text-sm text-gray-400">
          © 2026 NexaMart. All rights reserved.
        </p>
      </footer>
    </main>
  );
}