"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-green-700"
          >
            NexaMart
          </Link>
        </div>
      </header>

      <section className="flex min-h-[80vh] items-center justify-center px-6">
        <div className="w-full max-w-lg rounded-2xl bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <span className="text-4xl text-green-600">✓</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="mt-4 text-gray-600">
            Thank you for shopping with NexaMart. Your order has
            been received successfully.
          </p>

          {orderId && (
            <div className="mt-6 rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Order Reference
              </p>

              <p className="mt-1 break-all font-semibold text-gray-900">
                {orderId}
              </p>
            </div>
          )}

          <div className="mt-6 rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">
              Order Status
            </p>

            <p className="mt-1 font-semibold text-green-600">
              Confirmed
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/products"
              className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
            >
              Continue Shopping
            </Link>

            <Link
              href="/"
              className="rounded-lg bg-gray-100 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-200"
            >
              Back Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function LoadingState() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <p className="text-gray-600">Loading order details...</p>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <OrderSuccessContent />
    </Suspense>
  );
}