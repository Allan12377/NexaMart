"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type OrderItem = {
id: string;
quantity: number;
};

type Payment = {
method: string;
status: string;
} | null;

type Order = {
id: string;
customerName: string;
customerEmail: string;
customerPhone?: string;
deliveryAddress?: string;
total: string;
status: string;
items: OrderItem[];
payment: Payment;
};

type Product = {
id: string;
name: string;
price: string;
stock: number;
category: {
name: string;
};
};

type AdminData = {
products: Product[];
orders: Order[];
};

const orderStatuses = [
"PENDING",
"PROCESSING",
"SHIPPED",
"DELIVERED",
"CANCELLED",
];

export default function AdminPage() {
const [data, setData] = useState<AdminData | null>(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);
const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("ALL");

async function loadDashboard() {
try {
setLoading(true);
setError("");

  const [ordersResponse, productsResponse] = await Promise.all([
    fetch("/api/orders", {
      cache: "no-store",
    }),
    fetch("/api/products", {
      cache: "no-store",
    }),
  ]);

  if (!ordersResponse.ok) {
    throw new Error("Failed to load orders");
  }

  if (!productsResponse.ok) {
    throw new Error("Failed to load products");
  }

  const orders: Order[] = await ordersResponse.json();
  const products: Product[] = await productsResponse.json();

  setData({
    orders,
    products,
  });
} catch (err) {
  console.error(err);
  setError("Failed to load dashboard data.");
} finally {
  setLoading(false);
}

}

useEffect(() => {
loadDashboard();
}, []);

async function updateOrderStatus(
orderId: string,
status: string
) {
try {
setUpdatingOrder(orderId);
setError("");

  const response = await fetch("/api/orders/status", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      orderId,
      status,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || "Failed to update order"
    );
  }

  setData((currentData) => {
    if (!currentData) {
      return currentData;
    }

    return {
      ...currentData,
      orders: currentData.orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: result.order.status,
            }
          : order
      ),
    };
  });
} catch (err) {
  console.error(err);
  setError("Failed to update order status.");
} finally {
  setUpdatingOrder(null);
}

}

const filteredOrders = useMemo(() => {
if (!data) {
return [];
}

return data.orders.filter((order) => {
  const matchesSearch =
    order.customerName
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    order.customerEmail
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    order.id
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "ALL" ||
    order.status === statusFilter;

  return matchesSearch && matchesStatus;
});

}, [data, search, statusFilter]);

if (loading) {
return ( <main className="flex min-h-screen items-center justify-center bg-gray-100"> <div className="text-center"> <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-green-700" />

      <p className="mt-4 font-semibold text-gray-600">
        Loading admin dashboard...
      </p>
    </div>
  </main>
);

}

if (!data) {
return ( <main className="flex min-h-screen items-center justify-center bg-gray-100"> <div className="rounded-xl bg-white p-8 text-center shadow-sm"> <p className="text-lg font-semibold text-red-600">
Failed to load dashboard. </p>

      {error && (
        <p className="mt-2 text-sm text-gray-500">
          {error}
        </p>
      )}

      <button
        onClick={loadDashboard}
        className="mt-5 rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
      >
        Try Again
      </button>
    </div>
  </main>
);

}

const totalOrders = data.orders.length;

const pendingOrders = data.orders.filter(
(order) => order.status === "PENDING"
).length;

const processingOrders = data.orders.filter(
(order) => order.status === "PROCESSING"
).length;

const deliveredOrders = data.orders.filter(
(order) => order.status === "DELIVERED"
).length;

const completedPayments = data.orders.filter(
(order) => order.payment?.status === "COMPLETED"
).length;

const totalSales = data.orders.reduce(
(sum, order) => sum + Number(order.total),
0
);

const totalCustomers = new Set(
data.orders.map((order) => order.customerEmail)
).size;

return ( <main className="min-h-screen bg-gray-100">
{/* Header */} <header className="border-b bg-white"> <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"> <div> <p className="text-sm font-semibold text-green-700">
NexaMart </p>

        <h1 className="text-2xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
      </div>

      <Link
        href="/"
        className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
      >
        Back to Store
      </Link>
    </div>
  </header>

  <section className="mx-auto max-w-7xl px-6 py-10">
    {/* Page heading */}
    <div>
      <h2 className="text-3xl font-bold text-gray-900">
        Dashboard Overview
      </h2>

      <p className="mt-2 text-gray-600">
        Manage your NexaMart marketplace and monitor sales.
      </p>
    </div>

    {/* Error */}
    {error && (
      <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        {error}
      </div>
    )}

    {/* Statistics */}
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Total Products
        </p>

        <p className="mt-2 text-3xl font-bold text-gray-900">
          {data.products.length}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Total Orders
        </p>

        <p className="mt-2 text-3xl font-bold text-gray-900">
          {totalOrders}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Pending Orders
        </p>

        <p className="mt-2 text-3xl font-bold text-orange-600">
          {pendingOrders}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Total Sales
        </p>

        <p className="mt-2 text-2xl font-bold text-green-700">
          UGX {totalSales.toLocaleString()}
        </p>
      </div>
    </div>

    {/* Additional statistics */}
    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Customers
        </p>

        <p className="mt-2 text-3xl font-bold text-gray-900">
          {totalCustomers}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Processing
        </p>

        <p className="mt-2 text-3xl font-bold text-purple-600">
          {processingOrders}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Delivered
        </p>

        <p className="mt-2 text-3xl font-bold text-green-700">
          {deliveredOrders}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
          Completed Payments
        </p>

        <p className="mt-2 text-3xl font-bold text-green-700">
          {completedPayments}
        </p>
      </div>
    </div>

    {/* Orders */}
    <div className="mt-10 rounded-xl bg-white shadow-sm">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold text-gray-900">
          Manage Orders
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Search orders and update customer order status.
        </p>
      </div>

      {/* Order filters */}
      <div className="flex flex-col gap-4 border-b bg-gray-50 p-6 md:flex-row">
        <input
          type="text"
          placeholder="Search customer, email or order ID..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-600 md:flex-1"
        />

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value)
          }
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
        >
          <option value="ALL">All Statuses</option>

          {orderStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          No orders found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-sm text-gray-600">
              <tr>
                <th className="px-6 py-4">
                  Customer
                </th>

                <th className="px-6 py-4">
                  Items
                </th>

                <th className="px-6 py-4">
                  Total
                </th>

                <th className="px-6 py-4">
                  Payment
                </th>

                <th className="px-6 py-4">
                  Status
                </th>

                <th className="px-6 py-4">
                  Update
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">
                      {order.customerName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {order.customerEmail}
                    </p>

                    {order.customerPhone && (
                      <p className="text-xs text-gray-400">
                        {order.customerPhone}
                      </p>
                    )}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {order.items.reduce(
                      (sum, item) =>
                        sum + item.quantity,
                      0
                    )}
                  </td>

                  <td className="px-6 py-4 font-semibold text-gray-900">
                    UGX{" "}
                    {Number(
                      order.total
                    ).toLocaleString()}
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-700">
                      {order.payment?.method
                        ? order.payment.method
                            .replaceAll("_", " ")
                        : "Not paid"}
                    </p>

                    <p
                      className={`mt-1 text-xs ${
                        order.payment?.status ===
                        "COMPLETED"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {order.payment?.status ||
                        "PENDING"}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "DELIVERED"
                          ? "bg-green-100 text-green-700"
                          : order.status ===
                            "CANCELLED"
                          ? "bg-red-100 text-red-700"
                          : order.status ===
                            "SHIPPED"
                          ? "bg-blue-100 text-blue-700"
                          : order.status ===
                            "PROCESSING"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      disabled={
                        updatingOrder === order.id
                      }
                      onChange={(event) =>
                        updateOrderStatus(
                          order.id,
                          event.target.value
                        )
                      }
                      className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-600"
                    >
                      {orderStatuses.map((status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingOrder === order.id && (
                      <p className="mt-1 text-xs text-gray-500">
                        Updating...
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>

    {/* Products */}
    <div className="mt-10 rounded-xl bg-white shadow-sm">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold text-gray-900">
          Products
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Products currently available in NexaMart.
        </p>
      </div>

      <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.products.map((product) => (
          <div
            key={product.id}
            className="rounded-xl border bg-white p-4 transition hover:shadow-md"
          >
            <p className="text-sm font-medium text-green-700">
              {product.category.name}
            </p>

            <h3 className="mt-1 font-semibold text-gray-900">
              {product.name}
            </h3>

            <p className="mt-2 font-bold text-gray-900">
              UGX{" "}
              {Number(
                product.price
              ).toLocaleString()}
            </p>

            <p
              className={`mt-2 text-sm ${
                product.stock > 0
                  ? "text-gray-500"
                  : "font-semibold text-red-600"
              }`}
            >
              Stock: {product.stock}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Footer */}
  <footer className="border-t bg-white py-8 text-center">
    <p className="font-bold text-green-700">
      NexaMart
    </p>

    <p className="mt-2 text-sm text-gray-500">
      Admin Dashboard
    </p>

    <p className="mt-4 text-sm text-gray-400">
      © 2026 NexaMart. All rights reserved.
    </p>
  </footer>
</main>

);
}
