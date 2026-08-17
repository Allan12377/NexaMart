"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cart.reduce(
    (sum, product) =>
      sum + Number(product.price) * product.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-2xl font-bold text-green-700"
            >
              NexaMart
            </Link>

            <Link
              href="/products"
              className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
            >
              Continue Shopping
            </Link>
          </div>
        </header>

        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="text-7xl">🛒</div>

          <h1 className="mt-6 text-3xl font-bold">
            Your cart is empty
          </h1>

          <p className="mt-3 text-gray-600">
            You haven't added any products to your cart yet.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Start Shopping
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-green-700"
          >
            NexaMart
          </Link>

          <Link
            href="/products"
            className="text-gray-600 hover:text-green-700"
          >
            Continue Shopping
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-green-700">
              NexaMart
            </p>

            <h1 className="mt-2 text-4xl font-bold">
              Your Shopping Cart
            </h1>
          </div>

          <button
            onClick={clearCart}
            className="rounded-lg border border-red-300 px-4 py-2 text-red-600 hover:bg-red-50"
          >
            Clear Cart
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {cart.map((product) => (
            <div
              key={product.id}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gray-100 text-4xl">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    ) : (
                      product.name.charAt(0)
                    )}
                  </div>

                  <div>
                    <p className="text-sm text-green-700">
                      {product.category.name}
                    </p>

                    <h2 className="text-lg font-semibold">
                      {product.name}
                    </h2>

                    <p className="mt-1 font-bold">
                      UGX{" "}
                      {Number(product.price).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      decreaseQuantity(product.id)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border font-bold hover:bg-gray-100"
                  >
                    −
                  </button>

                  <span className="w-8 text-center font-semibold">
                    {product.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(product.id)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border font-bold hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <p className="font-bold text-green-700">
                    UGX{" "}
                    {(
                      Number(product.price) *
                      product.quantity
                    ).toLocaleString()}
                  </p>

                  <button
                    onClick={() =>
                      removeFromCart(product.id)
                    }
                    className="mt-2 text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">
              Total Items
            </span>

            <span className="font-semibold">
              {totalItems}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <span className="text-xl font-bold">
              Total
            </span>

            <span className="text-2xl font-bold text-green-700">
              UGX {total.toLocaleString()}
            </span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-lg bg-green-700 py-3 text-center font-semibold text-white hover:bg-green-800"
          >
            Proceed to Checkout
          </Link>
        </div>
      </section>
    </main>
  );
}